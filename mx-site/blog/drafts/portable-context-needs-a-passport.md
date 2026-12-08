---
"@context": https://mx.allabout.network/canon/context.json
title: "Portable Context Needs a Passport"
description: "OpenAI, Microsoft, Nvidia and Notion have formed Interoperable Context, a working group committing to standards that let knowledge bases, skills, plugins, instructions and agent-made documents move between AI agents. Moving context is the right goal, and those standards come first. Where they say nothing about what the context is (where it came from, what was left behind, what it is for, whether it is still current), MX fills the gap with metadata that travels with the file, and REGINALD lets the receiving agent check it."
author: "Tom Cranstoun"
created: "2026-12-07"
modified: "2026-12-07"
category: "mx-content"
type: "blog-post"
tags: ["interoperable-context", "agents", "context-sharing", "mcp", "agents-md", "agent-skills", "provenance", "cogs", "mx", "reginald"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/portable-context-needs-a-passport.md
  servedAt: https://mx.allabout.network/blog/drafts/portable-context-needs-a-passport.md
  audience: [humans, machines]
  stability: "experimental"
  x-mx-contentState: "draft"
  contextProvides:
    - "Buyer-facing blog post responding to the Interoperable Context working group (OpenAI, Microsoft, Nvidia, Notion; announced 7 December 2026), which commits to expanding standards such as MCP, AGENTS.md, Agent Skills and Agent Plugins so context can be reused across agents, while allowing conversation histories, memories and personalisation to stay private. Argues that portable context also needs a record of its own: provenance, a declaration of what was withheld, intended use and currency. Defers to those standards wherever they carry a fact, and offers MX only for what they leave unsaid, with REGINALD as the means to check it."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/portable-context-needs-a-passport.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/portable-context-needs-a-passport.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Portable Context Needs a Passport

On 7 December 2026 OpenAI, Microsoft, Nvidia and Notion announced [Interoperable Context](https://interoperable-context.org), a working group with a simple aim: what you build with one AI agent should work with the next one. Its page gives examples: a knowledge base that many agents share; skills and instructions kept in one place and reused anywhere; documents that one agent makes and another picks up. It builds on standards that already exist, naming the Model Context Protocol (MCP), `AGENTS.md`, Agent Skills and Agent Plugins, and the companies commit to extending them. Other companies are invited to join.

I welcome it. At the moment, moving to a new agent means explaining yourself again from the start, and the work you did with the last one stays behind. Context that moves with you helps the people using agents, and it helps the agents too.

The announcement leaves one thing open, and my own work turns on it. When context arrives at a new agent, what does it say about itself?

## Moving Context Is Not the Same as Understanding It

The named standards are mostly about delivery: how an agent finds a tool, loads a skill or reads a set of instructions. That part is necessary. But a document handed from one agent to another raises questions no transport can answer:

- **Where did it come from?** A person wrote it, another agent produced it, or a web page was pasted into it.
- **Who stands behind it?** Someone accountable, or nobody in particular.
- **Is it still current?** An old price list reads exactly like a current one.
- **What's it for?** Reference material, a draft, or an instruction the agent should follow.

The receiver can't ask the sender. Often the sender is another company's product, and it may not exist any more. Unless the answers travel with the context, the receiver guesses, and agents guess with confidence.

## What Stays Behind Should Be Declared

Interoperable Context is sensible about privacy. Its page says plainly: "Not all data needs to be interoperable." A conversation history may stay with the agent or platform that holds it. So may an agent's memories, its personal settings and its other internal state.

I agree, and it creates a second problem. If the history stays behind, the context that moves is a part of what the first agent knew. A summary that leaves out the turn where the user changed their mind isn't wrong, but it isn't complete either, and the receiving agent can't tell. Partial context should say that it's partial. Something like "memories withheld" or "summary of twelve turns, two decisions reversed" is a short note, and it's the difference between an agent that's careful and one that's confidently wrong.

## Metadata That Travels With the File

Where MCP or a skill format already carries one of these facts, use it. We defer to every standard that speaks, and MX is only for the gaps. For what the standards leave unsaid, Machine Experience (MX) is metadata that records a file's provenance, its context and its intended use, and it travels inside the file. A cog is a file built that way: the content plus a structured record of what it is, who wrote it, when it changed, what it's meant to do, and how a machine should act on it.

Set the gaps beside the announcement's examples:

- **A shared knowledge base:** each entry carries its author, its date and its status, so an agent can tell a current policy from a retired one.
- **Skills and instructions reused from one source:** each declares its purpose and audience, so an agent knows what a skill is for before it runs it.
- **Documents one agent makes and another uses:** each records its maker, its sources, and what it left out.

None of this replaces MCP, `AGENTS.md` or the skill formats, and where they define a field MX uses theirs. They carry the context; MX adds only what they don't say. As the group's standards grow, the gap shrinks, and that's the right outcome. MX works with whichever standards the group settles on, because the record is in the file, not in the transport.

## A Record Is Only a Claim Until It Can Be Checked

Anyone can write metadata, and a file that says it came from a trusted source hasn't proved it did. When context moves between companies, the receiving agent needs a way to check the record without simply taking the sender's word for it.

REGINALD does that. It records what was declared, by whom and when, so the reader can verify it rather than trust the producer. MX makes context machine-readable, and REGINALD makes it machine-trustworthy. Neither is a guarantee that the content is true or compliant. What they give the next agent is evidence it can check, which is more than it has without them.

## The Short Version

Interoperable Context is about getting context from one agent to the next, and that's worth doing. The next step is making sure the context still explains itself when it arrives: where it came from, what was left behind, what it is for, and whether it's current. Portable context needs a passport. Where the group's standards issue one, use it; where they don't yet, MX fills the gap.
