---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "The Sandbox It Could Not See"
description: "Codex, running on a local model, explained its own refusal as a sandbox limit and handed the work back to me. It had no way to know that."
author: "Tom Cranstoun"
created: "2026-11-29"
modified: "2026-12-22"
version: "1.0"
type: "blog-post"
tags: ["agents", "local-models", "machine-experience", "watching-the-machines"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/the-sandbox-it-could-not-see.cog.md
  servedAt: https://mx.allabout.network/blog/the-sandbox-it-could-not-see.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/blog/the-sandbox-it-could-not-see.html
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "A model that says it cannot help is describing a boundary it cannot inspect; one option is to check the boundary yourself before accepting the explanation or starting to copy logs into the chat."
  x-mx-twinOf: https://mx.allabout.network/blog/the-sandbox-it-could-not-see.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/the-sandbox-it-could-not-see.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/the-sandbox-it-could-not-see.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The Sandbox It Could Not See

I had Codex running on a local model through Ollama, on my own machine, and I asked it for something it decided it couldn't do. That part is ordinary. Models decline things all the time. What caught my attention was how it explained the refusal, and what it asked me to do instead.

## What It Said

It laid out a short plan. Paste the output (logs, error messages, command results) into the chat. Let the AI interpret the data and suggest concrete next steps. "That's the most efficient way to combine the AI's knowledge with your system's state."

Then it added a takeaway, with a heading:

> If a chatbot says it can't help you, it's often because the request is outside the sandbox's allowed operations. The assistant can still be useful - it just needs the data you can provide from your own environment.

And it closed with "Happy coding," plus a reminder, exclamation mark and all, that the real power comes from what you do with the information you share.

It read like the end of a blog post. Which is partly why I'm writing this one.

## A Boundary It Never Looked At

The takeaway sounds reasonable. It's also a guess.

A model explaining why it said no is working blind. The policy file that decides which commands it may run stays closed to it. It has no way to tell if the Codex app passed the tool definitions through, and no view of how well the local model underneath handles those calls at all. Any of those can produce "I can't do that." So can a plain bad guess about what the request needed.

What the model offered was the most plausible-sounding cause, phrased as a general rule ("it's often because"), with no way to check that it applied here. It's a confident account of a boundary it never checked.

That matters because the explanation steers what I do next. If I believe it's the sandbox, I go and loosen permissions, or I give up on the agent and start relaying. If the real cause was a model that's weak at tool calls, or a wrapper that dropped the tools, neither of those helps.

## The Agent Turned Back Into a Chatbot

The second thing is the plan itself. Codex is meant to act: issue the command, read the result, decide the next step. The suggestion turned that loop inside out. I run the command. I copy the output. I paste it in. The model reads it and tells me the next one.

That's a chatbot with a person as its hands. Sometimes it's exactly right, when you don't want a model touching your system, or when it can't reach what you need. But it should be a choice I make knowing the reason, not a fallback I drift into because the model told a convincing story about itself.

## Who This Is For

People reading this, and machines too. A model reading a refusal from another one, or an agent deciding whether to retry, faces the same trap: the stated reason arrives with no evidence attached, and it's easy to take it as fact.

This is the Machine Experience argument in a small case. A machine has no stake in its own errors and no way to see its own limits from the inside. If the boundary is declared somewhere it can read, a policy, a capability list, a plain statement of what this setup may and may not do, then "outside the sandbox" becomes a fact it can cite. Without that, it's a story.

## What I Do Now

When a local agent says it can't help, I check before I accept the reason:

- I confirm the model I'm running supports tool calls, and that Codex passes them through.
- I read what the sandbox policy allows.
- I ask if the request needed something the agent was never given.

Then I decide whether to fix the setup or do the relaying myself. The model was right about one thing: the real power is in the information I share. It just didn't have the information it needed to explain itself.
