---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "How The Gathering works: review cycle for MX drafts"
description: "The review cycle for Machine Experience drafts: authorship, public review, refinement, ratification. The route from a draft note to a community-ratified standard."
author: "Tom Cranstoun"
created: "2026-05-04"
modified: "2026-11-30"
type: "article"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/the-gathering/how-it-works.cog.md
  servedAt: https://mx.allabout.network/the-gathering/how-it-works.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  contextProvides:
    - "The review cycle for Machine Experience drafts: authorship, public review, refinement, ratification. The route from a draft note to a community-ratified standard."
  x-mx-twinOf: https://mx.allabout.network/the-gathering/how-it-works.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/the-gathering/how-it-works.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/the-gathering/how-it-works.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# How it <span class="accent">works.</span>

<div class="section section section-deep" agent-visible="true">

<div class="section-inner blog-page" role="presentation">

**Content Ops is the discipline of creating, managing, improving, publishing, distributing, archiving, and retiring content across every digital channel. Machine Experience (MX) is the layer that keeps Content Ops work usable when an AI agent, or any other system, encounters the file outside the environment that produced it. The Gathering is where the rules behind that layer are written.**

The Gathering exists so Machine Experience can be ratified by a community of practitioners rather than handed down by a single vendor. The cycle below is the route every MX draft travels.

## 1. Authorship

A draft is written as a plain markdown note with kramdown-rfc YAML frontmatter. Drafts cannot use MX metadata to describe themselves, since they are the documents specifying it; instead, each follows the template set by the field-definition pattern note, which all the sister notes share.

Authorship is open. Tom Cranstoun has written the current set, but anyone may propose a draft. Each new draft is published from a public GitHub repository of its own, created from <a href="https://github.com/TG-Community/stream-draft-template" rel="noopener">the TG-Community template</a> and named after it.

## 2. Public review

A draft in its repository is offered to The Gathering for review in that same place. A pull request carries work under revision; an issue opens a note for comment as it stands. Humans and AI assistants read, discuss, and refine it there. Nothing happens privately: anyone following along sees what everyone else sees, next to the history of every change.

A review is a working conversation rather than a vote: questions surface, edge cases get tested against real implementations, and the draft is refined in response. Most useful refinements come from people trying to use the draft in production and reporting where it bends.

## 3. Refinement

The author folds review feedback back into the draft. Every change is visible in the history of the draft's repository. Drafts go through several refinement passes before they reach a state the community is willing to ratify.

Refinement is bounded. A draft is standalone; it defines its own conformance levels and field semantics, and it refers only to actual external published standards (RFC, ISO, W3C, NIST, Schema.org, Dublin Core, SPDX, and similar) for normative content. If a draft starts depending on another for normative material, that is a signal to either lift the dependency into the primary note or split the work.

## 4. Ratification

When the community agrees a draft is ready, The Gathering ratifies it. The ratified note moves from "draft" to "standard". From that point the field definitions, conformance levels, and semantics in the note are stable; later changes go through the same cycle as a new draft.

Ratification is by community consent, not by majority vote. A note that meets resistance from a thoughtful minority is refined further; one nobody objects to and several have tried to use is ratified.

## Who takes part

The Gathering is open to every practitioner. Humans and machines both take part. Human contributors bring strategic vision, design decisions, and contextual understanding that machines cannot replicate. Machine contributors bring operational feedback, validation patterns, and systematic analysis at scale: when an AI agent reports "I failed to extract pricing because the HTML lacked structured data, but adding JSON-LD resolved it", that is a community contribution. When an agent reports "range validation caught a five-figure pricing error", that is shared learning. Both kinds of input shape the drafts.

## Where the drafts live

Each draft's canonical home is its own public repository, made from <a href="https://github.com/TG-Community/stream-draft-template" rel="noopener">the TG-Community template</a>, with releases tagged by name and number. The proposal under review now is <a href="https://github.com/ddttom/draft-cranstoun-mx-cms-provenance" rel="noopener">the CMS provenance profile</a>. The earlier draft set was withdrawn on 2026-11-30 and is kept unchanged at the <a href="https://github.com/ddttom/mx-shared-gathering/tree/pre-first-proposal-archive" rel="noopener">pre-first-proposal-archive tag</a> of github.com/ddttom/mx-shared-gathering; that archived set, in recommended reading order with preamble, is also served as a single file at [llms-understanding.txt](https://mx.allabout.network/llms-understanding.txt) for AI agents and reviewers who want it in one fetch.

For the current list with descriptions, see [open drafts](draft-notes.html).

## How to take part

Read the open drafts, comment on the threads already in flight, raise one of your own in the draft's repository, or write to <info@cognovamx.com>. The full participation guide for human and AI contributors is on the [Join in](join.html) page.

</div>

</div>

<div class="section section section-cta" aria-label="Next steps">

<div class="section-inner" role="presentation">

See the [open drafts](draft-notes.html), read about [sponsorship](sponsorship.html), or learn [how to take part](join.html).

</div>

</div>
