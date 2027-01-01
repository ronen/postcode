# Project Status

Last reviewed: 2027-01-01

PostCode can investigate the architecture of one TypeScript project at a time.
Developers run investigations from Node.js code through an
[internal API](docs/architecture/README.md#application-entry).
There is no graphical interface, and the [command line](docs/cli-reference.md)
provides only help and authentication.

## Implemented capabilities

- **Explore the code.** PostCode lists modules and their exports, shows which
  modules depend on each other, and identifies dependency cycles.
- **Investigate behavior.** AI agents can summarize a module's responsibilities,
  describe how its behavior changes with its state, and examine evidence for
  or against an earlier explanation.
- **Trace an answer.** PostCode keeps the results of code analysis separate
  from AI interpretations. It preserves earlier answers and competing
  explanations along with their evidence and limitations.
- **Organize findings.** Agents can survey the project and ask a separate agent
  to investigate how several modules work together. Given a set of questions
  for readers, they can map out pages and suggest connections between them.

The [capability reference](docs/capability-reference.md) describes the available
investigations and their limits.

## Current limits

- PostCode assumes the project stays unchanged during an investigation.
  If it detects relevant changes, a new session is required. Sessions cannot
  be saved and resumed.
- Agents can miss evidence or draw incorrect conclusions. PostCode can flag
  answers whose supporting information has changed, but it does not automatically
  reassess them.
- PostCode does not yet supply a default set of reader questions or turn the
  page map into a readable guide to the project.
- There are no built-in tools to [record how people use PostCode and collect
  their feedback](docs/backlog.md#research-observation-and-feedback-after-cli-retirement).
- [Hosted AI investigations](docs/hosted-investigation.md) are optional and
  disabled by default. Enabling them allows selected source code, documentation,
  and analysis to be sent to OpenAI. PostCode reports available usage figures,
  but the cost of a typical investigation is still uncertain.
