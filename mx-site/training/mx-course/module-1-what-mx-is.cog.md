---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Module 1: What MX Is | MX Foundations Course"
description: "Machine Experience (MX) is metadata that records a file's provenance, context and intended use, and travels with the file. This module covers the idea, the user experience bridge and the five-part framing."
author: "Tom Cranstoun"
created: "2026-12-06"
modified: "2026-12-06"
type: "article"
tags: ["training", "course", "mx", "machine-experience", "five-part-framing"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/training/mx-course/module-1-what-mx-is.cog.md
  servedAt: https://mx.allabout.network/training/mx-course/module-1-what-mx-is.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  contextProvides:
    - "Module 1 of the MX Foundations Course: what Machine Experience is, why a machine needs a file to describe itself, and the five-part framing from MX to the registry, with learning outcomes, a self-check and public further reading."
  x-mx-twinOf: https://mx.allabout.network/training/mx-course/module-1-what-mx-is.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/training/mx-course/module-1-what-mx-is.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/training/mx-course/module-1-what-mx-is.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Module 1: What <span class="accent">MX</span> Is

[Course home](https://mx.allabout.network/training/mx-course/) | [Next: COGs and Carriers](https://mx.allabout.network/training/mx-course/module-2-cogs-and-carriers.html)

## Learning outcomes

After this module you can:

- state in two sentences what Machine Experience (MX) is and why it matters;
- explain how MX relates to user experience (UX);
- name the five parts of the framing and say what each one does;
- say which parts are public and which is proprietary.

## The problem

Priya leads documentation for a regional council. A resident asks an assistant when the recycling depot closes, and the assistant answers with a time from a three-year-old PDF. Nobody lied. The PDF was copied out of the page that explained it, and the date, the author and the word "superseded" stayed behind.

A machine reading that copy cannot see who wrote it, when, or whether it still stands. It has no stake in being wrong, so it guesses. A guess repeated across thousands of questions is a real cost: a wrong opening time, a misquoted price, a policy that was never written.

## The idea

MX is metadata that records a file's provenance, context and intended use, and travels with the file. Provenance says where the file came from. Context says what it is and what surrounds it. Intended use says how it may be used. Because the metadata travels with the file, it is still there after the file has been copied, shortened, or fed to an assistant.

MX is to machines what UX is to users. UX asks whether a person can understand and navigate a page. MX asks whether a machine can understand it and act on it. It is a practice, not a product. A machine has no stake in its own errors, so MX gives it the means to find them: every file carries what a reader needs to check it.

MX does not replace what you already do. Semantic HTML, Schema.org, Dublin Core and accessibility work all help machines, and the same pattern that helps a screen reader usually helps an agent. MX defers to those standards where they cover a need and adds what they leave open: provenance, lifecycle, and a record an agent can check before it acts.

## The five-part framing

Every later module sits inside this layering. Keep it in view.

1. **MX** is the metadata itself: provenance, context, and how to use the data. It travels with the file.
2. **The Gathering** is the proposed route for deciding what the metadata is. It is a community-led standards body whose first task is agreeing one shared vocabulary. It never reinvents a standard; where Dublin Core, Schema.org or the standards for data catalogs, image metadata and API descriptions cover a need, MX defers to them.
3. **A Community Owned Governance Standard (COG)** is the container for the metadata. It is carrier-neutral: the same COG can live in a markdown file, an HTML page, a JSON file or a PDF. Module 2 covers them.
4. **A registry** is public infrastructure that holds, indexes, and serves COGs. It is a discovery and trust layer. It produces attestation records; it does not verify. Verification happens on the reader's side.
5. **REGINALD** is CogNovaMX's implementation of that registry. The implementation is proprietary and the service is public. Module 5 covers it.

MX is public: the specification is published under the MIT licence. CogNovaMX stewards the common MX vocabulary today and uses it on its own files first. Ownership and governance pass to The Gathering after donation. Other registries can exist on the same standard.

## Try it

Pick one document you maintain. Write down three things a stranger would need to know to trust it: who wrote it, when it was last checked, and what it is for. Note which of the three the file itself says. The gap between your list and the file is what MX closes.

## Self-check

1. In one sentence, what does "travels with the file" add that a note in a separate system does not?

   <details>
   <summary>Answer</summary>
   The record survives copying. A note kept elsewhere is lost when the file leaves the place that held the note; metadata inside the file is still there.
   </details>

2. Which of the five parts is proprietary?

   <details>
   <summary>Answer</summary>
   REGINALD, the registry implementation. The MX specification is public under the MIT licence, and other registries can exist on the same standard.
   </details>

3. A colleague says MX is a replacement for Schema.org. What is wrong with that?

   <details>
   <summary>Answer</summary>
   MX defers to Schema.org and similar standards where they already cover a need. It adds the layer they leave open, such as provenance and a checkable record.
   </details>

## Further reading

- [What is MX?](https://mx.allabout.network/learn/what-is-mx.html)
- [Key principles](https://mx.allabout.network/learn/key-principles.html)
- [Explicit over implicit](https://mx.allabout.network/learn/explicit-over-implicit.html)
- [The Gathering](https://mx.allabout.network/the-gathering/)
- [MX specifications](https://mx.allabout.network/specs/)

[Course home](https://mx.allabout.network/training/mx-course/) | [Next: COGs and Carriers](https://mx.allabout.network/training/mx-course/module-2-cogs-and-carriers.html)
