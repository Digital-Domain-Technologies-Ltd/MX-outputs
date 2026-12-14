---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Build Content Systems That Machines Can Trust"
description: "Most organisations optimise for visibility. The publishing systems underneath still produce content machines cannot reliably read, interpret, or act on. The work I do fixes that."
author: "Tom Cranstoun"
created: "2026-05-01"
modified: "2026-11-23"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/what-i-do-helping-organisations-move-from-found-to-used.cog.md
  servedAt: https://mx.allabout.network/blog/what-i-do-helping-organisations-move-from-found-to-used.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  x-mx-tityraMentioned: true
  contextProvides:
    - "Most organisations optimise for visibility. The publishing systems underneath still produce content machines cannot reliably read, interpret, or act on. The work I do fixes that."
  x-mx-twinOf: https://mx.allabout.network/blog/what-i-do-helping-organisations-move-from-found-to-used.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/what-i-do-helping-organisations-move-from-found-to-used.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/what-i-do-helping-organisations-move-from-found-to-used.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Build Content Systems That Machines Can Trust

## The gap I work in

Most businesses tune for visibility: SEO for search, and GEO, a tactic for chasing citations inside AI-generated answers. Neither fixes the part underneath: the publishing systems still produce content that machines can't read, interpret, or act on reliably.

The result is expensive reconstruction at every read, inconsistent answers across platforms, and content that breaks every time the next platform shift lands.

I fix that. I help businesses modernise their content operations and their publishing pipelines so every output, whether HTML, PDF, DOCX, EPUB, CSV, audio, or video, is machine-ready by design rather than by accident.

## MX, the operating system for modern publishing

Machine Experience is the specification layer that makes published content:

- **Consistent** across every format.
- **Self-describing** through metadata that travels with the document.
- **Deterministic** for agents and automation, with nothing left for them to guess.
- **Portable** across platforms and time.
- **Governed** through lifecycle, provenance, and versioning.

Where GEO tweaks prompts and surfaces, MX upgrades the content supply chain itself.

## Why organisations need MX-driven publishing

### 1. Publishing pipelines need structure, not guesswork

Most CMSs and export pipelines produce content that looks fine to humans but is structurally ambiguous to machines. Agents have to reconstruct meaning at read time, a slow, error-prone, compute-heavy process. MX replaces reconstruction with declaration.

### 2. Metadata is the foundation of machine trust

Every agent begins with the same job: discover context. If identity, provenance, lifecycle, affordances, and semantics are declared, machines can act with confidence. If not, they guess, and guessing doesn't scale.

### 3. No visibility tactic fixes unsound content architecture

GEO tunes for visibility, and no tactic can fix broken content structures. MX makes the content itself usable, so it holds up across platforms instead of evaporating with the next vendor change.

## What I deliver

### AX audits

A full review of your content operations, publishing pipelines, metadata practices, and output formats. I identify where machines fail to read, trust, or reuse your content, and hand back a prioritised remediation plan an editorial or engineering team can run. See the [AX (Agent Experience) Audit](https://tityra.com). Worked argument for the return on this work: [why an AX audit pays for itself](https://mx.allabout.network/blog/why-an-mx-audit-pays-for-itself.html).

### Metadata and governance architecture

A unified metadata layer across all carriers: canonical URLs, version chains, licenses, lifecycle, training-data policies, and agent-readiness fields. Verifiable through <a href="https://reginald.allabout.network/" rel="noopener">REGINALD</a> notarisation (currently in beta) so downstream consumers, including AI agents, can confirm the content is genuine, unaltered, and authored by who it claims to be. Agents reading attested content hallucinate less, they have verified facts to cite rather than inferences to make. The EU AI Act and digital-records legislation are converging on the same requirement: that a business can demonstrate the provenance of any content an AI system used. REGINALD makes that demonstration available at any point in the chain.

**Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

### Publishing system modernisation

Rebuilt export pipelines, semantic HTML, structured DOCX templates, EPUB navigation, CSVW schemas, and machine-readable manifests (\`.mx.yaml.md\`) at every folder boundary. The cog format underneath is MX, an MIT-licensed standard for documents that machines can read directly. CogNovaMX stewards it and dogfoods it on the repository and site behind MX: The Protocols, and ownership and governance pass to the Gathering after donation. <a href="https://tg.community" rel="noopener">The Gathering</a> reviews proposals to it in the open.

### MX-compliant content operations

Workflows, CI gates, and governance rules that check every published asset is machine-ready before it leaves the pipeline. Accessibility (WCAG, PDF/UA, the European Accessibility Act), machine-readability, and editorial governance run as one coherent process rather than three.

## The outcome

Your organisation gains:

- Reliable machine-readability across every format.
- Lower inference cost for the agents and automation reading you.
- Consistent answers across platforms, not platform-by-platform drift.
- Publishing systems that survive the next shift in the AI vendor stack.
- A single source of truth for identity, provenance, and lifecycle.

The shift is from firefighting content issues to operating at the infrastructure layer of the modern web. If a deeper read of the philosophy is useful, the MX book series has the long-form specification: [MX: The Intro, MX: The Handbook, and MX: The Protocols](https://mx.allabout.network/books/).

## In one line

I help businesses modernise their content operations so every published asset is trustworthy, structured, and usable by every machine that will ever read it.
