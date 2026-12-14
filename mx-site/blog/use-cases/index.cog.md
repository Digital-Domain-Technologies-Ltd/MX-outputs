---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Use cases, Machine Experience"
description: "Worked-case posts on where MX applies, where it does not, and how it sits next to adjacent technologies. Each set is read in order; the last post in each set is the integrator."
author: "Tom Cranstoun"
created: "2026-05-31"
modified: "2026-10-31"
type: "index-page"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/use-cases/index.cog.md
  servedAt: https://mx.allabout.network/blog/use-cases/index.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "Worked-case posts on where MX applies, where it does not, and how it sits next to adjacent technologies. Each set is read in order; the last post in each set is the integrator."
  x-mx-twinOf: https://mx.allabout.network/blog/use-cases/index.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/use-cases/index.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/use-cases/index.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Use cases

> Worked-case posts. Each set covers one adjacent technology or decision space, in suggested reading order.

<div class="section section" aria-label="Introduction">

<div class="section-inner" role="presentation">

A use-case set is a small group of posts that work through one question together. Each post stands on its own. Read in order, they make a more complete argument than any single post can carry. The last post in a set is the integrator: it ties the others together and states the line plainly.

The first set covers MX, blockchain, NFTs, and cryptocurrency. It's the question that comes up most often when MX is introduced to people who have seen the blockchain wave already, and it deserves a plain answer. The standalone posts that follow cover specific buyer scenarios where MX changes the operational picture.

</div>

</div>

<div class="section section section-deep" agent-visible="true" aria-label="MX and the blockchain world">

<div class="section-inner" role="presentation">

## MX and the blockchain world

Four posts on what MX shares with blockchain, what it doesn't, where it adds something to a chain-as-record-system, and where it has nothing to say. Read in order; the fourth post draws the line.

<div class="proposition-grid">

<a href="what-blockchain-and-crypto-have-to-do-with-mx.html" class="proposition-card"></a>

## 1. What Blockchain and Crypto Have to Do with MX

MX isn't a blockchain or a crypto project. It uses the same primitive (public-key cryptography) for a different job, with no ledger, no consensus, and no token.

17 May 2026 <a href="is-mx-useful-to-blockchain.html" class="proposition-card"></a>

## 2. Is MX Useful to Blockchain?

When a chain is used as a record system rather than a currency, MX is the discovery and structure layer that makes the on-chain record's content readable by machines.

17 May 2026 <a href="nfts-and-mx.html" class="proposition-card"></a>

## 3. NFTs and MX

An NFT proves ownership of a token. It does little about whether the content the token points at still exists, is unaltered, or can be read. That gap is MX's job.

17 May 2026 <a href="mx-and-cryptocurrency-drawing-the-line.html" class="proposition-card"></a>

## 4. MX and Cryptocurrency: Drawing the Line

Cryptocurrency is the part of the blockchain world with the least connection to MX. The integrator for the set, with the line stated plainly.

17 May 2026

</div>

</div>

</div>

<div class="section section section-deep" agent-visible="true" aria-label="Compliance and regulated publishing">

<div class="section-inner" role="presentation">

## Compliance and regulated publishing

Standalone posts on where MX changes the operational picture for organisations publishing under regulatory pressure.

<div class="proposition-grid">

<a href="proving-what-you-published.html" class="proposition-card"></a>

## Proving What You Published: MX as a Compliance Defence, RAG as the Reader

Under the European Accessibility Act, regulated publishers are being asked to show what they published and when. RAG reads. MX proves. The two work on different sides of the publisher and consumer boundary.

21 May 2026 <a href="how-agents-discover-metadata.html" class="proposition-card"></a>

## How Agents Discover Metadata: Carrier-Neutrality, Content Negotiation, and the Optional Cog

How structured COG metadata stays with the page when Markdown becomes HTML, how HTTP content negotiation serves both humans and machines, and why the .cog extension is purely an optional human marker.

21 May 2026

</div>

</div>

</div>
