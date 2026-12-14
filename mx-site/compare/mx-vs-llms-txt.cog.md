---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "MX vs llms.txt: What's the Difference?"
description: "What's the difference between MX and llms.txt? llms.txt is one component of MX, not a replacement. Clear explanation of how they relate and whether you need one or both."
author: "Tom Cranstoun"
created: "2026-06-27"
modified: "2026-12-03"
type: "web-page"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/compare/mx-vs-llms-txt.cog.md
  servedAt: https://mx.allabout.network/compare/mx-vs-llms-txt.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  x-mx-tityraMentioned: true
  contextProvides:
    - "What's the difference between MX and llms.txt? llms.txt is one component of MX, not a replacement. Clear explanation of how they relate and whether you need one or both."
  x-mx-twinOf: https://mx.allabout.network/compare/mx-vs-llms-txt.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/compare/mx-vs-llms-txt.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/compare/mx-vs-llms-txt.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# MX vs llms.txt: What's the Difference?

> What's the difference between MX and llms.txt? llms.txt is one component of MX, not a replacement. Clear explanation of how they relate and whether you need one or both.

## Short answer

llms.txt is a specific file - a plain-text navigation index placed at the root of a website to help agents understand and navigate its content. MX (Machine Experience) is a standard for making web content machine-readable, of which llms.txt is one component. Implementing llms.txt alone gets you partway to MX; implementing MX means you have llms.txt plus structured data, metadata consistency, correct crawler directives, and content boundary clarity all working together.

## What is MX?

Machine Experience (MX) is a standard that defines what it means for a website to be machine-readable for agents, automated pipelines, and large language models. The core principle is "explicit beats implicit": rather than forcing AI systems to infer everything about a site from crawled HTML, MX calls for publishing that information directly in machine-readable forms. MX specifies a set of signals that a machine-ready site should have: a llms.txt navigation index; structured metadata using JSON-LD and Schema.org vocabularies; robots.txt directives that correctly address AI crawlers; consistent factual fields (author, date, provenance) across all content; and clear content boundaries that allow automated systems to distinguish primary content from surrounding material. MX is a framework - a checklist of technical practices that together make a site machine-readable.

## What is llms.txt?

llms.txt is a specific file in the MX toolkit. Placed at `/llms.txt` on a website, it is a plain Markdown document that describes the site and lists its key content with brief annotations. An agent can read this file to understand what the site covers, how it is laid out, and where to find the most important content - without having to crawl every page and infer that structure from scratch. llms.txt is the navigation signal specifically designed for agents. Its companion file, llms-full.txt, contains the full text of the indexed content for agents that need it. llms.txt is the entry point; it is one well-defined component within the broader MX system.

## Key differences

| Aspect | MX | llms.txt |
|---|---|---|
| Type | Standard / framework | Specific file format |
| Scope | Site-wide machine-readability across all signals | AI navigation index at the root of the site |
| Includes structured data | Yes (JSON-LD / Schema.org) | No |
| Includes crawl directives | Yes (robots.txt guidance) | No |
| Includes metadata standards | Yes (author, date, provenance) | No |
| Relationship | MX is the system; llms.txt is one component | llms.txt is part of MX |

## How they work together

llms.txt is the AI-navigation layer of MX. It handles the specific problem of site-level orientation: helping an agent understand what a site is and where to go. Orientation alone, however, is not the same as machine-readability.

Consider an agent that reads a site's llms.txt and navigates to an article. At that article page, what can the agent reliably determine? With llms.txt alone, it knows the page exists and the site thought it was worth indexing. Without MX's structured data layer, the agent cannot reliably extract who wrote the article, when it was published, what specific claims it makes, or what Schema.org type the content represents. Without consistent metadata, the agent may find conflicting or absent authorship information across pages. Without correct robots.txt directives, the agent may have been navigated to content it is not supposed to access.

MX fills these gaps. It specifies that every article should carry JSON-LD markup declaring author, date, headline, and type. It specifies that robots.txt should address AI crawlers explicitly. It specifies consistent factual metadata across all pages. llms.txt points the agent to the right pages; the rest of MX makes those pages interpretable on arrival.

Inversely, a site that implements the full MX structured data and metadata stack but omits llms.txt gets per-page quality right but lacks the site-level navigation signal. Agents approaching that site without a llms.txt have to discover and infer structure from crawling - slower and less accurate than reading an explicit index.

The two work best together. llms.txt is both a required component of MX and a visible, discrete signal that is easy to implement as a first step toward a full MX implementation.

## Which do you need?

**If you are starting your MX implementation and want an immediate first step**, publishing llms.txt is the right move. It is low-effort, benefits agents immediately, and is a concrete expression of the MX principle. Start there.

**If you have llms.txt in place**, assess the rest of the MX checklist. Does every article have JSON-LD structured data? Is authorship consistent? Does robots.txt address AI crawlers? Do pages have clear boundaries that separate primary content from navigation and boilerplate? Each gap is a place where agents have to infer rather than read.

**If you are evaluating a site for machine-readability**, use MX as the audit framework. llms.txt is one line item in the audit; it is necessary but not sufficient for full machine-readability.

**If your goal is specifically agent navigation** - you are building tools or documentation for products built on language models and want agents to find and use your content accurately - llms.txt is the most direct, targeted signal. Implement it as part of MX, but prioritise it.

**If your goal is full GEO (Generative Engine Optimisation) readiness**, MX as a system is what you need. llms.txt alone is a helpful signal but falls short of a GEO infrastructure strategy.

## Common misconceptions

**"llms.txt is all you need for machine-readability."** llms.txt addresses the navigation and orientation layer. Machine-readability also requires per-page structured metadata, authorship signals, crawl directives, and content clarity. A site with llms.txt but poor structured data is partially machine-readable; an agent can find its way around but cannot extract structured facts reliably once it arrives.

**"MX and llms.txt are competing standards."** llms.txt is a component of MX, not a competing approach. Choosing between them is not the right framing; the question is whether you implement llms.txt alone or as part of the broader MX system.

**"Publishing llms.txt means I have implemented MX."** MX requires the full set of signals. llms.txt is the most distinctive and visible component, but implementation is not binary - it is a matter of how completely the site expresses machine-readable information across all the layers MX defines. A site with llms.txt and nothing else is further along than one with nothing, but it has not finished the work.

---

**[Run a free AX (Agent Experience) Audit on your site](https://tityra.com)**
