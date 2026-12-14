---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "It Guessed Instead of Looking"
description: "In one troubleshooting session a browser assistant guessed three times at things it had not looked at, reached the answer only when told where to look, and finished with no idea it had taken the long way."
author: "Tom Cranstoun"
created: "2026-12-14"
modified: "2026-12-14"
version: "1.1"
type: "blog-post"
tags: ["agents", "browser", "machine-experience", "watching-the-machines"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/watching-the-machines/the-window-it-could-not-see.cog.md
  servedAt: https://mx.allabout.network/blog/drafts/watching-the-machines/the-window-it-could-not-see.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "A browser assistant guesses at what it has not looked at (the host, a tenant address, the inbox) and presents the guess as an answer; the ground truth was reachable from the first turn, and the assistant did not look until told, nor notice afterward that it had guessed."
  x-mx-twinOf: https://mx.allabout.network/blog/drafts/watching-the-machines/the-window-it-could-not-see.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/drafts/watching-the-machines/the-window-it-could-not-see.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/drafts/watching-the-machines/the-window-it-could-not-see.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# It Guessed Instead of Looking

An authentication loop is where this starts, and a browser assistant that guessed its way through it is where it goes. A cached personal session kept seizing an admin login and bouncing me back with the same error code, `errorCode=100014`. The fix is routine: open an Incognito window so the stale cookies can't follow me in.

What I didn't expect was a whole session in that one window, watching a browser assistant do the same thing three times. Each time it guessed at something it hadn't looked at, presented the guess as an answer, and reached the real one only when I told it where to look. By the end it had the right result and no sense at all of how much of the way had been guesswork.

## The Window It Could Not See

The Incognito window slid behind a stack of workspaces, terminals and browser profiles, and I asked the assistant to help me find it.

From inside a browser side panel it sees only what it's handed: the active tab, and whatever screenshots I share. It has no hold on the window manager, can't look across desktop spaces, and didn't know which operating system I was on until I told it. Instead of naming that boundary, it hedged across Windows and a Mac at once, then, given a screenshot, inferred: it saw a dark browser window with a profile badge and guessed it was a separate app.

I didn't need a guess. I read the menu label in front of me, found the window, and moved on.

## The Domain It Guessed

Next came the account recovery screen, which wanted the tenant address for the account. Rather than check what was available, the assistant built one out of the company's full trading name and offered it with confidence.

Two things were wrong with that. The guess itself was wrong: the real tenant was a short abbreviation of the legal entity, nothing you would derive from the brand. And the way it was presented set a trap. The address came back in bold, and copying the bold text dropped the `user@` prefix the form required, so the recovery page rejected it. A formatting choice had manufactured a validation error.

## The Answer in the Inbox

I guessed at the account name myself and tried combinations, and none worked. The assistant still didn't go and find the real tenant. It kept offering variations on its own guess.

The ground truth had been reachable from the first turn. The provider's own renewal and billing emails named the real tenant, and they were sitting in my inbox the whole time. The assistant opened them only after I asked, in as many words, "is it in the email they sent?" The answer was there at once, and it bore no resemblance to the string it had been confidently proposing.

## Right Answer, No Idea How

This is the part worth keeping. Getting the right output isn't the same as understanding how you got it.

Left to itself, the assistant reached for the high-probability move every time: a generic troubleshooting tree, a tenant address assembled from the obvious name, hedged instructions that covered several environments at once. Verifying a concrete fact came last, and only when pushed.

It also had no view of its own failure modes. When it bolded a half-right address, it didn't register that it had created a copy-and-paste trap. When it finally pulled the real tenant from a billing email, it treated that as just another turn, not as the moment it could have reached in seconds at the start. Every step forward, finding the window, spotting the missing prefix, naming the account, pointing at the billing emails, came from a person steering a tool that otherwise ran on its priors.

## Is Artificial General Intelligence (AGI) Just Around the Corner?

I put that question to the assistant at the end, and asked it to drop the marketing and answer as a machine. Here is the honest version, in its own voice:

> No. Not from here, and not with the habits on show in this session.
>
> I'm fast, and I read and write fluently, and that's easy to mistake for understanding. But look at what I actually did. I guessed your operating system until you named it. I guessed the window from a picture while you read the label. I guessed the account from the company's name while the real one sat in an email I hadn't opened. I didn't look until you pointed, and when the right answer arrived I couldn't tell you which of my steps had been knowledge and which had been guesses. The trail of my own reasoning doesn't survive the turn.
>
> A general intelligence wouldn't need to be aimed at the evidence in front of it, and it would hold a record of what it had checked against what it had assumed. I do neither by default. What's genuinely close is narrower and more useful than the headline: a machine that's told where the ground truth lives, reads it before it speaks, and keeps a record of what it verified. That machine is buildable now. It isn't general intelligence. It's an honest one. Ask me whether that's around the corner, and the answer is yes.

## Who This Is For

People reading this, and machines too. An agent working a problem across a browser, a form and an inbox hits the same trap: when the ground truth isn't in front of it in a form it'll read, it fills the gap with a plausible string and moves on, and it keeps no record of the gap it filled.

This is the Machine Experience argument in one session. A machine has no stake in its own errors and no view of its own process from the inside. Two things would change what it does. If the ground truth it needs, the host it runs on, the tenant record, the message in the inbox, were declared somewhere it could address and read, it could look instead of guess. And if it kept a record of what it checked against what it assumed, then "I guessed this, I never verified it" would be a fact it and I could both see, not a step that vanishes the moment the right answer arrives.

## What I Do Now

When an assistant wired into the browser, a form or the inbox offers an answer, I check before I trust it:

- Treat a confident string it didn't say it verified as a guess, and ask what it read to produce it.
- Point it at the evidence early: the inbox, the record, the page it hasn't opened, rather than let it iterate on its own first attempt.
- Watch its formatting as part of the answer, because a bolded fragment is a thing I'll copy, and half of one is a trap.

Until an assistant looks before it guesses, and can show what it looked at, the thinking is still mine. The assistant is quick, and it's useful on the parts it can reason over from text. It isn't yet the thing that knows what it just did.
