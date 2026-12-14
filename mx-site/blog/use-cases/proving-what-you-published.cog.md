---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Proving What You Published, with MX as Compliance Evidence and RAG as the Reader"
description: "How regulated publishers can use MX to create durable, attested records of their own compliance posture, and where Retrieval-Augmented Generation fits as the reading layer."
author: "Tom Cranstoun"
created: "2026-05-21"
modified: "2026-11-28"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/use-cases/proving-what-you-published.cog.md
  servedAt: https://mx.allabout.network/blog/use-cases/proving-what-you-published.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "How regulated publishers can use MX to create durable, attested records of their own compliance posture, and where Retrieval-Augmented Generation fits as the reading layer."
  x-mx-twinOf: https://mx.allabout.network/blog/use-cases/proving-what-you-published.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/use-cases/proving-what-you-published.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/use-cases/proving-what-you-published.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Proving What You Published, with MX as Compliance Evidence and RAG as the Reader

The court date is set. A European retailer has been served with an emergency injunction over the accessibility of its online storefront. The advocacy group bringing the action has dated snapshots from named tools showing what the retailer's product detail pages looked like, what the accessibility statement said, and what the conformance claims were. The retailer's general counsel needs to answer a question that sounds straightforward but turns out not to be: *what did we publish, and when?*

Internal systems can show the current state. Git history can show what code existed at some point. Web archives can show snapshots, but not under the retailer's own control. None of these sources, on their own, produces a record that a court will treat as the retailer's own attested statement of what it was publishing at the moment in question.

This is the use case where the Machine Experience standard does something a Retrieval-Augmented Generation pipeline can't do. RAG is built for helping someone read across many sources. It isn't designed to produce a durable, attested record of the retailer's own publishing posture. MX is. The two aren't in competition: they work on different sides of the line between publisher and consumer, and the value lands at that boundary.

## The shape of the problem

**Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

European Accessibility Act enforcement is now operationally live. Directive (EU) 2019/882 began enforcement on 28 June 2025, with EN 301 549 and WCAG 2.1 AA as the technical reference points. The pressure is no longer theoretical. ApiDV and Droit Pluriel have brought emergency proceedings, the French *référé* procedure, against Auchan, Carrefour, E.Leclerc, and Picard Surgelés, each in the court of the company's seat. On 4 June 2026 the Tribunal judiciaire de Caen ordered Carrefour to make its site and app fully accessible within six months, rejecting its argument that it already met 71% of the French accessibility standard. The E.Leclerc detail should focus minds too: the retailer had improved from 32% to 50% compliance and was sued anyway. Half-measures didn't protect either of them.

What gets contested in these cases isn't only the current state of the site, but the trajectory: what the retailer claimed to be doing, what it published about its compliance, and how those claims held up over time. The compliance posture is a moving target, and the state on a given past date matters as much as the current one.

Most regulated publishers don't have a defensible answer to that question. They have a live website that reflects only the present. A Git history that reflects the codebase, but not necessarily what was rendered. A content management system whose internal records may or may not survive a discovery process intact. PDFs of accessibility statements stored on a shared drive. Internal compliance memos that were never published. Screenshots from monitoring tools, taken by the publisher itself, with all the chain-of-custody questions that implies.

None of these is the record a court wants. The court wants the retailer's own attested statement of what it published, signed in a way that can't be quietly altered after the fact, anchored to a date that can't be backdated.

## What MX-compliant publishing produces

The Machine Experience standard wasn't designed primarily as a litigation tool. It was designed to let publishers declare structured, attested information that machines can consume reliably. But the properties that earn MX content an AI system's trust also make it useful as a publishing record.

A COG, the data-file format that carries MX-compliant content, is Markdown with structured YAML frontmatter. The body is the actual content the publisher is putting forward: an accessibility statement, a conformance claim, a product specification, a returns policy, a price. The frontmatter declares purpose, audience, stability, version, and update instructions. The file is then reduced to a stable byte form.

That byte form can be signed. Using Ed25519, the publisher produces a signature over the canonical bytes. The signature doesn't need to be held by the publisher; it can be registered with REGINALD, the registry indexing where COGs live and what their attestations are. The registry holds the attestation; the publisher hosts the COG itself.

What this gives the retailer, operationally, is a record with three properties that the existing materials lack.

**Bytes-exact integrity.** If the published accessibility statement is altered after the fact, the signature won't verify. Anyone, the retailer, opposing counsel, the court, an advocacy group, can check whether the file they have is the one that was attested. This isn't the same as preventing the retailer from updating their statement. Updates happen, and updates produce new attestations. What it prevents is the silent rewrite of history.

**Publisher-attributed signing.** The signature is the retailer's. It isn't a third party making claims about the retailer's content. It's the retailer making a cryptographic statement that yes, this is what we published. The narrowness matters: attestation covers provenance and integrity, not editorial truth. The retailer isn't claiming the statement is true in some absolute sense. They're claiming they put their name to this statement.

**Currency in the registry.** The REGINALD registry entry carries currency information that the retailer updates when the content changes. The registry can be queried for the state of the entry at a given time. The combination of the attestation, the registry entry, and the publisher's own audit trail produces a defensible record of what was current when.

For a general counsel preparing for an EAA case, this is a different position from the one most retailers hold now.

## Where RAG sits in this picture

RAG isn't displaced by any of this. It sits one layer up.

