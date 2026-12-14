---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Open MX drafts: under review at The Gathering"
description: "The Machine Experience draft currently in front of The Gathering for review, and the earlier draft set withdrawn on 2026-11-30 and kept at an archive tag."
author: "Tom Cranstoun"
created: "2026-05-04"
modified: "2026-11-30"
type: "article"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/the-gathering/draft-notes.cog.md
  servedAt: https://mx.allabout.network/the-gathering/draft-notes.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  contextProvides:
    - "The Machine Experience draft currently in front of The Gathering for review, and the earlier draft set withdrawn on 2026-11-30 and kept at an archive tag."
  x-mx-twinOf: https://mx.allabout.network/the-gathering/draft-notes.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/the-gathering/draft-notes.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/the-gathering/draft-notes.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Open <span class="accent">drafts.</span>

<div class="section section section-deep" agent-visible="true">

<div class="section-inner blog-page" role="presentation">

Each draft is standalone: it defines its own conformance levels and field semantics inline, and refers only to actual external published standards (RFC, ISO, W3C, NIST, Schema.org, Dublin Core, SPDX, and similar) for normative content. No draft on this page is a ratified standard. A draft evolves through public review and, by community consent, is ratified by The Gathering.

Each draft is published from a public GitHub repository of its own, created from <a href="https://github.com/TG-Community/stream-draft-template" rel="noopener">the TG-Community template</a> and named after it. Releases are tagged with the draft name and a two-digit number, and review happens in that repository's issues and pull requests.

## Under review now

### An MX Profile of the Content Provenance Specification for Content Management Systems

A profile of the Content Provenance Specification for content management systems. A page published under the profile keeps the Provenance Record unchanged. Its HTML head holds a fixed set of MX metadata names, and the front matter of its Markdown alternate points back to the Record, so two independent implementations emit the same bytes for the same facts.

Status: Draft, release -00 published. Repository: <a href="https://github.com/ddttom/draft-cranstoun-mx-cms-provenance" rel="noopener">draft-cranstoun-mx-cms-provenance</a>. Review: <a href="https://github.com/ddttom/draft-cranstoun-mx-cms-provenance/issues/1" rel="noopener">the open thread</a>.

## Withdrawn drafts

The drafts below were withdrawn from the public repository at github.com/ddttom/mx-shared-gathering on 2026-11-30. They are kept unchanged at that repository's <a href="https://github.com/ddttom/mx-shared-gathering/tree/pre-first-proposal-archive" rel="noopener">pre-first-proposal-archive tag</a>, and each link below points there. They are not under review. For the archived set in one fetch, see [llms-understanding.txt](https://mx.allabout.network/llms-understanding.txt).

## Withdrawn primary note

### MX Field Definition Pattern note

The authoring pattern every sister note follows when defining a frontmatter field, with a recommended reading order across the draft set. Read this first; everything else assumes it.

Status: Withdrawn on 2026-11-30 (was Draft v1.0). Archived source: <a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-field-pattern.md" rel="noopener">draft-field-pattern.md</a>.

## Withdrawn notes extending the pattern

### MX Core Metadata note

The vocabulary floor: Zone 1 and Zone 2 document metadata and pass-through fields. Any text-bearing artefact can adopt it: a markdown file, an HTML page, a YAML sidecar.

Status: Withdrawn on 2026-11-30 (was Draft v1.0). Archived source: <a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-core-metadata.md" rel="noopener">draft-core-metadata.md</a>.

### MX Cogs note

The `.cog.md` file format as an optional layer on top of MX, for documents that want to be navigable, composable, and runnable by agents. Most MX-aware documents will not be cogs.

Status: Withdrawn on 2026-11-30 (was Draft v1.0). Archived source: <a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-cogs.md" rel="noopener">draft-cogs.md</a>.

### MX Extensions note

Namespace policy and context-specific naming, distinguishing standard prefixes from public and private vendor prefixes so vendors can extend MX without polluting the core vocabulary.

