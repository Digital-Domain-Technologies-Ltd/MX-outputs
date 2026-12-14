---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "DITA and MX: A Comparison"
description: "A structured comparison of the Darwin Information Typing Architecture and Machine Experience, identifying where they overlap, where they differ, and what MX draws from DITA."
author: "Tom Cranstoun"
created: "2026-04-20"
modified: "2026-11-10"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/dita-and-mx-a-comparison.cog.md
  servedAt: https://mx.allabout.network/blog/dita-and-mx-a-comparison.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "A structured comparison of the Darwin Information Typing Architecture and Machine Experience, identifying where they overlap, where they differ, and what MX draws from DITA."
  x-mx-twinOf: https://mx.allabout.network/blog/dita-and-mx-a-comparison.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/dita-and-mx-a-comparison.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/dita-and-mx-a-comparison.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# DITA and MX: A Comparison

A side-by-side comparison of the Darwin Information Typing Architecture and Machine Experience. The two approaches agree on more than they disagree: both treat content as modular, both carry structural metadata through the lifecycle, both operate as architectures rather than as tools. Where they part company is the reader. DITA's primary reader is human. MX treats machines as first-class readers alongside humans, not as a downstream concern, but as a design constraint from the outset.

## What they are

**DITA** (Darwin Information Typing Architecture) is an open standard that defines a set of document types for authoring and organising topic-oriented information, together with mechanisms for combining, extending and constraining those document types. Developed at IBM in the late 1990s and donated to OASIS, it is maintained by the OASIS DITA Technical Committee.

**MX** (Machine Experience) is a discipline and methodology concerned with how digital environments are experienced by machines, agents, crawlers, AI systems, as well as humans. Where DITA focuses on human-readable documentation production, MX focuses on the structural and semantic conditions under which content is correctly interpreted by both humans and machines across any channel.

## Core principles

<div class="table-wrapper">

| Dimension | DITA | MX |
|----|----|----|
| Primary concern | Structured authoring and publication | Machine-readable content at the point of creation |
| Unit of content | Topic (XML file) | Any file type carrying embedded metadata |
| Metadata approach | Inline XML attributes and elements | YAML frontmatter; `.mx.yaml` sidecar files |
| Reuse mechanism | Conref, conkeyref, transclusion | Metadata-enriched content served to machines, clean content served to humans |
| Extensibility | Specialisation and inheritance | Open standards via The Gathering; RFC-based |
| Governing body | OASIS DITA Technical Committee | The Gathering (tg.community) |
| Inheritance | Yes, DTD / schema-based | Yes, content-type hierarchy declared in YAML frontmatter |
| Content types | Concept, task, reference, troubleshooting, glossary | Declared via `mx: content-type` |
| Audience declaration | Profiling attributes | `mx: audience` |
| Graph and relationships | Relationship tables (reltables) | JSON-LD `@graph` blocks emitted per rendered page |
| Locale-formatted values | Authors write prose; transform decides rendering | Machine-readable value pinned to every locale-formatted display (`<data>`, `<time>`, `PriceSpecification`) |
| Output format scope | HTML, PDF, and other formats via DITA-OT plugins | Metadata carry-forward required for every output doctype, HTML, PDF (XMP), EPUB (OPF spine), feeds (schema properties) |
| Target users | Technical writers, publishers | Content strategists, developers, AI system designers |

Core principles of DITA and MX compared

</div>

## Where they overlap

Both treat content as modular and separable from its presentation. Both use metadata to enable filtering, routing and contextual delivery. Both are oriented toward multi-channel output. Both operate at the architectural and methodological level rather than existing as tools. Both have formalized content types and inheritance models.

## Where they diverge

Scope of audience differs. DITA's primary reader is human. MX treats machines as first-class readers alongside humans, not as a downstream concern, but as a design constraint from the outset.

