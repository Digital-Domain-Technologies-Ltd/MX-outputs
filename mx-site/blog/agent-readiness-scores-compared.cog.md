---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Not All Agent-Readiness Scores Measure the Same Thing"
description: "Two prominent tools gave the same site a score of 33 and 100 in the same week. Neither was wrong. Here is what is actually being measured, and what to do with that information."
author: "Tom Cranstoun"
created: "2026-04-23"
modified: 2026-12-22
version: "1.0"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/agent-readiness-scores-compared.cog.md
  servedAt: https://mx.allabout.network/blog/agent-readiness-scores-compared.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/blog/agent-readiness-scores-compared.html
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "Two prominent tools gave the same site a score of 33 and 100 in the same week. Neither was wrong. Here is what is actually being measured, and what to do with that information."
  x-mx-twinOf: https://mx.allabout.network/blog/agent-readiness-scores-compared.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/agent-readiness-scores-compared.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/agent-readiness-scores-compared.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Not All Agent-Readiness Scores Measure the Same Thing

A documentation site owner tried two public agent-readiness scorers in the same week. Cloudflare's [isitagentready.com](http://isitagentready.com) gave her site 33 out of 100. Fern's Agent Score, powered by the Agent-Friendly Documentation Spec, gave it 100 out of 100. Nothing had changed between the two tests.

She was not the victim of a fluke or a bug. Both scores were, in their own terms, accurate. What they measured were two different things, neither of which was "is your site actually useful to AI agents".

This post explains why the divergence happened, what it means for anyone trying to make their site more agent-readable, and what a different kind of audit looks like.

## The structural problem with vendor-led scoring

Both tools were built by companies with strong commercial interests in a particular version of the agent-web future.

Cloudflare built isitagentready to assess whether a site implements the discovery infrastructure that Cloudflare's tooling reads, `.well-known/mcp-server-card.json`, `.well-known/api-catalog.json`, and similar endpoints. If your site implements Cloudflare's preferred protocols, it scores well. If it does not, it does not. The tool is genuinely useful for understanding how a Cloudflare-centric agent pipeline sees your infrastructure. It is less useful for understanding how most agents see your content.

Fern built the Agent-Friendly Documentation Spec, and then built afdocs to measure compliance with it. The spec is thoughtfully designed for developer documentation. A site that follows it scores 100. A site on a different platform, or one that follows different conventions that serve agents equally well, may score much lower, not because it is worse for agents, but because it does not implement the specific choices Fern made when writing the spec.

The documentation site that scored 33 and 100 was not broken. She had no Cloudflare infrastructure and no Fern stack. Her content was well-structured and her served HTML was clean. Neither score captured that.

## What server logs actually show

Credit where it is due: the data point at the centre of this section comes from Dachary Carey's [analysis of agent-readiness scoring tools](https://dacharycarey.com/2026/04/18/what-agent-score-can-tell-you/), published in April 2026. Carey checked server logs for requests to the `.well-known` endpoints that isitagentready measures. Despite receiving substantial agent traffic, zero requests came in to those endpoints from coding agents.

The protocols are real. The endpoints exist. Agents just do not read them at scale yet. Acting on an isitagentready score by rushing to implement Cloudflare-specific infrastructure is, right now, optimising for a tool's preferences rather than for agent behaviour.

This may change. Standards that begin as vendor proposals can ratify and achieve broad adoption, that is how much of the web was built. But "may become standard" is not the same as "is standard". Investing in vendor-specific infrastructure before the foundational layers are solid is working in the wrong order.

## What matters more than vendor scores

Before any `.well-known` endpoint matters, agents need to be able to read your site. That requires:

