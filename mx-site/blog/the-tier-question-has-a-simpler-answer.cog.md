---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "The Tier Question Has a Simpler Answer"
description: "Firms handling confidential work keep asking which AI tier is safe to use. The tier question is real, but it is the hard version of a simpler one: does the privileged material need to leave the building at all? We build the tooling to keep it on the machine or run connected, with a provenance trail either way, and we have used it every day for seven months."
author: "Tom Cranstoun"
created: "2026-07-01"
modified: "2026-11-23"
category: "mx-content"
type: "blog-post"
tags: ["ai-governance", "data-protection", "provenance", "regulated", "machine-readiness"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/the-tier-question-has-a-simpler-answer.cog.md
  servedAt: https://mx.allabout.network/blog/the-tier-question-has-a-simpler-answer.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "The capability-and-credibility argument for CogNovaMX, triggered by the consumer-versus-enterprise AI tier debate: the tier question is real, but the cleaner answer for privileged material is to keep it on the machine, or run connected with a full provenance trail either way. We offer training, consultancy, and tooling, and have used it in daily practice for seven months."
  x-mx-twinOf: https://mx.allabout.network/blog/the-tier-question-has-a-simpler-answer.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/the-tier-question-has-a-simpler-answer.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/the-tier-question-has-a-simpler-answer.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The Tier Question Has a Simpler Answer

A question is going around among firms that handle confidential work: which tier of an AI tool is safe to use? The reasoning behind it is sound. A consumer subscription and an enterprise contract aren't the same product, even when they put the same model behind the same box. The individual plan is built for individuals. A regulated firm needs contractual controls: a data processing agreement, a promise that your inputs aren't used for training, a say in where your information is stored. You find those in the enterprise, API, or self-hosted tiers, not in the cheap one. The common mistake is to assume that because a tool comes from a serious company it must be enterprise-ready the moment you log in. It isn't. The tier decides what you're contractually allowed to put in.

I'm not going to repeat the specific claims doing the rounds about any one vendor's retention window or storage default, because those change and you should check them against the current terms yourself. The principle holds whichever vendor you pick. Putting privileged material into a tool that carries no data processing agreement can count as disclosure to a third party, and under data-protection law and professional-conduct rules that isn't a small thing.

> **Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

## The hard question and the simpler one

"Which tier is safe?" is the hard version of a simpler question. The hard version asks you to read every vendor's contract, map each tier to each obligation you carry, and then keep doing it as the terms move under you. The simpler version asks: does the privileged material need to leave the building at all?

For a bank, a law firm, a healthcare provider, "we respect your privacy" should mean "your data never reaches us." If the work can be done on hardware you control, the tier question stops being a gamble, because no third party is in the loop at all.

## What I can tell you from practice, not theory

We built the tooling to do exactly that. It runs air-gapped, on hardware inside your own network, so nothing crosses the boundary. It also runs connected, against a hosted model, when that suits the job and the material isn't sensitive. The choice is yours, task by task, not baked into a subscription you picked once and forgot.

Either way, every step is written down as it happens: what was checked, which agent did it, what the model was asked, what it answered, and when. A person then reviews that trail and stands behind it. The machine does the work and attaches the record; a human checks it and signs off. That's the whole discipline, and it's the part most tools leave out entirely.

We have run this every day for seven months. Not a demo, and not a pilot we're hoping to sell you: our own working practice. The tooling that produces the evidence trail is the same tooling we use on ourselves.

## What you walk away with

You know what a machine sees when it reads your content, rather than guessing. You hold a dated record of every action taken on your work, one you can hand to a regulator, a partner, or an acquirer's diligence team, and they can walk it themselves. And you decide where your data lives, instead of finding out after an incident that a default sent it somewhere you would never have chosen.

We offer three things around that: the training to run it yourselves, the consultancy to set it up against the obligations you carry, and the tooling underneath. We don't grant you compliance with anything; that stays your legal duty. We give you the evidence that duty expects you to hold.

I wrote about the wider version of this the day a government discovered it couldn't verify an AI system's own safety claims, in [The Governance Gap Regulators Just Discovered](https://mx.allabout.network/blog/governance-gap-regulators-discovered.html).

## Do the checklist anyway

None of this replaces the basic discipline, and you should do all of it. Know what AI your people are already using. Map the tiers to what each one allows you to do. Write the policy down. Train the staff. Run the transfer risk assessments where the law asks for them.

But for the material that must not wander, the privileged file, the client's confidential position, the record you wouldn't want read by anyone you didn't choose, the cleanest answer isn't a better tier and a contract you half understand. It's to keep it on the machine in the first place.

If your firm handles work that can't leave the building, send me your domain at [info@cognovamx.com](mailto:info@cognovamx.com) and I'll show you what the machines already see, and how the trail is kept. The first five pages are free.
