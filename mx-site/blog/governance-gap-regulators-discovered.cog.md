---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "The Governance Gap Regulators Just Discovered"
description: "Why the Trump administration's partial AI ban lift reveals a systemic problem - and what solving it means for AI governance"
author: "Tom Cranstoun"
created: "2026-06-29"
modified: "2026-11-23"
category: "mx-content"
type: "blog-post"
tags: ["ai-governance", "regulation", "mx", "reginald", "transparency", "verification"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/governance-gap-regulators-discovered.cog.md
  servedAt: https://mx.allabout.network/blog/governance-gap-regulators-discovered.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "Raskin-structured sales narrative: the US AI export-ban as the world-shift, winners vs losers, promised land of verifiable attestation, REGINALD as the magic gift, production evidence."
  x-mx-twinOf: https://mx.allabout.network/blog/governance-gap-regulators-discovered.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/governance-gap-regulators-discovered.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/governance-gap-regulators-discovered.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The Governance Gap Regulators Just Discovered

On 26 June 2026, the Trump administration partially lifted its export ban on Anthropic's Fable 5 model - a move [reported by NPR](https://www.npr.org/2026/06/27/nx-s1-5871245/trump-administration-imposes-restrictions-for-anthropic-to-halt-access-to-2-ai-models) and confirmed in [Anthropic's own statement](https://www.anthropic.com/news/fable-mythos-access). The story sounds like a routine regulatory reversal. Read carefully, and you see something deeper: the government discovered it can't verify whether an AI model is safe to release. We built that framework. It's called REGINALD, and it has been running on our own infrastructure while governments negotiated in the dark.

**Update, 13 November 2026.** The controls were later lifted in full: both models were restored about two and a half weeks after the ban ([Fortune](https://fortune.com/2026/07/02/anthropic-fable-and-mythos-are-restored-but-us-ai-policy-is-still-a-mess/)). What follows is my reading of the episode, written when the lifting was still partial.

## The Shift That Just Happened

AI regulation stopped being theoretical. In the space of two weeks, a government imposed an export ban on a frontier model, discovered it had no objective way to evaluate the safety claims involved, and negotiated a partial exception based on commercial pressure rather than evidence.

That pattern will repeat. Every jurisdiction drafting AI governance frameworks is about to discover the same gap: there's no standard format for an AI safety claim, no way to check who made it, no way to verify it hasn't been altered, and no way for a third party to confirm it without access to internal systems.

The companies that have already built their attestation infrastructure will navigate this cleanly. The ones that haven't will negotiate.

Independent analysts have converged on the same diagnosis. [Fortune describes the current arrangement as a licensing system for frontier AI that's "ad hoc and opaque"](https://fortune.com/2026/06/16/trump-administration-licensing-regime-for-frontier-ai-models-ad-hoc-and-opaque-eye-on-ai/), quoting the Wharton Accountable AI Lab's description of a "backdoor licensing regime". [A former White House AI adviser calls it a de facto involuntary licensing regime](https://techcrunch.com/2026/06/26/openai-limits-gpt-5-6-rollout-after-government-request-says-restrictions-shouldnt-be-the-norm/) - one with no defined standards behind it. [The IAPP notes the suspension order arrived with no published process](https://iapp.org/news/a/thought-for-the-week-us-government-order-forces-commercial-suspension-of-two-fronteir-ai-models), and [Fortune's assessment after the models were restored](https://fortune.com/2026/07/02/anthropic-fable-and-mythos-are-restored-but-us-ai-policy-is-still-a-mess/) is that the underlying policy remains improvised. The [voluntary standards framework the White House is now negotiating with the major labs](https://www.business-standard.com/world-news/us-govt-in-advanced-talks-with-ai-companies-for-voluntary-model-standards-126070200121_1.html) would publish criteria that, in July 2026, existed only inside private negotiations - which is the gap this post addresses.

## What It Looks Like When You Don't Have It

Anthropic is one of the most technically capable AI companies in the world. They still spent two weeks under a partial export ban because the government had no standardised way to evaluate their safety claims. The result: a negotiated exception for select partners, ongoing uncertainty, and a framework-building process that will define the next round of restrictions.

That's what it looks like without verifiable attestation. A company that can't prove its claims to an objective third party can't get a clean answer from a regulator. It gets a negotiation, and negotiations are slow, political, and unpredictable.

## What It Looks Like When You Do

A company operating with machine-readable attestation gives a regulator something different: a query. Instead of "can you prove your model is safe?" turning into weeks of back-and-forth, it turns into a lookup. The regulator queries the attestation registry, checks the cryptographic signature, walks the evidence chain, and decides - using their own tools, without needing access to the company's internal systems.

That's the promised land: export decisions made on evidence, not trust. Safety assessments completed in days, not months. Insurance priced on verifiable data, not guesswork. Enterprise buyers who can confirm your AI claims without demanding access to your systems.

## What Is in the Way

Five obstacles stand between any AI company and that outcome. REGINALD removes each one.

### 1. Safety reports are prose

A regulator can't query a PDF. They can read it, but they can't check it automatically against other claims, verify its integrity, or confirm it hasn't been changed since publication.

**What REGINALD does:** Registers machine-readable declarations - structured data specifying capability matrix, known limits, failure modes, and risk tier. Queryable, not just readable.

### 2. There is no proof of authorship

A document can be altered. A signature can't - not without breaking it.

**What REGINALD does:** Uses RFC 9421 HTTP signatures over an operator-controlled DID-document key. If the attestation changes, the signature fails. The verifier knows immediately.

### 3. There is no chain of custody

A single attested claim is a snapshot. A regulator needs to know how that claim was reached and what changed between training and deployment.

**What REGINALD does:** Keeps each attestation as a dated record in a series a verifier reads in order, so when a claim was made, and what superseded it, is checkable rather than asserted. What the registry holds is what was submitted to it. Keeping the series complete is the publisher's obligation, and nobody can confer a completeness they were never given.

### 4. Third-party verification requires internal access

Without a shared evidence format, asking a partner or auditor to verify AI claims means giving them access to systems you may not want to share.

**What REGINALD does:** Makes attestations public and verifiable by any third party using standard open-source tools - DID resolution, JCS, Ed25519. No internal access required.

### 5. Every company invents its own format

A bespoke attestation document from one company can't be compared against one from another. There's no common ground for a regulator, an insurer, or a buyer.

**What REGINALD does:** Built on open standards - OKF, Schema.org, DCAT, IETF RFC 9421, SPDX. The metadata layer (MX) is published under the MIT licence, so any company can implement it. CogNovaMX stewards the common MX vocabulary today and dogfoods it first; ownership and governance pass to the Gathering after donation. REGINALD is the registry that makes it discoverable and trustworthy.

## The Evidence

We built REGINALD to solve our own problem first. Our AI partner Maxine operates through it every day. Every audit she produces comes with a REGINALD-registered evidence chain: an attested record any third party can verify, alongside the report. Her capability declarations are registered: what she can do, what she can't, what she was trained to do.

The infrastructure is production-ready, self-deployed, and running, well past the prototype stage.

The EU AI Act is in force. The US voluntary review framework will be made formal. The UK, Canada, Australia, Singapore, and Japan are all moving. They'll all hit the same wall the Trump administration just hit: companies that can prove their claims will clear it. Companies that can't will negotiate.

You have about 18 months to build attestation infrastructure before regulators mandate it.

[REGINALD is available now.](https://mx.allabout.network/about/about.html)

---

> **Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.
