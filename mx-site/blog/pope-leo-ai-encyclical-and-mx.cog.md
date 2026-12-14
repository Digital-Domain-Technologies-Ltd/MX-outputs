---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Oversight Needs Evidence. Pope Leo's AI Encyclical and the Machine-Readable Web"
description: "Pope Leo XIV's AI encyclical asks for oversight, informed users, and accountability. Each is a documentation problem before a moral one, and that is where MX fits."
author: "Tom Cranstoun"
created: "2026-05-25"
modified: "2026-11-23"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/pope-leo-ai-encyclical-and-mx.cog.md
  servedAt: https://mx.allabout.network/blog/pope-leo-ai-encyclical-and-mx.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "Pope Leo XIV's AI encyclical asks for oversight, informed users, and accountability. Each is a documentation problem before a moral one, and that is where MX fits."
  x-mx-twinOf: https://mx.allabout.network/blog/pope-leo-ai-encyclical-and-mx.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/pope-leo-ai-encyclical-and-mx.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/pope-leo-ai-encyclical-and-mx.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Oversight Needs Evidence. Pope Leo's AI Encyclical and the Machine-Readable Web

**Tom Cranstoun** · The Machine Experience Authority · CogNovaMX Ltd

------------------------------------------------------------------------

On 25 May 2026, Pope Leo XIV published his first encyclical, *Magnifica Humanitas*, on artificial intelligence. He signed it on 15 May, 135 years to the day after Leo XIII signed *Rerum Novarum*, the 1891 letter on the rights of workers in the middle of the industrial revolution. The choice of date is the argument in miniature: this is the industrial revolution again, and the question is the same one it was in 1891. Who's this for, and who answers for it.

I'm not going to write about the theology, which isn't mine to interpret. I want to pull out one thread, because it's one I work on every day. The encyclical asks for four practical things: enforceable legal frameworks, independent oversight, informed users, and a political system that doesn't abdicate its responsibility. Read that list again with an engineer's eye. Every item on it is a documentation problem before it's a moral one.

## You cannot oversee what you cannot inspect

Independent oversight is a fine phrase. It means almost nothing unless the thing being overseen leaves a record an outsider can read. An auditor who has to take the operator's word for what an AI system did, on what basis, citing what source, isn't conducting oversight; they're receiving a story. The difference between the two is evidence: a record of what happened that the auditor can verify without the operator's cooperation.

Most AI output, as systems are commonly built, doesn't produce that record. A model answers, a page is published, a decision is made, and what survives is the output and a vague sense of its origin. When a regulator or an auditor arrives later and asks the medieval questions - who produced this, on what authority, has it been altered - the answer is usually a shrug and a reconstruction. Oversight is being asked to operate on inference. It's the same failure that makes machines hallucinate, scaled up to institutions.

"Informed users" runs into the same problem. You can't inform a user with content that can't tell them anything about itself. A page that doesn't say who wrote it, when, under what authority, or whether a human reviewed it leaves the user exactly as uninformed as the agent reading on their behalf. Informed isn't a feeling but a property of the content.

## What the evidence has to look like

This is the unglamorous part, and it's where I spend my time. For oversight to have something to inspect and for a user to be informed, content has to carry its own evidence, in a form a machine can check.

That splits cleanly into two jobs. The first is making content machine-readable: explicit provenance, context, and intended use, recorded as metadata that travels with the file rather than living in one company's database. That's MX. The second is making content machine-trustworthy: signing those claims so a reader or an agent can verify, on their own side, who said it and that it hasn't changed since. That's REGINALD, the registry layer that holds and serves the signed claims and produces attestation records a client checks for itself.

Readable without trustworthy is a tidy story anyone can rewrite. Trustworthy without readable is a locked box. Put together, they produce the one thing the encyclical's list quietly depends on and never names: queryable, verifiable evidence. An auditor can walk from a regulatory clause to every decision that cited it. A user, or the agent acting for them, can see whether a fact arrived attested by a named source or was assembled from guesses. The oversight the Pope asks for becomes something you can perform, rather than something you assert.

## The limit, stated plainly

I have to be clear about what this isn't, because the failure mode of governance technology is to promise more than it can hold.

**Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

MX and REGINALD grant no compliance with the EU AI Act, the European Accessibility Act, or any of the instruments now arriving, and they confer none of the moral standing that's the encyclical's real subject. They're an evidence vehicle, nothing more. The legal duty stays with the regulated body. The moral duty stays with the people who build and deploy the systems. What the architecture does is narrower and useful: it makes the documentation those duties already require structured, tamper-evident, and verifiable on request. Sold as that, it's honest. Sold as "ethics in a box", it collapses on the first inquiry, as it should.

The encyclical is a moral argument. MX is plumbing. I'm not pretending the second is the answer to the first, but a moral argument about accountability needs plumbing to land. A call for oversight with no mechanism to record what happened is a sermon, and everyone nods, and nothing is inspectable the morning after. The mechanism is dull on purpose: the right metadata, claims that are signed, a registry anyone can verify against, verification that runs on the reader's side and not on trust.

Leo XIV asks who's responsible for the output. It's a fair question, and an old one, and we have spent the AI race so far being unable to answer it cleanly. The least the people who fill the web with content can do is build content that helps answer it - content that can say who made it, when, and on whose authority, and prove it. That doesn't settle the moral question; it just stops us pretending it's unanswerable because the record was never kept.

------------------------------------------------------------------------

*Tom Cranstoun is the Machine Experience Authority and founder of the MX community. He consults on MX strategy through CogNovaMX Ltd.*
