---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Module 4: Publishing for Machines | MX Foundations Course"
description: "How to publish a site so machines can find, read and place it: a machine index in llms.txt, a markdown twin for each page, structured data, and a declaration of how AI was used."
author: "Tom Cranstoun"
created: "2026-12-06"
modified: "2026-12-06"
type: "article"
tags: ["training", "course", "mx", "llms-txt", "structured-data", "schema-org", "markdown", "publishing"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/training/mx-course/module-4-publishing-for-machines.cog.md
  servedAt: https://mx.allabout.network/training/mx-course/module-4-publishing-for-machines.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  contextProvides:
    - "Module 4 of the MX Foundations Course: publishing for machines with an llms.txt index, a markdown twin of each page, Schema.org structured data and an AI usage declaration, and why these raise eligibility without guaranteeing a result."
  x-mx-twinOf: https://mx.allabout.network/training/mx-course/module-4-publishing-for-machines.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/training/mx-course/module-4-publishing-for-machines.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/training/mx-course/module-4-publishing-for-machines.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Module 4: Publishing for <span class="accent">Machines</span>

[Course home](https://mx.allabout.network/training/mx-course/) | [Previous: Module 3](https://mx.allabout.network/training/mx-course/module-3-frontmatter-and-fields.html) | [Next: Module 5](https://mx.allabout.network/training/mx-course/module-5-registry-and-corroboration.html)

## Learning outcomes

After this module you can:

- describe what an `llms.txt` file is for and what goes in it;
- publish a markdown twin beside an HTML page;
- add Schema.org structured data to a page and say what it does and does not cover;
- explain why none of this guarantees a result, and what it does earn.

## Two layers

A machine meets your site in two steps. First it has to find a page and parse what the page claims. Then it has to decide whether to act on what it found. The first step is the discovery layer, where Schema.org, JSON-LD, semantic HTML and accessible markup work. Machine Experience (MX) sits above it and handles the second step. Publishing for machines starts with the first layer, because a machine that cannot find or parse your page never reaches the second.

## A machine index

An `llms.txt` file is a plain text index at the root of a site, written in markdown. It tells a machine what the site is, which pages matter and where the cog reference lives. A good one has a one-line statement of what the site is, a short paragraph on who runs it, and grouped links, each with a sentence saying what the page holds.

Write each link description as an instruction to the next machine. "Pricing" tells it little. "Current prices for the three plans, with what each includes" tells it whether to follow the link.

Keep the index generated from the pages themselves where you can. A hand-kept list drifts, and a link to a page that no longer exists is a small false statement about your site.

## A markdown twin

Machines read text more cheaply than they read a page's navigation, scripts, and footer. Publish a markdown version of each page at a predictable address: the same path with a `.md` ending, or the folder's `index.md`. Serve it, too, when a request asks for markdown by content type. The twin carries the same words as the page, with its own metadata block, and a line at the top that points back to the HTML page and to the site index.

The twin is generated from the page's source, never written separately. Two hand-written versions of one page will disagree sooner or later.

## Structured data

Schema.org structured data, written as JSON-LD in the page head, says what the page is in a vocabulary every major search system knows: an article, an event, a product, a business. It is a discovery-layer tool and MX defers to it. A short example for a clinic's hours page:

```json
{
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": "Riverside Dental Practice",
  "openingHours": "Mo-Fr 08:30-17:30"
}
```

The practice is invented. The point is the form: a named type, and values a machine can read without parsing prose. Check that the JSON parses and that the values match what the page says. Structured data that disagrees with its page is worse than none.

Structured data says what a page claims. It does not say who stands behind the claim, whether the page is current or whether anyone credible agrees. That is the work of the MX metadata block and, later, the registry.

## Declare how AI was used

Aiko runs a university library's digital collection. Part of her site's summaries were drafted by a model and checked by staff. The AI usage declaration specification lets a publisher say so in a machine-readable file: what the work is, who is responsible, what machines did and what they did not do. A reader, human or machine, can then weight the content accordingly. The declaration says what was done. It does not defend the quality of the result.

## What this earns

No lever guarantees that a machine will cite or recommend your page. Retrieval systems draw from the set of content they judged legible and credible enough to prefer, and what you control is whether your page is in that set. Clean structure, a readable index and honest metadata keep it eligible. Any service that sells a certain result is selling control that nobody holds.

## Try it

Choose three pages from a site you know. For each, write the one-sentence description you would put in `llms.txt`. Then ask: would a machine that read only that sentence know whether to open the page?

## Self-check

1. Why generate the markdown twin from the page's source?

   <details>
   <summary>Answer</summary>
   Two hand-written versions drift apart. Generating one from the other keeps the words identical.
   </details>

2. What does structured data leave unsaid?

   <details>
   <summary>Answer</summary>
   Who stands behind the claim, whether the page is current, and whether anyone credible agrees with it.
   </details>

3. A vendor promises that an `llms.txt` file guarantees citations. How do you respond?

   <details>
   <summary>Answer</summary>
   No publisher can guarantee a citation. The file helps keep the site eligible by making it legible; it does not control the result.
   </details>

## Further reading

- [The site's own llms.txt, as a worked example](https://mx.allabout.network/llms.txt)
- [Explicit over implicit](https://mx.allabout.network/learn/explicit-over-implicit.html)
- [MX AI Usage Declaration specification](https://mx.allabout.network/specs/ai-usage-declaration.html)
- [MX Agent Directory Discovery specification](https://mx.allabout.network/specs/agent-directory-discovery.html)
- [Schema.org](https://schema.org/)

[Course home](https://mx.allabout.network/training/mx-course/) | [Previous: Module 3](https://mx.allabout.network/training/mx-course/module-3-frontmatter-and-fields.html) | [Next: Module 5](https://mx.allabout.network/training/mx-course/module-5-registry-and-corroboration.html)