File format is another dividing line. DITA requires XML. MX is format-agnostic: a content unit can be Markdown, HTML, JSON, or any other file type. The MX metadata layer travels with the content regardless of format, and across every output format the transform produces. HTML carries metadata in JSON-LD blocks; PDF carries it in XMP and structure tags (Tagged PDF, ISO 32000); EPUB carries it in the OPF metadata spine; feeds carry it in typed schema properties. MX is a delivery-layer requirement for every output doctype, not an HTML-only concern.

The two systems also differ on publication pipeline versus content posture. DITA is centred on the production pipeline: authors write topics, maps assemble them, processors publish outputs. MX is concerned with the ongoing posture of content in a live environment, how it behaves when encountered by AI agents, search systems or API consumers at any point, not only at publish time.

AI integration reflects a deeper difference in design intent. DITA's modular content is compatible with AI delivery, but AI integration is incidental to DITA's purpose. MX places machine interpretation at the centre of the content model. The hostile-web framing and the five machine-reading contexts reflect a fundamentally different starting assumption.

Relationship management follows different patterns in each system. DITA uses relationship tables (reltables), a map-level construct that defines links between topics without embedding those links in the topics themselves. MX implements the same concern at the delivery layer: each rendered page carries a JSON-LD `@graph` fragment in its `<head>`, declaring the topic as a node with its outgoing typed edges. A crawler unions those fragments across the site to reconstruct the graph. The reltable's typed edges survive the transform as JSON-LD predicates; no bespoke endpoint is required.

