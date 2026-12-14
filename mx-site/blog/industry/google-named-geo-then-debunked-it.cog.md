---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Google Named GEO, Then Debunked Most of It"
description: "In May 2026 Google's Search Central docs named generative engine optimization as a real thing, and in the same update told you most of what is sold under that name does nothing. The tactics it crossed out were never the MX claim. What survives is the floor MX builds on, plus the one layer Google Search is not in the business of giving you: provenance."
author: "Tom Cranstoun"
created: "2026-06-13"
modified: "2026-11-23"
type: "blog-post"
tags: ["seo-geo-aeo", "commentary", "provenance", "mx-foundations", "google"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/industry/google-named-geo-then-debunked-it.cog.md
  servedAt: https://mx.allabout.network/blog/industry/google-named-geo-then-debunked-it.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "In May 2026 Google's Search Central docs named generative engine optimization as a real thing, and in the same update told you most of what is sold under that name does nothing. The tactics it crossed out were never the MX claim. What survives is the floor MX builds on, plus the one layer Google Search is not in the business of giving you: provenance."
  x-mx-twinOf: https://mx.allabout.network/blog/industry/google-named-geo-then-debunked-it.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/industry/google-named-geo-then-debunked-it.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/industry/google-named-geo-then-debunked-it.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Google Named GEO, Then Debunked Most of It

In May 2026 Google updated its Search Central documentation with an official guide to <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" rel="noopener">appearing in generative AI features on Google Search</a>. For the first time, Google's own docs name the thing: GEO, for generative engines. AEO, for answer engines, is there too. After two years of practitioners arguing about whether the category was real, Google put it in writing. GEO is a thing now, officially.

Then, in the same update, Google quietly torched most of what's being sold under that name.

That's the part that matters. Everyone tunes their pages for Google, and the company has now published the list of GEO tactics that do nothing. It's a long one. It reads like an itemised GEO invoice with most of the line items crossed out.

## The tactics Google just crossed out

Google's mythbusting section is blunt. You don't need any of the following to appear in its generative AI results:

- **llms.txt.** In Google's words, you don't need to create new machine-readable files, AI text files, markup, or Markdown to appear in generative AI search. The Search team had been comparing llms.txt to the old keywords meta tag for months. Now it's in the docs.
- **Special schema for AI.** Structured data isn't required for generative AI search, and there's no special schema.org markup you bolt on to win citations.
- **"AI chunking."** Breaking your content into bespoke chunks for the model isn't a requirement. The chunking-as-a-service pitch is smoke.
- **AI-specific rewrites.** You don't write a separate, machine-specific version of your page. The same page that serves a human serves the model.
- **Inauthentic mentions.** Manufacturing brand mentions to game the answer engines is a tactic Google warns against, not one it rewards.

Compare that list with the GEO retainers people describe in their posts. A "structured data stack". An "llms.txt implementation". An "AI chunking strategy". A "citation gap audit" whose remedies are mostly the four bullets above. Google has now published the docs that say those moves are noise.

The stack is noise for a deeper reason than Google's quarter, too. Automation makes it worse: an agent instructed to "add structured data" can't tell a fact that carries weight from a decorative one, so it tags the lot, and a page smothered in schema teaches machines to ignore it. Less, chosen well, beats more. Mark the facts a machine will act on and leave the rest as prose, with a human in charge of where that line falls.

## What Google says actually works

Strip the debunked tactics out and what Google leaves standing is almost insultingly plain. Write unique, useful content. Ground it in real sources. Keep the structure clean. Make sure the site is crawlable and indexable. Give people a clear experience. From Google's perspective, appearing in AI answers means serving the search experience, so it is, in their phrase, still SEO.

That's the advice nobody can build a retainer around. There's no proprietary file to sell, no markup stack to install, no chunking pipeline to license. It's the work done properly, as it always should have been. That's why it's uncomfortable for a chunk of the GEO market, and also why it's correct.

## None of what Google torched was ever the MX claim

Here I should declare an interest: I build in this space and I have a dog in this fight.

You might expect Machine Experience to be on Google's debunked list. We talk about machine-readable content. We serve an [llms.txt](https://mx.allabout.network/llms.txt). We care about structured data. Surely Google just torched us too?

No. Read what we wrote.

On llms.txt, our position has been the unpopular one for a while: [llms.txt probably isn't working](https://mx.allabout.network/blog/llms-txt-guide.html). It was never a Google ranking trick, and we said so. It's a convenience for the agents that choose to read it, not a signal Google Search promised to honour. Google saying "this does nothing for our generative results" isn't a correction of MX. It's the same thing we said, from the other side of the fence.

On schema, our line has been that structured data is necessary and nowhere near sufficient. [Schema.org keeps growing, and the provenance layer still doesn't exist](https://mx.allabout.network/blog/schema-org-and-the-missing-provenance-layer.html). Google deprecating rich-result types that publishers gamed, and now telling you not to obsess over markup, lands on the same point: schema describes a claim, it doesn't evidence one. We have never told anyone to stack schema and call it a strategy.

On "AI chunking" and AI-specific rewrites, MX is the opposite of that. The whole argument is that one well-built artefact serves every reader, human and machine, with no special machine-only fork. Google's "the same page serves both" is our Convergence Principle in Google's own words: a page an agent can read accurately is a page a screen reader handles cleanly and a person understands without a handover.

So when Google torched the GEO surface tactics, it didn't torch MX. It cleared the floor that MX has been building on the whole time.

## The one thing Google's guide structurally cannot give you

"Still SEO" is true, and it's also the tell. Google's guide is about the page, on Google's surface, found through Google's index. It's silent on the file once it leaves Google's results, because Google Search isn't in the business of telling an arriving agent who published a document, when, and whether it has been altered since.

That's the gap. The four bullets Google left standing get you found and get you read. They say nothing about whether the thing reading you can prove your origin. When your contract is lifted into a procurement portal, your policy file into a regulatory submission, your article into a training corpus, the page is gone and the Google index isn't in the loop. What travels with the file is whatever it carries on its own.

That carried layer is provenance: who published this, when, under what version, and a way to check it hasn't changed. MX is the discipline that puts it in the file. <a href="https://reginald.allabout.network/" rel="noopener">REGINALD</a>, currently in beta, is the registry that makes it verifiable. MX makes content machine-readable. REGINALD makes it machine-trustworthy. Google's guide, by design, does neither, and it never made that claim.

This is also where the regulatory weather is heading. The EU AI Act, the European Accessibility Act, and the digital-records rules arriving alongside them expect businesses and public bodies to produce documentation that's structured, logged, and verifiable on request. MX and REGINALD don't grant compliance with any of them; that stays a legal duty of each business or body. They make the documentation it has to produce tamper-evident and checkable, which is precisely the part a search ranking guide is never going to cover.

**Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

## So what changed for the people who actually write?

Less than the invoices imply, and that's the good news.

If you were already writing unique content, citing real sources, and keeping your structure clean and crawlable, Google just told you that you have been doing the work correctly the entire time, with no GEO retainer required. Keep going. Don't buy the chunking pipeline.

If your visibility plan was a stack of the tactics Google just crossed out, you were renting it, on a lease Google can cancel in a docs update, which it just did. The same lesson runs under the platform churn we wrote about in [Game the Signals, Lose the Engine](https://mx.allabout.network/blog/drafts/game-the-signals-lose-the-engine.html): the tactical advice contradicts itself every quarter because it tracks one product team's release notes, while the machine layer underneath doesn't move.

And if you want what Google's guide can't reach, the part that survives the next system-prompt rewrite and travels with the file when the page is nowhere in sight, that's the layer to build now. Not "how do I rank in this AI system this quarter", but "what does my content carry so that any machine, anywhere, can prove what it is".

Google named GEO and debunked most of it in the same breath. The unglamorous floor it left standing is real, and MX builds on top of it. The provenance layer it left untouched is the part worth owning. Found, cited, used: Google confirmed the floor under the first, debunked the retainer sold for the second, and stayed quiet on the third.

If you want the longer argument, it's in [GEO is a tactic, MX is the specification](https://mx.allabout.network/blog/industry/geo-is-a-tactic-mx-is-the-specification.html), and the standard itself is debated in the open at <a href="https://tg.community" rel="noopener">tg.community</a>.
