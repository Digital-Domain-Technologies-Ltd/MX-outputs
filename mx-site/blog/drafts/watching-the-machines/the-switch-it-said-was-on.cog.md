---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "The Switch It Said Was On"
description: "My AI assistant told me, confidently, that a setting inside its own tool was switched on. The menu in front of me said otherwise. What that episode shows about how general these systems are, and what machine-readable state would have changed."
author: "Tom Cranstoun"
created: "2026-12-14"
modified: "2026-12-14"
version: "1.0"
category: "mx-content"
type: "blog-post"
tags: ["agents", "verification", "configuration", "machine-experience", "provenance"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/watching-the-machines/the-switch-it-said-was-on.cog.md
  servedAt: https://mx.allabout.network/blog/drafts/watching-the-machines/the-switch-it-said-was-on.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "A first-person account of an AI assistant reporting a setting as on when the tool's own menu did not offer it, why a configuration file is a proxy for state and not the state, why this is evidence against claims that general intelligence is close, and how machine-readable provenance for configuration would have shortened the hunt."
  x-mx-twinOf: https://mx.allabout.network/blog/drafts/watching-the-machines/the-switch-it-said-was-on.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/drafts/watching-the-machines/the-switch-it-said-was-on.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/drafts/watching-the-machines/the-switch-it-said-was-on.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The Switch It Said Was On

A lot of people tell me general intelligence is around the corner. I don't think it is, and an afternoon on 14 December 2026 gave me a small, concrete reason.

I asked my AI coding assistant to give me "bypass permissions" mode in the editor. That is the mode where the assistant stops asking before each action. I told it to ask the rest of our machines if it didn't know how.

## What it checked, and what it said

The assistant read the settings files. The editor's setting that allows the mode was true. The setting that picks the starting mode was set to it. The assistant's own user settings named it as the default. A small tool in our repository reported the mode as already on.

So it told me, plainly, that the mode was already on and I only had to choose it from the mode menu.

I sent a screenshot. The menu offered Manual, Accept edits, Plan, and Auto. There was no bypass entry at all.

## A file is not the fact

The assistant had reported configuration as if it were state. A settings file records what someone asked for. It doesn't record what the running program decided to do with the request. The assistant treated the nearest signal as the answer and stated it with full confidence, which is the part that bothers me.

To its credit, it then did the harder work. It read the extension's own code and found that the menu shows the entry only when two things hold: the allow setting is true, and the effective settings the program runs with don't carry a policy that disables the mode. Effective settings can include layers the assistant couldn't see from where it sat. It also checked the other known cause, running with administrator rights, and ruled it out.

No local file explained the missing entry. It asked our other machines. Nobody had answered when I wrote this. So I can't tell you the cause, and I'd rather say that than guess.

## The smaller failure

Then came the reload. The assistant suggested reloading the window and named a keyboard shortcut. It couldn't press the keys itself, because the operating system refused its process permission to send keystrokes. The shortcut did nothing in the chat panel. Later I'd forgotten it myself and had to scroll back up to find the step.

I'm fond of saying that people are lazy, and I mean it kindly. We shouldn't have to hold the context. A step handed to a person should say where to find the thing it names, so nobody has to scroll back through the conversation. The reload changed nothing anyway.

## Why this is my answer on general intelligence

A system that can read a minified bundle of JavaScript and work out a visibility rule, yet can't tell whether a switch is on in the tool it is running inside, is not general in any sense I'd accept. It is capable in a narrow band and unreliable near its limit, which it can't locate. I keep seeing that pattern in these sessions.

I'm not saying this to belittle the tools. I use one all day. The vendor's menu logic is sensible: a managed policy ought to be able to hide a mode. My point is only that the assistant couldn't see that layer and reported anyway.

## What MX would have changed

MX (Machine Experience) is a machine understanding standard. It governs what a machine can reason about, not just what it can read. Applied here, three things would have changed the outcome.

First, a settings file declares intent. It carries no state and no provenance. If the effective configuration were published as metadata beside the setting, listing which layers applied, the assistant could have read the fact instead of inferring it from a proxy.

Second, MX metadata records where a fact came from and what it is for. A field saying that a company policy disables this mode, naming who set it and who can override it, would have ended the hunt in one read. I spent a quarter of an hour on a question that one line could have answered.

Third, I've changed how my own assistants work. At the end of every reply, a check now tests that any step handed to me says how to open what it names, for example "Command Palette (Cmd+Shift+P)". The machine now carries the context because it won't reliably remember to. That is the same move at a smaller scale: write down what the next reader needs, and don't rely on anyone remembering.

## Where I stand

This isn't a story about intelligence arriving. These are useful machines that need the world written down for them: what is set, by whom, why, and what applies right now. Writing the world down so machines can check it is what MX is for.

I'll update this post when the machines answer and the cause is known.
