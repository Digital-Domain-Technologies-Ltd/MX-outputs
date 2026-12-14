---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "MX and Cryptocurrency: Drawing the Line"
description: "Cryptocurrency is the part of the blockchain world MX has the least to do with. Why the line falls cleanly across the set of posts on MX and crypto."
author: "Tom Cranstoun"
created: "2026-05-17"
modified: "2026-11-10"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/use-cases/mx-and-cryptocurrency-drawing-the-line.cog.md
  servedAt: https://mx.allabout.network/blog/use-cases/mx-and-cryptocurrency-drawing-the-line.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "Cryptocurrency is the part of the blockchain world MX has the least to do with. Why the line falls cleanly across the set of posts on MX and crypto."
  x-mx-twinOf: https://mx.allabout.network/blog/use-cases/mx-and-cryptocurrency-drawing-the-line.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/use-cases/mx-and-cryptocurrency-drawing-the-line.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/use-cases/mx-and-cryptocurrency-drawing-the-line.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# MX and Cryptocurrency: Drawing the Line

Cryptocurrency is the part of the blockchain world MX has the least to do with. Not because there is a gap to close, but because the two are answering different questions and barely overlap. This post draws that line plainly, and ties together the set of posts on MX and crypto.

## Two things called the same name

"Blockchain" and "crypto" get used as if they name one thing. They do not. A chain can be put to two quite different uses, and the difference decides whether MX has anything to offer.

A chain can be a record system: anchoring document hashes, provenance trails, credentials, and registries. A chain can also be a currency: a tradeable financial instrument made of tokens, coins, balances, and transfers. The same technology, two purposes.

MX relates to the first use and not the second. That is the line, and the rest of this post explains why it falls there.

## Why MX has nothing to add to a currency

A cryptocurrency's content, if you can call it that, is account balances and transactions. There is no document to publish, no article for an agent to read, and no record to expose as structured human-and-machine-readable content.

The discovery and structure work MX does has nothing to act on here. An AI agent does not need MX to find out what a coin is worth; it queries an exchange or a node. The thing MX makes discoverable is not the thing a currency produces.

There is also a design point. As [the first post in this set](https://mx.allabout.network/blog/use-cases/what-blockchain-and-crypto-have-to-do-with-mx.html) explained, MX deliberately has no token, no coin, nothing to trade or stake. A currency is, by definition, the thing MX chose not to be. MX and cryptocurrency therefore belong to different categories; they never competed, and they never complemented.

## Where a thin connection exists

One narrow connection is worth naming so it is not mistaken for more than it is.

A crypto project (the company or foundation, not the coin) publishes ordinary content: documentation, a whitepaper, governance proposals, and disclosures. That content is web content like any other, and MX applies to it exactly as it would to any publisher. That is MX relating to a company that happens to work in crypto, however, not MX relating to the currency itself.

## How the set fits together

This post is one of a set, and cryptocurrency is the right place to draw them together because it is the boundary the others work up to.

[What Blockchain and Crypto Have to Do with MX](https://mx.allabout.network/blog/use-cases/what-blockchain-and-crypto-have-to-do-with-mx.html) makes the first point: MX is not a blockchain or a crypto project. It uses public-key cryptography, as blockchain does, but there is no ledger, no consensus mechanism, and no token. The signed-registry model behind REGINALD is closer to Certificate Transparency than to a chain.

[Is MX Useful to Blockchain?](https://mx.allabout.network/blog/use-cases/is-mx-useful-to-blockchain.html) turns to the other side. Not depending on a chain is not the same as opposing one. When a chain is used as a record system, MX is the layer that makes the on-chain record's content discoverable and readable by machines. A chain proves a record is genuine; MX helps a machine find it and understand what it is for.

[NFTs and MX](https://mx.allabout.network/blog/use-cases/nfts-and-mx.html) is the sharpest worked example. An NFT sits on the seam: the token is crypto, but it points at off-chain content. The chain proves who owns the token. It does little about whether the content the token points at still exists, is unaltered, or can be read. That gap, discovery and integrity for off-chain material, is MX's job.

This post completes the picture. Cryptocurrency is the case where the line is cleanest: MX is not useful to a currency as money, and does not try to be.

## Where the line falls

MX is not a blockchain. MX is useful to blockchain as a record system. MX is not useful to cryptocurrency as money.

Those three statements are consistent, and stating them together stops a reader sliding from one to the next by accident, from "MX works with blockchain" to "MX is somehow a crypto play." It is not. MX uses cryptography to make content discoverable and its provenance attestable. That work is valuable wherever there is content to publish. A currency does not publish content, so the line falls there, and it falls cleanly.
