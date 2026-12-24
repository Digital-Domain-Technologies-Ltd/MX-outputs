---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Our Vision"
description: "Why CogNovaMX exists: the mission, what changes when MX succeeds, why foundation models need a common language as people after Babel did, where MX stands in November 2026, where it is going, and what we never claim."
author: "Tom Cranstoun"
created: "2026-11-01"
modified: "2026-12-21"
version: "1.0"
type: "article"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/about/vision.cog.md
  servedAt: https://mx.allabout.network/about/vision.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/about/vision.html
  stability: "draft"
  x-mx-contentState: "published"
  contextProvides:
    - "CogNovaMX's mission: making the web, and everything you publish beyond it, work for everyone and everything that uses it"
    - "What changes when MX succeeds, in five statements"
    - "The Babel metaphor: fractured foundation models, distillation as loanwords, and MX, REGINALD and The Gathering as a common language for machines"
    - "Where MX stands as of 1 November 2026 (Evidence Beta) and the outside evidence that ends that stage"
    - "What CogNovaMX never claims about MX, COGs and REGINALD"
  x-mx-twinOf: https://mx.allabout.network/about/vision.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/about/vision.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
cps:
  record: urn:uuid:4a0fd695-13a4-55d5-9099-6934adb0da01
  signedDocument: https://mx.allabout.network/about/vision.html
  contentHash: sha256:9e3115316797787291f9a14e47d3d8a570278944c1af5627ba1833f7dfbb3f3f
---

> This is the COG version of https://mx.allabout.network/about/vision.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Our vision

**Making the web - and everything you publish beyond it - work for everyone and everything that uses it.**

That is our mission. MX is how we pursue it: metadata that records a file's provenance, context, and intended use, and travels with the file. MX is to machines what UX is to users.

No machine should have to guess, and no watt should be spent on a guess that declared meaning would have prevented.

## When MX succeeds

- Any file, anywhere, carries its provenance, context and intended use, so no machine has to guess what it means.
- Any reader can check where a file came from and that it is unaltered; corroboration makes it authoritative.
- MX is governed by The Gathering and implemented by parties who never met its authors.
- Agents read, act and cite correctly first time, because the content told them how.
- Machines from different makers read one declared meaning for a file instead of each working it out again.

## A common language for machines, after Babel

Many books about language open with Babel. In Genesis 11 the whole earth has one language, and people begin a city and a tower with its top in the heavens. God sees that, as one people with one language, nothing they set out to do will be beyond them, so their language is confused and they are scattered. The building stops. The many languages were there to frustrate what a single one made possible.

Foundation models feel like the people after Babel. Each is trained apart, by a different maker, and each holds its own version of what words and facts mean. They cannot hand an idea to one another directly, so each works out again what the others already know, and every working-out costs inference, compute, and energy.

Knowledge does pass between models, by distillation, when one is trained on another's output. Some of that is offered and some is taken. What passes behaves like a loanword: a borrowed word arrives frozen at the meaning it had on the day it crossed the border, then drifts from its source. Pudding once meant a sausage, and French *boudin* still does. Distilled knowledge is the same, a copy of what the teacher model held on the day it was taken, with nothing in it saying where it came from or when.

People never needed Babel undone to build on each other's work. Even with languages in the way, we do not reinvent the wheel: writing, translation, loanwords and shared conventions such as numerals, units and maps let knowledge outlive the language it was first said in. That is how human knowledge accumulated, and it is the cheapest route there is. Reading what is already known costs less than working it out again.

MX, REGINALD and The Gathering are my attempt to build that common layer for machines. Not one model to replace the many, but one declared meaning that every model reads the same way. MX states what a file is in the file. REGINALD lets any reader trace a borrowed meaning back to its source and check it is unaltered. The Gathering is where the shared vocabulary is to be governed in common after donation, so no single maker owns it.  Common knowledge, declared once, is how MX saves energy, inference, and compute.

## Where MX stands

The MX programme is in **Evidence Beta** (checked on 1 November 2026). Its parts are built and running under CogNovaMX's own operation. We are still gathering the evidence that others will pay for them, register with them, and build on them, and no seated Gathering membership has ratified any part of MX. Evidence Beta does not mean the technology is proven.

Evidence Beta ends when all of these hold:

- a client has paid for an AX audit;
- a publisher outside CogNovaMX has registered with REGINALD;
- a party with no access to the authors has built an implementation of the COG specification from its text alone, and it passes conformance.

None of them held on 1 November 2026.

## Where MX is going

Evidence first, then donation. When the outside evidence holds, we propose MX to The Gathering.  CogNovaMX stewards the common MX vocabulary today and dogfoods it first; ownership and governance pass to the Gathering after donation. We set no date for the donation.

## What we never claim

- **MX is never a compliance grant.** MX, COGs, and REGINALD are an evidence vehicle. Compliance stays the organisation's legal duty.
- **MX is not proven yet.** We do not call it proven, certified, or "the standard" until the outside evidence holds.
- **MX is public.** We never call it private, and we never state the donation as done or give it a date.
- **No numbers we cannot evidence.** Every figure we publish has evidence behind it.

## Where it began

At CMS Kickoff in St. Pete Beach, Florida, in January 2024, I heard speakers talk about AI reading content rather than creating it. That turned my expectations upside down. Given the translation, bias, and regulation problems, and how little anyone trusts what AI generates, one conclusion kept surfacing: AI is better suited to reading content than writing it. CMS Critic published my write-up of the conference on 13 February 2024.

The conclusion was mine: you cannot fix the models, but you can fix what they read. "The websites, not the AI, need improving." The work then widened from websites to everything you publish (a video, a podcast, a PDF, an image, a web page), read by AI agents and by every other kind of machine. The mission widened with it.

The longer argument is in the [MX manifesto](https://mx.allabout.network/blog/mx-manifesto.html).

Tom Cranstoun
