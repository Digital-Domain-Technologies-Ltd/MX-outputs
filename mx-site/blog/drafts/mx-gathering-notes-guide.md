---
"@context": https://mx.allabout.network/canon/context.json
title: "MX Gathering Notes: A Guide for the Internal Team (11 drafts)"
description: "An internal guide to the eleven MX draft notes authored for The Gathering community review. What each note covers, how to read them, and links to the source on GitHub."
author: "Tom Cranstoun"
created: "2026-04-29"
modified: "2026-11-30"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/mx-gathering-notes-guide.md
  servedAt: https://mx.allabout.network/blog/drafts/mx-gathering-notes-guide.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "An internal guide to the eleven MX draft notes authored for The Gathering community review. What each note covers, how to read them, and links to the source on GitHub."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/mx-gathering-notes-guide.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/mx-gathering-notes-guide.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# A Guide to the MX Gathering Notes for the Internal Team

This post is for the internal team only. It isn't public and won't be indexed. It exists to give you the context you need before I submit these notes to The Gathering for community review.

There are now eleven notes. The eleventh, the MX Scope Note, was added on 6 May 2026 and defines the boundary between MX and GEO/AEO. Read it if you're speaking to anyone in marketing.

I want you to read the notes, ask questions, and tell me if anything is unclear or wrong before they go out. That's the whole point of this document.

## What The Gathering is

The Gathering is an open community formed around the idea that the web needs agreed vocabulary for machine-readable metadata. Think of it as a lightweight RFC process, similar in spirit to how IETF works, but focused on the gap between what established standards (Schema.org, Dublin Core, WCAG, OpenAPI) cover and what's left unspecified for AI agents and automated workflows.

The review process works like this: an author publishes a draft, the community reads it, leaves comments or raises issues on GitHub, and the note is revised until it reaches rough consensus. Once ratified, a note becomes part of the shared vocabulary anyone can implement.

None of my notes are ratified yet. They're drafts. That's the point: I'm seeking review, not announcing a finished standard.

All eleven notes were withdrawn from github.com/ddttom/mx-shared-gathering on 30 November 2026. They're kept unchanged, under the MIT license, at its <a href="https://github.com/ddttom/mx-shared-gathering/tree/pre-first-proposal-archive" rel="noopener">pre-first-proposal-archive tag</a>, and the links below point there. Anyone can still read them or fork them. A note offered for review now gets a public repository of its own, made from <a href="https://github.com/TG-Community/stream-draft-template" rel="noopener">the TG-Community template</a>, with discussion in its issues and pull requests.

## Reading order

The notes aren't independent. They build on each other. Read them in this order:

1. Start with **Field Definition Pattern** - it sets the structural rules that every other note follows when defining a field. If you skip this one, the others will feel arbitrary.
2. Read **Core Metadata** next, this is the vocabulary floor. Everything else is optional layering on top of it.
3. After those two, read the remaining notes in any order that interests you. If you work with code, Carrier Formats and Cogs are probably most relevant. If you work with content governance, Provenance and Workflow Contracts. If you deal with accessibility or compliance, Document Accessibility. If you're speaking to stakeholders or positioning MX against GEO/AEO, read the Scope Note (note 11) first.

## The notes

### 1. Field Definition Pattern

The structural template that every field definition in the MX framework must follow. It specifies exactly what a field entry needs: a heading, a property table (name, type, cardinality, conformance level), definition prose, and an example. Read this first.

<a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-field-pattern.md" rel="noopener">Read draft-field-pattern.md on GitHub</a>

### 2. Core Metadata

Defines the vocabulary floor for any text-bearing document, markdown, HTML, YAML sidecar, or similar. Zone 1 covers identity fields at the top level (title, author, date, language). Zone 2 covers operational fields in the `mx:` namespace (status, content type, audience, tags). Three conformance levels: MX Core, MX Standard, MX Complete.

<a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-core-metadata.md" rel="noopener">Read draft-core-metadata.md on GitHub</a>

### 3. Cogs

An optional layer on top of Core Metadata. A cog is a `.cog.md` file with structured YAML frontmatter that makes a document navigable, composable, and runnable by agents. Defines relationship fields (`partOf`, `buildsOn`, `requires`, `refersTo`) and the magic-header HTML comment format. Documents don't need to be cogs to carry MX metadata, cogs are for the subset of documents that need to be agent-executable.

<a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-cogs.md" rel="noopener">Read draft-cogs.md on GitHub</a>

### 4. Extensions