<figure class="mx-diagram" aria-labelledby="graph-figure-caption">
<img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdib3g9IjAgMCA5NjAgNDgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0iZ3JhcGgtZmlndXJlLXRpdGxlIGdyYXBoLWZpZ3VyZS1kZXNjIiBmb250LWZhbWlseT0iR2VvcmdpYSwgJiMzOTtUaW1lcyBOZXcgUm9tYW4mIzM5Oywgc2VyaWYiPgogICAgICAgICAgPHRpdGxlIGlkPSJncmFwaC1maWd1cmUtdGl0bGUiPkRJVEEgcmVsdGFibGUgZW1pdHRlZCBhcyBKU09OLUxEIEBncmFwaCBpbiBlYWNoIHJlbmRlcmVkIEhUTUwgcGFnZTwvdGl0bGU+CiAgICAgICAgICA8ZGVzYyBpZD0iZ3JhcGgtZmlndXJlLWRlc2MiPkxlZnQ6IGEgRElUQSByZWx0YWJsZSBpbnNpZGUgbWFwLmRpdGFtYXAgZGVjbGFyZXMgdHlwZWQgcmVsYXRpb25zaGlwcywgdGhlIHRhc2sgJnF1b3Q7Q29uZmlndXJlIFgmcXVvdDsgcmVxdWlyZXMgdGhlIGNvbmNlcHQgJnF1b3Q7SW5zdGFsbCBYJnF1b3Q7LCB3aGljaCBkZXNjcmliZXMgdGhlIHJlZmVyZW5jZSAmcXVvdDtYOiBGaWVsZCBSZWYmcXVvdDsuIE1pZGRsZTogYSBESVRBLU9UIGJ1aWxkIHdpdGggYW4gYWRkZWQgTVggdHJhbnNmb3JtIHN0ZXAuIFJpZ2h0OiBvbmUgb2YgdGhlIHJlbmRlcmVkIEhUTUwgcGFnZXMgKGZvciAmcXVvdDtJbnN0YWxsIFgmcXVvdDspIHNob3dpbmcgYSBzY3JpcHQgdHlwZSBlcXVhbHMgYXBwbGljYXRpb24vbGQranNvbiBibG9jayBpbnNpZGUgaXRzIGhlYWQuIFRoZSBKU09OLUxEIGNvbnRhaW5zIGFuIEBncmFwaCBhcnJheSB3aXRoIHRoaXMgdG9waWMgYXMgYSBub2RlIChpZCwgdHlwZSwgTVggYXVkaWVuY2UgYW5kIHN0YXRlKSBwbHVzIHR5cGVkIHByZWRpY2F0ZSBlZGdlcyAobXggY29sb24gcmVxdWlyZWRCeSBwb2ludGluZyB0byB0aGUgdGFzaywgbXggY29sb24gZGVzY3JpYmVzIHBvaW50aW5nIHRvIHRoZSByZWZlcmVuY2UpLiBFYWNoIHJlbmRlcmVkIHBhZ2UgY2FycmllcyBpdHMgb3duIEBncmFwaCBmcmFnbWVudDsgYWdlbnRzIHdhbGsgdGhlIHNpdGUmIzM5O3Mgc2l0ZW1hcCwgZmV0Y2ggZWFjaCBwYWdlLCBleHRyYWN0IHRoZSBKU09OLUxELCBhbmQgdW5pb24gQGlkIGxpbmtzIGFjcm9zcyBmZXRjaGVzLjwvZGVzYz4KICAgICAgICAgIDxkZWZzPgogICAgICAgICAgICA8bWFya2VyIGlkPSJncmFwaC1hcnJvdyIgdmlld2JveD0iMCAwIDEwIDEwIiByZWZ4PSI5IiByZWZ5PSI1IiBtYXJrZXJ3aWR0aD0iOCIgbWFya2VyaGVpZ2h0PSI4IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+CiAgICAgICAgICAgICAgPHBhdGggZD0iTTAsMCBMMTAsNSBMMCwxMCB6IiBmaWxsPSIjMzMzIiAvPgogICAgICAgICAgICA8L21hcmtlcj4KICAgICAgICAgICAgPG1hcmtlciBpZD0iZ3JhcGgtYXJyb3ctYmlnIiB2aWV3Ym94PSIwIDAgMTAgMTAiIHJlZng9IjkiIHJlZnk9IjUiIG1hcmtlcndpZHRoPSIxMiIgbWFya2VyaGVpZ2h0PSIxMiIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPgogICAgICAgICAgICAgIDxwYXRoIGQ9Ik0wLDAgTDEwLDUgTDAsMTAgeiIgZmlsbD0iIzU1NSIgLz4KICAgICAgICAgICAgPC9tYXJrZXI+CiAgICAgICAgICA8L2RlZnM+CgogICAgICAgICAgPHRleHQgeD0iNDgwIiB5PSIyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIxNiIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMyMjIiPkRJVEEgc291cmNlICDihpIgIERJVEEtT1QgKyBNWCB0cmFuc2Zvcm0gIOKGkiAgUmVuZGVyZWQgSFRNTCB3aXRoIEpTT04tTEQ8L3RleHQ+CgogICAgICAgICAgPHRleHQgeD0iMTg1IiB5PSI2MiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIxMyIgZm9udC1zdHlsZT0iaXRhbGljIiBmaWxsPSIjNjY2Ij5SZWx0YWJsZSByb3dzIChtYXAuZGl0YW1hcCk8L3RleHQ+CgogICAgICAgICAgPGc+CiAgICAgICAgICAgIDxyZWN0IHg9IjMwIiB5PSI4MCIgd2lkdGg9IjE3MCIgaGVpZ2h0PSI3MCIgcng9IjYiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0iIzMzMyIgc3Ryb2tlLXdpZHRoPSIyIiAvPgogICAgICAgICAgICA8dGV4dCB4PSIxMTUiIHk9IjExMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIxNiIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMyMjIiPkNvbmZpZ3VyZSBYPC90ZXh0PgogICAgICAgICAgICA8dGV4dCB4PSIxMTUiIHk9IjEzMiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIxMyIgZm9udC1zdHlsZT0iaXRhbGljIiBmaWxsPSIjNjY2Ij50YXNrPC90ZXh0PgogICAgICAgICAgPC9nPgogICAgICAgICAgPGc+CiAgICAgICAgICAgIDxyZWN0IHg9IjE4MCIgeT0iMjIwIiB3aWR0aD0iMTcwIiBoZWlnaHQ9IjcwIiByeD0iNiIgZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSIjMzMzIiBzdHJva2Utd2lkdGg9IjIiIC8+CiAgICAgICAgICAgIDx0ZXh0IHg9IjI2NSIgeT0iMjUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXNpemU9IjE2IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzIyMiI+SW5zdGFsbCBYPC90ZXh0PgogICAgICAgICAgICA8dGV4dCB4PSIyNjUiIHk9IjI3MiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIxMyIgZm9udC1zdHlsZT0iaXRhbGljIiBmaWxsPSIjNjY2Ij5jb25jZXB0PC90ZXh0PgogICAgICAgICAgPC9nPgogICAgICAgICAgPGc+CiAgICAgICAgICAgIDxyZWN0IHg9IjMwIiB5PSIzNjAiIHdpZHRoPSIxNzAiIGhlaWdodD0iNzAiIHJ4PSI2IiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9IiMzMzMiIHN0cm9rZS13aWR0aD0iMiIgLz4KICAgICAgICAgICAgPHRleHQgeD0iMTE1IiB5PSIzOTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iMTYiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMjIyIj5YOiBGaWVsZCBSZWY8L3RleHQ+CiAgICAgICAgICAgIDx0ZXh0IHg9IjExNSIgeT0iNDEyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXNpemU9IjEzIiBmb250LXN0eWxlPSJpdGFsaWMiIGZpbGw9IiM2NjYiPnJlZmVyZW5jZTwvdGV4dD4KICAgICAgICAgIDwvZz4KCiAgICAgICAgICA8bGluZSB4MT0iMTYwIiB5MT0iMTUwIiB4Mj0iMjI1IiB5Mj0iMjIwIiBzdHJva2U9IiMzMzMiIHN0cm9rZS13aWR0aD0iMiIgbWFya2VyLWVuZD0idXJsKCNncmFwaC1hcnJvdykiPjwvbGluZT4KICAgICAgICAgIDx0ZXh0IHg9IjIwNSIgeT0iMTc4IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXNpemU9IjEzIiBmb250LXN0eWxlPSJpdGFsaWMiIGZpbGw9IiM1NTUiPnJlcXVpcmVzPC90ZXh0PgogICAgICAgICAgPGxpbmUgeDE9IjIyNSIgeTE9IjI5MCIgeDI9IjE2MCIgeTI9IjM2MCIgc3Ryb2tlPSIjMzMzIiBzdHJva2Utd2lkdGg9IjIiIG1hcmtlci1lbmQ9InVybCgjZ3JhcGgtYXJyb3cpIj48L2xpbmU+CiAgICAgICAgICA8dGV4dCB4PSIyMDUiIHk9IjMzMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIxMyIgZm9udC1zdHlsZT0iaXRhbGljIiBmaWxsPSIjNTU1Ij5kZXNjcmliZXM8L3RleHQ+CgogICAgICAgICAgPGc+CiAgICAgICAgICAgIDxsaW5lIHgxPSIzNzAiIHkxPSIyNTUiIHgyPSI0NzgiIHkyPSIyNTUiIHN0cm9rZT0iIzU1NSIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2dyYXBoLWFycm93LWJpZykiPjwvbGluZT4KICAgICAgICAgICAgPHRleHQgeD0iNDI0IiB5PSIyNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iMTMiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjNDQ0Ij5ESVRBLU9UPC90ZXh0PgogICAgICAgICAgICA8dGV4dCB4PSI0MjQiIHk9IjI3OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIxMiIgZm9udC1zdHlsZT0iaXRhbGljIiBmaWxsPSIjNjY2Ij4rIE1YIHRyYW5zZm9ybSBzdGVwPC90ZXh0PgogICAgICAgICAgPC9nPgoKICAgICAgICAgIDxnPgogICAgICAgICAgICA8cmVjdCB4PSI0OTUiIHk9IjcwIiB3aWR0aD0iNDUwIiBoZWlnaHQ9IjQwMCIgcng9IjgiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0iIzMzMyIgc3Ryb2tlLXdpZHRoPSIyIiAvPgogICAgICAgICAgICA8cmVjdCB4PSI0OTUiIHk9IjcwIiB3aWR0aD0iNDUwIiBoZWlnaHQ9IjMwIiByeD0iOCIgZmlsbD0iI2VlZSIgc3Ryb2tlPSIjMzMzIiBzdHJva2Utd2lkdGg9IjIiIC8+CiAgICAgICAgICAgIDxyZWN0IHg9IjQ5NSIgeT0iOTYiIHdpZHRoPSI0NTAiIGhlaWdodD0iMiIgZmlsbD0iIzMzMyIgLz4KICAgICAgICAgICAgPGNpcmNsZSBjeD0iNTEwIiBjeT0iODUiIHI9IjQiIGZpbGw9IiNmYzUiPjwvY2lyY2xlPgogICAgICAgICAgICA8Y2lyY2xlIGN4PSI1MjQiIGN5PSI4NSIgcj0iNCIgZmlsbD0iIzVjNSI+PC9jaXJjbGU+CiAgICAgICAgICAgIDxjaXJjbGUgY3g9IjUzOCIgY3k9Ijg1IiByPSI0IiBmaWxsPSIjZjU1Ij48L2NpcmNsZT4KICAgICAgICAgICAgPHRleHQgeD0iNTU1IiB5PSI5MCIgZm9udC1mYW1pbHk9Ik1lbmxvLCBDb25zb2xhcywgbW9ub3NwYWNlIiBmb250LXNpemU9IjEyIiBmaWxsPSIjNTU1Ij5odHRwczovL2RvY3MuZXhhbXBsZS5jb20vY29uY2VwdC9pbnN0YWxsLXg8L3RleHQ+CgogICAgICAgICAgICA8dGV4dCB4PSI1MTAiIHk9IjEyNSIgZm9udC1mYW1pbHk9Ik1lbmxvLCBDb25zb2xhcywgbW9ub3NwYWNlIiBmb250LXNpemU9IjEyIiBmb250LXN0eWxlPSJpdGFsaWMiIGZpbGw9IiM4ODgiPiZsdDtoZWFkJmd0OzwvdGV4dD4KICAgICAgICAgICAgPHRleHQgeD0iNTI1IiB5PSIxNDYiIGZvbnQtZmFtaWx5PSJNZW5sbywgQ29uc29sYXMsIG1vbm9zcGFjZSIgZm9udC1zaXplPSIxMSIgZmlsbD0iIzMzMyI+Jmx0O3NjcmlwdCB0eXBlPSZxdW90O2FwcGxpY2F0aW9uL2xkK2pzb24mcXVvdDsmZ3Q7PC90ZXh0PgogICAgICAgICAgICA8dGV4dCB4PSI1NDAiIHk9IjE2NiIgZm9udC1mYW1pbHk9Ik1lbmxvLCBDb25zb2xhcywgbW9ub3NwYWNlIiBmb250LXNpemU9IjExIiBmaWxsPSIjMjIyIj57PC90ZXh0PgogICAgICAgICAgICA8dGV4dCB4PSI1NTUiIHk9IjE4NCIgZm9udC1mYW1pbHk9Ik1lbmxvLCBDb25zb2xhcywgbW9ub3NwYWNlIiBmb250LXNpemU9IjExIiBmaWxsPSIjMjIyIj4mcXVvdDtAY29udGV4dCZxdW90OzogeyAuLi5zY2hlbWEub3JnLCBteC4uLiB9LDwvdGV4dD4KICAgICAgICAgICAgPHRleHQgeD0iNTU1IiB5PSIyMDIiIGZvbnQtZmFtaWx5PSJNZW5sbywgQ29uc29sYXMsIG1vbm9zcGFjZSIgZm9udC1zaXplPSIxMSIgZmlsbD0iIzIyMiI+JnF1b3Q7QGdyYXBoJnF1b3Q7OiBbPC90ZXh0PgogICAgICAgICAgICA8dGV4dCB4PSI1NzAiIHk9IjIyMCIgZm9udC1mYW1pbHk9Ik1lbmxvLCBDb25zb2xhcywgbW9ub3NwYWNlIiBmb250LXNpemU9IjExIiBmaWxsPSIjMjIyIj57PC90ZXh0PgogICAgICAgICAgICA8dGV4dCB4PSI1ODUiIHk9IjIzOCIgZm9udC1mYW1pbHk9Ik1lbmxvLCBDb25zb2xhcywgbW9ub3NwYWNlIiBmb250LXNpemU9IjExIiBmaWxsPSIjYzUzNzBhIj4mcXVvdDtAaWQmcXVvdDs6ICZxdW90Oy9jb25jZXB0L2luc3RhbGwteCZxdW90Oyw8L3RleHQ+CiAgICAgICAgICAgIDx0ZXh0IHg9IjU4NSIgeT0iMjU2IiBmb250LWZhbWlseT0iTWVubG8sIENvbnNvbGFzLCBtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMTEiIGZpbGw9IiNjNTM3MGEiPiZxdW90O0B0eXBlJnF1b3Q7OiAmcXVvdDtEZWZpbmVkVGVybSZxdW90Oyw8L3RleHQ+CiAgICAgICAgICAgIDx0ZXh0IHg9IjU4NSIgeT0iMjc0IiBmb250LWZhbWlseT0iTWVubG8sIENvbnNvbGFzLCBtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMTEiIGZpbGw9IiM2NjYiPiZxdW90O214OmF1ZGllbmNlJnF1b3Q7OiAmcXVvdDt0ZWNoJnF1b3Q7LDwvdGV4dD4KICAgICAgICAgICAgPHRleHQgeD0iNTg1IiB5PSIyOTIiIGZvbnQtZmFtaWx5PSJNZW5sbywgQ29uc29sYXMsIG1vbm9zcGFjZSIgZm9udC1zaXplPSIxMSIgZmlsbD0iIzY2NiI+JnF1b3Q7bXg6c3RhdGUmcXVvdDs6ICZxdW90O3B1Ymxpc2hlZCZxdW90Oyw8L3RleHQ+CiAgICAgICAgICAgIDx0ZXh0IHg9IjU4NSIgeT0iMzEwIiBmb250LWZhbWlseT0iTWVubG8sIENvbnNvbGFzLCBtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMTEiIGZpbGw9IiMyYTZlYzUiPiZxdW90O214OnJlcXVpcmVkQnkmcXVvdDs6IHsmcXVvdDtAaWQmcXVvdDs6ICZxdW90Oy90YXNrL2NvbmZpZ3VyZS14JnF1b3Q7fSw8L3RleHQ+CiAgICAgICAgICAgIDx0ZXh0IHg9IjU4NSIgeT0iMzI4IiBmb250LWZhbWlseT0iTWVubG8sIENvbnNvbGFzLCBtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMTEiIGZpbGw9IiMyYTZlYzUiPiZxdW90O214OmRlc2NyaWJlcyZxdW90OzogeyZxdW90O0BpZCZxdW90OzogJnF1b3Q7L3JlZmVyZW5jZS94LWZpZWxkLXJlZiZxdW90O308L3RleHQ+CiAgICAgICAgICAgIDx0ZXh0IHg9IjU3MCIgeT0iMzQ2IiBmb250LWZhbWlseT0iTWVubG8sIENvbnNvbGFzLCBtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMTEiIGZpbGw9IiMyMjIiPn08L3RleHQ+CiAgICAgICAgICAgIDx0ZXh0IHg9IjU1NSIgeT0iMzY0IiBmb250LWZhbWlseT0iTWVubG8sIENvbnNvbGFzLCBtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMTEiIGZpbGw9IiMyMjIiPl08L3RleHQ+CiAgICAgICAgICAgIDx0ZXh0IHg9IjU0MCIgeT0iMzgyIiBmb250LWZhbWlseT0iTWVubG8sIENvbnNvbGFzLCBtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMTEiIGZpbGw9IiMyMjIiPn08L3RleHQ+CiAgICAgICAgICAgIDx0ZXh0IHg9IjUyNSIgeT0iNDAyIiBmb250LWZhbWlseT0iTWVubG8sIENvbnNvbGFzLCBtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMTEiIGZpbGw9IiMzMzMiPiZsdDsvc2NyaXB0Jmd0OzwvdGV4dD4KICAgICAgICAgICAgPHRleHQgeD0iNTEwIiB5PSI0MjIiIGZvbnQtZmFtaWx5PSJNZW5sbywgQ29uc29sYXMsIG1vbm9zcGFjZSIgZm9udC1zaXplPSIxMiIgZm9udC1zdHlsZT0iaXRhbGljIiBmaWxsPSIjODg4Ij4mbHQ7L2hlYWQmZ3Q7PC90ZXh0PgoKICAgICAgICAgICAgPHRleHQgeD0iNzIwIiB5PSI0NTIiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iMTEiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZmlsbD0iIzg4OCI+4oCmIG9uZSBvZiBOIHJlbmRlcmVkIHRvcGljIHBhZ2VzLCBlYWNoIGNhcnJ5aW5nIGl0cyBvd24gQGdyYXBoIGZyYWdtZW50LjwvdGV4dD4KICAgICAgICAgIDwvZz4KICAgICAgICA8L3N2Zz4=" alt="Illustration" />
<figcaption>The reltable is already an edge list. DITA-OT, with an MX transform step added, emits each topic's outgoing typed edges as JSON-LD predicates inside a <code>&lt;script type="application/ld+json"&gt;</code> block in the page's <code>&lt;head&gt;</code>. An agent walks the sitemap, fetches each page, and unions the <code>@graph</code> fragments, no bespoke endpoint required.</figcaption>
</figure>

