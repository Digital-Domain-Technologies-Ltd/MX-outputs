---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "MX specifications"
description: "The Machine Experience (MX) specifications: the core metadata vocabulary, how it is carried and extended, the provenance and trust records built on it, and two notes on what MX is not."
author: "Tom Cranstoun"
created: "2026-11-29"
modified: "2026-11-29"
version: "1.0"
type: "landing-page"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/specs/index.cog.md
  servedAt: https://mx.allabout.network/specs/index.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/specs/index.html
  stability: "evolving"
  x-mx-contentState: "published"
  contextProvides:
    - "The list of the 21 MX specification pages served under mx.allabout.network/specs/, grouped by subject, each with a one-line summary and a link."
  x-mx-twinOf: https://mx.allabout.network/specs/index.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/specs/index.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
cps:
  record: urn:uuid:afdb53fe-f8b7-5f95-b366-a2aa7f04f555
  signedDocument: https://mx.allabout.network/specs/
  contentHash: sha256:6b65d9c39afc6c8feb34236b7f1e75aad72f3ed016619709a5a5b1f32ed0c1cd
---

> This is the COG version of https://mx.allabout.network/specs/index.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# MX specifications

These pages define Machine Experience (MX): metadata that travels with a file and tells the next machine where it came from, what it is for, and how to check it. Each specification is maintained by CogNovaMX, published under the MIT licence, and versioned in its own header.

Start with the core metadata vocabulary and the field definition pattern. The rest build on those two.

## Foundations

- [MX Core Metadata](https://mx.allabout.network/specs/core-metadata.html): the core document-metadata vocabulary every MX file can carry.
- [MX Field Definition Pattern](https://mx.allabout.network/specs/field-pattern.html): the template every MX field definition follows.
- [MX Extensions](https://mx.allabout.network/specs/extensions.html): how vendors extend the vocabulary without polluting the standard namespace.
- [MX Carrier Formats](https://mx.allabout.network/specs/carrier-formats.html): how MX metadata is carried in markdown, HTML, PDF, images and other formats.
- [MX Cogs](https://mx.allabout.network/specs/cogs.html): the optional cog layer for documents that tell a machine how to act.
- [MX Internationalisation and Translation](https://mx.allabout.network/specs/internationalisation.html): language and locale facts, and how a translation links to its source.
- [MX Temporal Stance](https://mx.allabout.network/specs/temporal-stance.html): how a document declares the relationship between its prose and the dates it describes.

## Provenance and trust

- [MX Provenance](https://mx.allabout.network/specs/provenance.html): who created content, how, how far it can be trusted, and who maintains it.
- [MX AI Usage Declaration](https://mx.allabout.network/specs/ai-usage-declaration.html): how a publisher declares the role AI played in a body of work.
- [MX Contract Fingerprinting and Signing](https://mx.allabout.network/specs/contract-fingerprinting.html): what a cog satisfies when it elects to be signed.
- [MX Attestation Records and Verification](https://mx.allabout.network/specs/attestation-records.html): records that wrap a cog with cryptographic evidence of its origin and integrity.
- [MX Compliance Claims](https://mx.allabout.network/specs/compliance-claims.html): how an artefact states a verifiable claim of conformance to a named external standard.
- [MX Policy Records](https://mx.allabout.network/specs/policy-records.html): publishing a code or policy in a form other records cite by reference.
- [MX Decision Records](https://mx.allabout.network/specs/decision-records.html): recording one automated decision against the policy in force at the time.

## Agents, workflows and people

- [MX Agent Notice](https://mx.allabout.network/specs/agent-notice.html): reaching automated readers that never receive non-rendered markup.
- [MX Agent Directory Discovery](https://mx.allabout.network/specs/agent-directory-discovery.html): exposing agent-directory files so crawlers and pipelines find them.
- [MX Document Accessibility](https://mx.allabout.network/specs/document-accessibility.html): declaring and demonstrating the accessibility of a non-HTML document.
- [MX Workflow Contracts](https://mx.allabout.network/specs/workflow-contracts.html): fields for cogs that declare an approval, review or procedural workflow.
- [MX Personal Cogs](https://mx.allabout.network/specs/personal-cogs.html): records a person keeps about themselves and shares on their own terms.

## Scope notes

- [File-borne provenance beyond memory-pool architectures](https://mx.allabout.network/specs/mx-not-memory-pool.html): where MX sits beside a knowledge base an LLM curates for itself.
- [MX and Generative Engine Optimisation](https://mx.allabout.network/specs/mx-not-geo.html): why MX and GEO address different problems.

MX gives a reader the means to check a file. It supplies evidence; it never grants compliance.