Defines the namespace policy for the framework. Three tiers: standard fields (no prefix, the common MX vocabulary, whose ownership and governance pass to the Gathering after donation); public extensions (`x-mx-`, owned by CogNovaMX); private extensions (`x-mx-p-`, for internal use within one company). The prefix tells you who governs the field.

<a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-extensions.md" rel="noopener">Read draft-extensions.md on GitHub</a>

### 5. Provenance

Attribution, trust, and verification vocabulary. Five groups: attribution fields (who created it, where it came from), quality and trust fields, maintenance fields, decision record references, and migration fields. If you need to track where a document came from and whether it can be trusted, this note covers it.

<a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-provenance.md" rel="noopener">Read draft-provenance.md on GitHub</a>

### 6. Carrier Formats

How MX metadata travels across file formats. Each format has a different mechanism: YAML frontmatter for markdown, `<meta>` tags for HTML, JSDoc comments for JavaScript, block comments for CSS, shell script header comments, XMP sidecar files, and others. The note also defines code-specific provenance vocabulary. Deliberately out of scope: function signatures, API surfaces, and test metadata, those belong to JSDoc, docstrings, and OpenAPI.

<a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-carrier-formats.md" rel="noopener">Read draft-carrier-formats.md on GitHub</a>

### 7. Workflow Contracts

Optional fields for cogs that declare an executable workflow, an approval process, a review chain, or a procedural sequence. Defines fields for thresholds, approvers, target environment, and procedures. All fields are conformance level MAY; this note only applies to documents that explicitly declare themselves as workflow contracts.

<a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-workflow-contracts.md" rel="noopener">Read draft-workflow-contracts.md on GitHub</a>

### 8. Contract Fingerprinting and Signing

Specifies how a cog can be signed to attest provenance and integrity. Defines two fields: `contractFields` (the top-level keys covered by the signature) and `metadataFields` (excluded keys). The fingerprint is a deterministic canonical JSON projection hashed with SHA-256. Signing is optional, it attests that a document hasn't been altered, not that its contents are true.

<a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-contract-fingerprinting.md" rel="noopener">Read draft-contract-fingerprinting.md on GitHub</a>

### 9. Agent Directory Discovery

How hosts should expose agent-directory files (such as `llms.txt`) so AI training pipelines, search indexers, and agent crawlers can find them reliably. Three-layer conformance: Level 1 is plain text transport (the file is served as text/plain to every client; Common Crawl reads HTML, so content meant for it lives in ordinary HTML pages), Level 2 is sitemap inclusion (it's listed there), Level 3 is resilience (fallback mechanisms if the primary URL fails). This note is directly relevant to our current `llms.txt` implementation.

<a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-agent-directory-discovery.md" rel="noopener">Read draft-agent-directory-discovery.md on GitHub</a>

### 10. Document Accessibility

How publishers declare and demonstrate accessibility of non-HTML document carriers, primarily PDF, with DOCX and EPUB informative, so AI systems, search engines, and assistive technology can reach them on equal terms. Motivated by the EU Accessibility Act and regulatory gaps not covered by existing HTML-focused standards. References ISO 14289 (PDF/UA), ISO 32000, WCAG 2.1, and EN 301 549.

<a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-document-accessibility.md" rel="noopener">Read draft-document-accessibility.md on GitHub</a>

### 11. MX Scope Note (MX vs GEO)

Defines the scope of MX in relation to Generative Engine Optimization (GEO) and AI Engine Optimization (AEO). The central claim: MX asks if any machine can find any document in a corpus, verify it's genuine, and know it's current, regardless of which agent, format, or access pathway. GEO asks how to raise the odds that one class of LLM-powered system cites a particular web page. The two questions have different answers.

The note also covers three more points. GEO's causal claims about LLM citation don't hold up, because transformers process tokens, not structured tags. Under the standalone machine readability principle, a document must be interpretable in isolation, without access to its originating website. And REGINALD is an active queryable registry rather than a passive markup layer.

Read this note. It's the sharpest version of the "MX is not GEO" argument we have.

<a href="https://github.com/ddttom/mx-shared-gathering/blob/pre-first-proposal-archive/draft-mx-not-geo.md" rel="noopener">Read draft-mx-not-geo.md on GitHub</a>

## What to do

Read the notes in the order above. As you read, note anything that:

- Does not make sense or needs a clearer explanation
- Contradicts something we already do in practice
- Is missing, a use case or field that should be there but is not
- You think will be questioned by the community when it goes for review

Send your feedback directly to Tom. If a note is filed for review again, you can also raise issues in its own repository if you prefer to work that way.

The notes are no longer going forward as one set. A note that's filed again goes into a repository of its own, so the earlier you read it and flag questions, the sooner I can revise it.
