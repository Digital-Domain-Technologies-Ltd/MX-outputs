---
"@context": https://mx.allabout.network/canon/context.json
title: "Brussels picked the open standard. That is the bet MX made."
description: "On 10 June 2026 the European Commission published its final Code of Practice on Transparency of AI-generated Content. It is voluntary, but the Article 50 transparency obligations it helps you meet are not, and they apply on 2 August 2026. The part worth noticing is the Commission's choice to promote open, interoperable marking rather than invent a new mechanism. That is the bet MX and The Gathering made from the start."
author: "Tom Cranstoun"
created: "2026-06-13"
modified: "2026-11-28"
type: "blog-post"
tags: ["mx", "provenance", "eu-ai-act", "article-50", "c2pa", "content-credentials", "open-standards", "reginald"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/industry/the-commission-chose-open-standards.md
  servedAt: https://mx.allabout.network/blog/drafts/industry/the-commission-chose-open-standards.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "On 10 June 2026 the European Commission published its final Code of Practice on Transparency of AI-generated Content. It is voluntary, the Article 50 transparency obligations it supports apply on 2 August 2026, and the Commission chose to promote open, interoperable marking rather than a new mechanism. That is the approach MX and The Gathering were built on."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/industry/the-commission-chose-open-standards.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/industry/the-commission-chose-open-standards.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Brussels picked the open standard

13 June 2026 · Tom Cranstoun · 7 min read

Tags: MX · Provenance · Open standards · EU AI Act · Article 50 · C2PA · Content Credentials · REGINALD

**Index**

- [What the Commission published](#what-the-commission-published)
- [The part worth noticing](#the-part-worth-noticing)
- [Marking is a floor, not the whole house](#marking-is-a-floor-not-the-whole-house)
- [Watermarks and Content Credentials are partners, not rivals](#watermarks-and-content-credentials-are-partners-not-rivals)
- [Eight weeks](#eight-weeks)
- [What to do before August](#what-to-do-before-august)

## What the Commission published

On 10 June 2026 the European Commission published its final [Code of Practice on Transparency of AI-generated Content](https://digital-strategy.ec.europa.eu/en/news/commission-publishes-code-practice-marking-and-labelling-ai-generated-content). It's a voluntary code. It sets out practical steps to help providers and deployers of generative AI meet the transparency obligations in Article 50 of the AI Act. Those obligations are to label deepfakes and AI-generated or AI-manipulated text published on matters of public interest, and to tell people when they're talking to a machine rather than a person.

**Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

Read the two facts together and the picture is clear. The Code is voluntary. The obligation it helps you meet isn't, and the date is fixed: Article 50 applies on 2 August 2026. The Code is the practical path to get there, not an alternative to getting there.

## The part worth noticing

The headline is the deadline. The interesting part is the method. The Commission could have invented a new marking mechanism and told the industry to implement it. It didn't. It chose to promote open, interoperable marking built into the tools and platforms people already use, the approach behind the design of C2PA Content Credentials.

That's the right call, and I have been arguing for it since before there was a deadline. A label a person sees is only as good as the signal underneath it. The only marking that survives contact with real content distribution, where files are copied, transcoded, re-hosted, and stripped of context, is an open and interoperable one. A proprietary mark works until the file leaves the system that made it. An open one travels.

This is the founding bet of MX and of [The Gathering](https://mx.allabout.network/the-gathering/), the community body that governs the standard. We don't invent mechanisms where good open ones exist. We defer to them. Where Dublin Core, Schema.org, EXIF, XMP, the IETF signature work and C2PA already cover the ground, MX uses them rather than redrawing them. A regulator reaching the same conclusion in print isn't a threat to that bet. It's the bet paying off.

## Marking is a floor, not the whole house

Here is where I want to be precise, because it's easy to overclaim and I would rather not.

The Code, and Article 50 behind it, is about one thing: marking AI-generated content so a reader can tell it was made or altered by a machine. C2PA owns the hard part of that for media: a cryptographic manifest bound into an image, a video or an audio file, recording how it was made. That's a real, well-built primitive, and MX doesn't compete with it.

MX is the layer above. C2PA is bound to media files. MX carries provenance for any addressable artefact: a web page, a PDF, a contract, a price list, a dataset, a line of code. A claim made under MX can embed a C2PA manifest as its evidence. Equally, a C2PA manifest can be the basis for issuing one. The two are complementary by design. Where C2PA stops at the edge of media, MX keeps going, into every other kind of file an AI agent reads on its way to quoting you to a buyer you'll never meet.

So the Code doesn't make MX redundant. It strengthens the floor MX stands on, and it leaves MX's own job exactly where it was: making every file legible and checkable, not just the pictures.

## Watermarks and Content Credentials are partners, not rivals

One more distinction, because it gets muddled constantly and the muddle matters.

Watermarking and Content Credentials aren't competing answers to the same question. They answer different ones. A watermark is hidden in the content itself, so it survives a screenshot, a re-encode or a crop, when the metadata has been stripped away. Signed provenance carries verifiable history: who made this, when, and whether it has been altered since. The [Content Authenticity Initiative](https://contentauthenticity.org/blog/durable-content-credentials) frames durable transparency as needing both, plus content fingerprinting as a third pillar, and that framing is correct. The EU's Code reflects the same thinking.

MX, and [REGINALD](https://mx.allabout.network/reginald/) as its signing layer, live firmly on the signed-provenance side. We make the verifiable-history half: the signed, dated, readable record that says a file is the one its author published, unaltered. We don't do watermarking, and I'm not going to pretend otherwise. Watermarking is a robustness primitive that belongs with the people who build it well; MX references it, it doesn't absorb it. If someone tells you a single product gives you durable transparency on its own, they're selling you half the answer and calling it the whole one.

## Eight weeks

Eight weeks from now, if you ship or deploy generative AI whose output touches someone in the EU, you need provenance in production. Not a signed PDF in a drawer. Provenance the file carries with it, that a regulator, an auditor, or a buyer can check when an AI-mediated decision is made, the only moment that counts.

Let me be honest about what MX does and doesn't do here, because the temptation to oversell at a deadline is exactly when honesty earns its keep. MX and REGINALD don't make you compliant with the AI Act. Compliance is a legal duty that stays with you. What they do is make the documentation you have to produce anyway into something structured, machine-readable, tamper-evident, and verifiable on request. Sold as compliance in a box, that collapses on the first inquiry. Sold as queryable, verifiable evidence, it's precisely the thing a regulator, an auditor, and a buyer request.

## What to do before August

Four things, in order, none of which require waiting for anyone:

- **Find out what machines already see.** Most publishers have no inventory of how they appear to an AI agent. Audit the surfaces that get read and quoted before you change anything.
- **Mark the high-stakes files first.** A price, a regulatory disclosure, a public statement, a piece of brand media. Anywhere a hallucination or a misquote would cost you.
- **Sign what you mark.** A mark a reader can't check is a claim, not evidence. Use the open authentication standards; the signing layer exists for that.
- **Make the signals findable.** A signed file no machine can find is no signature at all. Link it from your sitemap, your feeds and your `llms.txt`.

Brussels has told you the direction of travel and given you a date. The direction is open, interoperable, checkable provenance. The date is 2 August. The pleasant surprise, for once, is that the regulator and the open-standards community want the same thing, and what you do to meet the one serves the other.

------------------------------------------------------------------------

*Sources: the European Commission's [Code of Practice on Transparency of AI-generated Content](https://digital-strategy.ec.europa.eu/en/news/commission-publishes-code-practice-marking-and-labelling-ai-generated-content), published 10 June 2026; and the Content Authenticity Initiative on [durable Content Credentials](https://contentauthenticity.org/blog/durable-content-credentials).*

**New to Machine Experience?**

If you want the grounding, the [Learn](https://mx.allabout.network/learn/) section starts at [what MX is](https://mx.allabout.network/learn/what-is-mx.html) and the [principles it builds on](https://mx.allabout.network/learn/key-principles.html). [Provenance you can see](https://mx.allabout.network/blog/provenance-you-can-see.html) is the long-form on checkable evidence, and [What's a COG?](https://mx.allabout.network/cog.html) is the short reference for the record format.

**About the author**

Tom Cranstoun is an Agent Experience (AX) audit pioneer and the founder of Machine Experience (MX) and its community, and author of the MX book series. He consults on MX strategy through Digital Domain Technologies Ltd. He started working on computers in 1977 and turned it into his career in 1979.