Locale-unambiguous values are handled differently. DITA authors write prose; the transform decides how numbers, currencies and dates render. MX requires the machine-readable form to travel alongside every locale-formatted display. The HTML5 `<data>` element pins a locale-free numeric value to a localised display string; `<time datetime>` carries the ISO 8601 date beside the prose form; Schema.org `PriceSpecification` carries the currency-safe numeric value in JSON-LD. A European decimal-comma number such as `€2.030,00`, two thousand and thirty euros, is misread as 2.030 by any machine expecting a decimal point. Publishing the unambiguous value alongside the localised display eliminates that class of error.

Governance models also differ. OASIS maintains DITA through a formal Technical Committee process. The Gathering operates as an open standards body for MX with a lighter-weight RFC process, explicitly focused on emerging machine-interaction patterns.

## What DITA confirms MX already has

When DITA's features are examined against MX, most are already present or implemented in a more capable form:

- Information typing, MX declares content types in YAML frontmatter.
- Specialisation and inheritance, MX content-type hierarchy declared in frontmatter.
- Audience profiling, `mx: audience`.
- Relationship management, JSON-LD `@graph` blocks emitted per rendered page, unioned by the crawler.
- Canonical-identity declarations carried in frontmatter.
- Metadata inheritance, map-level YAML propagation.

## The one net addition

The single DITA concept not yet formalized in MX at the time of this analysis:

The single-source governance rule is a principle I am proposing for The Gathering: duplicate content is prohibited. Any content appearing in more than one context must reference a canonical source, never copy it. Without this as a stated principle, redundant nodes accumulate, canonical identity becomes ambiguous, and agent traversal results become unreliable. The rule is not yet a formal RFC, it is an intent-to-propose, credited to DITA's long-standing discipline.

## When to use which

**DITA** is well-suited to large-scale technical documentation environments, software manuals, regulated industries such as medical, aerospace and financial, and organizations that need structured content reuse across print and digital channels with established toolchains. **MX** applies wherever content is authored for environments in which machine agents are active readers, AI-powered search, agentic workflows, LLM retrieval contexts, and any site or platform where structured machine interpretation matters at the point of content creation, not only at publication.

They are not mutually exclusive. A DITA-based content operation can adopt MX principles by enriching topics with machine-readable metadata, treating MX as a layer above the DITA architecture rather than a replacement for it.