Status: Withdrawn on 2026-11-30 (was Draft v1.0). Archived source: <a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-extensions.md" rel="noopener">draft-extensions.md</a>.

### MX Provenance note

Attribution, trust, maintenance, and decision-record references: the metadata that makes a document's origin and stewardship verifiable.

Status: Withdrawn on 2026-11-30 (was Draft v1.0). Archived source: <a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-provenance.md" rel="noopener">draft-provenance.md</a>.

### MX Carrier Formats note

Carrier mechanisms for MX metadata across formats (markdown, HTML, JSDoc, CSS, shell, XMP, sidecar, SQL), plus a small code-specific provenance vocabulary. What code *does* (signatures, APIs, tests) defers to JSDoc, docstrings, OpenAPI, and similar.

Status: Withdrawn on 2026-11-30 (was Draft v1.0). Archived source: <a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-carrier-formats.md" rel="noopener">draft-carrier-formats.md</a>.

### MX Workflow Contracts note

A small set of optional top-level fields for cogs that declare an executable approval, review, or procedural workflow: thresholds, approvers, procedures, and target environment.

Status: Withdrawn on 2026-11-30 (was Draft v1.0). Archived source: <a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-workflow-contracts.md" rel="noopener">draft-workflow-contracts.md</a>.

### MX Agent Directory Discovery note

The three-layer discoverability standard for `llms.txt` and any agent-directory file: HTML transport, sitemap inclusion, and an in-page `<link>` reference.

Status: Withdrawn on 2026-11-30 (was Draft v1.0). Archived source: <a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-agent-directory-discovery.md" rel="noopener">draft-agent-directory-discovery.md</a>.

### MX Document Accessibility note

The three-layer accessibility standard for non-HTML document carriers: tagged structure, declared conformance, independent verification. PDF normative; DOCX and EPUB informative. Defers to ISO 14289 PDF/UA, ISO 32000, WCAG 2.1, BCP 47, Schema.org accessibility properties, and Directive (EU) 2019/882.

Status: Withdrawn on 2026-11-30 (was Draft v1.0). Archived source: <a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-document-accessibility.md" rel="noopener">draft-document-accessibility.md</a>.

### MX Contract Fingerprinting and Signing note

Signing is optional. This note specifies the contract a cog must satisfy *when* it elects to be signed. The fingerprint format is open.

Status: Withdrawn on 2026-11-30 (was Draft v1.0). Archived source: <a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-contract-fingerprinting.md" rel="noopener">draft-contract-fingerprinting.md</a>.

## How the drafts fit together

In the withdrawn set, the Field Definition Pattern was primary: every sister note follows its template when defining a frontmatter field, and adopts its discipline (machines need more fields, tightly constrained, to understand intent). Core Metadata is the vocabulary floor; Cogs adds an optional layer for documents that want to be navigable and runnable by agents; Extensions governs namespace policy. Provenance covers origin and stewardship. Carrier Formats specifies how MX is carried in each file format. Workflow Contracts gives cogs that declare workflows the fields they need. Agent Directory Discovery and Document Accessibility extend the pattern into discoverability and document conformance. Contract Fingerprinting specifies the format a cog uses when it elects to be signed.

## How to comment on a draft

Read the draft, then file an issue or pull request in its own repository, or join the discussion already open there. For the current proposal, that is <a href="https://github.com/ddttom/draft-cranstoun-mx-cms-provenance/issues/1" rel="noopener">the open thread</a>. Practitioner experience trying to use a draft in production is the most useful kind of feedback. The full participation guide is on the [Join in](join.html) page; the cycle a draft goes through to reach ratification is described on [How it works](https://mx.allabout.network/the-gathering/how-it-works.html).

</div>

</div>

<div class="section section section-cta" aria-label="Next steps">

<div class="section-inner" role="presentation">

Read the manifesto on [mx-manifesto.html](https://mx.allabout.network/blog/mx-manifesto.html), learn [how the cycle works](https://mx.allabout.network/the-gathering/how-it-works.html), or [take part](join.html).

</div>

</div>
