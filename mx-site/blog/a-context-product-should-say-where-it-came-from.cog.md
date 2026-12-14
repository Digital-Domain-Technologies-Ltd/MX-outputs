---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "A Context Product Should Say Where It Came From"
description: "Context engineering packages data and metadata into reusable context products that agents consume through a semantic layer, conceptual models and orchestration, with governance and security around the edge. The architecture is sound. The gap is what happens when a product is reused away from the platform that built it: the agent holding it cannot check where it came from, who stands behind it, or whether it is current. A cog is a context product that carries that record with it, and REGINALD makes the record verifiable by the reader."
author: "Tom Cranstoun"
created: "2026-11-19"
modified: "2026-12-04"
category: "mx-content"
type: "blog-post"
tags: ["context-engineering", "context-products", "semantic-layer", "ontology", "provenance", "cogs", "mx", "reginald", "agents"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/a-context-product-should-say-where-it-came-from.cog.md
  servedAt: https://mx.allabout.network/blog/a-context-product-should-say-where-it-came-from.cog.md
  audience: [humans, machines]
  stability: "experimental"
  x-mx-contentState: "draft"
  contextProvides:
    - "Buyer-facing blog post that adopts the context-engineering term 'context product' (data plus metadata in reusable blocks, built by a semantic layer, conceptual models and orchestration, with governance and security as side rails), agrees with the architecture, and names the gap: a context product's governance lives in the platform that built it, so an agent reusing the product elsewhere cannot check its origin, owner or currency. Positions a cog as a context product that carries its own provenance, context and intended use, and REGINALD as the means for the reader to verify that record (corroboration over assertion). States that MX complements the semantic layer and catalogue rather than replacing them."
  x-mx-twinOf: https://mx.allabout.network/blog/a-context-product-should-say-where-it-came-from.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/a-context-product-should-say-where-it-came-from.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/a-context-product-should-say-where-it-came-from.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# A Context Product Should Say Where It Came From

A recent post described context products as the next generation of data products, and I think the idea is a good one. Picture bundling selected data and metadata into standard, modular blocks that agents can reuse many times over. A semantic layer builds the basic blocks: database records, annotated documents, labelled images, and business metrics. Conceptual models then build richer ones, so each glossary term, taxonomy category, and ontology entity becomes a unit in its own right. Orchestration schedules and delivers them, keeps the popular ones close at hand, and writes the skills that help agents use them in a consistent way. Governance and security frame all of it, running down both sides of the diagram.

The analogy offered was interchangeable parts in the industrial revolution, and it's a good one. I'd like to take it one step further, because interchangeable parts only worked once each part carried its specification with it.

<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 200' font-family='sans-serif'><title>How context products are built and delivered to agents, with governance and security around them</title><defs><marker id='a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path d='M0,0 L10,5 L0,10 z' fill='#b3c1d4'/></marker></defs><rect width='800' height='200' fill='#0a1628'/><line x1='40' y1='45' x2='760' y2='45' stroke='#2070c0' stroke-width='1'/><line x1='40' y1='165' x2='760' y2='165' stroke='#2070c0' stroke-width='1'/><text x='40' y='34' font-size='13' fill='#b3c1d4'>Governance</text><text x='40' y='188' font-size='13' fill='#b3c1d4'>Security</text><text x='130' y='110' font-size='16' text-anchor='middle' fill='#e8edf2'>Semantic layer and models</text><text x='400' y='110' font-size='18' font-weight='bold' text-anchor='middle' fill='#5ba4e6'>Context products</text><text x='670' y='110' font-size='16' text-anchor='middle' fill='#e8edf2'>Agents</text><line x1='248' y1='105' x2='318' y2='105' stroke='#b3c1d4' stroke-width='1.5' marker-end='url(#a)'/><line x1='490' y1='105' x2='625' y2='105' stroke='#b3c1d4' stroke-width='1.5' marker-end='url(#a)'/><text x='557' y='92' font-size='13' text-anchor='middle' fill='#b3c1d4'>orchestration</text></svg>

## What the Architecture Gets Right

Treating context as a product changes how teams work with it, and for the better. It gets an owner, a definition, and a version, and it can be retired when it stops being right. Data engineers, compliance officers, and security teams have fewer unknowns when the thing an agent consumes is a named, bounded unit rather than whatever a retrieval step happened to surface. I agree with all of that, and I've been building the same kind of unit for a while now under a different name.

## Where the Governance Stops

In that model, governance belongs to the platform. The controls, the lineage, and the access rules belong to the stack that assembled the block and the orchestration layer that delivers it. Inside that boundary, the platform can answer questions about anything it holds.

The point of a context product is reuse, and that means it travels. A block gets passed from one agent to another over an agent-to-agent protocol (A2A). It's copied into another team's workflow, cached in a model's memory, exported to a partner, published. Each of those steps takes it a little further from the platform that could vouch for it. The agent at the end of the chain holds the data and some metadata, and has three questions it can't answer alone: where did this come from, who stands behind it, and is it still current?

<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 190' font-family='sans-serif'><title>A context product moves away from the platform that built it, and the agent at the end cannot answer three questions alone</title><defs><marker id='a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path d='M0,0 L10,5 L0,10 z' fill='#b3c1d4'/></marker></defs><rect width='800' height='190' fill='#0a1628'/><text x='90' y='55' font-size='16' text-anchor='middle' fill='#5ba4e6'>Platform</text><text x='270' y='55' font-size='16' text-anchor='middle' fill='#e8edf2'>A2A handoff</text><text x='480' y='55' font-size='16' text-anchor='middle' fill='#e8edf2'>Workflow or cache</text><text x='700' y='55' font-size='16' text-anchor='middle' fill='#e8edf2'>Agent</text><line x1='140' y1='50' x2='205' y2='50' stroke='#b3c1d4' stroke-width='1.5' marker-end='url(#a)'/><line x1='335' y1='50' x2='405' y2='50' stroke='#b3c1d4' stroke-width='1.5' stroke-dasharray='5 4' marker-end='url(#a)'/><line x1='555' y1='50' x2='660' y2='50' stroke='#b3c1d4' stroke-width='1.5' stroke-dasharray='2 5' marker-end='url(#a)'/><text x='90' y='80' font-size='13' text-anchor='middle' fill='#b3c1d4'>can vouch</text><text x='700' y='115' font-size='14' text-anchor='middle' fill='#b3c1d4'>Where from?</text><text x='700' y='137' font-size='14' text-anchor='middle' fill='#b3c1d4'>Who stands behind it?</text><text x='700' y='159' font-size='14' text-anchor='middle' fill='#b3c1d4'>Still current?</text></svg>

If the only way to answer those questions is to ask the platform, the product is interchangeable in name only. It works in the factory that made it, and hardly anywhere else.

## A Cog Is a Context Product That Carries Its Own Record

MX was written to close this gap. MX is metadata that records a file's provenance, its context, and its intended use, and it travels with the file. A cog is a file built that way: the content, plus a structured record of what it is, who wrote it, when it changed, what it's meant to do, and how a machine should act on it. In the language of the post, a cog is a context product that carries its provenance with it.

<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' font-family='sans-serif'><title>A cog is one file: the content plus the record that travels with it</title><rect width='800' height='240' fill='#0a1628'/><text x='100' y='32' font-size='14' fill='#b3c1d4'>A cog: one file</text><rect x='100' y='45' width='600' height='170' fill='none' stroke='#2070c0' stroke-width='1.5'/><line x1='360' y1='45' x2='360' y2='215' stroke='#2070c0' stroke-width='1'/><text x='230' y='135' font-size='18' text-anchor='middle' fill='#e8edf2'>Content</text><text x='530' y='80' font-size='18' font-weight='bold' text-anchor='middle' fill='#5ba4e6'>Record</text><text x='530' y='108' font-size='14' text-anchor='middle' fill='#b3c1d4'>what it is</text><text x='530' y='130' font-size='14' text-anchor='middle' fill='#b3c1d4'>who wrote it</text><text x='530' y='152' font-size='14' text-anchor='middle' fill='#b3c1d4'>when it changed</text><text x='530' y='174' font-size='14' text-anchor='middle' fill='#b3c1d4'>what it is meant to do</text><text x='530' y='196' font-size='14' text-anchor='middle' fill='#b3c1d4'>how a machine should act</text></svg>

That record doesn't replace the semantic layer or the ontology. Those remain the right place to model meaning across an enterprise. MX is the part of each block that leaves with it. Corporate meaning can go in a company's private fields and be stripped on publication; the open record stays on the file and works for an agent that has never seen your ontology.

## Present Is Not the Same as Provable

A record on the file is only a claim, since anyone can write metadata. What an agent needs to know is whether that claim can be checked. REGINALD answers that. It attests the record, so the reader can verify it with standard tools rather than trusting the producer or the platform. MX makes the content machine-readable; REGINALD makes it machine-trustworthy. The principle behind both is corroboration over assertion.

Neither of these is a compliance grant. Governance duties stay with the company that owns the data. What MX and REGINALD add is evidence that survives the trip: when someone downstream asks where a block came from, the answer is on the file, and it can be checked.

## The Short Version

So build context products, and give them a semantic layer, conceptual models, and orchestration, with governance around them. Then let each one carry its own specification, so the agent holding it three hops later can still tell what it is, who made it, and whether to trust it. That's what made parts interchangeable in the factories, and it's what will make context reusable for agents.
