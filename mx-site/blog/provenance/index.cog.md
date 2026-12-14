---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Provenance and trust, Machine Experience"
description: "Posts on the evidence layer under trusted content: what provenance actually means, how a PDF can prove itself, why read is not the same as trusted, and what auditors, clients, and engineers each need from a verifiable record."
author: "Tom Cranstoun"
created: "2026-06-15"
modified: "2026-10-31"
type: "index-page"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/provenance/index.cog.md
  servedAt: https://mx.allabout.network/blog/provenance/index.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "Posts on provenance, evidence chains, auditability, and the difference between content that is read and content that is trusted."
  x-mx-twinOf: https://mx.allabout.network/blog/provenance/index.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/provenance/index.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/provenance/index.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Provenance and trust

> Posts on what content needs to carry to prove its own origin - signed records, readable evidence chains, and the gap between access and trust.

<div class="section section" aria-label="Introduction">

<div class="section-inner" role="presentation">

Being read isn't the same as being trusted. A machine can read any file. Trusting it requires a chain: who published it, when, under what rules, with what evidence. That chain doesn't exist by default, and the gap is where liability collects.

These posts examine what provenance actually means for organisations that publish content machines act on, what a verifiable evidence record looks like in practice, and how auditors, clients, and engineers each read it differently.

</div>

</div>

<div class="section section section-deep" agent-visible="true" aria-label="Posts">

<div class="section-inner" role="presentation">

## Posts

<div class="proposition-grid">

<a href="https://mx.allabout.network/blog/provenance/the-padlock-and-the-page.html" class="proposition-card"></a>

## The Padlock Attests the Pipe, Not the Page

The TLS padlock has been the web's most-misread icon for twenty years. It says the connection is encrypted; it has never said the page is true. Closing the gap takes content that carries its own evidence and a verification step that runs on the reader's side.

26 May 2026

<a href="https://mx.allabout.network/blog/provenance/a-pdf-that-can-prove-itself.html" class="proposition-card"></a>

## A PDF That Can Prove Itself

Every PDF this site produces now carries its own evidence chain inside its XMP packet. Open the file with no network and no source repo and an inspector can still read who made it, when, what it was rendered from, and where the chain is silent. The honest absence matters as much as the present steps.

26 May 2026

<a href="https://mx.allabout.network/blog/provenance/the-inspector-you-can-audit-yourself.html" class="proposition-card"></a>

## The Inspector You Can Audit Yourself

The public PDF inspector at mx.allabout.network checks one file at a time for free. The same detection core is now available as a command-line tool for accredited operators, and as a hard gate in our own publishing pipeline. Four surfaces, one source of truth, all readable in the open.

28 May 2026

<a href="https://mx.allabout.network/blog/provenance/read-is-not-the-same-as-trusted.html" class="proposition-card"></a>

## Read Is Not the Same as Trusted

Common Crawl's AI Visibility Audit confirms that reachability decides whether a site enters LLM training. Whether the ingested content can prove its origin is left open, and the MX layer is what answers it.

3 June 2026

<a href="https://mx.allabout.network/blog/provenance/software-agreed-the-deal.html" class="proposition-card"></a>

## Software Agreed the Deal. Who Is Accountable?

Software is starting to negotiate contracts with other software, no human in the exchange. The answer is a person in command, not merely in the loop: a signed mandate the agent executes under, and the decision, policy and attestation COGs that prove it.

3 June 2026

</div>

</div>

</div>
