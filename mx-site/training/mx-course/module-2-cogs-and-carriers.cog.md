---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Module 2: COGs and Carriers | MX Foundations Course"
description: "What a Community Owned Governance Standard (COG) is, why there are more than two kinds of cog, why the format and its trust layer are linked, and which file formats carry MX metadata."
author: "Tom Cranstoun"
created: "2026-12-06"
modified: "2026-12-07"
type: "article"
tags: ["training", "course", "mx", "cogs", "carriers", "cog-types"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/training/mx-course/module-2-cogs-and-carriers.cog.md
  servedAt: https://mx.allabout.network/training/mx-course/module-2-cogs-and-carriers.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  contextProvides:
    - "Module 2 of the MX Foundations Course: what a COG is, the kinds of cog beyond information and action, why COG as a format and COG as a trust layer are deliberately linked, and the carrier formats that hold MX metadata."
  x-mx-twinOf: https://mx.allabout.network/training/mx-course/module-2-cogs-and-carriers.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/training/mx-course/module-2-cogs-and-carriers.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/training/mx-course/module-2-cogs-and-carriers.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Module 2: <span class="accent">COGs</span> and Carriers

[Course home](https://mx.allabout.network/training/mx-course/) | [Previous: Module 1](https://mx.allabout.network/training/mx-course/module-1-what-mx-is.html) | [Next: Module 3](https://mx.allabout.network/training/mx-course/module-3-frontmatter-and-fields.html)

## Learning outcomes

After this module you can:

- explain what a COG is and why "COGs" is the correct plural for the files;
- name more than two kinds of cog and say what each one adds;
- explain why the COG format and the trust it carries are deliberately linked;
- match a file format to the way it carries MX metadata.

## What a COG is

A Community Owned Governance Standard (COG) is a `.cog.md` file: a markdown document whose YAML frontmatter is a short briefing. It says what the file is, how to navigate it and how to act on it safely. A reader that has never met the file can read the briefing first and decide what to do.

The word has two uses that belong together. As a file format, a COG is the container. As a standard, COG names the trust the file carries: attestation and stewardship metadata, with ownership and governance passing to The Gathering after donation. These are one design, not two. The format and the trust it carries are deliberately linked, so "COGs" is correct when you mean the files. Everyday writing says "cog" for a single file and "cogs" for several, and the two spellings refer to the same thing.

Machine Experience (MX) is the wider practice of adding machine-readable metadata. A COG is one carrier for it, the one used when the file itself needs to be navigable and checkable. A document does not need to be a COG to carry MX metadata. A blog post, an HTML page or a companion metadata file can declare a title, an author and dates without being one.

## More than two kinds

A common first guess is that cogs come in two kinds, one that describes and one that does. The kinds are wider than that, and they are fixed along four axes: type, role, shape, and structure.

The type axis has seven kinds:

| Kind | What it is |
| --- | --- |
| Information | Reference, specification or guide, with prose and typed blocks but nothing to run |
| Action, scripted | A deterministic action with a script a tool can run |
| Action, procedure | An action a language model carries out from prose |
| Action, hybrid | A script for the fixed part and prose for the judgement |
| Data | The data itself: a registry held in the frontmatter, with a script that emits the JSON a consumer reads |
| Routing | Maps an intent to the cog or action that serves it |
| Standard | A standard owned by an open community and governed at The Gathering |

On top of type, a cog has one role, such as architecture, guide, explainer, definition, or policy. Some cogs also have fields of their own, such as an assessment, a benchmark, a persona or a seller's terms for buying agents. Some kinds are fixed by where a file lives, such as an entry in a decision register.

You do not need to memorise the list. You need to know the question to ask: what is this file, and what may a machine do with it? Pick the kind that answers it.

## Tiers of a cog

The cog specification grades a cog on three tiers. Tier A means the file is a `.cog.md` and declares what it is part of. Tier B adds what it builds on and a magic-header line, or an equivalent field, so an unfamiliar reader can orient itself. Tier C adds explicit dependencies and references, plus the fields that suit the cog's role. A cog is graded on this ladder and on the core metadata ladder you meet in Module 3.

## Carriers

MX metadata is the same wherever it lives. What changes is the envelope. The carrier formats specification lists the mechanisms:

| File format | Carrier |
| --- | --- |
| Markdown | YAML frontmatter |
| HTML | `meta` tags in the page head |
| JavaScript | JSDoc comments |
| CSS | Comment blocks |
| Shell scripts | Comment blocks at the top |
| Images and media | Extensible Metadata Platform (XMP), the embedded metadata standard |
| Anything else | A companion metadata file beside it |
| Databases | SQL comment blocks |

For databases and media, MX does not invent a content vocabulary. It defers to the standards already built for them, and only specifies how the file carries its identity fields.

## Try it

Marcus keeps a small shop site with a PDF price list, a product spreadsheet and a folder of photographs. For each of the three, name the carrier you would use and one thing the metadata should say. A sensible answer for the photographs is embedded XMP stating who took them and under what terms they may be used.

## Self-check

1. Name three kinds of cog that are not simply "information" or "action".

   <details>
   <summary>Answer</summary>
   Any three of: data, routing, standard, or a role or shape such as architecture, policy, persona, assessment or benchmark.
   </details>

2. Why is the plural "COGs" correct for the files?

   <details>
   <summary>Answer</summary>
   The file format and the trust layer it carries are one design, deliberately linked. COG names both, so the plural applies to the files.
   </details>

3. Does a page need to be a COG to carry MX metadata?

   <details>
   <summary>Answer</summary>
   No. A COG is an optional layer. An HTML page, a companion metadata file or a blog post can carry MX metadata without being one.
   </details>

## Further reading

- [MX Cogs specification](https://mx.allabout.network/specs/cogs.html)
- [MX Carrier Formats specification](https://mx.allabout.network/specs/carrier-formats.html)
- [How to read a cog, field by field](https://mx.allabout.network/cog.html)
- [MX for PDFs](https://mx.allabout.network/learn/mx-for-pdfs.html)

[Course home](https://mx.allabout.network/training/mx-course/) | [Previous: What MX Is](https://mx.allabout.network/training/mx-course/module-1-what-mx-is.html) | [Next: Frontmatter and Fields](https://mx.allabout.network/training/mx-course/module-3-frontmatter-and-fields.html)
