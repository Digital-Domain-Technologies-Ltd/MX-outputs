---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "The agent web, Machine Experience"
description: "How AI agents and crawlers read the web: what they see, what they miss, and how to build for machines that visit once. Read the posts."
author: "Tom Cranstoun"
created: "2026-06-15"
modified: "2026-10-31"
type: "index-page"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/agent-web/index.cog.md
  servedAt: https://mx.allabout.network/blog/agent-web/index.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "Posts on how AI agents and crawlers read the web: what they see, what they miss, and how to build for the machine that visits once."
  x-mx-twinOf: https://mx.allabout.network/blog/agent-web/index.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/agent-web/index.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/agent-web/index.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The Agent Web

> Posts on how AI crawlers and agents navigate the web - what they see, what stops them, and what the next generation of web infrastructure needs to do differently.

<div class="section section" aria-label="Introduction">

<div class="section-inner" role="presentation">

Most writing about the agent web describes the future. These posts describe what's happening right now: the crawlers that run on yesterday's assumptions, the guidance documents that stop at the rendered page, and the non-English content that gets guessed at because the training corpus was never balanced.

The audience is developers, platform leads, and content owners who are deciding what to build next. The frame is practical: here is what the machines see, here is the gap, and here is what changes when the gap closes.

</div>

</div>

<div class="section section section-deep" agent-visible="true" aria-label="Posts">

<div class="section-inner" role="presentation">

## Posts

<div class="proposition-grid">

<a href="https://mx.allabout.network/blog/agent-web/what-googles-web-dev-agent-guidance-does-not-touch.html" class="proposition-card"></a>

## What Google's web.dev Agent Guidance Does Not Touch

Google's 1 May 2026 web.dev guide tells developers to make their pages agent-friendly. The advice is sound. It also stops at the rendered HTML page. Provenance, authentication, rights, lifecycle, and off-web carriers aren't in scope. MX is.

8 May 2026

<a href="https://mx.allabout.network/blog/agent-web/the-crawl-still-speaks-english.html" class="proposition-card"></a>

## The Crawl Still Speaks English

Most AI models learn the web through one archive, which is overwhelmingly English. Two years on, the share has barely moved. You can't fix the model from outside, but you can stop it guessing about your non-English content.

3 June 2026

</div>

</div>

</div>
