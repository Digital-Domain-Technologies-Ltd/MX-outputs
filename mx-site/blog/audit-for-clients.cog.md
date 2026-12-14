---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "An AX Audit, On Your Desk"
description: "The audit report we deliver to clients has one job: tell them what we found and what to do about it. We have shaped the deliverable around that job."
author: "Tom Cranstoun"
created: "2026-05-28"
modified: "2026-11-10"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/audit-for-clients.cog.md
  servedAt: https://mx.allabout.network/blog/audit-for-clients.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "The audit report we deliver to clients has one job: tell them what we found and what to do about it. We have shaped the deliverable around that job."
  x-mx-twinOf: https://mx.allabout.network/blog/audit-for-clients.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/audit-for-clients.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/audit-for-clients.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# An AX Audit, On Your Desk

When we deliver an audit, the document in your hand reads as one piece of work. Cover, contents, findings, recommendations. Nothing else competing for attention. The shape is deliberate and consistent: same evidence behind every report, same scoring vocabulary, same clean delivery surface.

## One scoring language

The Balanced Scorecard at the top of the report grades each dimension on a four-band scale: Excellent, Good, Could Be Better, Needs Improvement. Each band carries a letter grade alongside it (A through D) so the scan is fast. The column comparing your scores to the curated benchmark dataset speaks the same language. The peer comparison reads "A (median)" or "D (median)", never a raw number. One vocabulary across the row, one scan to find where your site stands against the cohort.

## Cover, contents, report, each on its own page

An audit report opens with a cover page carrying your title, the MX Compatible badge, and the conformance line that names the standards the file lives up to. The contents page follows on its own page. The body follows on its own page after that. Each in its own space, each easy to print or to share as a tear-off.

The MX Compatible badge on the cover is more than a logo. It carries a QR code that resolves to an interactive PDF inspector at [/tools/pdf-inspector.html](https://mx.allabout.network/tools/pdf-inspector.html); a regulator or buyer who scans the cover can verify the file's evidence chain end-to-end without leaving the browser. A reader who wants the short version of what each badge signal means can read the explainer at [/learn/mx-for-pdfs.html](https://mx.allabout.network/learn/mx-for-pdfs.html).

## Reviewer notes belong to the reviewer

Every audit goes through automated checks before a human reviewer signs it off for delivery. The checks catch the kind of thing a tired writer might miss. A claim that the site has "no schema markup" when actually it carries a small set. A sentence written in the present tense that should be past. A scope phrase that mixes per-page numbers with site-wide language.

Those checks generate working notes for the reviewer. The notes do not belong inside the report you receive. They live in a companion file that travels alongside it, named after the report itself (for example, `sealed-4e3eda239a.invalid-de-report-findings.md` next to `sealed-4e3eda239a.invalid-de-report.pdf`). Same prose, same evidence. The reviewer reads the companion before sign-off; you read the report. If you ever want to see the reviewer's working, the file is right there alongside the deliverable, and we are happy to walk you through it.

## Why this shape matters

The audit is a written argument for what is working on your site and what is not. The argument lands harder when the writing is clean. One scoring language is easier to read than two. A contents page on its own page is easier to navigate than one bleeding under the cover. A report that is yours, with reviewer working set aside, is easier to share with the colleague who needs to act on it.

The shape does not change what the audit measures. Your scores, the schema you carry, the discovery files we found, the accessibility instances we counted: those are what they are. What the shape does is keep the deliverable focused on the conversation it is meant to have with you, and keep everything else, including the reviewer's working and the regulator-facing evidence chain, in clearly named companion files alongside.
