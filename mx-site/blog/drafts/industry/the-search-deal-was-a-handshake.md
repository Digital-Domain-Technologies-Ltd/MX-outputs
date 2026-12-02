---
"@context": https://mx.allabout.network/canon/context.json
title: "The Search Deal Was a Handshake"
description: "For twenty years the web ran on an unwritten bargain: search engines crawled your content and sent readers back to you. AI answers broke it, and now both sides are reaching for blunt instruments, walls on one side and charge-everyone tollbooths on the other. The Pew and Cloudflare numbers are real. What is missing is the part nobody ever wrote down: machine-readable terms, per resource, and proof they were honoured."
author: "Tom Cranstoun"
created: "2026-06-08"
modified: "2026-11-28"
type: "blog-post"
tags: ["ai-search", "crawlers", "pay-per-crawl", "publishers", "provenance", "terms-of-use", "governance", "mx", "reginald"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/industry/the-search-deal-was-a-handshake.md
  servedAt: https://mx.allabout.network/blog/drafts/industry/the-search-deal-was-a-handshake.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "Why the old crawl-and-cite search bargain broke, what the Pew and Cloudflare 2025 numbers actually say, and why machine-readable per-resource terms plus verifiable attestation are the missing middle between bot walls and charge-everyone tollbooths."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/industry/the-search-deal-was-a-handshake.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/industry/the-search-deal-was-a-handshake.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The Search Deal Was a Handshake

In June 2026 a friend sent me a screenshot. It was one of those posts that does the rounds because it names something everyone has half-felt: AI search broke the deal the web ran on, and now the web is trying to break it back. The post called the AI answer layer a tollbooth that copied the map, blocked the road, and started charging everyone to get home.

I checked the facts in it, because confident posts about regulators and platforms are usually a little ahead of the evidence. This one wasn't. The numbers hold up. That's what made me want to write the part the post leaves out.

## The deal nobody signed

For twenty years the web ran on a bargain that no one ever wrote down. A search engine crawled your content for free. In exchange, when someone searched, it sent them to you with a link and a snippet, and you got the visit. Crawl in, traffic out. Nobody signed it. There was no contract, no schedule of terms, no machine either side could point to and say "this is what we agreed". It was a handshake, held in place by mutual interest and the absence of a better idea.

A handshake works right up until the interests stop lining up. They have now stopped.

## What actually changed, in numbers

The [Pew Research Center](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) measured the break in July 2025. Users who saw an AI summary on a Google results page clicked through to a traditional link in 8% of visits. Users who saw no summary clicked through in 15%. So the answer box didn't nudge clicking, it roughly halved it. And the link inside the summary, the citation that was meant to keep the old bargain alive in a new shape, got clicked in 1% of visits. The crawl still happens. The traffic back doesn't.

The other side of the road moved at the same time. In July 2025 [Cloudflare](https://blog.cloudflare.com/introducing-pay-per-crawl/) became the first major infrastructure provider to block AI crawlers by default. Every new domain on the network is now asked, on sign-up, whether to let AI crawlers in at all. Alongside it Cloudflare launched pay per crawl: a crawler either presents payment intent in its request headers and gets the content, or it gets back an HTTP 402, Payment Required, with a price. Publishers pick per crawler: allow, charge, or block.

Both numbers are real, and together they describe a standoff. One side stopped sending traffic. The other side started building tollbooths. Neither move repairs the bargain. Each is a blunt instrument reaching for bargaining power the handshake never had to define.

## A tollbooth without a schedule is a wall with a card reader

I want to be fair to pay per crawl, because it's the more interesting of the two moves. It's the first time the web has had a standard way for a page to say "access has a price" to a machine and have it understand the answer. That's a real primitive, and it's overdue.

But a tollbooth is only as good as its schedule. A 402 with one domain-wide price treats the front page and the archive, the press release and the proprietary dataset, the public explainer and the paywalled report, as the same thing. It answers one question, will you pay, and stays silent on everything that governs reuse. May this be quoted with attribution but not used for training? May an accessibility tool read it aloud for free while a model pays to ingest it? Is this fact something the publisher holds, or a paraphrase three hops from the source? Charge-everyone isn't a contract. It's a wall with a bolted-on card reader. It turns away the crawler that would have ranked you and the screen reader that would have read you to a blind visitor, right alongside the scraper you feared.

Regulators have started to circle the same gap from the transparency side. On 3 June 2026 the UK's Competition and Markets Authority imposed its first conduct requirement on Google Search under the Digital Markets, Competition and Consumers Act 2024. It ordered Google to give publishers per-feature, disaggregated engagement data for AI search, and controls to withhold content from it. The direction is the same one the tollbooth points at: when a machine uses your content, the terms of that use should be explicit, attributable, and readable by both sides.

> **Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

## The missing middle

The handshake failed because it was never written in a form either party could read back. A wall fails because it answers the wrong question, in or out, to an audience that's never one thing. A flat tollbooth fails because it answers only "how much", once, for content that carries dozens of different intentions.

The middle ground is what MX has worked on from the start: terms that travel with the resource, written so a machine can read them without a lawyer in the loop. Not a site-wide yes or no in a robots file, and not a single price at the edge, but a declaration attached to the content itself. What this is. Who made it. What an agent may do with it: quote, summarise, train, ingest, embed, and on what terms for each. The page stops being a thing a crawler either takes or is denied, and becomes a thing that states its own terms of use, per resource, in a carrier the machine already parses.

That's the half that makes content machine-readable. There's a second half, because a term nobody can verify is just a wish. A declaration that says "do not train on this" or "this figure is attested by the publisher" changes nothing on its own. It only matters if the agent on the other side can check that it's genuine, came from who it says, and hasn't been altered since. That check has to run on the reader's side, against an identity it can resolve independently, the same way a browser verifies a certificate without phoning the company. This is the layer REGINALD adds: a way for any claim, terms included, to carry proof.

Two pillars, the way we always frame it. MX makes the content machine-readable, so the terms are legible. The signing layer makes it machine-trustworthy, so the terms are enforceable by verification rather than by hope. With both, the exchange the handshake used to carry becomes explicit and accountable. A crawler reads the terms, honours them or doesn't, and either way there's a record. A publisher charges for the dataset and gives the explainer away, in the same breath, to the same machine. An auditor walking back from an AI answer can see what it leaned on and whether the terms attached to that source allowed it.

## The deal does not have to stay broken

The screenshot was right that the old bargain is gone, and that the moves replacing it so far are crude. Where I would push past the post is its ending. A tollbooth isn't the end state. It's the first clumsy admission that the handshake needed terms, made by the one party with a card reader and no schedule to put behind it.

The web doesn't need to choose between giving everything away and charging for the privilege of being read. It needs the thing the handshake skipped: terms a machine can read, attached to each resource, and proof that the terms are real. Build that, and the road reopens, except this time the deal is written down, and both sides can check it.

If you want to talk through what machine-readable terms of use and verifiable provenance look like on real content, reach us at <info@cognovamx.com>.

## Sources

- [Pew Research Center: Google users are less likely to click on links when an AI summary appears (22 July 2025)](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/)
- [Cloudflare: Introducing pay per crawl (1 July 2025)](https://blog.cloudflare.com/introducing-pay-per-crawl/)
- [Cloudflare press release: a permission-based approach to AI crawlers (1 July 2025)](https://www.cloudflare.com/press/press-releases/2025/cloudflare-just-changed-how-ai-crawlers-scrape-the-internet-at-large/)
- [Society for Computers & Law: CMA imposes new conduct requirement on Google Search under the DMCC Act](https://www.scl.org/cma-imposes-new-conduct-requirement-on-google-search-under-the-dmcc-act/)