When the compliance team, or the auditor, or the court-appointed assessor, or the advocacy group, needs to read across the retailer's published material, supplier documents, internal memos, regulatory guidance, court filings, and trade press, RAG is the right tool. The question *"how does our accessibility posture compare to the conformance levels claimed by Carrefour in their public statement of 14 March 2026?"* is exactly the kind of cross-source synthesis question that hybrid retrieval, reranking, and constrained generation handle well.

The interesting case is when the RAG pipeline is reading content that includes the retailer's own MX-compliant material. The pipeline can branch.

For content that arrives as an attested COG with a current REGINALD entry, the pipeline doesn't need to chunk, score, and guess. It fetches the data file, checks the attestation, confirms currency, and passes structured content to the language model with the verification status preserved. The compute cost is lower. The reliability is higher. The citation is durable, because it can reference the registry entry and the attestation rather than a brittle URL.

For everything else, the law firm briefing, the regulator's HTML guidance, the trade press article, the internal memo on a shared drive, the RAG pipeline does what it has always done. Normalisation, hybrid retrieval, reranking, confidence scoring, constrained generation, citation. None of this changes.

The output to the compliance officer is a single answer that cites mixed sources. The retailer's own published material is cited with attestation status and registry reference. Third-party sources are cited as retrieved content with confidence scores. The officer can see which is which, and so can a court if it comes to that.

## What this changes for the publisher

The shift in posture is the point. As things stand, a regulated publisher's relationship to its own published content is uncomfortably loose. The website reflects whatever the CMS rendered last. The Git log reflects code, not output. Screenshots are evidence the retailer produced, not records it attested. When a question arises about what the retailer was publishing on a specific date, the answer assembles itself from partial sources and depends on the goodwill of the system reading it.

MX-compliant publishing tightens this. The retailer's accessibility statement is a COG with an attestation. The retailer's conformance claim is a COG with an attestation. The retailer's product detail pages, where they make claims about accessibility features, are COGs with attestations. The retailer's quarterly update note saying "we have improved from 32% to 50% compliance and are continuing remediation" is a COG with an attestation, registered with REGINALD on the date it was published.

If a *référé* judge in Caen, Lille, or Créteil asks what the retailer was publishing on a specific date, the answer isn't "let me check our archives". It's a registry query and a signature verification. The answer is a yes-or-no with cryptographic backing.

This doesn't win the case on its own. The underlying compliance work, meeting WCAG 2.1 AA, conforming to EN 301 549, fixing the actual product pages, still has to happen. What MX gives the retailer is a defensible record of the work they did and the claims they made, attested at the time of each claim. That's a different evidentiary position than reconstruction after the fact.

## What this looks like in operational terms

The MX Readiness Model and REGINALD Compliance Levels map the path.

A retailer at L0 has no MX-compliant publishing. Their content is HTML rendered from a CMS, with no structured metadata declaration, no attestation, no registry presence. Their compliance posture is reconstructed from snapshots and screenshots.

At L1 Discovery, the retailer has semantic HTML, a sitemap, server-side rendering. Machines can find the content. The publishing record is no more defensible than it was, but the technical foundation for machine consumption is in place.

At L2 Citation, the retailer has Schema.org JSON-LD on product pages and fact-level clarity in their accessibility statements. AI systems can cite the retailer's content with structural grounding. Still no attestation.

At L3 Attested, the retailer publishes COGs with Ed25519 signatures and registers them with REGINALD. At this level the compliance-evidence use case becomes operational. The retailer can prove what they published. REGINALD Compliance Level 3 is the minimum for registration where attestation is claimed.

At L4 Certified, the retailer has all MX fields populated, with Schema.org Product and Offer markup, ISO 4217 currency codes where relevant, and registry presence across their public claims. The publishing record is fully structured and attested.

L5 Audited, which would add third-party verification of the publisher's posture, is planned but not yet operational. When it lands, it adds another layer to the defensive record. Until it does, L3 Attested and L4 Certified are the practical targets.

The implementation isn't a heavy lift for a team that publishes carefully. The COG format is Markdown with YAML frontmatter, nothing the content team can't read or edit. The signing is a build-step operation. The registry interaction is a publish-step operation. The cost is in the discipline of treating compliance-relevant publications as durable records from the moment they're published, rather than as transient pages that happen to be live.

## Where this leaves the buyer

For a regulated publisher looking at MX, RAG is the reading layer: necessary, well-engineered, and not displaced by anything MX offers. The retailer will continue to use RAG-style systems to read across their own content, supplier documentation, regulatory guidance, and external commentary. That's fine.

MX is the publishing layer for content where the retailer needs a defensible record of what they said and when. Accessibility statements, conformance claims, terms of service, returns policies, pricing pages, product specifications, compliance updates, anywhere the retailer's own claims are operationally consequential. The investment in MX-compliant publishing is small relative to the cost of being unable to prove what was published at a specific moment in time.

The EAA enforcement context makes the argument concrete because the consequences are immediate. The injunctions filed against Auchan, Carrefour, E.Leclerc, and Picard Surgelés are real, and so is the E.Leclerc detail: 32% to 50%, sued anyway. The next round of cases, in France or elsewhere in the European Union, will be just as real. Retailers operating in the regulated environment are going to be asked, repeatedly and adversarially, what they published and when. Those with cryptographic backing are in a different position from those holding only screenshots.

That's the use case for MX. Not as a replacement for the reading layer, but as the publishing-side discipline that makes the reading layer's job easier and the publisher's defensive position stronger. RAG reads. MX proves. Both have a place, and which one applies depends on the side of the boundary where the work happens.
