---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Module 5: The Registry and Corroboration | MX Foundations Course"
description: "What a registry adds to MX metadata, what REGINALD attests and does not, why corroboration outranks assertion, and why none of it is a compliance grant."
author: "Tom Cranstoun"
created: "2026-12-06"
modified: "2026-12-06"
type: "article"
tags: ["training", "course", "mx", "reginald", "registry", "attestation", "corroboration"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/training/mx-course/module-5-registry-and-corroboration.cog.md
  servedAt: https://mx.allabout.network/training/mx-course/module-5-registry-and-corroboration.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  contextProvides:
    - "Module 5 of the MX Foundations Course: what a registry does, what REGINALD attests, the four questions a machine can check, why corroboration outranks assertion, and why the registry is an evidence layer and never a compliance grant."
  x-mx-twinOf: https://mx.allabout.network/training/mx-course/module-5-registry-and-corroboration.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/training/mx-course/module-5-registry-and-corroboration.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/training/mx-course/module-5-registry-and-corroboration.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Module 5: The Registry and <span class="accent">Corroboration</span>

[Course home](https://mx.allabout.network/training/mx-course/) | [Previous: Module 4](https://mx.allabout.network/training/mx-course/module-4-publishing-for-machines.html) | [Next: Module 6](https://mx.allabout.network/training/mx-course/module-6-ax-audits.html)

## Learning outcomes

After this module you can:

- say what a registry adds to a file that already carries Machine Experience (MX) metadata;
- state precisely what an attestation shows and what it does not;
- name the four questions a machine can check about a file;
- explain why a corroborated claim outweighs an asserted one;
- describe the registry as an evidence layer, never as a compliance grant.

## What a registry adds

Metadata inside a file says what the file claims about itself. A registry is public infrastructure that holds, indexes, and serves records about files, so a machine can ask a party other than the publisher. It produces attestation records. It does not verify them: verification is done by whoever reads the record, with standard cryptographic libraries they already have.

REGINALD (Registry for Genuine Information, Notarised Authentication, and Legitimate Documentation) is CogNovaMX's implementation of that registry. The implementation is proprietary and the service is public. The standard underneath is open and other registries can exist on it, so the course teaches the idea and uses REGINALD as the worked case.

## What an attestation shows

An attestation is narrow. It shows what was registered, by whom, and when: this is what the owner published, unaltered. It speaks to origin and integrity only. It does not show that the content is true, well written, or compliant.

Tomasz sells bicycle parts online. He registers his product specification file. Later a buyer's assistant checks it and finds that the file is unchanged since he registered it. That is useful. It still does not tell the assistant whether the stated tyre pressure is right.

## Four questions

"Trustworthy" is a word a machine cannot act on. It can act on four separate questions.

- **Attestation.** Who published this, and when? A signature bound to a declared identity, not a claim in the page's own text.
- **Currency.** Is this the version that still stands, or one superseded several revisions ago?
- **Freshness.** Is the publisher still behind it? A record whose owner has walked away differs from one the owner renews.
- **Corroboration.** Does an authoritative outside source independently say the same thing?

The first three come from the registry and the file. The fourth needs something outside both.

## Corroboration over assertion

A document can be well structured and signed and still carry nothing an agent will act on. A signature says this is what the owner published, unaltered. It does not say someone credible agrees. At the moment a machine has to decide, comparing options or recommending one, it weights a claim it can ground in an authoritative external source above one a publisher only asserts about itself.

A claim someone will act on, then, points to an authoritative source that independently states the same thing. It points to the actual statement, not a paraphrase of it. This is not an MX invention. Schema.org models it as `citation`, and grounding a claim in a retrieved source is the usual way to keep a model from falling back on its own assumptions.

Corroboration has a second half. Sources disagree more often than a citation list suggests: a regulator moves a date and a tracker does not follow, or two registers hold one business under different names. A document that cites only what agrees with it has recorded half the evidence. A claim that authoritative sources disagree about should declare the disagreement: the disputed claim, each contesting source and what it states, whether the dispute is settled and how the document chose to state it. "Unresolved" is a legitimate value, because a machine that can see a claim is contested will weight it accordingly.

Put the three properties together. MX makes content machine-readable. The registry makes it machine-trustworthy. Corroboration makes it machine-authoritative. Without the third, well-structured and signed content is still easy to discard at the moment that matters.

## Never a compliance grant

An MX record is an evidence vehicle. It makes evidence queryable and checkable. It does not grant compliance with any law or standard, and compliance stays a legal duty of the business or body that publishes. Describe it as queryable, verifiable evidence. Describing it as compliance in a box fails at the first inquiry. Nothing in this course is legal advice; take advice from a qualified specialist for your own situation.

## Try it

Pick one factual claim on a page you maintain, such as a price, a date or a policy. Write down the outside source that independently states it, and the exact place in that source. If you cannot find one, note that the claim is asserted only. If two sources disagree, write down both.

## Self-check

1. A file's attestation checks out. What have you learned?

   <details>
   <summary>Answer</summary>
   That the file is what its owner published, unaltered, and when. You have not learned whether it is true, current or credible.
   </details>

2. Why does a corroborated claim outweigh an asserted one?

   <details>
   <summary>Answer</summary>
   An asserted claim is a single node. A corroborated one is grounded in an authoritative source the reader already trusts, and a machine weights it higher at the point of decision.
   </details>

3. A colleague wants to describe the registry as "your compliance solution". What do you say?

   <details>
   <summary>Answer</summary>
   It is an evidence layer. It makes evidence queryable and verifiable but grants no compliance, which remains the publisher's legal duty.
   </details>

## Further reading

- [REGINALD, the registry](https://mx.allabout.network/reginald/)
- [MX Attestation Records and Verification specification](https://mx.allabout.network/specs/attestation-records.html)
- [MX Compliance Claims specification](https://mx.allabout.network/specs/compliance-claims.html)
- [MX Provenance specification](https://mx.allabout.network/specs/provenance.html)
- [The Gathering](https://mx.allabout.network/the-gathering/)

[Course home](https://mx.allabout.network/training/mx-course/) | [Previous: Module 4](https://mx.allabout.network/training/mx-course/module-4-publishing-for-machines.html) | [Next: Module 6](https://mx.allabout.network/training/mx-course/module-6-ax-audits.html)
