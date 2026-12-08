---
"@context": https://mx.allabout.network/canon/context.json
title: "Portable Context Still Needs a Signature"
description: "On 7 December 2026 OpenAI, Notion, Microsoft and NVIDIA published a short letter called Interoperable Context, committing to standards so agents can share knowledge bases, skills, plugins, instructions and the documents agents make. The Register called it yet another standards group. This post reads what the letter commits to and what it leaves open, notes that it doesn't mention signing, provenance or verification, and makes the case for cog bots, with REGINALD as a vision only."
author: "Tom Cranstoun"
created: "2026-12-08"
modified: "2026-12-08"
category: "mx-content"
type: "blog-post"
tags: ["watching-the-machines", "interoperable-context", "agents", "mcp", "agents-md", "agent-skills", "provenance", "cog-bots", "reginald", "machine-experience"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/watching-the-machines/portable-context-still-needs-a-signature.md
  servedAt: https://mx.allabout.network/blog/drafts/watching-the-machines/portable-context-still-needs-a-signature.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  partOf: https://mx.allabout.network/blog/drafts/watching-the-machines/
  refersTo:
    - https://mx.allabout.network/blog/drafts/watching-the-machines/
    - https://mx.allabout.network/blog/portable-context-needs-a-passport.html
  contextProvides:
    - "On 7 December 2026 OpenAI, Notion, Microsoft and NVIDIA published the Interoperable Context letter. They commit to expanding support for standards that let context move between agents, starting with MCP, AGENTS.md, Agent Skills and Agent Plugins."
    - "The letter doesn't mention signing, provenance or verification. Its one use of 'trust' sits in a list of what context is: 'the sources we trust'."
    - "The Register's Tobias Mann called the group 'yet another standards group' on 7 December 2026, and also wrote that its philosophy is about making existing standards work together."
    - "A cog bot is an agent whose role, rules and decision record are published as cogs, so other machines can read what it does, check it and trace why."
    - "REGINALD is a vision, not a product claim. The hybrid ML-DSA plus Ed25519 signature is a plan with no date and no commitment, and REGINALD isn't post-quantum ready."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/watching-the-machines/portable-context-still-needs-a-signature.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/watching-the-machines/portable-context-still-needs-a-signature.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Portable Context Still Needs a Signature

Part of **[Watching the Machines](https://mx.allabout.network/blog/drafts/watching-the-machines/)**, a record of how the companies shipping AI treat the people who own the devices and write the content.

On 7 December 2026 four companies put their names to a short letter called "Interoperable Context". I've already written about what a piece of moved context should carry with it, in **[Portable Context Needs a Passport](https://mx.allabout.network/blog/portable-context-needs-a-passport.html)**. This post goes further into what the letter leaves open, takes the "yet another standard" grumble seriously and makes the case for cog bots.

## What Four Companies Announced on 7 December 2026

The page is headed "Interoperable Context", with the tagline "Promoting greater choice across the AI ecosystem". It says "Last updated December 7, 2026". Under the heading "Collaborators" it shows four logos, in this order: OpenAI, Notion, Microsoft, NVIDIA.

Their reason is a good one. "Interoperable context gives customers the freedom to share their information across the AI tools they choose." Build up instructions and documents with one agent, and you shouldn't lose them when you move to the next.

They give examples: "a knowledge base shared across many agents; plugins, skills, and instructions reused from a single source in any agent; and documents and other artifacts that one agent creates and another can use."

I've no quarrel with any of that. Being stuck with one tool is bad for the people who write the content, and the letter is on their side.

## What They Commit To, and What They Leave Open

The commitment is short enough to quote whole: "we, the companies building agents and context systems, commit to expanding support for standards that enable interoperable context. Where standards already exist, we will adopt and extend them. Where they don't, we will develop them together as AI evolves."

The starting point is "Widely adopted standards such as MCP, AGENTS.md, Agent Skills, and Agent Plugins". The letter calls these "just the start".

It's sensible about privacy, too. "Not all data needs to be interoperable", it says, and conversation histories, memories and other internal states may stay with the agent or platform that holds them.

What it doesn't say is how any of this will be run. There's no charter, no process and no timeline. The group calls itself a "working group", and you join by email. I won't guess at the rest. It's an early letter, and governance can come later.

## How the Press Read It: "Yet Another Standards Group"

Tobias Mann's headline in The Register on 7 December 2026 says it all: "AI giants try to solve problem of too many agent standards by creating yet another standards group". He reaches for the obvious cartoon. "XKCD fans already know the answer: It's another standard of course. Or is it?" And later: "Standards are like opinions; everyone has one." His example is Pi Coding Agent, a popular agent harness that, as The Register reported on 7 December 2026, added support for MCP only shortly before then.

It's a fair poke. But Mann also says the philosophy "is less about building some new universal standard and more about ensuring that existing standards work together." I read the letter the same way. It names existing standards and promises to extend them. That's the opposite of starting again.

So I don't think the scepticism is the story. The interesting question is a different one.

## The Missing Question: How Does the Next Agent Know It Can Trust What Arrives?

The letter doesn't mention signing, provenance or verification. Its one use of "trust" sits in its list of what context is: "the sources we trust". That's trust as part of the content, the sources a person relies on. It isn't trust in the context itself once it has moved.

And moving it is the easy half. When a knowledge base or a skill lands in a new agent, that agent has questions the file can't answer by itself. Where did this come from? Who stands behind it? Has it changed since it was written? Is it still current? What was left behind? I've set out the fuller list in **[Portable Context Needs a Passport](https://mx.allabout.network/blog/portable-context-needs-a-passport.html)**, so I won't repeat it here.

I don't count this as a fault in the letter. It's about formats and choice, and it says so. The answer to "can I trust it?" is simply the next step the standards could take.

## Cog Bots: Agents Whose Rules Travel as Records

This is where cog bots come in. A cog bot is an agent whose role, rules and decision record are published as cogs, so other machines can read what it does, check it and trace why.

Look again at the letter's second example: instructions and skills reused "from a single source in any agent". That's exactly the kind of context a cog bot publishes about itself. The difference is that a cog bot's rules come with a record of who set them and why, so the receiving machine can check them instead of taking them on faith.

MX already uses the formats the letter names. Its own repository keeps agent rules in an AGENTS.md file and serves tools over MCP. That's using the standards, not joining the group, and I'm happy to keep using them.

## REGINALD, as a Vision

On 7 December 2026 I set down where I want REGINALD to go: "Reginald becomes npm for cog bots and info cogs take over from the Internet we know today". That's a vision statement, not a product claim.

The idea is a registry where a record carries a signature, so the next machine can check where it came from instead of only being told. For the longer term, the plan is ML-DSA beside Ed25519 on the same record, so a forger would have to break both. There's no date on that and no commitment, and REGINALD isn't post-quantum ready.

## The Answer to the Problem

I welcome this letter. Moving context between agents is the right goal, and four large companies saying so in public helps everyone who writes content.

The standards they name move the context. What makes it trustworthy is a record that says where it came from and a signature that lets the receiver check it. We back the standards, all of them, and MX is for the gaps. If the working group wants a place to start on the trust question, that's the gap I'd fill first.

## A Declared Interest

I wrote the MX books and consult on MX through CogNovaMX, which also works on REGINALD. I stand to gain if readers care about provenance and attestation in what machines hand to each other. I've reported what the letter and The Register published, and quoted both from their own pages. This post is commentary. It isn't legal advice.

## Method

- **The letter.** I read the Interoperable Context letter from [its page](https://interoperable-context.org/letter) on 8 December 2026. The page says "Last updated December 7, 2026". The letter prints curly apostrophes (U+2019) and curly double quotation marks (U+201C and U+201D), and I show them as straight quotes. A keyword check of the letter for sign, provenance, verif, identity, integrity, authentic, attest and trust found one "trust", in "the sources we trust". The wording of the post is built on that result.
- **The Register.** I read Tobias Mann's article of 7 December 2026 from [its page](https://www.theregister.com/ai-and-ml/2026/12/07/ai-giants-try-to-solve-problem-of-too-many-agent-standards-by-creating-yet-another-standards-group/5315144) on 8 December 2026. The Pi Coding Agent line is paraphrased, not quoted.
- **The companion draft.** [Portable Context Needs a Passport](https://mx.allabout.network/blog/portable-context-needs-a-passport.html) is the earlier MX draft on the same letter. This post links to it and doesn't repeat it.
- **REGINALD.** The sentence about REGINALD is quoted from Tom's own vision statement of 7 December 2026, which is a vision and not a product claim. The hybrid signature wording follows MX's post-quantum readiness notes (draft).

- [Join The Gathering](https://tg.community)

## Sources

- Interoperable Context. (2026, December 7). [Interoperable Context](https://interoperable-context.org/letter).
- Mann, T. (2026, December 7). [AI giants try to solve problem of too many agent standards by creating yet another standards group](https://www.theregister.com/ai-and-ml/2026/12/07/ai-giants-try-to-solve-problem-of-too-many-agent-standards-by-creating-yet-another-standards-group/5315144). The Register.
- Cranstoun, T. (2026, December 7). [Portable Context Needs a Passport](https://mx.allabout.network/blog/portable-context-needs-a-passport.html). Companion draft.
