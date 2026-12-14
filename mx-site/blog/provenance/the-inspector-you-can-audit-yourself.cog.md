---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "The Inspector You Can Audit Yourself"
description: "The public PDF inspector at mx.allabout.network checks one file at a time for free. The same detection core is now available as a command-line tool for accredited operators, and as a hard gate in our own publishing pipeline. Four surfaces, one source of truth, all readable in the open."
author: "Tom Cranstoun"
created: "2026-05-28"
modified: "2026-11-30"
category: "mx-content"
type: "blog-post"
tags: ["pdf-inspector", "mx-compatible", "accredited-operators", "certified-operator", "eaa", "ai-governance", "reginald", "machine-experience", "mx-foundations", "credibility-by-mechanism"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/provenance/the-inspector-you-can-audit-yourself.cog.md
  servedAt: https://mx.allabout.network/blog/provenance/the-inspector-you-can-audit-yourself.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "The public PDF inspector at mx.allabout.network checks one file at a time for free. The same detection core is now available as a command-line tool for accredited operators, and as a hard gate in our own publishing pipeline. Four surfaces, one source of truth, all readable in the open."
  x-mx-twinOf: https://mx.allabout.network/blog/provenance/the-inspector-you-can-audit-yourself.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/provenance/the-inspector-you-can-audit-yourself.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/provenance/the-inspector-you-can-audit-yourself.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The Inspector You Can Audit Yourself

## The free version

The PDF inspector at [mx.allabout.network/tools/pdf-inspector.html](https://mx.allabout.network/tools/pdf-inspector.html) takes one file at a time. Drop a PDF on the page and a browser-side parser reads its tagged structure tree, its XMP metadata packet, and its embedded AI-governance provenance record if one is present. It then classifies the file into one of three tiers: MX Compatible, Tagged only (no MX metadata), or Plain. The PDF never leaves your machine; the parser ships from the same site that hosts the page; the inspection is a conversation between the file and your browser.

That covers the single-file case. The operator case is different.

## What an operator actually needs

An accredited operator producing PDFs for clients doesn't want a one-at-a-time browser tool. They want the same check running inside their own pipeline, against every artefact, on every build, with a non-zero exit code when something falls below the bar. They want it integrated into their existing CI surface so a misconfigured render breaks the build, not a meeting two weeks later when a client notices the badge claim doesn't match the file.

The MX PDF Inspector CLI is that. The same detection core the public inspector uses, packaged as a command-line tool for accredited operators and their pipelines.

``` bash
# Single file
npx mx-pdf-inspect report.pdf

# Directory tree, recursive
npx mx-pdf-inspect ./deliverables/ --recursive

# CI mode: JSON output to a pipeline log
npx mx-pdf-inspect ./build/*.pdf --json > inspection.json

# Looser bar (accept tagged files, not just full MX Compatible)
npx mx-pdf-inspect report.pdf --min-tier tagged
```

Exit codes are CI-clean. Zero when every file meets the configured minimum tier, one when at least one falls below the bar, two on a fatal error. Drop it into a build step and it does the work the operator would otherwise do by hand on a sample.

## Four surfaces, one detection core

The inspector runs in four places, and they all read from one file.

The **public page** at [mx.allabout.network/tools/pdf-inspector.html](https://mx.allabout.network/tools/pdf-inspector.html) is where most visitors meet the inspector first. Browser-side parse, no upload, no third-party CDN call at inspection time. The same detection logic runs in this browser as in every other surface.

The **production gate** in our own PDF build calls the inspection test as a hard step after every canonical render in our own pipeline. If the inspector wouldn't classify the freshly-rendered PDF as MX Compatible, the build fails non-zero and nothing ships. Our outbound work is gated by the same check we tell operators to run.

The **test suite** runs the inspector against a gold-standard fixture on every `npm test`. A regression in the detection core fails the test, fails the production gate, and fails the public inspector for every visitor, in the same way and on the same line.

The **operator CLI** is the same code with a command-line UI, available to accredited operators for their own pipelines.

All four import one detection core, the same file the public page loads. One file. Browser and Node both load it the same way. A change to the core fails every surface in lockstep, and a fix repairs all four the same way. Nothing drifts between the rule we publish and the one we enforce.

## Why a CLI and not a hosted service

Two reasons, both deliberate.

The PDFs an operator wants to verify are usually confidential. Draft contracts. Unpublished audit reports. Regulatory submissions. Board papers. A hosted service requires uploading the file to a third party; a CLI runs locally, sees no network, and leaves no trace outside the operator's own environment. That matches the property the public inspector advertises ("the file never leaves your machine") and extends it to the CLI surface.

The verification step also belongs in the operator's pipeline, not in ours. A CI-grade check that runs every time a PDF is built is worth more than a manual one that runs occasionally. Accredited operators integrate the CLI as a hard gate in their build. Enforcement runs on the operator's own infrastructure. We didn't write a service that gives operators an answer; we wrote a tool that lets them produce it themselves.

## Why accreditation is the qualifier

The CLI is gated to accredited operators because the value it produces is contextual.

Anyone can run a verifier. What they can't do is sign and stand behind the resulting claim in a way that holds up under inspection. The CLI doesn't issue claims; it inspects. But the phrase "every PDF we ship passed this check" carries weight in proportion to whether the operator running the tool is someone whose accreditation means something. The same way an ISO 17025 lab's instruments are coupled to the lab's accreditation, the inspector's findings carry the weight of the operator standing behind them.

For accredited operators, the CLI is one of the working tools the accreditation buys. For everyone else, the [public inspector](https://mx.allabout.network/tools/pdf-inspector.html) covers the single-file case for free. The pricing structure for the seed phase bundles CLI access with active accreditation in every tier. Renew the accreditation and the CLI access renews with it. Details on the [Accredited Operator page](https://mx.allabout.network/services/certified-operator.html).

## Three audiences

Three groups have asked for this, in declining order of immediate demand.

**Tier 2 and Tier 3 accredited operators.** Consultancies, agencies, and audit firms issuing third-party MX Evidence Claims on behalf of clients. The CLI runs in their CI on every PDF they produce, so the claim text and the published artefact agree by construction. The client can re-verify the same artefact in the public inspector and reach the same conclusion, because the same detection core runs both surfaces.

**Tier 1 in-house compliance teams.** Publishers, regulated-sector communications teams, government departments running their own publication pipeline. The CLI gates internal releases. The public inspector is the external proof.

**Procurement and oversight reviewers.** Buyers checking that supplier deliverables meet contracted accessibility and AI-governance standards. The CLI gives them a CI-integrable way to verify supplier claims at intake, before payment, without depending on the supplier's own infrastructure or a hosted third-party service. Same rule, same code, executed on the buyer's side of the boundary.

## Credibility by mechanism, not by claim

Three things have to line up before a PDF is what its producer says it is. The page must say so. The pipeline must enforce it. The check must be runnable by anyone with the file. All three exist in the open here.

**Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

The inspector page makes the claim. The production gate enforces it. The test suite proves it. The CLI lets operators do the same in their own pipelines, against their own files, on their own infrastructure. For the AI-governance regimes increasingly requiring evidence-chain documentation (the EU AI Act and the AI risk-management instruments emerging in adjacent jurisdictions), this is what "evidence-vehicle" looks like in working form. Not "trust us, we did this carefully" but "here is the file, here is the rule, here is the check, run any of them yourself, decide for yourself."

The mechanism is the credibility. That's why we run every PDF through this tool and why it runs in your browser on request. It's also why the same tool is now available to operators whose work depends on an answer anyone holding the file can check.

## Get the CLI

The CLI is bundled with active accreditation in every tier of the [Accredited Operator programme](https://mx.allabout.network/services/certified-operator.html). Join the waitlist for the next admission cohort, or get in touch if you're running a procurement review and want a non-accredited evaluation copy. The pricing schedule on the Accredited Operator page is indicative for the seed phase; the published commercial terms apply at admission time.

For the conceptual background on what the inspector checks, the explainer at [MX for PDFs](https://mx.allabout.network/learn/mx-for-pdfs.html) is the walk-through. For the single-file case, the [public inspector](https://mx.allabout.network/tools/pdf-inspector.html) needs no further setup.