- Served HTML that contains your content without requiring JavaScript execution. Server-side agents, those behind ChatGPT, Claude, Perplexity, fetch raw HTML and parse it. If your content loads via JavaScript, they see nothing.
- Semantic structure that tells agents what each part of the page is: `<main>`, `<article>`, `<nav>`, proper heading hierarchy. Without these, agents extract text from a flat document, guessing at what matters.
- [Schema.org](https://schema.org) JSON-LD that makes entity relationships explicit. A `Product` with an `Offer` containing an `@id` and a `priceCurrency` tells an agent everything it needs to know about a transaction. A price in a `<span>` with a CSS class tells it nothing reliable.
- llms.txt gives agents a curated map of what the site contains and what access policy applies. Not because all agents read it today, but because those that do get far more efficient access to your content.

These are the layers that reach the widest range of agents, on the widest range of platforms, without requiring anything specific to any vendor's infrastructure.

## How the AX audit differs

The Web Audit Suite takes a different approach to scoring.

The audit is platform-agnostic. It runs against any site, Shopify, WordPress, static HTML, AEM, a custom stack. It measures what the site does, not whether it implements any particular platform's conventions. A Shopify store and a hand-coded static site are scored on the same criteria.

Every AX (agent experience) audit report includes a consultant's review of the automated findings, a second pass that separates what the data shows from what it means. Automated tools can measure what is present and absent. They cannot verify whether a finding is genuine or an artefact of the audit conditions. They cannot read a page and assess whether the content is well-structured for agent comprehension, or recognise a platform-specific pattern that looks like a gap but is actually correct.

Each audit adds to a body of pattern knowledge. When a finding appears repeatedly across sites on the same platform, the audit learns to frame it as a platform characteristic rather than a site-specific gap. When a new agent behavior emerges, a new way agents parse served HTML, a new discovery path that actually receives traffic, it enters the scoring model. Vendor-specific tools optimize for static compliance. Audits that accumulate findings can adapt.

Vendor-protocol signals are collected but not scored. The audit probes for `.well-known/agent-card.json`, `.well-known/ai-plugin.json`, `.well-known/mcp-server-card.json`, and the other vendor-promoted endpoints. It records what is present and reports these as informational notes, not findings. The site owner can see what the broader ecosystem is watching for, without being penalized for not yet implementing it.

The report goes beyond a number to include ROI prioritization, which improvements will reach the most agents for the least effort, engagement options for different levels of investment, and business context. A score of 67 is only useful if you know what it would take to reach 80, which finding to fix first, and what agent capability each improvement unlocks.

## A comparison

| Dimension | isitagentready (Cloudflare) | afdocs (Fern) | AX audit |
|----|----|----|----|
| Protocol basis | Cloudflare-authored | Fern-authored | IETF / W3C / [Schema.org](https://schema.org) / community |
| Platform-agnostic | No | No | Yes |
| Measures real content accessibility | Partial | Partial | Yes |
| Human reviewer in the loop | No | No | Yes |
| Learns from accumulated audits | No | No | Yes |
| Business recommendations and ROI | No | No | Yes |
| Vendor-specific protocol signals | Scored | Scored | Collected, not scored |

## What to do with third-party scores

They are not useless. isitagentready gives you a clear picture of how a Cloudflare-centric agent pipeline sees your infrastructure. afdocs is an excellent guide if you are building developer documentation on a Fern-compatible stack. Run both if you are curious about your ecosystem exposure.

But neither should drive investment decisions on its own. A score of 33 from a tool that measures Cloudflare-specific infrastructure is not a mandate to build Cloudflare-specific infrastructure. A score of 100 from a spec-compliance tool is not a guarantee that agents can successfully use your site.

The question to ask is simpler: can an agent fetch my served HTML, parse its structure, find what it needs in [Schema.org](https://schema.org) markup, and discover more of my site through a well-formed llms.txt and robots.txt? Those answers do not require a vendor-specific score. They require an audit.

------------------------------------------------------------------------

*The Web Audit Suite is the tool behind AX audit reports. It measures the metadata stack, semantic HTML, discovery files, [Schema.org](https://schema.org) coverage, WCAG patterns, and MX governance, and surfaces what agents can and cannot access. [Get in touch](https://mx.allabout.network/about/contact.html) if you would like an audit of your site.*
