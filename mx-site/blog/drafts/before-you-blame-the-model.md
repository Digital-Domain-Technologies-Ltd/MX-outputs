---
"@context": https://mx.allabout.network/canon/context.json
title: "Before You Blame the Model"
description: "AI incident post-mortems start with the model, but many end in older failures: units nobody declared, a deployment nobody checked, an identifier a tool rewrote, a capability nobody measured. James Reason called these latent conditions. Declared metadata is how a machine gets to see them before they line up."
author: "Tom Cranstoun"
created: "2026-12-01"
modified: "2026-12-01"
type: "blog-post"
tags: ["ai-incidents", "post-mortems", "james-reason", "swiss-cheese-model", "latent-conditions", "reliability", "mx", "metadata", "provenance", "corroboration"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/before-you-blame-the-model.md
  servedAt: https://mx.allabout.network/blog/drafts/before-you-blame-the-model.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "draft"
  contextProvides:
    - "A reply to a Substack post (December 2026, read from a screenshot only, not named) that says AI incident post-mortems begin with the model but often end in four familiar failures: undeclared units, unchecked deployments, identifiers rewritten by a tool, and capabilities claimed but never measured."
    - "James Reason's distinction between active failures and latent conditions (Reason, 2000, BMJ), the basis of the Swiss cheese model, applied to AI incidents: the model's wrong answer is the active failure; the four failures are latent conditions."
    - "Each latent condition maps to a declaration: units with the field, live state read before acting, identifiers fixed in every carrier, capability claims corroborated with dated evidence."
    - "MX is not a safety certification; it makes the conditions visible, and the reliability still comes from the checks people run against them."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/before-you-blame-the-model.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/before-you-blame-the-model.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Before You Blame the Model

I read a Substack post in December 2026 that opens with a point I wish more incident reviews took to heart. When an AI system gets something wrong, the post-mortem starts with the model. That's understandable. The model is the newest part of the stack, the least transparent, and the one everyone already suspects.

Yet when the author traces incidents back through the logs and tickets, many end somewhere far more familiar. A field whose units were assumed rather than declared. A deployment that went out without anyone checking what was already running. An identifier that some intermediate tool decided to tidy up. A capability that appeared in a sales deck and was never measured in production.

None of those is a model problem. Take the model out of the loop and they still cause trouble. The model just made it louder.

## Reason's distinction

The post then reaches for James Reason, whose studies of accidents in complex systems still shape safety practice in aviation and medicine. My screenshot cut off there, but Reason's core distinction is well known ([Reason, 2000](https://doi.org/10.1136/bmj.320.7237.768)).

**Active failures** are the unsafe acts at the sharp end: the slip, the misread dial, the bad answer. Their effects are immediate and visible, so that's where blame lands.

**Latent conditions** are the weaknesses built into a system long before, by design decisions and by how the work is managed. They lie dormant. On their own they do nothing. An accident happens when they line up with an active failure, like the holes in his slices of Swiss cheese.

Put AI incidents through that lens and the picture changes. The model's confident wrong answer is the active failure. The undeclared unit, the unchecked deployment, the rewritten identifier and the unmeasured claim are the latent conditions. Fix the model and you've patched one slice. The holes are still there for the next component.

## Why machines can't see the holes

A person who has worked with a dataset for years carries its latent conditions in their head. They know the revenue column is in thousands. They know the staging service is still live. They know the product code with the leading zero must not be cast to a number.

A machine has none of that. It reads what's in front of it and takes it at face value. It has no stake in its own errors and no memory of last quarter's incident. If a condition isn't written down where the machine reads, it doesn't exist.

So the question isn't only "how do we make the model better?" It's also "what does our content tell a machine about itself?"

## Each hole has a declaration

This is the work I do with MX, and the four failures in the post map onto it closely:

| Latent condition | The declaration that exposes it |
|---|---|
| Units assumed, not declared | The field carries its unit, scale and meaning with it, so every reader gets the same answer. |
| Deployment without checking what was running | The current state is recorded and read before anything acts on it: what is live, since when, and who changed it. |
| Identifier tidied by a tool | The identifier is fixed in every format it travels in, and a mechanical check fails any step that changes it. |
| Capability in a deck, never measured | The claim carries its evidence and the date it was measured. Without them, it reads as unverified. |

None of these needs a new model or a new platform. They need the file to say what a careful reader would want to know before trusting it, written for the next machine, not the last person.

## What this does not do

Declaring a latent condition doesn't remove it. A unit written in metadata can still be wrong. A recorded deployment state can go stale. MX isn't a safety certification, and I'd distrust anyone who sold it as one.

What it changes is visibility. A condition that's written down can be checked, by a script, by a gate, or by the agent reading it. A condition kept in someone's head can only be discovered in the post-mortem. Reason's point was never that people stop making mistakes. It was that you design the system so mistakes find fewer holes to pass through.

## Start the review somewhere else

Next time an AI incident lands on your desk, try reversing the order. Before you examine the model, look at what it was given. Which fields had undeclared units? What did the deployment assume was running? Which identifiers changed between source and prompt? Which capabilities were claimed but never measured?

My guess, and the post's, is that you'll find the cause there more often than you'd expect. And if you find it there, you can fix it there, once, for every model you run next.
