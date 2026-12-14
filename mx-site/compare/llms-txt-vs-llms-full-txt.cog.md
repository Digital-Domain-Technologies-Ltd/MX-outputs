---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "llms.txt vs llms-full.txt: What's the Difference?"
description: "What's the difference between llms.txt and llms-full.txt? One is a navigation index; the other is a full content archive for agents. Learn when you need each and how to implement both."
author: "Tom Cranstoun"
created: "2026-06-27"
modified: "2026-12-03"
type: "web-page"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/compare/llms-txt-vs-llms-full-txt.cog.md
  servedAt: https://mx.allabout.network/compare/llms-txt-vs-llms-full-txt.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  x-mx-tityraMentioned: true
  contextProvides:
    - "What's the difference between llms.txt and llms-full.txt? One is a navigation index; the other is a full content archive for agents. Learn when you need each and how to implement both."
  x-mx-twinOf: https://mx.allabout.network/compare/llms-txt-vs-llms-full-txt.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/compare/llms-txt-vs-llms-full-txt.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/compare/llms-txt-vs-llms-full-txt.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# llms.txt vs llms-full.txt: What's the Difference?

> What's the difference between llms.txt and llms-full.txt? One is a navigation index; the other is a full content archive for agents. Learn when you need each and how to implement both.

## Short answer

llms.txt is a lightweight navigation index - a curated, structured overview that tells agents what a site contains and where to find important content. llms-full.txt is a companion file that contains the actual full text of that content in a single, concatenated document that an agent can ingest without visiting individual pages. They serve different use cases and are designed to be used together, not as alternatives.

## What is llms.txt?

llms.txt is a plain Markdown file at the root of a website (at `/llms.txt`) that describes the site and lists its key sections and documents. It is intentionally concise: a brief description of what the site covers, followed by a curated list of the most important content with short annotations, grouped by section. Its purpose is orientation - giving an agent enough context to navigate the site intelligently, without overwhelming it with raw content. An agent visiting a site for the first time can read llms.txt in seconds and have a working map of the content available.

## What is llms-full.txt?

llms-full.txt is a companion file at the root of a website (at `/llms-full.txt`) that contains the full text of all content linked or referenced in llms.txt, concatenated into a single document. Where llms.txt provides pointers, llms-full.txt provides the content itself. This allows agents and automated pipelines to ingest a site's full content in a single HTTP request - no crawling required, no page-by-page processing, no HTML parsing. For agents that need to work with a site's content as a whole (producing summaries, answering detailed questions, or building knowledge representations), llms-full.txt offers a direct path to the corpus.

## Key differences

| Aspect | llms.txt | llms-full.txt |
|---|---|---|
| Size | Small - typically a few kilobytes | Large - can be hundreds of kilobytes or more |
| Content | Index and descriptions | Full text of linked content |
| Use case | Navigation and orientation | Content ingestion and corpus access |
| Required for MX | Yes - standard navigation file | Recommended companion, not always required |
| Update frequency | When site structure changes | When content changes |
| Audience need | "What does this site cover?" | "Give me all the content" |

## How they work together

llms.txt and llms-full.txt form a two-tier access system for agents. An agent starts with llms.txt: it reads the index, understands the site structure, and can follow specific links to individual pages if it needs detail on a particular section. This is the low-overhead path and is appropriate for most navigation tasks.

An agent that needs to work with the site's content in depth - producing an overall summary, answering detailed factual questions, or training on the material - benefits from llms-full.txt. Instead of making dozens of HTTP requests to individual pages, parsing HTML, and assembling the content, the agent makes a single request to `/llms-full.txt` and receives the full corpus.

The two files are designed to be coherent: llms-full.txt should contain the same content that llms.txt links to, expanded to full text. Publishers maintain both files by updating llms.txt when sections change and regenerating llms-full.txt to match.

## Which do you need?

**llms.txt should be treated as standard infrastructure** for any site that wants agents to navigate it accurately. The effort to create and maintain it is low - a short markdown document with section descriptions and links - and the benefit is immediate.

**llms-full.txt is most valuable for content-rich sites** where agents are likely to need access to the whole corpus: documentation sites, knowledge bases, research archives, and information-dense publishers. If your site has a large volume of detailed content that AI tools might need to ingest in full, llms-full.txt provides that path efficiently.

**If your site is small** (a handful of pages), llms-full.txt provides diminishing incremental value over llms.txt, since the content can be accessed directly from the few links. llms.txt alone is likely sufficient.

**If your site publishes frequently**, llms-full.txt requires more active maintenance to stay current. Some publishers regenerate it automatically when content updates; others update it on a defined schedule. Either approach works as long as the file stays reasonably fresh.

## Common misconceptions

**"llms-full.txt replaces llms.txt."** They serve different functions. llms.txt is for navigation; llms-full.txt is for content access. An agent using llms-full.txt still benefits from the context and structure provided by llms.txt. Implement both.

**"llms-full.txt is just a dump of all your HTML."** llms-full.txt should contain clean, readable text content - the prose of your pages, not their HTML markup, navigation elements, or boilerplate. The goal is a usable content corpus, not a raw archive of page source.

**"Only large sites need llms-full.txt."** Size is one consideration, but the more relevant question is whether agents are likely to need access to all of your content. A focused documentation site with 30 highly technical pages may benefit more from llms-full.txt than a large one whose pages are mostly independent and navigable individually.

---

**[Run a free AX (Agent Experience) Audit on your site](https://tityra.com)**
