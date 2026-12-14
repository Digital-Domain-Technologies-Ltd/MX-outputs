---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "An AX Audit, Read by an Engineer"
description: "What an AX audit delivers, read from an engineer's side: the files that arrive, one scoring scale, findings that say how to verify the fix, and a PDF that declares what it is in ways you can check with your own tools."
author: "Tom Cranstoun"
created: "2026-05-28"
modified: "2026-11-10"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/audit-for-engineers.cog.md
  servedAt: https://mx.allabout.network/blog/audit-for-engineers.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "What an AX audit delivers, read from an engineer's side: the files that arrive, one scoring scale, findings that say how to verify the fix, and a PDF that declares what it is in ways you can check with your own tools."
  x-mx-twinOf: https://mx.allabout.network/blog/audit-for-engineers.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/audit-for-engineers.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/audit-for-engineers.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# An AX Audit, Read by an Engineer

An AX (agent experience) audit arrives as a small set of files, and each one is built to be checked by the person who receives it. Here is that set from an engineer's side: what each file is for, what the PDF says about itself, and how to confirm it with tools you already have.

## What arrives

A free audit delivers two documents, each as a tagged PDF with an HTML edition beside it. The Main report holds the verdict, the top findings, the action plan, the scope and its limits, the findings in detail and the change since the last audit. The Appendices hold the supporting evidence. A machine-readable JSON export of the results comes with both. A contract, or the evidence add-on, adds the findings export and the provenance pair.

## One scale, and findings you can verify

The report uses one scale throughout: Good, Fair or Poor, with a grade alongside, from each row up to the overall figure. A row and its comparison can't speak different languages, and a machine reading the export gets one enum.

Each finding has five parts: what was observed, the evidence, why it matters, what to change, and how to verify it. You'll use the last part most. It names a check you can run yourself, so a fix is confirmed the day you ship it rather than at the next audit.

## The report is checked before it ships

Before release, every fact the report states is checked against the results the audit recorded, and a disagreement stops the PDF. So the figure quoted in a paragraph matches the one in the table beside it.

## The PDF declares what it is

The PDF conforms to PDF/A-3a for archiving and PDF/UA-1 (ISO 14289-1) for accessibility. It carries each identification only after the finished file has passed validation. Its XMP packet records the title in `dc:title`, and its Producer field names who issued the report. On a contract or with the add-on, the same packet embeds the full evidence chain under `XMP-mx:ProvenanceAiPayload`, and the two provenance files ride inside the PDF as associated files.

## Checking it yourself

- Any PDF/UA validator, or a screen reader, tells you whether the tagging holds.
- `exiftool -XMP:all <file>.pdf` lists the packet. On a delivery with provenance, `exiftool -b -XMP-mx:ProvenanceAiPayload <file>.pdf | jq .` returns the chain. The `-b` flag matters: without it exiftool prepends a label and the JSON doesn't parse.
- The interactive inspector at [/tools/pdf-inspector.html](https://mx.allabout.network/tools/pdf-inspector.html) accepts any MX PDF and walks the chain in the browser. The explainer at [/learn/mx-for-pdfs.html](https://mx.allabout.network/learn/mx-for-pdfs.html) maps each signal to the standard it cites.
- The JSON export parses with any JSON tool, so you can compare its figures with the report's tables line for line.

## How the pieces fit

The report makes the argument. The export gives a machine the figures. The PDF's metadata says what the document is, and with a contract or the add-on it also holds the evidence chain behind it.

Each part does one job, and you can check every one of them without asking us.
