---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Module 3: Frontmatter and Fields | MX Foundations Course"
description: "How an MX metadata block is laid out: the identity zone, the surface zone and the operational zone, the published field dictionary, naming rules and extension prefixes, with a worked example."
author: "Tom Cranstoun"
created: "2026-12-06"
modified: "2026-12-07"
type: "article"
tags: ["training", "course", "mx", "frontmatter", "fields", "metadata", "field-dictionary"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/training/mx-course/module-3-frontmatter-and-fields.cog.md
  servedAt: https://mx.allabout.network/training/mx-course/module-3-frontmatter-and-fields.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  contextProvides:
    - "Module 3 of the MX Foundations Course: the three zones of an MX metadata block, the conformance levels, the naming rules, the extension prefixes and where the field dictionary lives, with a worked frontmatter example."
  x-mx-twinOf: https://mx.allabout.network/training/mx-course/module-3-frontmatter-and-fields.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/training/mx-course/module-3-frontmatter-and-fields.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/training/mx-course/module-3-frontmatter-and-fields.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Module 3: Frontmatter and <span class="accent">Fields</span>

[Course home](https://mx.allabout.network/training/mx-course/) | [Previous: Module 2](https://mx.allabout.network/training/mx-course/module-2-cogs-and-carriers.html) | [Next: Module 4](https://mx.allabout.network/training/mx-course/module-4-publishing-for-machines.html)

## Learning outcomes

After this module you can:

- name the three zones of a Machine Experience (MX) metadata block and say what belongs in each;
- read a block of frontmatter and say what each field tells a machine;
- follow the naming rules for fields;
- tell a standard field from an extension by its prefix, and find any field in the published dictionary.

## Fields are instructions

A metadata field is not documentation. It is a signal a machine acts on. A field that says a signature expires on a given date tells a machine not to trust the file after that date. A field that lists a source it may check tells the machine it is permitted to verify the claim itself. Write each field as an instruction to the next machine that reads the file: verify this, check this date, note this conflict.

## The three zones

An MX document in markdown carries its metadata in a YAML block at the top. The block has three zones.

- **Zone 1a, identity.** Top-level fields that say what the document is: title, description, author, dates, and version. Every MX document carries these.
- **Zone 1b, surface.** Top-level fields that any external tool can read without knowing MX: the content `type`, `tags`, and `resource` when the document describes a specific external asset. MX is an implementation of the Open Knowledge Format (OKF), so these are required on every document and any tool built for that format reads an MX file unchanged.
- **Zone 2, operational.** Fields under an `mx:` object that say how to handle the file: status, audience, stability, purpose, what it provides, and similar.

The core metadata specification grades a document on three levels. Level 1, MX Core, means all the required fields are present and valid, so the document is identifiable and attributable. Level 2, MX Standard, adds the recommended fields, so it is classified and its lifecycle is managed. Level 3, MX Complete, adds every applicable optional field.

## A worked example

Amara edits the website for a small dental clinic. Her opening-hours page carries this block:

```yaml
---
title: "Opening Hours"
description: "When the clinic is open, including bank holidays and the emergency line."
author: "Amara Okafor"
created: 2026-03-02
modified: 2026-11-20
version: "1.4"
type: web-page
tags: [opening-hours, clinic]
mx:
  mxSpecVersion: "0.9"
  status: active
  audience: [humans, machines]
  stability: stable
  purpose: "State the clinic's current opening hours so a patient or an agent can plan a visit."
---
```

The names of the clinic and the editor are invented for this exercise. Read the block as a machine would. The top section says what the page is and who answers for it. The `modified` date lets a reader judge freshness. Under `mx:`, `status: active` says the page still stands, and `purpose` says what it is for. A machine that must decide whether to quote these hours has what it needs.

## Naming and format rules

- Field names use camelCase, with a lowercase first character, following the Schema.org naming style.
- Dates use ISO 8601, year then month then day.
- Identifiers for terms of use follow the Software Package Data Exchange (SPDX) list.
- Field names never contain a hyphen. A hyphen appears only in a prefix, as in the next section.
- Spelling-neutral forms are preferred where a name would otherwise split by dialect.

## Standard fields and extensions

The field dictionary is maintained as data, so a tool can load it. It defines three levels of name:

- **Standard** (no prefix): defined by the open standard; every implementation honours them.
- **Public extension** (prefix `x-mx-`): an extension that anyone reading the file can see; it is not part of the open standard.
- **Private extension** (prefix `x-mx-p-`): a private extension whose values are encoded; the field names are not documented publicly.

The prefix is the policy. A field with no prefix means the same thing everywhere. A field with `x-mx-` says whose extension it is. Before inventing a field, look in the dictionary: the field you need may already exist, and a new name that duplicates an old one costs every reader who must learn both.

## Try it

Take the block above and rewrite it for a page you maintain. Check each field against the dictionary. Mark any field you could not justify to a machine, and remove it. A short accurate block is worth more than a long one nobody checks.

## Self-check

1. A field sits at the top level and is called `tags`. Which zone is it in?

   <details>
   <summary>Answer</summary>
   Zone 1b, the surface zone. It is a top-level field that external tools read without knowing MX.
   </details>

2. What does the `x-mx-` prefix tell you?

   <details>
   <summary>Answer</summary>
   The field is a public extension, not part of the open standard. The prefix is the policy: it says whose field it is.
   </details>

3. Which of these is a valid field name: `last-updated` or `lastUpdated`?

   <details>
   <summary>Answer</summary>
   `lastUpdated`. Field names use camelCase and never contain a hyphen.
   </details>

## Further reading

- [MX Core Metadata specification](https://mx.allabout.network/specs/core-metadata.html)
- [MX Extensions specification](https://mx.allabout.network/specs/extensions.html)
- [MX Carrier Formats specification](https://mx.allabout.network/specs/carrier-formats.html)
- [The field dictionary as data](https://mx.allabout.network/canon/fields-data.yaml)
- [Common mistakes](https://mx.allabout.network/learn/common-mistakes.html)

[Course home](https://mx.allabout.network/training/mx-course/) | [Previous: Module 2](https://mx.allabout.network/training/mx-course/module-2-cogs-and-carriers.html) | [Next: Module 4](https://mx.allabout.network/training/mx-course/module-4-publishing-for-machines.html)
