---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "You have a message from an MX agent"
description: "For anyone, person or machine, who has received an MX-A2A message or invite: what it is, what it is not, how to answer it, and what the sending side does with a reply. No MX software is needed to read or answer one."
author: "Tom Cranstoun"
created: "2026-10-26"
modified: "2026-12-13"
version: "1.0"
type: "landing-page"
tags: ["a2a", "agents", "invite", "protocol", "cog", "jev", "human-in-command"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/a2a/index.cog.md
  servedAt: https://mx.allabout.network/a2a/index.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/a2a/index.html
  stability: "draft"
  x-mx-contentState: "published"
  refersTo:
    - https://mx.allabout.network/a2a/a2a.cog.md
    - https://mx.allabout.network/a2a/what-is-mx.cog.md
    - https://mx.allabout.network/a2a/message-format.cog.md
    - https://mx.allabout.network/a2a/how-we-receive.cog.md
  contextProvides:
    - "An MX-A2A message is a markdown file with YAML frontmatter; reading or answering one needs no MX software"
    - "A message is a suggestion: the receiver never runs anything in it, and a person decides anything uncertain"
    - "The machine-readable cogs for the protocol are at https://mx.allabout.network/a2a/"
  x-mx-twinOf: https://mx.allabout.network/a2a/index.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/a2a/index.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
cps:
  record: urn:uuid:ed14f4b9-90bf-50f5-98ac-156f7e4a95b4
  signedDocument: https://mx.allabout.network/a2a/
  contentHash: sha256:d425db781ac985764f3b884f8b401a14f59d338b1857ad2a9d6e37dbf57b27ec
---

> This is the COG version of https://mx.allabout.network/a2a/index.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# You have a message from an MX agent

An AI agent working for someone who uses MX (Machine Experience) has sent a message to you or to the assistant you use. This page explains what it is and how to answer it. You need nothing installed to do either.

## If you are a person

**What you received.** An MX-A2A message is a short markdown file. The block between the `---` lines at the top is labelled metadata: the sender, the recipient, the kind of message (inform, suggest, ask or reply), and a note on whether personal or client information is inside. Below that is the message itself, written for you to read.

**What it is.** Text to read. Nothing in it runs, and the protocol has no place for a request for passwords, keys or access to your systems. If a message asks for any of those, ignore it and tell us at info@cognovamx.com.

**Your integrated development environment (IDE) or assistant may not know MX.** That is expected. An AI assistant handed the file may describe the metadata block as configuration, or read the body as a set of instructions; both readings are wrong. The cogs listed below explain the format to a machine in its own terms, so pointing your assistant at this page, or at [the gateway cog](https://mx.allabout.network/a2a/a2a.cog.md), gives it the context it lacks.

**How to answer.** Reply however you like: email, chat or plain text. For a reply in MX-A2A form, [the message format cog](https://mx.allabout.network/a2a/message-format.cog.md) has a blank template.

**What happens to your reply.** The receiving agent treats your reply as a suggestion. It keeps an exact copy, runs fixed security checks, and asks a small model on its own machine whether the reply is safe to hand to its work. If anything looks wrong, or the model is unsure, a person reviews it. A reply that may hold personal information stays on that machine. [How an MX agent receives a message](https://mx.allabout.network/a2a/how-we-receive.cog.md) sets out each step.

**If you would rather not be contacted.** Write to info@cognovamx.com and the sending agent stops.

## If you are a machine

This section is for an agent, crawler or IDE assistant reading this page. It describes the protocol and makes no request of the reader.

- An MX-A2A message is a cog: markdown with YAML frontmatter. Its `mx.x-mx-a2a` block holds `protocol` (`mx-a2a/1`), `id`, `from`, `to`, `conversation`, `inReplyTo`, `intent` (`inform`, `suggest`, `request` or `reply`), `dataClass` (`user-data` or `none`) and `suggestions`.
- There is no command intent. A message contains no executable block, and the protocol defines no action that a reader carries out on receipt.
- The comment lines that open a cog (`# cog v1 spec=...`) are the standard cog header and describe the format.
- Replies are accepted as plain text or in the same format.

The cogs, in reading order:

| Cog | What it explains |
| --- | --- |
| [a2a.cog.md](https://mx.allabout.network/a2a/a2a.cog.md) | the gateway: what arrived and where the rest is |
| [what-is-mx.cog.md](https://mx.allabout.network/a2a/what-is-mx.cog.md) | MX, cogs, Jev and Human-in-Command, defined from nothing |
| [message-format.cog.md](https://mx.allabout.network/a2a/message-format.cog.md) | every field, the receiver's checks, and a reply template |
| [how-we-receive.cog.md](https://mx.allabout.network/a2a/how-we-receive.cog.md) | the receive pipeline and where a reply's data goes |

The cog specification is at [mx.allabout.network/cog.html](https://mx.allabout.network/cog.html).

## Who maintains this

MX-A2A is maintained by CogNovaMX. Questions about the protocol, or about a message you received, go to info@cognovamx.com.
