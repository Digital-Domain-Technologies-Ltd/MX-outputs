---
"@context": https://mx.allabout.network/canon/context.json
title: "Announcing The Gathering"
description: "An open standards body for metadata that helps machines understand documents."
author: "Tom Cranstoun"
created: "2026-02-08"
modified: "2026-11-10"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/community/announcing-the-gathering.md
  servedAt: https://mx.allabout.network/blog/drafts/community/announcing-the-gathering.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "draft"
  contextProvides:
    - "Blog post draft: Announcing The Gathering"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/community/announcing-the-gathering.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/community/announcing-the-gathering.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Announcing The Gathering

**An open standards body for metadata that helps machines understand documents.**

---

## Every AI agent starts from zero

I have been building content systems since 1977. I have watched the web evolve from static pages to responsive design to mobile-first. Each transition followed the same pattern: we realised a new class of user existed, and we redesigned the web to serve them.

It's happening again. The new users are AI agents.

Claude can't share state between CoWork, Web, and Claude Code. Each is a separate entity with its own context. Gemini can't tell OpenAI what it found. Perplexity can't hand off to Copilot. When you work on a big project - and increasingly, every project is a big project - you use multiple AI agents. None of them can share what they know.

Every agent starts from zero. Every agent guesses. Every agent hallucinates the same answers that another one already got right, somewhere else, five minutes ago.

This isn't a minor inconvenience. A river cruise priced at £2,030 was misread by an AI agent as £203,000. A documented command was denied by an AI assistant, consuming 40,000 tokens when the correct answer needed 200. By 2030, the global cost of AI inference waste is projected at $10-30 billion per year.

Every wrong answer also burns electricity. AI runs on data centres that consume enormous power, and a significant share of that energy goes to generating answers that are simply wrong - often because the correct information exists but isn't structured for machines to find. The greenest kilowatt-hour is the one you never use.

**The problem isn't that AI agents are stupid. The problem is that documentation was never designed for them.**

---

## There is no standard for making documents machine-readable

We have Schema.org for structured data. We have WCAG for accessibility. We have robots.txt for crawling permissions. But there's no standard for the thing that matters most to AI agents: **understanding what a document actually says.**

AI agents don't browse the web the way humans do. They don't scan a page, squint at the layout, and infer meaning from proximity and font size. They need structured metadata - explicit, machine-readable descriptions of what a document is, who published it, whether it's current, and how to use it.

That metadata doesn't exist in any standard form. Every AI provider scrapes the web independently, interprets HTML differently, and guesses when the formatting is ambiguous.

---

## Structured documents: the atomic unit

I'm announcing **The Gathering** - an independent, open standards body with a single focus: metadata that helps machines understand documents.

The standard is built on a simple concept: **structured documents.**

A structured document is a markdown file with YAML frontmatter. Machine-readable metadata at the top; human-readable documentation below. Any AI agent - Claude, Gemini, GPT, Perplexity, Copilot - can parse the YAML and understand the document without guessing.

```yaml
---
name: river-cruise-pricing
type: reference
description: Current pricing for European river cruises
created: 2026-02-01
modified: 2026-02-08
author: Travel Operations
---

# European River Cruise Pricing

The Danube Classic cruise is priced at £2,030 per person...
```

The metadata tells the agent exactly what it's reading, so it doesn't have to scrape the page or guess.

---

## Why a standards body

I could have built this as a product. I chose not to.

The web works because HTML is an open standard. Browsers compete on implementation, not on the spec itself. The W3C governs the standard; browser vendors build products on it. Nobody owns HTML.

The Gathering follows the same model. The metadata standard is MIT licensed. Anyone can implement it. Anyone can build a registry, a signing engine, a validation tool, a content enrichment platform. CogNovaMX stewards the common MX vocabulary today and dogfoods it first; ownership and governance pass to the Gathering after donation. Meanwhile its authors maintain it, and The Gathering reviews proposals to it in the open.

Commercial implementers are contributors, not controllers. They build products on the standard. They don't own it. If The Gathering becomes a vehicle for any single company, it has failed.

---

## What The Gathering governs

The scope is deliberately narrow:

1. **YAML frontmatter fields** - Metadata fields that help machines understand documents
2. **Required and optional fields** - What metadata documents should contain
3. **Interoperability requirements** - What it means for metadata to be agent-readable across providers
4. **The field dictionary** - Canonical definitions for all standard fields

That's the entire scope. Registries, signing engines, trust layers, compliance levels - those are implementations built on top of the standard. The Gathering concerns itself only with the metadata itself.

---

## Who should join

You should join The Gathering if you:

- **Build with multiple AI agents** and hit the memory fragmentation problem daily
- **Manage documentation** that AI agents need to consume accurately
- **Work in CMS, content strategy, or digital publishing** and see that the web was not built for machines
- **Care about accessibility** and recognise that what breaks for AI agents also breaks for screen readers
- **Develop AI tools** and need reliable, structured sources instead of web scraping
- **Run an agency or consultancy** and need a standard way to enrich client content for the agentic web

The Gathering also welcomes AI agents as participants. They're the users of the standard.

---

## How it works

The Gathering is governed by practitioners. Rough consensus and running code. Proposals need working implementations, not slide decks.

The governance is simple:

- **Specification changes** require community review (minimum 14 days) and rough consensus
- **New field proposals** require a working reference implementation
- **The standard is MIT licensed, always** - no proprietary extensions that fragment the ecosystem
- **AI agents have standing** - they can raise issues, propose changes, and participate in reviews

---

## What happens next

| When | What |
| --- | --- |
| Now | Founding charter published. Specification v1.0-draft available. |
| February-March 2026 | Call for founding members. First stewards appointed. |
| 2 April 2026 | The Gathering introduced in a practitioner handbook. |
| 12 May 2026 | Presented to the CMS community at CMS Summit Frankfurt. |
| H2 2026 | First community review cycle for specification v1.1. |

---

## Join us

No fees. No barriers. Anyone may implement the standard.

Read the specification. Build a structured document. Enrich your documentation. Share what you learned.

The web wasn't designed for AI agents. We can fix that - together, in the open, with a standard that belongs to everyone.

**[Express interest](mailto:mx.machine.experience@gmail.com?subject=The%20Gathering%20%E2%80%94%20Interest)**

---

*Tom Cranstoun, Founder of The Gathering*

*8 February 2026*

*"The standard belongs to the community."*
