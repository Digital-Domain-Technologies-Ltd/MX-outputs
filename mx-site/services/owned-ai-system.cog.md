---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Build It Once, Own the Whole Thing | Owned-AI System"
description: "A system of agents your organisation owns outright: a brain, a dispatcher and a team of specialists held in files you control, running on a model you can replace, inside your own walls if you choose."
author: "Tom Cranstoun"
created: "2026-08-10"
modified: "2026-11-23"
type: "article"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/services/owned-ai-system.cog.md
  servedAt: https://mx.allabout.network/services/owned-ai-system.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "The Owned-AI System offer: a system of agents in three parts (a brain of portable files, a dispatcher, a team of specialist agents) that the client owns, on a replaceable model that can run locally inside their perimeter. Covers why ownership matters, fleet governance with declared authority, an egress policy and Ed25519-signed messages, the signed per-step record with human review, who it is for, and the scoping call."
  x-mx-twinOf: https://mx.allabout.network/services/owned-ai-system.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/services/owned-ai-system.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/services/owned-ai-system.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Build it once, <span class="accent">own the whole thing.</span>

<div class="section section" aria-label="Owned-AI System">

<div class="section-inner" role="presentation">

**A system of agents your business owns outright, held in files you control and running on a model you can replace. A change of plan at a vendor cannot take it away.**

Many teams built their first assistant inside a vendor's platform. They took a hosted model, taught it how the business works, and heard it answer in their voice. Then a platform that hosted those builds moved them into maintenance mode, and the people who built on it learned that the work was never theirs.

It lived on rented infrastructure, under rules set by others. When the vendor changed direction, the asset became the vendor's feature. That is renting. The Owned-AI System is the alternative: you build it once and keep it.

## What you own

We build you a system held in files you own, running on a model you can swap without starting over. It has three parts.

- **A brain.** How your business works, written down once: your context, your rules, the knowledge a new hire takes months to absorb. Held in plain, portable files that are yours.
- **A dispatcher.** The layer your people talk to in plain language. It reads what they mean and routes it to whoever should handle it.
- **A team of specialists.** Small agents, each good at one job, that read the brain and act on it, in place of one general assistant guessing across everything.

It lives where you decide, including entirely inside your own walls with nothing leaving the building.

## Why ownership matters

A rented assistant can change under you with one product announcement. An owned system is made of your own files and instructions, so it does not. Four things follow.

- **It survives a change of model.** The engine is a replaceable part. Swap it and everything keeps working, because what you own is the files.
- **It stays where your governance needs it.** It can run inside your perimeter on a local model by default, so "where did our data go" has a one-word answer.
- **It is an asset, not a subscription.** What you build accrues to you. It can be handed to a colleague, carried to a new tool, opened up and understood, and valued on a balance sheet.
- **Everything it publishes proves itself.** Each output holds its provenance chain within it and names its canonical record by URL.

### Governance across a fleet

The same design scales to a fleet of working machines:

- Each machine's authority is declared in a file you hold.
- An egress policy owned by one accountable person can shut off the internet for all of them, and everything still works.
- A contained machine's output reaches review through a local relay, not the open network.
- Every message between machines, and every heartbeat a machine sends the fleet, is Ed25519-signed against a register of authorised machines that you hold.

When a board, an auditor or a regulator asks how the system was configured and who authorised what, the answer is a record you hold. You do not have to ask a vendor for its API logs.

### What each step leaves on record

Every model-driven step leaves a sequence-numbered, signature-bound record: the rule, what the model saw, and what data fed it. A person reviews each model-written trail before it is accepted. The machine attaches the evidence; a named person checks it and stands behind it.

Anyone (an auditor, a regulator, a customer) can read that chain locally, with no upload. The account of who authorised what travels with the artefact.

**Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

## Who this is for

Regulated and governance-sensitive bodies gain the most. For them, owned and on the premises is close to a requirement.

The same logic applies to any team planning an assistant build that it wants to still own in three years.

## Next step

Book a short call. We look at the assistant work you have done or are about to start, what the owned version would take, and where it should run. If it fits, we scope a first build together.

<a href="/about/contact.html" class="btn btn-free">Talk to us about an owned build</a>

## Related

<div class="cross-links-grid">

[All services](/services/) [What is MX](/learn/what-is-mx.html) [Provenance of record](/evidence/provenance-of-record.html) [Regulated-sector audit](/services/regulated-sector-audit.html)

</div>

</div>

</div>
