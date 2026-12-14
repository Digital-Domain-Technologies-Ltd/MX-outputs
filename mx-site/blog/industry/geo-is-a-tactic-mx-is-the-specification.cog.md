---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "GEO is a tactic. MX is the specification."
description: "Generative Engine Optimization has been around for years. It tells you to chase citations. Machine Experience tells you to build content that earns them, across every machine context, on any platform."
author: "Tom Cranstoun"
created: "2026-04-30"
modified: "2026-11-23"
type: "blog-post"
tags: ["seo-geo-aeo", "mx", "mx-foundations", "commentary", "provenance", "the-gathering"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/industry/geo-is-a-tactic-mx-is-the-specification.cog.md
  servedAt: https://mx.allabout.network/blog/industry/geo-is-a-tactic-mx-is-the-specification.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "Generative Engine Optimization has been around for years. It tells you to chase citations. Machine Experience tells you to build content that earns them, across every machine context, on any platform."
  x-mx-twinOf: https://mx.allabout.network/blog/industry/geo-is-a-tactic-mx-is-the-specification.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/industry/geo-is-a-tactic-mx-is-the-specification.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/industry/geo-is-a-tactic-mx-is-the-specification.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# GEO is a tactic. MX is the specification

Generative Engine Optimization isn't new. The term has been circulating in SEO and publishing circles for years now, and the underlying practice, adjusting content so it gets cited by AI-generated answers, predates the label. What's new is the volume at which platform vendors are now packaging GEO as a product story, complete with citation gap audits, tuning plans, and "structured data stacks" sold as the route to AI visibility.

If your brand is invisible in Claude, ChatGPT, Perplexity, or Google AI Overviews, GEO promises a fix. It's a tactic, and tactics need a foundation. The foundation GEO needs, and rarely names, is whether your content was built to be read by machines in the first place. That's what Machine Experience addresses, and that's the difference worth understanding before you commission another tuning engagement.

The progression is straightforward once you see it. SEO got you found. GEO chases citations from the AI systems that now come between your content and your reader. MX gets you used: read, trusted, and acted on by any machine, in any context, on any time horizon. Each step solves the problem the previous one left behind. SEO was for the web. GEO is for the web until the next platform change. MX is infrastructure for all documents for all time, the web included.

## What GEO actually does

GEO polishes existing content from the outside. It audits which AI systems mention your brand, identifies the patterns that keep AI answers from mentioning you, and prescribes adjustments: clearer headings, more direct factual statements, schema markup, authoritative outbound links, content freshness signals. Done well, it moves the needle on citation rates inside the platforms it targets.

What GEO doesn't do is change the underlying nature of your content. The article is still a row in a CMS database. The product page still depends on a rendering pipeline to express its meaning. The maintenance context is still kept in a separate ticketing system. The asset still can't travel intact to a different platform, a different agent, or a different audience without being rebuilt or re-explained.

This matters because the citation layer GEO tunes is one of several machine reading contexts, and not the most strategic one.

Run that tuning without judgement and it turns against you. An automated decorator pointed at your pages will mark every entity it can find, because nothing in the tool knows which marks matter to a reader and which are filler. The result isn't richer signal; it's noise dense enough that a machine learns to discount your structured data wholesale, exactly as search engines turned on the publishers who stuffed it. What keeps the layer honest is a human deciding the data model: which facts get marked, and where the marking stops.

## Google's own docs now say the quiet part out loud

In May 2026 Google updated its Search Central documentation with an official guide to <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" rel="noopener">appearing in generative AI features</a>. It did two things at once. It named GEO and AEO as real categories, giving the practice the official recognition its advocates wanted. And in the same breath it debunked most of what's sold under the name: you don't need llms.txt, special schema for AI, or bespoke "AI chunking", and you don't write a separate version of your page for machines. From Google's seat, tuning for generative AI search is still SEO.

Read that against the GEO invoices people post online, and a decent share of the line items just got crossed out by the vendor every GEO plan targets. What Google leaves standing is the unglamorous floor: write unique content, ground it in real sources, keep the structure clean, stay crawlable. The advice nobody can build a retainer around.

None of that contradicts MX. It clears the ground for it. The tactics Google torched were never the MX claim, and the floor it left standing is where MX starts building. And the one thing Google's guide doesn't touch, because Google Search isn't in the business of supplying it, is provenance: who published the file, when, and whether it has been altered once it leaves the page. I walk through the whole reversal in [Google named GEO, then debunked most of it](https://mx.allabout.network/blog/industry/google-named-geo-then-debunked-it.html).

## The contexts GEO ignores

Machines read content in distinct ways. Training corpora absorb it for model weights. Retrieval-augmented inference pulls passages at query time. Search engines index it for ranking. Browser agents traverse it on behalf of a user with an actual task. Voice assistants and LLM-mediated commerce act on it without rendering it visually at all.

GEO concentrates on the citation surface: primarily the third and fourth of those contexts, and only the parts visible to a public crawler. It has little to say about content an agent has to trust before making a purchase. The same goes for content that has to survive ingestion into a private knowledge base, or stay accurate three years after publication when the original author has moved on. Those problems aren't reachable through surface tuning. They require the content itself to carry its own context, its own provenance, and its own update instructions.

That's what MX specifies.

## What MX adds underneath

Machine Experience is a framework for building content as a portable, self-describing artefact rather than as a database row dressed up by a template. Cogs are the unit of work. COGS stands for Community Owned Governance Standards, and a cog is a single document written to those standards. It has structured metadata in its frontmatter and human-readable content in its body, in a format that both humans and machines can read directly without intermediary tooling. The "community owned" part is where the real work happens. Cogs are governed by an open community, not by a single vendor's product plan.

Cogs carry their purpose, their audience, their stability guarantees, their relationships to other content, and the instructions for keeping them current. They can be notarised through <a href="https://reginald.allabout.network/" rel="noopener">REGINALD</a>, currently in beta, so that downstream consumers, including AI agents, can verify they're genuine, unaltered, and authored by who they claim to be. They render the same in a browser, a training pipeline, a RAG retrieval, an agent traversal, and a voice query, because the content is the source of truth rather than a projection of it. **MX is the DNA a file carries when it leaves any pool**, so each of those reading contexts gets the same answer to the same questions: what this is, who published it, whether it has been altered, and if it's current.

Here is the concrete shape of what a cog carries that JSON-LD and the Schema.org playbook don't. SEO, GEO, AEO and the structured-data vocabularies underneath all answer the same question: how does a machine find this page. Once a machine has the page, those layers are silent on the signals an arriving agent needs:

- `created`: publication date, immutable after creation
- `expires`: the date after which the content is no longer authoritative
- `originator` (alias `author`): the immutable creator
- `stewardship.steward` (alias `maintainer`): the mutable accountable contact
- `canonicalUri`: the durable address the document resolves to, regardless of where it's mirrored
- `status` plus `supersedes` / `supersededBy` / `replacedBy`: the supersession chain that lets a machine walk from any version to the current one

A cog carries each of these as a first-class top-level field, validated at write time. SEO got you found; GEO and AEO chase the citation; MX makes the page legible to a machine that has arrived and now has to act.

The practical effect of attestation compounds. An agent that reads a REGINALD-registered document hallucinates less, it has verified origin and version to cite rather than gaps to fill by inference. Fewer inference steps means less token consumption and lower energy draw across AI infrastructure. As the EU AI Act and digital-records legislation place documentation, logging, and verifiability obligations on the bodies they cover, attestation becomes the layer that makes the required provenance evidence verifiable on request. MX and REGINALD don't grant compliance with any of these regulations; that remains a legal duty of the body subject to them. They make the documentation that body must produce structured, machine-readable, tamper-evident, and verifiable on request. MX makes content machine-readable. REGINALD makes it machine-trustworthy. Both properties are required for content that's ready for the machine economy.

**Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

The Convergence Principle sits underneath this: interfaces designed for machines turn out to be better for humans too. A document that an agent can read accurately is also one that a screen reader handles cleanly, that a translator can localise without losing meaning, and that a new team member can understand without a handover meeting. Accessibility, machine-readability, and editorial maintainability stop being separate workstreams.

GEO can't deliver any of that, because it's a remediation layer applied to architectures that were never designed for machine audiences in the first place, rather than a content architecture in its own right.

## SEO, GEO, MX

**SEO** is the first generation. Tune pages so search engines find them and rank them. The audience is a crawler that returns a list of links to a human. The output is traffic. SEO did the job it was designed to do, and it still does, for the part of the web people reach through a search box.

**GEO** is the second. Tune pages so AI systems will cite them in generated answers. The audience is an LLM-mediated reader, deciding whether to mention you in a synthesised response. The output is visibility inside the model's reply. GEO is still surface tuning, still bound to the public web, and still subject to whatever the next major platform change does to retrieval. The lever that quietly governs all of this is the *system prompt*, the hidden instructions a vendor runs before any user query, telling the model how to search, when to cite, what to attribute, and which sources to prefer. System prompts aren't published, are rewritten without notice, and reshape citation patterns overnight. When OpenAI moved ChatGPT to GPT-5.3 Instant in March 2026, third-party monitoring across 27,000 responses found cited domains dropped roughly 20%, from an average of 19 unique domains per response to 15, with crawl frequency falling in lockstep on independent log analysis. Nothing about the underlying web changed. The system prompt did. Every site that had been tuning for the previous patterns had to start again. GEO is for the web until the next platform shift, which is usually a system-prompt rewrite the vendor never announces.

**MX** is the next generation. Structure content so any machine, in any reading context, on any time horizon, can act on it directly. The audience is everything that will ever read the document, including agents that haven't been built yet. The output is a document that's usable, not just findable or quotable. Infrastructure, not surface tuning. For the web, and for everything else that isn't the web: PDFs, internal knowledge bases, regulatory filings, training corpora, voice surfaces, agent commerce flows, archival systems that have to read your content twenty years from now.

Found. Cited, for now. Used.

## The structural-engineer view

Picture how a building works. GEO is the exterior finish: the paint, the cladding, the signage that helps people find the entrance. It changes how the building looks, not whether it stands. The building stands or falls, though, on the structural specification underneath: the load paths, the materials, the connections, the codes that governed its design.

MX is that specification for content. It defines what a piece of content has to be to earn citation, recommendation, agent-trust, and long-term reuse, across any platform, any machine context, any time horizon. GEO is one tactic you can apply on top of an MX-compliant foundation. It's also a tactic you can apply on top of a foundation that will fail you. The failure comes the moment a major AI provider changes its retrieval policy, a new agent commerce protocol arrives, or your hosting vendor locks its structured data behind a paywall.

If your strategy depends on the ranking patterns of a specific platform's AI system, you're renting visibility. If your content meets the MX specification, you own it.

## Where this leaves the agency conversation

The agencies starting to win this work are the ones who start from the structure. GEO answers the immediate brief: the client wants to be cited in Claude by next quarter. MX answers the structural one: the client wants to still be cited in three years, in tools that don't exist yet, by audiences that include agents acting autonomously on their users' behalf.

Tuning done on top of fragile content gets undone by the next platform shift. Content built to the MX specification doesn't need retuning when the platform moves.

## Found, used, acted on

The web is shifting toward AI agents as primary users. Most of what's being sold into that shift focuses on tuning content for AI; that's GEO. MX goes further. It makes your site directly usable by AI systems, not just findable by them. That's the difference between being found and being used.

The market conversation right now is mostly about GEO and machine-readable content. That's surface tuning. MX is infrastructure. The work isn't to help an AI understand your site; it's to make it something an AI can act on, with the provenance and structural integrity that warrants the action.

SEO got you found. GEO chases the citation. MX gets you used. That's the progression worth holding in mind before the next tuning engagement. Swap "how do I rank in this AI system?" for "what does my content have to be, so that any AI system, on any time horizon, can act on it without first having to interpret it?"

That question is what MX exists to answer, and it has been answerable for longer than the GEO acronym has been in marketing decks.

## Where this is written down, and where it is debated

If the argument lands and you want to take it further, the book series and the open community carry the rest of it. The MX book series is the long-form specification:

- [MX: The Handbook](https://mx.allabout.network/books/) covers the framework and the day-to-day patterns.
- MX: The Protocols covers the cog format, the carrier rules, and the agent-facing contracts.
- MX: The Appendices holds the field dictionary and recipes.

The books are the place where the structural argument is written down once, in the form a serious team can adopt without having to reverse-engineer it from blog posts.

The Gathering is where the standard is debated, refined, and kept honest. It's the open community that owns the cog specification, reviews proposed extensions, and stops the format from drifting into any one vendor's interest. If you build content systems, run an agency, or operate a published corpus that AI systems are starting to read first, that's the community to join. <a href="https://tg.community" rel="noopener">tg.community</a> is the door.
