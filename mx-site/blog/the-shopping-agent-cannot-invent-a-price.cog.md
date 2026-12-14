---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "The Shopping Agent Cannot Invent a Price"
description: "On 23 November 2026 Meta launched its Muse agent in the UK with high-street retail partners. On 24 November Walmart said customers could shop through Muse via its Agent Gateway, with spending limits and purchase approval. Every one of those controls governs what the agent may do and spend. None checks whether the price, stock, variant and returns text the agent reads is right. That record is the retailer's."
author: "Tom Cranstoun"
created: "2026-09-06"
modified: "2026-11-25"
type: "blog-post"
tags: ["machine-experience", "agentic-commerce", "claude", "muse", "walmart", "shopping-agent", "merchant-agent", "provenance", "agents", "mx"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/the-shopping-agent-cannot-invent-a-price.cog.md
  servedAt: https://mx.allabout.network/blog/the-shopping-agent-cannot-invent-a-price.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  contextProvides:
    - "Why the agent shopping controls launched on 23 and 24 November 2026 (Meta Muse in the UK, Walmart's Agent Gateway and Agent Profiles) and the provenance gates in Anthropic's open commerce-agent blueprint all check the agent, while the product record the agent reads stays the retailer's to get right, which is the MX and REGINALD layer."
  x-mx-twinOf: https://mx.allabout.network/blog/the-shopping-agent-cannot-invent-a-price.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/the-shopping-agent-cannot-invent-a-price.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/the-shopping-agent-cannot-invent-a-price.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The Shopping Agent Cannot Invent a Price

On 23 November 2026 Meta launched Muse, its personal AI agent, in the UK for anyone aged 18 and over, on iOS, Android, [muse.ai](https://muse.ai), and WhatsApp (Meta, 2026). Meta names Christmas shopping as one of the jobs you can hand it. Its UK partners include Marks & Spencer, Debenhams Group, ASOS, Currys, easyJet, and Jet2. Muse can open a browser and fill out forms, it asks before it buys anything, and it can check out with Onelink built by Stripe or, at supported stores, Shop Pay.

On 24 November, Walmart said customers could shop its Black Friday deals directly through Muse, using the Walmart Agent Gateway (Walmart, 2026b). Orders go through Agent Profiles in the customer's Walmart account, where the shopper can set a spending limit, approve purchases and check a history of everything the agent bought. Walmart announced the gateway on 21 October 2026, with terms that agents must follow or be blocked (Walmart, 2026a). The Verge, reporting the rollout on 23 November, says Amazon and eBay have blocked AI agents from their platforms, and that Walmart calls Muse support "just the beginning" (Weatherbed, 2026).

So you can now send an agent to a named UK retailer and expect a parcel. Whether it's the right parcel depends on something none of these controls touch. Muse's approval prompt, Walmart's spending limit and its order history govern what the agent may do and spend. Walmart also says "the prices that an AI agent sees are the same prices that a human would see on Walmart.com". That's welcome, but matching a stale page just means the agent and the human see the same mistake. The seller sets the price and the stock level, names the variants, and writes the returns text, and the customer signs off on whatever the agent read.

I covered the payment side, with Stripe's agent wallet figures, in [The Agent Arrives With a Wallet](https://mx.allabout.network/blog/the-agent-arrives-with-a-wallet.html). This post is about the record, and the clearest place to see the gap is the one system that tried hardest to fence the agent in.

## What Anthropic Chose Not to Build

On 2 September 2026 Anthropic published an open blueprint for building commerce agents on Claude (Anthropic, 2026a). It has two agents. A store embeds one in its app or site, where it searches, compares, fills the cart, and answers order and returns questions in the same conversation. The other works for staff: it watches inventory, explains sales, recommends prices and promotions, and drafts campaigns. The code is Apache 2.0 with four runnable verticals, retail among them (Anthropic, 2026b). Anthropic says retailers running shopping agents on Claude see carts up to 35% larger and shoppers 60% more likely to complete a purchase. Those are the vendor's numbers, not an independent benchmark, and I'd read them as such.

It isn't a product. The FAQ is blunt: you fork the repository and own what you build, Anthropic doesn't maintain it or take contributions, and there's no service level agreement on the reference code (Anthropic, 2026c). There's no checkout; the cart goes to the route you already run, or the hosted one from your platform. There's no marketplace, and no advertising or paid placement of Claude inside any agent you build. Asked whether Anthropic is moving into commerce, the page says no: "Claude is your intelligence layer, not a storefront or checkout."

Muse visits from outside. Anthropic's agent runs on the merchant's own site, reaches its systems through an interface the shop implements, and hands the money back to its till. Either way, what the agent quotes comes from records the business keeps.

## The Line That Matters

Buried in the trust-and-safety section is the sentence I keep rereading. The shopping agent is "structurally prevented by the harness from inventing a price or a product". The README spells out how. Fencing and provenance gates run inside the tool call, alongside spending caps and memory validation, on every runtime path and before the model sees a result (Anthropic, 2026b). A figure the backend didn't return can't be quoted, and an item nobody listed won't be recommended. Cart and refund authority have hard limits, and anything past them escalates to a person.

The staff agent goes one step further. Every write it proposes, a restock, a listing fix, a price move, waits until someone on the team approves it. Nothing reaches the storefront on the agent's say-so. That's a human in command, written into the code rather than a policy document, and it's what I'd want to find when someone asks who changed that price and when.

So far, so good. Now look at what the gate checks.

## The Fence Checks the Agent, Not the Product Data

A provenance gate asks one question: did this value come from somewhere I'm allowed to trust? In the blueprint, that's your backend. The gate compares the agent's claim with what came back and refuses anything that didn't come through, which stops the model inventing and leaves the record exactly as right or wrong as it was.

And that backend is yours. The blueprint ships no connectors. The README says so in one line: "None ship; both agents reach your systems through the backend interfaces." Each deployment builds that layer over its own listings, cart, order history and policy text (Anthropic, 2026b). Shopify has published implementations against a real store, over its Admin API and checkout (Shopify, 2026). The platform or merchant supplies the record; the blueprint supplies the fence around it.

So the trust question moved rather than went away. The agent will never invent a price, but it'll faithfully quote the stale one still sitting in your data. It'll never invent a returns window, but if your policy is a PDF nobody turned into text, it has nothing to cite and either refuses or falls back to "check the website". The fence holds. The sale is still lost, and the customer still gets the wrong answer, only now it arrived with a gate's blessing. Muse's approval prompt and Walmart's spending limit work the same way: they confirm someone agreed, and can't tell whether what they agreed to was true.

That's a provenance problem on the content side, and it's the one MX exists to solve. A price that carries where it came from, when it was set, and who set it can be served with its evidence attached. A policy declared as structured, dated, attributed text is one the agent can quote and the gate can trace. REGINALD adds the other half: an attested record that says this entry is current and its publisher still stands behind it. Readable, attributable, corroborated. The blueprint assumes that record exists. Most product data doesn't carry it yet.

## The Check to Run Before 27 November 2026

Black Friday falls on 27 November 2026. Before then, pick the page you expect to sell most from and check it as an agent will. View the page source and search for `"@type": "Offer"`. Schema.org defines `Offer` with `price`, `priceCurrency`, `availability` and `priceValidUntil` (Schema.org, n.d.), so confirm all four are there and that the figures match your till and your warehouse. Then switch images off and read what's left. Each variant (size, shade, capacity) should be named in words, not only shown in a photo, and the returns window should be plain text on the page or one link away, never a scanned PDF.

If any of those answers lives only in an image or a document the agent can't open, fix that page first, then the next one down your sales list. Whoever sends Muse to your site will approve the order on what it found there.

## References

Anthropic. (2026a, September 2). Building commerce agents with Claude. *Claude Blog*. <https://claude.com/blog/claude-for-commerce-agents>

Anthropic. (2026b). *Claude Commerce Agents* [Source code, README]. GitHub. <https://github.com/anthropics/commerce-agents>

Anthropic. (2026c). Build commerce agents with Claude. <https://claude.com/solutions/commerce>

Meta. (2026, November 23). Introducing Muse in the UK: A personal AI agent you control. *Meta Newsroom*. <https://about.fb.com/news/2026/11/introducing-muse-in-the-uk-a-personal-ai-agent-you-control/>

Schema.org. (n.d.). Offer. <https://schema.org/Offer>

Shopify. (2026). *Claude for Commerce examples* [Source code]. GitHub. <https://github.com/Shopify/claude-for-commerce-examples>

Walmart. (2026a, October 21). Walmart makes it possible for agents to shop on behalf of customers, while keeping customers in control. *Walmart Corporate*. <https://corporate.walmart.com/news/2026/10/Making-It-Possible-for-Agents-to-Shop-on-Behalf-of-Customers>

Walmart. (2026b, November 24). Walmart's Black Friday deals continue. Meta's Muse can now shop them, too. *Walmart Corporate*. <https://corporate.walmart.com/news/2026/11/black-friday-deals-with-meta-muse>

Weatherbed, J. (2026, November 23). Meta Muse can do your Black Friday shopping at Walmart. *The Verge*. <https://www.theverge.com/ai-artificial-intelligence/1039874/walmart-agent-gateway-meta-muse-black-friday>
