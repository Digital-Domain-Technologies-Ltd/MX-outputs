---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Lesson ERP: Flash cards"
description: "Flash cards for Expert Review Practice: packages, app boundary, human-in-command, checklist A-H, E1, Approve vs Deliver."
author: "Tom Cranstoun"
created: "2026-11-05"
modified: "2026-12-06"
version: "0.1"
category: "learning"
type: "lesson"
tags: ["Expert Review", "AX Audit", "Tityra", "Human-in-Command", "accredited", "interactive lesson"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/learn/lessons/lesson-erp-flash-cards.cog.md
  servedAt: https://mx.allabout.network/learn/lessons/lesson-erp-flash-cards.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/learn/lessons/lesson-erp-flash-cards.html
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "Flash cards for Expert Review Practice: packages, app boundary, human-in-command, checklist A-H, E1, Approve vs Deliver."
  x-mx-twinOf: https://mx.allabout.network/learn/lessons/lesson-erp-flash-cards.html
  dependencies: []
  status: "draft"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/learn/lessons/lesson-erp-flash-cards.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
cps:
  record: urn:uuid:04d0656e-74a9-5932-940f-997dace4990e
  signedDocument: https://mx.allabout.network/learn/lessons/lesson-erp-flash-cards.html
  contentHash: sha256:72a3b29e07c23a7e30ad657dde6ac3782c8256c6304ee38a1973aa8b47e77f0f
---

> This is the COG version of https://mx.allabout.network/learn/lessons/lesson-erp-flash-cards.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

Expert Review Practice · Flash cards

# Flash cards

Flip pairs for key concepts. Full answers visible with scripting off. Drill after modules 0 to 6.

## How to use these cards

Each pair is a flash card: prompt, then answer when you open it. With scripting on, flip each pair. With scripting off, both sides are visible in document order. No prices. No pitch.

## Expert Review vs agent experience (AX) Audit

Prompt: What package is Expert Review?

Answer: `human` (people-led upsell above Free and paid AX Audit)

Prompt: Customer-facing audit name?

Answer: AX Audit (never "Machine Experience (MX) Audit")

Prompt: Is Expert Review "compliance"?

Answer: No. Sold as a service; never call AX audits compliance

Prompt: Accredited or certified?

Answer: Say accredited, never certified

Open all four to continue.

## App, revision, human-in-command

Prompt: Does app.tityra.com assess the site?

Answer: No. Audit Suite assesses; app stores and routes

Prompt: Is a human revision required for package `human`?

Answer: Yes. Initial engine report cannot be approved or delivered alone

Prompt: Name one human-in-command check before review

Answer: Explain what you authorised; trail names you; machine in scope; you can still tell weak from strong

Prompt: Method in one line

Answer: Revise engine AX findings against the live site; not a fresh full-site audit

Open all four to continue.

## Checklist A to H

Prompt: Section A?

Answer: Safety, bias removal and human-in-command

Prompt: Section B?

Answer: Confirm this is Expert Review (not Free / paid alone)

Prompt: Sections C and D?

Answer: C Prepare; D Use the app

Prompt: Section E?

Answer: Human judgement; revise findings vs live site (E0 duties, E1 criteria)

Prompt: Sections F, G, H?

Answer: F Record and submit; G Checklist pass; H Handoff (Approve then Deliver)

Open all five to continue.

## E1 and handoff

Prompt: E1.3 tool list?

Answer: No named mandatory tool; sense-check the live page; no conformance verdict

Prompt: Submit vs Approve vs Deliver?

Answer: Reviewer may submit; Approve and Deliver are separate staff steps; second person when available

Prompt: Does Deliver mean the site was fixed?

Answer: No. Remediation is separate; accredited suppliers fix

Open all three to continue.

Which statement is true?

- UI button labels are locked in this course
- [x] Teach by stage names until the app cog is refreshed
- Simple review is covered in Module 4

Answer: UI labels stay open. Teach expert\_review, ready, Approve, Deliver by stage names.

Retry: Tom left UI labels open. Try again.

**Back to hub:** [Expert Review Practice](https://mx.allabout.network/training/expert-review-practice/). **Modules:** [0](https://mx.allabout.network/learn/lessons/lesson-erp-0-safety-bias-hic.html) · [6](https://mx.allabout.network/learn/lessons/lesson-erp-6-checklist-pass-handoff.html).

**Course hub:** [Expert Review Practice](https://mx.allabout.network/training/expert-review-practice/). Draft for dogfood through Jan 2027. Accredited, never certified. Never compliance for agent experience (AX) audits.
