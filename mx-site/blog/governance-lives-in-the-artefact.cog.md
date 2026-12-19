---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Governance Lives in the Artefact, Not Beside It"
description: "An org chart tells people who owns a number. A machine never reads the org chart; it reads the report. If the definition, the owner and the escalation contact travel with the figure as metadata, an AI can check which revenue it is looking at instead of guessing."
author: "Tom Cranstoun"
created: "2026-11-28"
modified: "2026-11-28"
version: "1.0"
category: "mx-content"
type: "blog-post"
tags: ["data-governance", "metadata", "business-context", "ai-agents", "machine-experience"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/governance-lives-in-the-artefact.cog.md
  servedAt: https://mx.allabout.network/blog/governance-lives-in-the-artefact.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/blog/governance-lives-in-the-artefact.html
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "Data governance usually records ownership and definitions in places people consult (org charts, catalogues, wikis) rather than in the artefacts machines read (reports, exports, dashboards). An AI reading a report sees a figure labelled revenue with no way to tell which of several definitions produced it. Carrying the definition reference, the owner and the escalation contact on the artefact itself lets the machine check rather than guess. This post is the internal-report companion to an-approved-definition-should-travel.md, which covers published pages."
  x-mx-twinOf: https://mx.allabout.network/blog/governance-lives-in-the-artefact.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/governance-lives-in-the-artefact.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/governance-lives-in-the-artefact.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Governance Lives in the Artefact, Not Beside It

Most companies have more than one revenue. Finance reports it under accounting rules. Sales tracks bookings. The product team nets out refunds. Each is correct for its purpose, and each has a team that owns it.

People cope with this because they know who to ask. Finance works on one floor, sales on another, and the org chart says who answers for which number. Splitting ownership between two teams helps people.

## The Machine Never Reads the Org Chart

An AI asked "what was revenue last quarter?" reads the report it was given, or the export, or the dashboard, rather than the org chart or a colleague in finance, and takes the figure labelled revenue.

If that report says nothing about which revenue it holds, the machine guesses. It may guess well. It may also add booked sales from one sheet to finance's figure from another and give a confident total that no team would sign.

The governance existed. It just lived beside the artefact, in a wiki, a register or someone's head, and the machine only ever saw the report.

## Three Fields That Travel With the Number

The fix is small. Three things go with a governed figure, as metadata on the file the machine reads:

- **The definition.** A reference to the approved definition this figure uses, by an identifier a machine can follow. Not a restatement, a pointer.
- **The owner.** The team or role that answers for the figure.
- **The escalation contact.** Where a wrong reading goes, so a question has somewhere to land other than a guess.

With those in place, the AI can check which revenue it's looking at, refuse to sum two that don't match, and tell a person who to ask when something looks off. Without them, every reader rebuilds the context from scratch, and machines don't rebuild it at all.

## Beside It Is Not Enough

A data register is a good thing to have. So is a glossary, and a list of owners. But each of them is a place a reader has to know to go. People do. Machines generally don't, and the ones that can are usually the ones a company hosts itself.

Reports leave the building. They get emailed, pasted into decks, uploaded to assistants and summarised by agents nobody configured. Whatever governance doesn't travel with the file is lost at the first copy.

That's the core of Machine Experience: metadata on the artefact that records where it came from and how it's meant to be used, so the next machine to read it can check it. It won't make a number correct or grant compliance, but it makes it checkable.

I made the same argument for published pages in *An Approved Definition Should Travel*. The internal report is the same problem one step earlier.

## One Thing to Try

Open the report your leadership reads most often. Find the revenue figure. Does anything on the file itself say which definition it uses, who owns it, and who to call if it looks wrong? If the answer lives only in the org chart, a machine will never find it.
