---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Only 7% of Sites Were AI-Ready. 349 of 350 Let the Agent Reach Checkout."
description: "A Network Solutions audit found only 7% of 998 business websites AI-ready. A Retail Week test found Meta's Muse agent reached checkout at 349 of 350 UK retailers, with only Amazon blocking it. Letting an agent in and being ready for it are different things."
author: "Tom Cranstoun"
created: "2026-12-13"
modified: "2026-12-13"
version: "0.1"
category: "mx-content"
type: "blog-post"
tags: ["watching-the-agents", "agent-readiness", "agentic-commerce", "muse", "retail", "machine-experience"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/watching-the-agents/only-7-percent-of-sites-were-ai-ready.cog.md
  servedAt: https://mx.allabout.network/blog/drafts/watching-the-agents/only-7-percent-of-sites-were-ai-ready.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  partOf: https://mx.allabout.network/blog/drafts/watching-the-agents/
  refersTo:
    - https://mx.allabout.network/blog/drafts/watching-the-agents/
    - https://mx.allabout.network/blog/the-shopping-agent-cannot-invent-a-price.html
  contextProvides:
    - "A Network Solutions audit of 998 business websites across 30 industries, reported on 11 December 2026, found only 7% qualified as AI-ready; sites passed an average of 2.6 of 14 agent-readiness checks, and 142 sites passed none."
    - "In a Retail Week test across 350 UK retail websites, reported on 7 December 2026, Meta's Muse agent reached the checkout page at 349 sites; only Amazon fully stopped it, saying the agent did not identify itself while browsing."
    - "Being open to agents and being ready for them are different things: a site can let an agent reach checkout and still leave it guessing about price, stock or terms."
  x-mx-twinOf: https://mx.allabout.network/blog/drafts/watching-the-agents/only-7-percent-of-sites-were-ai-ready.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/drafts/watching-the-agents/only-7-percent-of-sites-were-ai-ready.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/drafts/watching-the-agents/only-7-percent-of-sites-were-ai-ready.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Only 7% of Sites Were AI-Ready. 349 of 350 Let the Agent Reach Checkout

Part of **[Watching the Agents](index.html)**, a record of how ready sites and businesses are for the agents that visit them.

Two numbers came out about a week apart in December 2026, and they pull in opposite directions. They also come from different samples, measured in different ways: an audit that scored 998 business websites across 30 industries on 14 checks, and a test of whether an agent could reach checkout at 350 UK retailers. One says almost no business site is ready for AI agents. The other says almost every UK retailer let one through to checkout. I think both are true, and the gap between them is the interesting part.

## The 7%

On 11 December 2026, Wisevoter reported a Network Solutions audit of business websites, crediting Chain Store Age's exclusive report. "Network Solutions audited 998 business websites across 30 industries and found that only 7% qualified as AI-ready". The sites were assessed on 14 agent-readiness checks covering discovery, authentication and an agent's ability to act on a site. Sites passed an average of 2.6 of the 14 checks, and 142 sites (14%) passed none.

The detail is telling. "83% of audited sites had a robots.txt file and 80% had a sitemap. Thirteen percent had AI bot rules and 8% had an API catalog". Most sites have the files search engines have asked for for years. Far fewer say anything meant for an agent.

This is one company's audit, run with its own tool, and I haven't seen the full method. So I'd treat 7% as a useful signal, not a verdict on the web.

## The 349

On 7 December 2026, Ecomtrex reported a test by the UK retail publication Retail Week. Across 350 UK retail websites, Meta's AI shopping agent Muse tried to buy products. Muse eventually reached the checkout page at 349 of 350. "Amazon was the only retailer that fully stopped Muse at checkout."

Amazon's reasons, as Ecomtrex reports them from September, were "Meta had not told it that Muse would access Amazon, that the agent did not identify itself while browsing and that it could act in customer accounts without Amazon's knowledge." The page notes that the two companies were reported in late November to be in talks to lift the block.

## Open Isn't the Same as Ready

Put the two together and a picture appears. Most retailers didn't shut the door on a shopping agent. That doesn't mean the agent could read the shop well.

An agent that reaches checkout still has to find the right price, the right size or colour, the delivery cost and the returns terms. If those are in an image, a script or a PDF, it can guess, and guessing at checkout means a wrong order or a lost sale. My earlier post, **[The Shopping Agent Cannot Invent a Price](https://mx.allabout.network/blog/the-shopping-agent-cannot-invent-a-price.html)**, looks at the Muse UK launch from that angle: the controls around an agent govern what it may do and spend, not whether the product record it reads is right.

Amazon's block raises a second question. Should an agent say who it is and who it acts for? A site that can tell a shopping agent from a scraper can decide what to allow, and can keep a record of it. That's a conversation for retailers and agent makers to have together, and it's early days.

## What I'd Check

If you run a site, here's a calm place to start. None of this needs a rebuild.

- Read your key pages as plain text. Can a reader with no eyes find the price, the options and the terms?
- Look at what your site says to machines: robots.txt, the sitemap and any rules for AI bots.
- Ask whether your site can tell which agents visit, and whether they identify themselves.

## Where Does Your Site Stand?

If you're curious how your own site reads to an agent, we're happy to talk it through. No pressure, and no rush.

## Sources

Ecomtrex. (2026, December 7). *Meta's AI agent Muse reached checkout at every UK retailer tested except Amazon*. https://www.ecomtrex.com/en/meta-muse-uk-350-retailer-test-only-amazon-blocked/

Wisevoter Tech Desk. (2026, December 11). *Only 7% of 998 Business Websites Are AI-Ready, Network Solutions Audit Finds*. Wisevoter. https://wisevoter.com/world/us/2026/12/11/business-websites-ai-ready-network-solutions-audit
