# Dependency recognition coverage by module and method

Status: accepted
Decided: 2026-12-17
Arising from: [Information model implementation clarifications](../../records/tasks/2026-12-17-information-model.md#follow-ups)
Scope: Grouping source-request recognition coverage under the predefined method contract

## Context

The dependency provider records a separate outcome for each request it
could not recognize. Two such outcomes on the same module answer different
questions about individual requests. Treating them as standing alternatives
would make each appear to compete with the other. The method reports one
account of the limits of recognition across those requests.

<a id="coverage-entry"></a>
## Coverage entry

Apply [method authority](attributes-and-entries.md#method-authority) with
one recognition coverage concern per module and method. When an evaluation
has coverage records for that module, publish one entry selecting all of
them in evaluation order, including previously retained items. Preserve
each record's exact identity, evidence and qualification. Equivalent
recomputation reuses the finding without renewing a displaced entry.

Keep unattributed records accessible through the evaluation. Do not assign
them to a module. An empty attribute alone establishes no completeness
claim. Distinguish a completed evaluation with no exclusions from partial
or unavailable analysis using the evaluation's own scope and outcome.

The [method inventory](../../records/validation/information-model/establish-and-amend.md#method-inventory)
distinguishes this grouping from the collections of dependency relationships
and recognized occurrences. The current provider supplies one recognition
method. A second method would require a separate key.
