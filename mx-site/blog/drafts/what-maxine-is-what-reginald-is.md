---
"@context": https://mx.allabout.network/canon/context.json
title: "What Maxine Is, What REGINALD Is, and How They Work Together"
description: "Maxine is the engine that acts on your content under a human's authority. REGINALD is the registry that attests it. MX is the practice that makes either one worth having, and you cannot buy a practice."
author: "Tom Cranstoun"
created: "2026-07-12"
modified: "2026-11-23"
type: "blog-post"
tags: ["maxine", "reginald", "mx", "practice", "provenance", "governance"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/what-maxine-is-what-reginald-is.md
  servedAt: https://mx.allabout.network/blog/drafts/what-maxine-is-what-reginald-is.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "Plain definitions of Maxine (the MX engine, a governed execution surface for agents) and REGINALD (the registry that attests published artefacts), and the mechanical relationship between them"
    - "MX framed as a practice rather than a product: the thing sold is consultancy, training, and expertise, not a licence"
    - "The three audits (site, repository and CMS, operator) and why all three are needed"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/what-maxine-is-what-reginald-is.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/what-maxine-is-what-reginald-is.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# What Maxine Is, What REGINALD Is, and How They Work Together

Maxine is the engine that acts on your content. REGINALD is the registry that attests it. MX is the practice that makes either one worth having.

People ask me which one they can buy. The answer is that the third one isn't for sale, and it's the one that matters most.

## MX is a practice

MX is metadata that travels with a file and records where it came from, what it's for, and how it may be used. That's the whole definition. It isn't a platform, it isn't a licence, and there's no dashboard.

I keep meeting teams who want to buy their way out of this, and I understand why. Buying is easier than changing how you work. But a practice is a set of habits your team holds, and nobody can sell you a habit. What I can do is teach it, audit whether you're doing it, and build the tooling that makes doing it the path of least resistance.

So when someone asks me to licence MX, I tell them there's nothing to sign. The standard is published under the MIT licence, so anyone may implement it. We steward it and dogfood it on the repository and site behind MX: The Protocols, and ownership and governance pass to the Gathering after donation. It defers to Dublin Core, Schema.org, and everything else that already covers a need. You can adopt all of it straight away without paying me a penny. Most teams don't, because knowing what the metadata should say is the hard part, and that's where I come in.

That's the business, then: consultancy, expertise, training, and the books. Everything else here is infrastructure that supports the practice, and it's worthless without one.

## Maxine is the engine

Maxine reads a repository, checks it against its own declared rules, and repairs what has drifted.

She isn't a chatbot bolted onto a codebase. She's a working surface where an AI agent is allowed to act, bounded by three properties you can check. Authority: a human declares what the agent may do, and it can't act outside that. Conformance: dozens of deterministic gates refuse a non-conforming change before it can land. Provenance: every action leaves a machine-readable record of who did what, when, and with which model.

Here's what that looks like in practice. In July 2026 I asked Maxine to merge with the remote. Three words. What happened next was a chain I didn't invoke and didn't have to remember. The raw git command was refused at the write boundary, before git ever ran it, because a raw merge skips the checks that exist precisely because one once silently dropped 76 tracked files here. She was redirected to the sanctioned procedure, which resolved everything mechanical without a model in the loop. The merge aged eleven generated indexes, so a staleness manifest noticed and a completeness guard asked whether this clone was even entitled to regenerate them. It was, so it did. The commit boundary then inspected what came out rather than trusting it. Then she stopped, wrote up what happened, and asked me whether to push.

Nine mechanisms fired. I invoked none of them. And the one real decision, the irreversible one, came back to me.

That last part is the bit people miss when they see a self-healing repository and get nervous. Self-healing doesn't mean self-authorising. The machine repairs what it can prove is broken and stops at the edge of anything a human owns. That boundary is the whole reason the rest of it's safe to run.

None of this is tied to my own repository. Maxine can manage a partner's private project the same way, with the same human in command.

## REGINALD is the registry

REGINALD attests. It answers questions a reader has about a file that the file can't answer about itself, because anything a file says about itself is just a claim.

Four questions are worth paying to answer. Who published this, and when? Is this the current version? Is the publisher still standing behind it, or did they quietly walk away two years ago? And does an authoritative outside source independently agree with the claim being made?

Attestation, currency, freshness, corroboration. A machine can check all four before it decides whether to believe your page, and a regulator can do the same without asking your permission.

The verification is the part I'm proudest of, and nobody else seems to offer it. REGINALD signs; it doesn't verify. Verification happens on the reader's machine, with standard libraries they already have. No vendor account, no console, no subscription needed to check somebody else's evidence. Every governance platform I looked at in 2026 keeps its evidence inside its own product, so cancelling the subscription takes the record with it. Something you can only see while you keep paying isn't much use in front of a regulator.

## How they fit together

MX declares. REGINALD attests. Maxine acts.

Take any one away and the other two get weaker. Content that's beautifully machine-readable but unsigned tells an agent exactly what it is with no reason to believe a word of it. A signed artefact with no MX metadata proves who published an opaque blob. An agent acting on well-described, well-attested content is only safe if the place it acts refuses whatever nobody authorised.

That's the argument for all three, and it's why I audit all three.

Two more parts sit underneath them, built to the same rule. The first is Intent CMS, content that manages itself. The site source is written once as markdown carrying its own MX: its owner, its authoritative status, its expiry and the checks it must pass. The platform reads those fields to manage what it publishes, and publication strips them, so only what a reader needs travels. The served HTML is a build artefact; the markdown is the system. The Palimpsest reads the cogs Intent CMS publishes, so a site on Intent CMS is one the Palimpsest can use in full. The second is the fleet, the set of machines that runs all of this. That's the enterprise REGINALD, air-gapped. The partner programme is in alpha until late January 2027.

## The three audits

I audit sites, repositories and the CMS behind them, and the people.

The site audit asks what an agent sees when it reads your pages, as opposed to what your designers see. Those are different things, and the gap is usually a shock.

The repository and CMS audit asks whether the place your content is produced can be trusted to produce it. Your published page can be immaculate while the system that generates it lets an unsupervised agent rewrite anything it likes, unlogged. I've seen every major CMS ship agent write access in the twelve months to July 2026. I have yet to see one ship agent accountability.

The operator audit asks about the humans. Do they know the tools they've been given? Are they making the same three mistakes with their AI every week? Have they quietly switched off the guardrails because a gate annoyed them once?

You need all three, and the third one is the one people skip. A perfectly governed repository with an untrained team is one where somebody adds a bypass flag on a Friday afternoon, because tooling rarely survives contact with people who don't understand why it's there. So the training carries as much weight as the tooling, which is why I've never treated it as an upsell.

## Why this is suddenly urgent

> **Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

Article 50 of the EU AI Act applies from 2 August 2026. It requires that outputs of AI systems generating synthetic audio, image, video or text are "marked in a machine-readable format and detectable as artificially generated or manipulated". It also requires deployers publishing AI-generated text on matters of public interest to disclose it.

Read that phrase again. Marked in a machine-readable format. That's a legal obligation to attach machine-readable provenance to a published artefact, and it lands in a few weeks.

I want to be careful here, because the industry's instinct will be to sell fear and a compliance guarantee. Nobody can grant you compliance; that stays your legal duty and the fines land on you. What structured, attested content gives you is the evidence you'll be asked to produce, in a form somebody else can check. Sold as evidence, it's exactly what a regulator wants. Sold as compliance in a box, it collapses the first time anyone looks at it, and the regulators have already fined a company a million dollars for that particular promise.

## Where to start

Start with the site audit. It's the cheapest way to find out how bad the gap is, it produces the evidence you'll need anyway, and its findings become the syllabus for the training that follows.

Then fix the repository, then teach the team. In that order, because each one tells you what the next one has to cover.

And read the book. I wrote it so this wouldn't have to be a conversation with me every time.
