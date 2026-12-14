---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "REGINALD: making MX-attested content verifiable"
description: "REGINALD is the public registry where documents are registered, signed and made verifiable by any machine. See how it makes MX content machine-trustworthy."
author: "Tom Cranstoun"
created: "2026-05-31"
modified: "2026-11-23"
type: "landing-page"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/reginald/index.cog.md
  servedAt: https://mx.allabout.network/reginald/index.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  contextProvides:
    - "REGINALD, the Registry for Genuine Information, Notarised Authentication, and Legitimate Documentation. The public registry where documents are registered, cryptographically signed, and made verifiable by any machine on earth. MX makes content machine-readable; REGINALD makes it machine-trustworthy."
  x-mx-twinOf: https://mx.allabout.network/reginald/index.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/reginald/index.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/reginald/index.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# A registry that makes MX-attested content <span class="accent">verifiable.</span>

> MX makes content machine-readable. REGINALD makes it machine-trustworthy. Both properties are required for machine-ready content; building one without the other is building half the system.

**Content Ops is the discipline of creating, managing, improving, publishing, distributing, archiving, and retiring content across every digital channel. MX is the layer that keeps Content Ops work usable when an AI agent, or any other system, encounters the file outside the environment that produced it. REGINALD is the registry that signs it.**

REGINALD is the public registry where documents are registered, cryptographically signed, and made verifiable by any machine on earth. A traditional proper name that describes exactly what it does:

- **R**egistry for
- **G**enuine
- **I**nformation,
- **N**otarised
- **A**uthentication, and
- **L**egitimate
- **D**ocumentation.

The attestation is narrow and precise: this is what the owner published, unaltered. Origin and integrity only, not factual correctness, not editorial quality.

## What a machine can actually check

"Trustworthy" is a word, and a machine cannot act on one. It can act on four separate questions, and REGINALD is built to answer each one on its own.

**Attestation.** Who published this, and when? A signature bound to a declared identity, not a claim in the page's own text.

**Currency.** Is this the version that still stands, or one superseded three revisions ago?

**Freshness.** Is the publisher still behind it? A record whose owner has walked away is a different thing from one they renew, and a machine should be able to tell them apart.

**Corroboration.** Does an authoritative outside source independently say the same thing? Attestation proves who published a claim. It never proves anyone credible agrees with it, and pretending otherwise is how a signed lie gets treated as a fact.

## What survives us

A governance platform keeps your evidence inside its own product. You query it while you hold a licence, export it at their discretion, and lose it the day you leave. Ours travels inside the file, which no governance platform can offer you. The signature, the provenance, and the record of how it was made go wherever the document goes, and a regulator, an auditor, or an acquirer verifies them on their own machine using standard cryptographic libraries they already have.

They need no account with us. They need no permission from us. They do not have to trust us at all, which is precisely the point: if you have to take our word for it, you have checked nothing.

REGINALD signs. It does not verify. Verification is yours, and everybody else's.

The practical effect compounds. Agents that read attested documents hallucinate less, because they have verified facts to cite rather than inferences to make. Fewer inference steps means lower token consumption and a smaller energy draw. As the EU AI Act, the European Accessibility Act, and digital-records legislation across multiple jurisdictions place documentation, logging, and verifiability obligations on the bodies they cover, attestation becomes the layer that makes the required records verifiable on request. MX and REGINALD do not grant compliance with any of these regulations; that remains a legal duty of the publishing body. What they do is make the documentation that body must produce structured, machine-readable, tamper-evident, and verifiable on request.

One of those obligations has a date on it. From 2 August 2026, EU AI Act Article 50 requires that AI-generated output is marked in a machine-readable format and detectable as artificially generated, text included. The high-risk conformity obligations follow later, from 2 December 2027, after the Digital Omnibus deferral the Council approved in June 2026. The marking duty is the near one, and the evidence chain it needs is the same one the conformity assessment will ask for afterwards, which means the work is not thrown away.

<small>**Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.</small>

## Position papers

### Everyone is looking inward

The AI-readiness consensus is inward-facing. Every framework on the table asks how we use AI safely. MX asks the question almost nobody is asking: how is our team being read, retrieved, and represented by machines we will never meet? Audience: CIOs, CMOs, Heads of Digital. Companion to MX: The Handbook.

<a href="https://mx.allabout.network/reginald/mx-machine-readiness.html" class="btn btn-primary">Read the paper</a>

Machine-readable companions: [Cog edition](https://mx.allabout.network/reginald/mx-machine-readiness.cog.md) · [Meta-cog](https://mx.allabout.network/reginald/mx-machine-readiness.meta.cog.md)

## Where REGINALD fits in the stack

The Gathering ratifies the Machine Experience standard, including the contract fingerprinting note that defines how a document is canonicalised, hashed, and signed. REGINALD is one signing implementation of that standard, operated by CogNovaMX (the trading name of Digital Domain Technologies Ltd). A document with a REGINALD-issued attestation is registered against a public record any agent can verify.

For the standard itself, see the open MX drafts at [The Gathering](https://mx.allabout.network/the-gathering/draft-notes.html). For the broader programme, see [the MX book series](https://mx.allabout.network/books/). For the wider argument, see [why the agentic era needs infrastructure, not just intelligence](https://mx.allabout.network/blog/the-new-web-agentic-era-infrastructure.html).

## Become a Publisher

The REGINALD alpha registry is running at [reginald.allabout.network](https://reginald.allabout.network/). The Publisher Listing is an annual subscription that registers your cog file, surfaces it in the public publisher directory, and underwrites the signed attestation infrastructure behind every agent's verification.

The first cohort of publishers is being onboarded by hand, and deliberately so: we confirm your publisher identity and configure your registry credentials with you rather than around you. The Professional listing covers up to three namespaces for £149 a year, plus a one-time £250 signing fee. Subscribe below and we will be in touch within two working days to set up your namespaces.

<a href="https://buy.stripe.com/7sY5kEenCfiAbWD6Xa4sE00" class="btn-primary" data-mx-cta="reginald-publisher-subscribe" rel="noopener">Subscribe - publisher listing</a>

The listing includes registry-served discovery, public directory listing, and signed attestation infrastructure. Business listings (up to ten namespaces, £499 a year), Enterprise arrangements, and additional namespaces are available on request.

Prefer to talk first? [Get in touch](https://mx.allabout.network/about/contact.html), or read the [position paper](https://mx.allabout.network/reginald/mx-machine-readiness.html).
