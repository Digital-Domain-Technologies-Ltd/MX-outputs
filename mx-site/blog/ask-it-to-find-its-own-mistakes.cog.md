---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Ask It to Find Its Own Mistakes"
description: "How to prompt a machine to check its own answer: ask where it looked, name the runner-up, read back what it changed, argue against itself and run a cheap check. Self-review alone tends to confirm, so the real fix is evidence from outside the model."
author: "Tom Cranstoun"
created: "2026-12-21"
modified: "2026-12-22"
version: "1.0"
category: "mx-content"
type: "blog-post"
tags: ["watching-the-machines", "prompting", "verification", "self-review", "latest", "model-version", "machine-experience"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/ask-it-to-find-its-own-mistakes.cog.md
  servedAt: https://mx.allabout.network/blog/ask-it-to-find-its-own-mistakes.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/blog/ask-it-to-find-its-own-mistakes.html
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "Six practical prompts that make a machine show where it looked and what it did not check, and the limit of self-review: without new evidence from outside the model, it tends to confirm itself."
  x-mx-twinOf: https://mx.allabout.network/blog/ask-it-to-find-its-own-mistakes.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/ask-it-to-find-its-own-mistakes.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/ask-it-to-find-its-own-mistakes.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Ask It to Find Its Own Mistakes

A machine will often find its own mistake if you put the right question to it. "Are you sure?" isn't that question.

"Are you sure?" invites a yes. The machine has just written the answer, and the easiest next sentence is to stand by it. So I've stopped asking that. These are the prompts I use instead.

## Ask where it looked

"Where did you look, and what did you not check?"

This turns a finished reply into its sources. If there are only one or two, you can see the gap yourself. In my [email case](https://mx.allabout.network/blog/the-latest-email-was-the-first-result.html), the assistant had searched one address and asked for one result. Put that way, the hole is obvious.

## Ask for the runner-up

"Before you say 'latest', name the runner-up and its date."

That word, like newest, biggest, and only, is a claim about a whole set. If the machine can't name second place, it hasn't compared anything.

Latest and newest aren't always the same word, either. Latest can be the most recent one made, or the one currently in use. Newest can be the highest version number. Context decides, and people mix them up as easily as machines do.

I saw this in a chat app's model menu. It offered four choices. The newest model, version 6.1, was on the menu, but it wasn't the one selected. The selected one ran an older model with reasoning switched on. A person sees that in one click. Ask the assistant which model it is, and "the latest" is a plausible answer that may be wrong. So I ask it to say what it knows and how it knows it.

## Ask it to read back what it changed

"List every change you made, as before and after."

Machines describe their work in general terms: "I fixed the links." A read-back forces specifics. Compare that list with the files themselves, and the difference is where the mistakes sit.

## Ask what is still open

"What is still open, for you or for me?"

Without this, a machine tends to report completion. With it, you get the open items, and "nothing" becomes a claim you can test.

## Ask for the case against

"Argue the strongest case that your answer is wrong."

This works better than "are you sure?", because it gives the machine a job it can do well: build an argument. Then read the argument yourself. If it's thin, that tells you something. If it's strong, you've found your next check.

## Give it a cheap check to run

"Don't re-think it. Run this."

This is the one I trust most. A script, a date sort, a second source or a file read costs far less than another round of reasoning, and it returns something the model didn't already have. Asking it to think harder spends inference on the same evidence. Asking it to run a check spends a little compute on new evidence.

## The limit

Here's where I have to be careful. A model reviewing its own answer, with nothing new in front of it, tends to confirm itself. The review comes from the same place as the mistake, so it inherits the same blind spot. I wrote about this in [The Agent That Could Not Report Itself](https://mx.allabout.network/blog/the-agent-that-could-not-report-itself.html): the evidence for an error sits outside the model.

So most of my prompts ask for something from outside: the sources, a runner-up with a date, a script's output. The machine has to go and fetch it, instead of agreeing with itself.

## Where MX comes in

The model menu shows the same limit from the other side. The assistant never knew which interface I was using, what version it was, or how to tell me to check. It guessed, and the guess sounded fine. A person could settle it in one click, and the assistant could have said so: "check the model menu in the chat."

Content that states its facts gives the machine less to guess. A page, a record or a tool description that declares what it is, which version it is and when it was checked leaves nothing to infer. That's the part of Machine Experience (MX) I care about most. Prompts help. Declared facts help more, because they're there before anyone has to ask.

Next time a machine gives you a confident answer, don't ask whether it's sure. Ask where it looked.
