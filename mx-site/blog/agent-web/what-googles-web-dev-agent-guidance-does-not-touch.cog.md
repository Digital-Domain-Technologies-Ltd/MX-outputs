---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "What Google's web.dev agent guidance does not touch"
description: "Google's 1 May 2026 web.dev guide tells developers to make their pages agent-friendly. The advice is sound. It also stops at the rendered HTML page. Provenance, authentication, rights, lifecycle, and off-web carriers are not in scope. MX is."
author: "Tom Cranstoun"
created: "2026-05-08"
modified: "2026-11-10"
type: "blog-post"
tags: ["agent-web", "mx", "provenance", "google", "mx-foundations", "the-gathering"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/agent-web/what-googles-web-dev-agent-guidance-does-not-touch.cog.md
  servedAt: https://mx.allabout.network/blog/agent-web/what-googles-web-dev-agent-guidance-does-not-touch.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "Google's 1 May 2026 web.dev guide tells developers to make their pages agent-friendly. The advice is sound. It also stops at the rendered HTML page. Provenance, authentication, rights, lifecycle, and off-web carriers are not in scope. MX is."
  x-mx-twinOf: https://mx.allabout.network/blog/agent-web/what-googles-web-dev-agent-guidance-does-not-touch.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/agent-web/what-googles-web-dev-agent-guidance-does-not-touch.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/agent-web/what-googles-web-dev-agent-guidance-does-not-touch.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# What Google's web.dev agent guidance does not touch

On 1 May 2026 Google's developer platform published a guide titled *Build agent-friendly websites*, at <a href="https://web.dev/articles/ai-agent-site-ux" rel="noopener">web.dev/articles/ai-agent-site-ux</a>. The article asks developers to think about how AI agents experience their pages, and gives eight specific things to do. The advice is sound. It's also a useful signal about where the conversation is moving: agent-readiness is now a mainstream developer concern, not a niche held by accessibility specialists or structured-data engineers.

What the guide is, and what it isn't, both deserve precision. It tells developers how to make a rendered HTML page legible to an agent that arrives at the URL. It doesn't tell publishers how to make the underlying file, the contract, the policy, the recorded talk, the dataset, the manuscript, legible to any agent that reads it without ever touching the page. That's a separate problem with its own scope, and Google's guide doesn't pretend otherwise.

This post is a careful read of what the guide includes, what it deliberately leaves out, and where Machine Experience (MX) picks up the work Google leaves unaddressed.

## What the guide covers

The guide is organised under three section headings: *How agents view your site*, *Build agent-friendly websites*, and *Next steps*. The concrete recommendations are eight specific properties of the rendered HTML page:

1. Every necessary action, human or agent, is reflected in the interface.
2. Page layout is stable, so an agent that takes screenshots isn't confused by buttons that move between product categories.
3. No ghost elements or transparent overlays that hide interactive elements.
4. Actionable elements use semantic HTML, prefer `<button>` and `<a>` over modified `<div>` and `<span>`.
5. Where semantic HTML isn't possible, supply `role` and `tabindex`.
6. Set `cursor: pointer` in CSS as an actionability signal.
7. Add `for` on `<label>` tags to bind them to inputs.
8. Interactive elements have a visible area of more than 8 square pixels, so they aren't filtered out by visual analysis.

Every item is a property of the rendered page: the DOM, the accessibility tree, the CSS, the choice of semantic element, the visual stability of the layout. The guide assumes the agent is looking at a page through a browser-like interface, either via the DOM or via screenshots, and tells the developer how to make it legible.

## Google's own equivalence

The strongest single line in the guide is Google's own equivalence statement:

> Everything we suggest to make a site "agent-ready" also makes sites better for humans.

That's exactly right, and it's the answer to the question some readers will be asking: *why isn't Google addressing the rest of it?* Because everything else isn't page UX. Provenance, authentication, rights, lifecycle, and off-web carriers are separate surface areas, each with its own conventions and owned by other working groups. Google's web.dev team is publishing what's in scope for web.dev. They aren't promising more; they're also not arguing the rest doesn't matter.

## What the guide does not touch

Five things, by name or by substance, are absent from the article:

- **Provenance.** Where the content came from, who authored it, when it was first published, and the unbroken chain back to source. The article doesn't mention C2PA, content credentials, or signed manifests.
- **Authentication and attestation.** No mention of cryptographic signing of content, of integrity signatures, of publisher identity attached to the asset itself.
- **Rights and licensing.** The article mentions no licence metadata, no usage permissions for AI training or inference, and no rights vocabulary such as SPDX or Creative Commons.
- **Lifecycle.** No versioning, no supersession, no retraction, no deprecation. An agent has no way to know that a previously authoritative document has been replaced.
- **Off-web carriers.** The guidance is HTML-only. It says nothing about PDF, DOCX, EPUB, MP4, audio files, CSV, ICS feeds, RSS, or Markdown, the formats in which most enterprise, government, and scholarly content actually lives.

This is the MX scope. MX picks up exactly where the guide stops.

## Google covered the page. MX covers the file

That's the framing in one line. Google's 1 May 2026 web.dev guidance is accessibility hygiene for the rendered HTML page: semantic elements, the tree that assistive technology reads, stable layouts. MX adds what the page can't carry on its own: **provenance**, **authentication**, **rights**, **lifecycle**, and the **off-web carriers** (PDF, DOCX, EPUB, MP4, audio, CSV, ICS, RSS, Markdown) where most of the world's content actually lives.

MX isn't a competitor to Google's guidance, and Google isn't competing with MX. They serve one audience toward one goal, and they sit at different layers of the same stack. A site that follows the web.dev guide and carries MX declarations is doing both jobs. A site that does only one is doing half.

Two weeks later, Google drew the same boundary itself. In mid-May 2026 its Search Central docs published an official guide to <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" rel="noopener">optimising for generative AI features</a>, which named GEO as a category and then debunked most of what is sold under it: no llms.txt, no special AI schema, no "AI chunking", no machine-flavoured rewrite of the page. What it left standing was the page done well, which is exactly the scope of this web.dev guide. Neither document reaches the file once it leaves the page, and neither claims that reach. That absence is the subject of this post.

## What this means for your content

If your job is web, design, development, performance, the web.dev guide is essential reading. Implement what it says. The eight recommendations are real work, and they pay off.

After that, ask the harder question: what happens when an agent reads your content where the page isn't present? The contract attached to a procurement portal email. The policy file lifted into a regulatory submission. The training video extracted from your course library. The dataset published once and indexed forever. Each of those is a file an agent will read in isolation, away from the page that gave it context.

For those files, MX is the discipline. <a href="https://reginald.allabout.network/" rel="noopener">REGINALD</a> is the public registry that makes the declarations verifiable - **MX makes content machine-readable; REGINALD makes it machine-trustworthy**. The standard is governed openly at <a href="https://tg.community" rel="noopener">tg.community</a>, with no single vendor, no proprietary runtime and no licensing.

Google covered the page. We cover the file. Both jobs need doing.
