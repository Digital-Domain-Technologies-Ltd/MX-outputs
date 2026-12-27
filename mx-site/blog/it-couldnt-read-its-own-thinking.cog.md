---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "It Couldn't Read Its Own Thinking"
description: "I switched Claude orgs mid-session and Claude lost access to its own earlier reasoning. The thinking wasn't deleted, it was tied to the account that wrote it. Here's what happened and how to fix it."
author: "Tom Cranstoun"
created: "2026-12-25"
modified: "2026-12-27"
version: "1.0"
type: "blog-post"
tags: ["claude", "ai-literacy", "context-window", "watching-the-machines"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/it-couldnt-read-its-own-thinking.cog.md
  servedAt: https://mx.allabout.network/blog/it-couldnt-read-its-own-thinking.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/blog/it-couldnt-read-its-own-thinking.html
  stability: "draft"
  x-mx-contentState: "draft"
  contextProvides:
    - "Describes the Claude Code notice shown after switching orgs mid-session: earlier thinking is tied to the org that was signed in when it was written, so the session continues without it, slower and at higher token cost. Gives three fixes: switch back and resume, start a fresh session with a written handover, or accept the reread cost."
  x-mx-twinOf: https://mx.allabout.network/blog/it-couldnt-read-its-own-thinking.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/it-couldnt-read-its-own-thinking.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/it-couldnt-read-its-own-thinking.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# It Couldn't Read Its Own Thinking

I work across more than one Claude org. Partway through a long session I switched from one to the other and carried on. Claude Code stopped me with this:

> Claude can't use thinking from another organization. Claude's earlier thinking was written while you were signed in to another organization, so Claude can't use it now. It isn't deleted: resume this session signed in to that organization to use it again. Claude's next responses may be slower and use more tokens because it has to reread this session and generate new thinking.

The conversation was still there: every message, every tool call, every file it had read. What had gone was the reasoning behind them.

## What actually happened

Claude's thinking, the working-out it does before it answers, is kept with the session so later turns can build on it. Anthropic's documentation calls this preserved thinking, and the notice links to it. That thinking is tied to the org that was signed in when it was written. Sign in to a different one and the session carries on without it.

So the session I resumed was a strange half-thing. The transcript said what Claude had done. The reasons sat with an account the new sign-in couldn't use. Claude had to read the whole session again and work out fresh reasons for decisions it had already made.

That costs twice. It's slower, and it spends tokens on reasoning that already existed. On a long session that adds up, and the new reasoning won't match the old exactly. A decision made for one reason can be picked up again for a different one.

## Why it matters

This is the problem Machine Experience (MX) exists to solve, turning up inside the tool. A record that keeps what happened but not why makes the next reader guess. Here the next reader is the same model, and it still has to guess, because the why is out of reach.

The notice itself is good. It says what happened, that nothing was deleted, what it will cost, and how to get it back. That's software telling a person what it can and can't see, which is more than most do.

## How to fix it

There are three ways out. Pick by how much of the earlier reasoning you need.

**Switch back and resume.** If the work belongs to the first org, sign back in to it and resume the session. The thinking is still there and Claude can use it again. This is the fix the notice gives, and it's the cheapest.

**Start fresh with a handover.** If the work now belongs to the new org, don't make Claude reread a session it can only half use. While still signed in to the old org, ask it to write a short handover: the current state, each decision and the reason for it, what's left. Save it in the project. Then open a new session in the new org and point it at that file. The reasons are now in a file any account can read.

**Accept the cost.** For a short session, carry on. The reread is quick and the new reasoning is cheap. Watch for decisions being reopened. If Claude starts redoing something already settled, stop and tell it what was decided and why.

## How to avoid it

Choose the org before you start a session and keep it for the whole session. If you work across several, one session per org is simplest. And write anything that matters into a file as you go, not only into the conversation. Thinking is tied to an account. A file isn't.
