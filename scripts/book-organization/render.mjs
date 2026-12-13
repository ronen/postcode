/** Human-facing trial Presentation over supplied captures only; no ledger or source access. */
export const presentationMethod = 'trial/book-organization-html@3';
const controls = text => String(text).replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, c => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`);
const escape = text => controls(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const address = value => typeof value === 'string' ? value : Object.entries(value).map(([key, val]) => `${key}: ${val}`).join('; ');

export function bookPresentation() {
  const exposed = [];
  const owners = new Map();
  const text = (field, value) => { exposed.push({ field, value: controls(value) }); return escape(value); };
  const p = (field, value) => `<p>${text(field, value)}</p>`;
  const list = (field, values) => values.length ? `<ul>${values.map((value, i) => `<li>${text(`${field}/${i}`, value)}</li>`).join('')}</ul>` : p(field, 'None reported.');
  const reference = value => `<small>${text('reference', address(value))}</small>`;
  const qualification = (value, label) => value ? `<div class="qualification">${p('qualification-kind', `${label}: ${value.status}; method ${value.method}.`)}${value.scope ? p('qualification-scope', value.scope) : ''}${value.guarantee ? p('qualification-guarantee', value.guarantee) : ''}${list('qualification-limitations', value.limitations)}</div>` : '';
  const causes = (values, label) => values?.length ? p('status', `${label}: ${values.length} received-information change(s) require reconsideration. This is not a finding of error and no automatic reassessment is implied.`) + list('status-reference', values.map(value => `${value.operation}: ${address(value.change)}`)) : '';
  function ownerReference(investigram, value, producer = null) {
    if (!value) return '';
    const key = JSON.stringify([investigram, value]);
    if (!owners.has(key)) owners.set(key, { number: owners.size + 1, investigram, qualification: value, producer });
    const owner = owners.get(key);
    if (producer) owner.producer = producer;
    return `<p><a href="#owner-${owner.number}">${text('shared-qualification-reference', `Shared producing-account qualification ${owner.number}`)}</a></p>`;
  }
  function supportQualifications(support) {
    return support.owners.map(owner => `<section>${ownerReference(owner.investigram, owner.qualification, owner.producer)}${causes(owner.producing, 'Producing account at this capture')}</section>`).join('')
      + support.changes.map(change => `<section>${reference(change.address)}${p('displacement-operation', `Recorded change: ${change.declaration.operation}.`)}${change.declaration.grounds ? p('displacement-grounds', change.declaration.grounds.text) : ''}${qualification(change.declaration.qualification, 'Change qualification')}</section>`).join('')
      + support.metadata.filter(entry => entry.address.metadata === 'inconsistency').map(entry => `<section>${reference(entry.address)}${p('inconsistency-grounds', entry.value.grounds.text)}${qualification(entry.value.qualification, 'Inconsistency qualification')}</section>`).join('');
  }
  function itemBody(item, names) {
    const name = id => names.get(id) ?? id;
    const body = item.body;
    if (item.type === 'book-description') return `<h4>${text('tag-or-node-name', body.name)}</h4>${p('tag-or-node-description', body.description)}`;
    if (item.type === 'book-tag-assignment') return p('tag-assignment', `Assigned tag: ${name(body.tag)}.`);
    if (item.type === 'book-relationship-assertion') return p('relationship', `${name(body.broader)} is broader than ${name(body.narrower)} for the stated perspective(s).`) + list('relationship-perspective', body.perspectives.map(entry => name(typeof entry === 'string' ? entry : entry.tag))) + p('relationship-grounds', body.grounds);
    if (item.type === 'prose') return p('account-prose', body.text);
    const fields = {
      'architectural-survey': ['summary', 'responsibilities', 'interactions', 'structuralContext', 'uncertainties'],
      'node-characterization': ['summary', 'grounds', 'uncertainties', 'recommendations'],
      'organizing-focus': ['title', 'brief', 'summary', 'decisions', 'grounds', 'alternatives', 'uncertainties', 'recommendations'],
      'organizing-rationale': ['summary', 'decisions', 'grounds', 'alternatives', 'uncertainties'],
      'book-survey-coverage': ['coverage', 'limitations', 'unresolvedLeads', 'stoppingReason'],
      'page-situation': ['status', 'changes', 'coverage', 'uncertainties', 'stoppingReason'],
    }[item.type];
    if (!fields) return p('representation-limit', `The selected ${item.type} item has no rendering here. Its full qualified content is retained in machine evidence; this view does not adequately explain that item.`);
    let rendered = fields.map(field => `<h4>${text('aspect', field.replace(/([A-Z])/g, ' $1'))}</h4>${Array.isArray(body[field]) ? list(`${item.type}/${field}`, body[field]) : p(`${item.type}/${field}`, body[field])}`).join('');
    if (item.type === 'page-situation') for (const [field, key] of [['tags', 'tag'], ['destinations', 'page'], ['relationships', 'relationship']]) {
      rendered += `<h4>${text('recommendation-kind', `Suggested ${field}; not an assignment or assertion`)}</h4>` + (body[field].length ? body[field].map(value => p('recommendation-reference', name(value[key])) + p('recommendation-grounds', value.grounds)).join('') : p('empty-recommendation', 'No candidate reported in the stated searched scope. See coverage and uncertainty.'));
    }
    return rendered;
  }
  function use(value, support, names) {
    const declaration = value.declaration;
    let html = `<section class="use">${reference(value.address)}${p('use-status', `Qualified ${declaration.operation}; standing at capture: ${value.status.standing.state}.`)}${qualification(declaration.qualification, 'Declaration qualification')}`;
    if (declaration.grounds) html += p('declaration-grounds', declaration.grounds.text);
    html += causes(value.status.membership, 'Selected membership') + causes(value.status.producing, 'Declaring account')
      + (value.status.content ?? []).map(value => causes(value.producing, `Referenced account ${value.investigram}`)).join('');
    for (const member of declaration.members) {
      if (member.kind !== 'item') { html += p('representation-limit', 'Nested qualified use is retained in machine evidence; this map view does not expand its meaning.'); continue; }
      const selected = support.items.find(value => address(value.address) === address(member.item));
      if (!selected) throw new Error('Missing supplied item support');
      html += itemBody(selected.item, names) + qualification(selected.item.qualification, 'Selected item qualification');
    }
    return html + '</section>';
  }
  function question(request, names) {
    return p('question-operation', `Investigation: ${request.operation}.`) + list('question-subject', request.subjects.map(({ role, subject }) => {
      const ref = subject.entity ?? subject.object ?? subject.scope ?? (subject.item ? address(subject.item) : subject.association ? address(subject.association) : subject.investigram);
      return `${role ? role + ': ' : ''}${subject.kind}: ${names.get(ref) ?? ref}${subject.component ? `; selected component ${subject.component}` : ''}`;
    })) + list('question-parameter', Object.entries(request.parameters).map(([key, value]) => `${key}: ${typeof value === 'string' ? value : 'Exact structured selection; retained in machine evidence.'}`));
  }
  function map(map, { title = 'Page map', repertoire = [], stubAnswerResults = [], entityLabels = {} } = {}) {
    const label = (object, fallback) => {
      const descriptions = object.associations.flatMap(use => use.declaration.members.flatMap(member => {
        const item = member.kind === 'item' && object.support.items.find(value => address(value.address) === address(member.item))?.item;
        return item && item.type === 'book-description' ? [item.body.name] : [];
      }));
      return descriptions.length ? `${fallback}: ${[...new Set(descriptions)].join(' / ')}` : fallback;
    };
    const names = new Map([...map.pages.map((page, i) => [page.node.identity.id, label(page.node, `Page ${i + 1}`)]), ...map.tags.map((tag, i) => [tag.identity.id, tag.hasCurrentDefinition === false ? `Tag ${i + 1} (no current definition)` : label(tag, `Tag ${i + 1}`)]), ...map.relationships.map((edge, i) => [edge.identity.id, `Relationship ${i + 1}`])]);
    for (const [id, label] of Object.entries(entityLabels)) names.set(id, `Captured navigation name: ${label} (${id}); the name alone does not establish an architectural role`);
    let html = `<h2>${text('map-title', title)}</h2>${reference(map.id)}${p('map-coverage', 'All PageNodes at this capture are included. Prospective questions do not establish that an explanation exists. Equally standing descriptions, assignments and relationship assertions remain separate; order implies no preference.')}${list('map-omission', map.coverage.omitted)}`;
    for (const page of map.pages) {
      const node = page.node, op = node.inquiry.request.operation;
      html += `<article><h3>${text('page-label', names.get(node.identity.id))}</h3>${reference(node.identity.id)}${question(node.inquiry.request, names)}`;
      html += p('answer-availability', stubAnswerResults.includes(node.identity.result) ? 'STUB answer available: it reports the question and arguments, not a substantive architectural explanation.' : `${page.answers.length} standing answer designation(s). ${page.answers.length ? 'Availability alone does not establish adequacy; inspect the qualified answer.' : 'Prospective question; no retained answer.'}`);
      if (repertoire.some(entry => entry.operation === op && entry.implementation === 'stub')) html += p('binding', 'This destination has a stub binding. It has not been evaluated unless explicitly identified as a STUB answer above.');
      html += node.associations.map(value => use(value, node.support, names)).join('') + supportQualifications(node.support) + '</article>';
    }
    for (const object of [...map.tags, ...map.relationships]) html += `<article><h3>${text('object-label', names.get(object.identity.id))}</h3>${reference(object.identity.id)}${object.associations.length ? object.associations.map(value => use(value, object.support, names)).join('') : p('empty-object', 'Identity only: no current organizing assertion.')} ${supportQualifications(object.support)}</article>`;
    return { html, names };
  }
  function answer(projection, title, names = new Map()) {
    let html = `<h2>${text('answer-title', title)}</h2>${reference(projection.id)}${p('answer-status', `${projection.alternatives.length} equally standing answer alternative(s); order implies no preference. Mechanical fulfillment: ${projection.fulfillment ?? 'no required contract'}. This does not certify truth or usefulness.`)}`;
    for (const alternative of projection.alternatives) {
      html += `<article>${reference(alternative.designation)}${qualification(alternative.qualification, 'Answer qualification')}${ownerReference(alternative.designation.investigram, alternative.ownerQualification)}${causes(alternative.producing, 'Producing account')}${causes(alternative.membership, 'Selected membership')}`;
      if (alternative.grounds) html += p('answer-grounds', alternative.grounds.text);
      for (const item of alternative.items) html += reference(item.address) + itemBody(item, names) + qualification(item.qualification, 'Selected item qualification') + ownerReference(item.address.investigram, item.ownerQualification) + causes(item.producing, 'Selected item');
      html += list('unmet-result', alternative.unmet.map(value => `${value.requirement}: ${value.reason}`)) + '</article>';
    }
    return html + supportQualifications(projection.support);
  }
  function account(inspection, title, names = new Map()) {
    return `<h2>${text('account-title', title)}</h2>` + inspection.uses.map(value => use(value, inspection, names)).join('') + supportQualifications(inspection);
  }
  function document(title, sections, assessment = null) {
    const shared = owners.size ? `<section><h2>Shared producing-account qualifications</h2>${p('shared-qualification-scope', 'These retained qualifications describe whole producing accounts, which may mix architectural findings and organizing judgments. They are not separate explanations of each organizing assertion. Their stated scope may concern only architectural sampling; item and declaration qualifications and grounds remain beside the assertions. No qualification has been rewritten or removed. Reconsideration status remains at each capture rather than being shared here.')}${[...owners.values()].map(owner => `<article id="owner-${owner.number}"><h3>Producing account ${owner.number}</h3>${reference(owner.investigram)}${qualification(owner.qualification, 'Whole producing-account qualification')}${owner.producer ? p('producer', `Producer: ${owner.producer.mechanism}; ${owner.producer.method}.`) : ''}</article>`).join('')}</section>` : '';
    sections = [...sections, ...(shared ? [shared] : [])];
    const notice = assessment ? `<aside><h2>Implementing-agent assessment</h2>${p('assessment', assessment)}</aside>` : '';
    const navigation = `<nav><h2>Captured results</h2><ol>${sections.map((section, i) => `<li><a href="#capture-${i}">${section.match(/<h2>(.*?)<\/h2>/s)?.[1] ?? `Capture ${i + 1}`}</a></li>`).join('')}</ol></nav>`;
    return `<!doctype html><html lang="en"><meta charset="utf-8"><title>${escape(title)}</title><style>body{font:16px/1.55 system-ui;max-width:1050px;margin:40px auto;padding:0 24px;color:#20242b}article{border:1px solid #ccd3dc;padding:20px;margin:24px 0;border-radius:8px}h2{border-bottom:2px solid #9caaba;margin-top:48px}h4{margin-bottom:4px}small{display:block;overflow-wrap:anywhere;color:#536174}.qualification{border-left:3px solid #c4a45e;padding:0 14px}.use{border-top:1px solid #ddd;padding:12px 0}li,p{overflow-wrap:anywhere}p{white-space:pre-wrap}</style><h1>${text('document-title', title)}</h1>${p('presentation-method', presentationMethod)}${p('representation-notice', 'Research trial presentation of supplied retained captures. Architectural interpretations and organizing judgments remain qualified. Traceability identifiers are references, not explanations. Source bodies and machine evidence records are not rendered. Unsupported content has an explicit representation-limit notice; this is not a replacement research feedback facility.')}${notice}${navigation}${sections.map((section, i) => `<section id="capture-${i}">${section}</section>`).join('\n')}</html>`;
  }
  return { map, answer, account, document, exposed };
}
