# Investigation output formats

These ideas concern later work on investigation result formats. The accepted
[audience and domain decision](../docs/decisions/investigation-audience-and-domain.md)
does not adopt a content-format contract.

Consider instructing investigations to produce human-facing prose in Markdown. This offers
headings, lists, emphasis and other useful text structure without requiring a richer
semantic prose model. Markdown labels or captions within diagrams are another possibility
where the relevant renderer supports them; diagrams retain their own content contracts.

An investigation's result contract could require a particular text format or declare
acceptable formats and let the agent choose among them. The selected format should be
explicit to consumers. Audience and output format are separate properties: human-facing
text could require Markdown while agent-facing results might use plain text, Markdown or
structured JSON, with or without a domain-specific schema as appropriate to the consumer.
Agent choice would remain within the formats the contract and consumers support.

Experiments could compare these representations for agent-facing accounts using downstream
investigation usefulness, preservation of qualifications and references, validity and
acquisition cost. No format is selected as generally best for agent consumption. JSON
syntax alone does not supply shared semantic meaning, and Markdown text structure does
not replace the typed architectural content needed for diagrams or semantic acquisition.

The accepted [structured explanation decision](../docs/decisions/structured-architectural-explanation.md)
distinguishes prose from specialized semantic content. Later work should relate the
Markdown idea to broader proposals for semantically structured prose before treating
it as a replacement.
