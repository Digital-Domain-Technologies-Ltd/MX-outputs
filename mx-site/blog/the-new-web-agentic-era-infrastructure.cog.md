---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "The new web: why the agentic era needs infrastructure, not just intelligence"
description: "The agentic web has protocols but no foundation. MX, COGs, and The Gathering are the missing layers that make machine comprehension reliable, interoperable, and economically viable."
author: "Tom Cranstoun"
created: "2026-04-28"
modified: "2026-11-10"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/the-new-web-agentic-era-infrastructure.cog.md
  servedAt: https://mx.allabout.network/blog/the-new-web-agentic-era-infrastructure.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "The agentic web has protocols but no foundation. MX, COGs, and The Gathering are the missing layers that make machine comprehension reliable, interoperable, and economically viable."
  x-mx-twinOf: https://mx.allabout.network/blog/the-new-web-agentic-era-infrastructure.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/the-new-web-agentic-era-infrastructure.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/the-new-web-agentic-era-infrastructure.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The new web: why the agentic era needs infrastructure, not just intelligence

The internet is entering a transition that echoes the mid-1990s. Back then, the web was fragmented, vendor-led, and incompatible. Developers wrote one version of a page for Netscape and another for Internet Explorer. Features worked in one browser and broke in the other. The web was full of promise, but it was not yet a platform. It took a decade of standards work to escape that fragmentation and build the interoperable web we rely on today.

The agentic web, the emerging ecosystem of AI agents that read, interpret, and act on online content, is at that same point now.

## A familiar fragmentation

Agents can read a page and understand what a form is for, but they cannot act on it because the session belongs to the browser, the checkout belongs to a payment network, and the capability they need lives inside another vendor's agent with no shared handshake between them. The pieces exist (MCP, A2A, UCP, WebMCP, llms.txt, agent cards), yet the stack has no venue, no shared governance, and no unifying contract. The result is predictable: every vendor is building an island, and agents cannot move between them.

This is a failure of infrastructure rather than a failure of AI.

## Machine adoption does not follow a human curve

Machines are beginning to read the web in meaningful ways. Their abilities are still early, but their growth curve is exponential. Once machines can reliably interpret content, their adoption will accelerate far faster than human institutions, enterprises, or regulatory frameworks can adapt. This is not a human-adoption trend; it is a computational one. Human adoption curves are slow and linear. Machine adoption curves are instantaneous and compounding. The moment comprehension becomes reliable, usage explodes.

## The web is hostile to machine comprehension

Today's web is hostile to that comprehension. It is a visual medium built for human eyes, human inference, and human navigation. Machines do not see layout, visual styling, spacing, animation, or implicit meaning. They cannot reliably interpret JavaScript-rendered content or hidden state. They cannot determine authorship, trustworthiness, or the boundaries of an action unless these things are made explicit. As a result, agents hallucinate, misinterpret, misroute, and silently fail.

Enterprises are already losing revenue because machines cannot read their websites. Governments are already facing compliance and misinformation risks because machines cannot reliably interpret public information. Entire categories of product are stalling because machine comprehension is the bottleneck to scale.

This is the invisible failure of the modern web.

## MX: the missing contract layer

The solution begins with MX, the Machine Experience standard. MX is the discipline of making anything you publish, a video, a podcast, a PDF, an image, a web page, readable by every machine that consumes it, so no machine has to guess. Rather than being a new markup language or a replacement for existing standards, MX is the missing contract layer that tells machines what content means, how it is structured, what state it is in, who authored it, how it should be interpreted, and what actions are permitted. MX transforms the web from a guessing game into a readable, navigable, trustworthy environment for machine agents.

The contract is concrete. Once a machine has the page, MX names six signals every cog carries as first-class top-level fields: `created` for publication date, `expires` for the end of validity, `originator` (surfaced as `author`) for the immutable creator, `stewardship.steward` (surfaced as `maintainer`) for the mutable accountable contact, `canonicalUri` for the durable address, and `status` plus `supersedes` / `supersededBy` / `replacedBy` for supersession. JSON-LD and the Schema.org playbook get the agent to the page; these six fields tell the arriving agent how to treat what it has just read. *MX: The Protocols* chapter 10 calls this the Lifecycle Gap, paired with the better-known Provenance Gap.

The breakthrough is economic as well as semantic.

## COGs: why execution beats inference

This is where COGs enter, and the acronym matters. COG stands for Community Owned Governance Standard: the community-governed containers that keep MX open, neutral, and interoperable. Their impact reaches deeper than governance: COGs change the economics of machine comprehension.

A document governed by a cog does not require inference. It requires execution. The meaning is explicit. The structure is explicit. The provenance is explicit. The workflow is explicit. The agent no longer has to think, and when it does not think, it does not hallucinate.

Inference is expensive. Execution is cheap. Inference burns compute. Execution saves it. Inference consumes energy. Execution reduces it. Inference introduces error. Execution increases accuracy.

COGs reduce inference, and by doing so, they reduce compute cost, reduce energy consumption, and increase accuracy. This is the economic engine of the machine-inclusive web.

## Interoperability as infrastructure

COGs also enable interoperability. Today, every agent must interpret every site differently. Every CMS outputs a different form of markup. Every vendor invents its own metadata. Every AI platform builds its own heuristics. This fragmentation forces agents to perform bespoke inference for every domain they encounter. It is the digital equivalent of every country having its own electrical socket.

A cog defines the data, the scripts, the workflows, and the boundaries in a way that any agent can understand. Interchange becomes trivial. Agents can move between systems without retraining, without custom adapters, and without brittle heuristics. This reduces integration cost for enterprises, accelerates adoption for vendors, and creates a stable foundation for national and international digital infrastructure.

## The Gathering: a venue for the agentic web

Even MX and COGs are not enough without a venue. The agent stack has protocols, but it has no forum. There is no place where developers, site owners, accessibility advocates, user-rights groups, and standards-minded engineers can argue, in public, about how these pieces fit together, what breaks when they do not, and what the user actually needs from them as a whole.

That is why The Gathering exists: a vendor-neutral forum for the agentic web. Drafts are written in public. Reviews happen through Stream. No single vendor can override the community. There is no membership fee, no editorial capture, no gatekeeping. It is the standards-community posture that saved the web in the 1990s, applied to the agentic era.

## Architecture of the new web

Together, MX, COGs, The Gathering, and REGINALD form the architecture of the new web. MX is the contract. COGs are the governed containers. The Gathering is the steward. REGINALD is the trust layer.

REGINALD is the public registry that attests the provenance of any document: who published it, that it has not been modified since publication, and whether it was produced by a human, an AI, or an automated system. An agent that reads cog-described content and verifies it through REGINALD hallucinates less, it has attested facts to cite, not gaps to fill by inference. MX makes content machine-readable. REGINALD makes it machine-trustworthy. Both are required for agents that are reliable in the full sense.

Machines are beginning to read. Their growth will outpace human comprehension. The web is not ready. MX is the missing layer. COGs are the economic engine. The Gathering is the venue. REGINALD is the trust signal that lets agents act on verified content rather than inference.

The foundation of the next internet is being built now.
