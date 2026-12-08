---
"@context": https://mx.allabout.network/canon/context.json
title: "Not Every Agent Is Google, So Keep the Structure"
description: "Google is reported to build entities from your markup, and not to read raw JavaScript Object Notation for Linked Data (JSON-LD) at answer time. That claim describes one reader. Agents vary as widely as people, and structure still serves them all."
author: "Tom Cranstoun"
created: "2026-12-07"
modified: "2026-12-07"
category: "mx-content"
type: "blog-post"
tags: ["structured-data", "json-ld", "agents", "entities", "accessibility", "google", "mx"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/agent-web/not-every-agent-is-google-so-keep-the-structure.md
  servedAt: https://mx.allabout.network/blog/drafts/agent-web/not-every-agent-is-google-so-keep-the-structure.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "draft"
  contextProvides:
    - "What Google's own documentation says about structured data and AI features, which parts of the reported Zurich slides are second-hand, and why one reader's pipeline is no reason to drop structure."
    - "Practical rules: keep visible text and markup in step, put no key fact only in JavaScript Object Notation for Linked Data (JSON-LD), keep one consistent entity across the site, and drop markup that only chased the retired Frequently Asked Questions (FAQ) rich result."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/agent-web/not-every-agent-is-google-so-keep-the-structure.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/agent-web/not-every-agent-is-google-so-keep-the-structure.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Not Every Agent Is Google, So Keep the Structure

A claim went round after one of Google's Search Central events in Zurich on 4 December 2026. Google is reported to have said there that AI Mode doesn't read your raw JavaScript Object Notation for Linked Data (JSON-LD) when it answers a question. The reported pipeline runs the other way. Your markup is cleaned and filtered into entities in Google's index first, and the answers come from those entities.

I can't find that pipeline in Google's own written documentation, so I'm treating the claim as reported and unconfirmed. The reported slides also said that "probabilistic text extraction alone fails at web scale", and gave reasons structured data still wins, including precision for details like prices and dates, cheap parsing, and isolating a page's main entity.

## Markup still feeds the entities

If Google builds entities from your markup, then the markup is the input. Google's own introduction to structured data says it "uses structured data that it finds on the web to understand the content of the page", and to gather information about the people, books or companies named in the markup. Take the markup away and the entity pipeline has less input.

Google said, on its "AI features and your website" page, that "there are no additional requirements to appear in AI Overviews or AI Mode, nor other special optimizations necessary". That page was folded into the AI optimization guide on 2 December 2026, so I'm quoting it from an archived copy dated 20 November 2026. The live guide still says structured data "isn't required for generative AI search". Both statements are true at the same time. You don't need special markup for one engine's AI answers, and structure still matters.

## Not every agent is Google

The more important point is the one a single vendor's pipeline hides. Google is one reader. The readers of a page include:

- a search engine's entity pipeline
- large foundation models
- small local models with short context windows
- browser agents that run scripts
- retrieval crawlers that read raw Hypertext Markup Language (HTML)
- command-line fetchers
- screen readers

Some read the raw HTML and the JSON-LD themselves, because there's no pipeline between them and your page. Some are reported to strip script blocks before they read, which means a fact that lives only in JSON-LD never reaches them. Some read only the visible text. Some don't follow the rules a vendor documents, and a few ignore robots.txt as well.

Agents vary even when they share a model. A study of general-purpose agents, published by IBM Research for NeurIPS 2026, found that changing the agent architecture around a fixed model moved performance by up to 12 percentage points, although the choice of model mattered more overall.

I design for that whole range, and I try to be honest about each reader's limits. One reader not reading raw markup is a fact about that reader. It's no reason to drop the structure other readers need.

## People vary too

The same is true of humans. People read with different eyes, hands, attention and languages. Headings, landmarks, labels and clear tables serve a screen reader user and a small local model for the same reason: both need the page to say what it is, in the order it is. Google's guide makes the human side of this point itself, noting that semantic HTML helps other types of users, such as screen readers, parse and navigate a page.

So design for both, humans and machines, and for the range inside each.

## What I'd do

1. **Keep the visible text and the markup in step.** Google's documentation asks for structured data that matches the visible text. That requirement helps other readers as well. A reader that strips scripts sees the text, and a reader that parses markup sees the markup. They should agree.
2. **Never put a key fact only in JSON-LD.** Prices, dates, authors and policies belong in the page as well.
3. **Keep one consistent entity across the site.** Use the same name, author and organisation details, worded the same way, in every schema block. A cleaning step that has to pick between two versions of your organisation is guessing for you. A handful of consistent entities beats a stack of decorative types.
4. **Drop markup that only chased a retired feature.** Google's Frequently Asked Questions (FAQ) rich result stopped appearing on 7 May 2026, and its documentation says so. FAQ markup written only to win that result is now dead weight. The questions and answers still help readers, so keep the content.
5. **Test with more than one kind of reader.** Fetch the raw HTML, look at the rendered page, try a screen reader, and ask a small local model what the page says. Each fails in a different place.

None of this needs special markup for any one engine. It needs a page that states its facts clearly, for whoever is reading.

## The short version

If one search engine turns your markup into entities, your markup is still doing its job. The other readers, and the people behind them, haven't gone anywhere. Keep the structure.

*Sources: Google Search Central, [AI features and your website](https://web.archive.org/web/20261120235744/https://developers.google.com/search/docs/appearance/ai-features), archived on 20 November 2026. That page was folded into the AI optimization guide on 2 December 2026. [Introduction to structured data markup in Google Search](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) and [Optimizing your website for generative AI features on Google Search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), both read on 7 December 2026. The [FAQ structured data page](https://web.archive.org/web/20260613142822/https://developers.google.com/search/docs/appearance/structured-data/faqpage), archived on 13 June 2026; it has since been removed. The [documentation updates log](https://developers.google.com/search/updates). IBM Research, [General Agent Evaluation](https://research.ibm.com/publications/general-agent-evaluation), NeurIPS 2026.*
