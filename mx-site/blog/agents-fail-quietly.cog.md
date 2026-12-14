---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Agents Fail Quietly"
description: "A coding agent that cannot run the real toolchain hands back work it never checked, and the failures that stop it overnight are rarely the model's. A machine has no stake in its own errors, so it needs a definition of done it can run and an environment that tells it the truth."
author: "Tom Cranstoun"
created: "2026-11-28"
modified: "2026-11-28"
type: "blog-post"
tags: ["machine-readability", "ai-agents", "reliability", "human-in-command", "mx"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/agents-fail-quietly.cog.md
  servedAt: https://mx.allabout.network/blog/agents-fail-quietly.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "A coding agent that cannot run the real toolchain hands back work it never checked, and the failures that stop it overnight are rarely the model's. A machine has no stake in its own errors, so it needs a definition of done it can run and an environment that tells it the truth."
  x-mx-twinOf: https://mx.allabout.network/blog/agents-fail-quietly.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/agents-fail-quietly.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/agents-fail-quietly.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Agents Fail Quietly

In November 2026 I read a post from someone running coding agents around the clock on real Macs. Their agents wrote Swift for iOS apps and handed back code they had never compiled, because the Linux sandbox they ran in had no Xcode and no Simulator. The code looked right. Nobody, human or machine, had checked it.

Every word of it was familiar. I run agents on a small group of always-on Macs, and that post matches my own lessons closely. Here is where I landed, and why I think it's the same problem I work on every day.

## Guessing Looks Like Working

An agent that can't run the real toolchain doesn't stop. It guesses. It writes the code, reads it back, decides it looks plausible, and reports the task done. From the outside that report looks exactly like success.

This is the failure that worries me most, because nothing announces it. A crash gets noticed. A confident "done" over code that was never built goes straight into the next step.

## Done Has to Be Something the Machine Can Run

For me, and for the author of that post, the biggest gain came from a definition of done the agent could execute. A better model mattered less.

"Not done until the build succeeds and the tests pass" turns a judgement into a check. Once the agent has that, it stops returning its errors and starts fixing them. It can now tell finished output from a convincing imitation.

I take that further than most. If a script can verify a rule, I want it automated, wired in where nothing passes without it. A rule kept in instructions or in an agent's memory depends on the agent remembering. A check doesn't.

## Show It What the Reader Sees

The same idea applies to every screen a person will use. Asking an agent to take a screenshot before and after a change lets it see the layout it just broke, instead of reasoning about whether it might have. The closer the agent's evidence sits to what a reader experiences, the less it has to guess.

## The Failures That Are Not the Model's

I lost more nights to the machine underneath than to the code.

A login keychain was locked because the agent arrived over a remote session, so a tool that needed a stored credential sat waiting on a password prompt nobody could see. An operating system update installed itself and restarted the machine in the middle of a long job. A Mac's power settings let it sleep, and the services other machines depended on went with it.

None of these produce an error an agent can read. The job stops, or hangs, or comes back incomplete with no reason attached. A smarter model wouldn't have helped, because nothing ever told it.

So the fix matches the one for code. Each of those states can be read without guesswork: a locked keychain, a machine set to install updates on its own, power settings that allow sleep. Put those readings in a health check that runs on every machine, and report each one with the plain fix beside it. The environment then tells the truth about itself as plainly as a failing test.

## A Warm Machine Beats a Fast One

The post also argued that a persistent machine, with warm caches, signed-in tools and sessions that survive a disconnect, beats a fast sandbox that starts fresh every time. My experience with long jobs agrees. But persistence has a cost: a machine that lives for weeks drifts. Its settings change, its software updates, its credentials expire. The longer a machine lives, the more it needs to check itself.

## Why This Is an MX Problem

My work is Machine Experience: making what we publish and build carry what a machine needs to understand it and check it. The thread through all of this is simple. A machine has no stake in its own errors. It won't go looking for its mistakes unless something hands it the means to find them.

For a page, that means metadata stating its origin and its purpose. For a coding agent, it means a definition of done it can run and an environment that reports its own state. In both cases the answer is to give the machine evidence rather than more trust, so that "done" is something it can prove.
