---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Why an AX Audit Pays for Itself"
description: "Machines now read most published content before humans do. An AX audit tells you precisely where your site fails the machines that decide whether to cite you, summarize you, recommend you, or ignore you. The work pays for itself the first time an agent reads correctly what it would have guessed."
author: "Tom Cranstoun"
created: "2026-04-30"
modified: "2026-11-23"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/why-an-mx-audit-pays-for-itself.cog.md
  servedAt: https://mx.allabout.network/blog/why-an-mx-audit-pays-for-itself.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "Machines now read most published content before humans do. An AX audit tells you precisely where your site fails the machines that decide whether to cite you, summarize you, recommend you, or ignore you. The work pays for itself the first time an agent reads correctly what it would have guessed."
  x-mx-twinOf: https://mx.allabout.network/blog/why-an-mx-audit-pays-for-itself.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/why-an-mx-audit-pays-for-itself.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/why-an-mx-audit-pays-for-itself.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Why an AX Audit Pays for Itself

## Machines already arrived

Adobe paid \$1.9bn for Semrush, a customer-experience analytics company whose dashboard tracks how AI agents read your brand. Cloudflare started blocking unrecognised AI crawlers at the edge by default. ChatGPT and Perplexity now answer the queries that used to land users on your homepage; the user never arrives, and you don't learn what was said about you. Anthropic's Claude can browse the web and quote your pricing in support conversations with prospects unknown to you.

Most published websites weren't built with this in mind. They were built for human visitors. The structure that helps a human skim, the visual hierarchy that signals importance, the carousel that catches the eye, the on-hover detail that opens to reveal the meaning: none of this is visible to a machine. The machine reads the HTML source. If the meaning is in the picture and not the markup, the machine guesses. If the price is in three places and they disagree, the machine picks one and moves on. If the policy is in a PDF without a structure tree, the machine reconstructs the table by vision and quotes whatever its reconstruction produced.

The cost is invisible at first. A search summary you can't see attributes a competitor's pricing to your brand. A booking agent you have never met tells a customer your office is closed when it's open. A research assistant cites a year-old PDF as your current position because the newer PDF carries no canonical-URL declaration that would let it follow the version chain. None of these failures show up in your analytics. None of them generate a support ticket. They surface in conversations the publisher doesn't see. That's the bit that bothers me most: you can't fix what you can't see.

## What the audit actually checks

An AX (agent experience) audit reads a published site the way an AI system does: through the served HTML, the structured data, the discovery files, and the metadata that travels with the document. The audit reports specifically where the machine-reader signal is missing or contradicted, page by page. Each finding is a specific defect with a severity an engineering team can prioritise, rather than a generic accessibility checklist or a list of SEO best practices.

The full check covers the three perspectives a publisher needs to satisfy at once: the human-experience layer (UX, accessibility, performance), the structural layer (the HTML the agent reads), and the MX appropriateness layer (the governance metadata that sets what may be done with the content). Each perspective scores the page on dimensions that compose into an overall agent-readiness score, and each finding includes a verification command and a captured output so the engineering team can reproduce the failure on demand.

What the audit reports on, in detail: served HTML quality and the gap between served and rendered DOM (what an agent without a JavaScript runtime sees versus what a browser sees); structured-data coverage and consistency (Schema.org JSON-LD presence, contradictions between Schema and on-page text); MX governance fields (status, audience, content-policy, license, content-state, and the discovery and lifecycle fields covered in the recent core proposal). The rest covers discovery files (sitemap.xml, robots.txt, llms.txt, agent-card.json) and whether the URLs they declare return 200 from the live host; agent access by user-agent (which AI clients are blocked at the edge and what they receive instead); content consistency across pages (entity-level cross-references where the same product, person, or policy appears on multiple URLs); PDF accessibility under ISO 14289-1, the EAA baseline; and the "Div Soup" signal, which detects pages where the visible structure is a flat sequence of unlabelled containers with nothing to navigate semantically.

The output is a single PDF report with the prioritised defects, plus the raw machine-readable data (CSVs and JSONs) so an engineering team can ingest the findings into its own tooling.

## Three failure modes I find on every site

Every audit I run surfaces variants of the same three patterns. I have never run a clean one.

The first is visible-but-invisible content. Information that's present on the rendered page but absent from the served HTML. Pricing tables drawn with CSS Grid where each cell is a styled `<div>` with no semantic role. Product specifications inside accordion components that load on click via JavaScript. Hero images carrying critical text in pixels rather than markup. Each of these renders correctly to a human but is invisible to an agent without a full browser runtime, which most agents don't run because the cost-per-read is prohibitive at scale. The agent reads what your engineers shipped, not what your designers see.

The second is contradictory truth. Structured data that disagrees with on-page text. JSON-LD declares the product is in stock; the visible body says "temporarily unavailable". Schema.org reviews give 4.8 stars; the visible reviews show 3.2. The price field has £19.99; the cart shows £24.99 plus VAT. An agent reading both layers picks one (usually the structured data, because it's easier to parse) and acts on it. The publisher then has a customer who was promised something the publisher's own visible content contradicts. The fix is mechanical: match the two layers. The audit finds where they disagree.

The third is missing governance. The page carries content but no machine-readable instructions about what may be done with it. Without a licence declaration, an agent assumes the most permissive interpretation. Without a canonical-URL claim, an outdated copy in the agent's cache is quoted as if it were current. Without a content-policy declaration, the agent extracts and summarises freely, and without a training-data policy, the artefact ends up in the next training corpus despite the publisher's preference. None of these are visible failures; all of them are leakage points where the publisher's terms are silently overridden by the consumer's defaults.

## Accessibility compliance multiplier

There's a regulatory layer on top, and it applies more broadly than many businesses expect. The European Accessibility Act (Directive 2019/882, in force across the EU since 28 June 2025) covers public-facing PDFs, e-books, banking applications, ticket machines, and digital content from in-scope businesses. Equivalent obligations flow from Section 508 of the US Rehabilitation Act (agencies of the federal government and recipients of its funding), the UK Public Sector Bodies Accessibility Regulations 2018, and disability discrimination legislation in Australia and Canada. They mostly point at WCAG rather than at ISO 14289-1 (PDF/UA), the PDF-specific accessibility standard. EN 301 549, the European norm prepared to support the European Accessibility Act, applies WCAG-based requirements to downloadable documents, and the Section 508 standards apply WCAG 2.0 Level AA to electronic documents. A tagged, PDF/UA-structured file, with a structure tree, marked content, declared reading order, alternative text, and a conformance claim, is a common way to meet those requirements in a PDF.

The structure that satisfies the law is also what lets an AI agent read the document without falling back to vision-based reconstruction. The disability argument justifies the work; the machine case multiplies the return. Wherever the legal obligation originates, meeting it delivers compliance with the machine experience. Whatever you do for the human auditor also serves the agent that reads the document later.

**Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

The audit's PDF accessibility check reports per-document conformance against the ISO baseline: which PDFs are tagged, which carry the ISO 14289-1 (PDF/UA-1) XMP declaration, which would fail an enforcement audit on the day one landed. The fix path is clear: regenerate the PDF through a pipeline that produces a tagged output, decline the version that fails the gate from being deployed.

## What you get

Each audit delivers four artefacts:

- A client-facing PDF report with prioritised findings, severity ratings, and specific page-level fixes. The report is itself a tagged PDF, validated against ISO 14289-1 (PDF/UA-1) at render, and it holds the PDF/UA-1 identification only when that validation passes.
- The raw machine-readable data: CSV files for every dimension (accessibility issues, image efficiency, link analysis, marker reachability, Pa11y findings, pages audited, structured-data findings) plus JSON files for the verification trail and the LLM-judgment output. You can ingest these into your own tooling without re-parsing the PDF.
- A verification report listing every claim in the human-readable text alongside its source. Every number in the audit, and every statement about how the site responds, is traceable to a specific CSV row, JSON field, or audited page. No hand-waving; no "the audit found" without a citation.
- A two-pass quality gate: mechanical first, then editorial. The mechanical gate verifies every fact in the report against the underlying data. The editorial gate, called the "fierce critic" pass, looks for the kinds of failure mode that defeat the value of the audit even when the facts are right: leaked boilerplate, uncited industry claims, internal contradictions, scope overreach. Both gates must pass before the report ships.

## Where the audit pays for itself

The audit's value isn't the report. The report is the proof. The value is the work the audit makes legible: which changes, in which specific files, will cause your content to be read correctly by the next agent that lands on it. Three vectors return the cost of the audit.

The first is reduced inference cost across every reader. An agent that can navigate a tagged PDF by structure does an order of magnitude less compute than one reconstructing the document by vision. An agent that reads structured data does no work to extract the price. The compute differential compounds across every machine read of the document for the rest of its life. Publishers don't pay this compute bill directly, but they pay the consequence: agents that can read your content cheaply read it more often, cite it more often, and recommend it more often than agents that find it expensive to read. The publishers whose content is cheap to read win the citation lottery. I'm not certain anyone has measured this in pounds yet, but the direction is unambiguous.

The second is reduced hallucination, which is reduced loss. Agents that can't reach the truth don't say "I don't know". They guess. The guesses become citations in research summaries, clauses in generated contracts, answers in customer support conversations the publisher doesn't witness. Each of those errors is a small loss the publisher absorbs without ever seeing it. Each fix to a structure-tree or schema contradiction removes a class of error from a kind of conversation the publisher will never witness.

The third is reduced regulatory exposure. Accessibility enforcement windows are open across multiple jurisdictions, the EAA in the EU, Section 508 and ADA Title III in the US, PSBAR in the UK. The fines are non-trivial. The audit's PDF accessibility section identifies which documents fail its automated structural check (tagging, language, PDF/UA declaration) at the time of the audit, which is more useful than discovering a gap from a regulator's letter. It doesn't establish legal conformance either way.

## Why MX rather than ad-hoc fixes

One reasonable question is why this kind of work needs a framework at all. Could a publisher not just fix the headings, the schema, the PDF tags, the agent-blocking, item by item, as they come up?

They could, and many do. The cost is paid in the discipline gap that follows: every team that touches the site adds new content, new components, new pages, new pipelines. Without a documented standard for what a machine-readable page or PDF looks like in this company, every new addition becomes a fresh decision. Some additions get the structure right, others don't, and over time the corpus drifts back into the same condition that triggered the first audit. The audit becomes a recurring quarterly cost rather than a one-shot fix.

MX is the discipline layer that prevents the drift. It's a shared vocabulary (the field dictionary), a shared profile (what fields are required at which conformance level), a shared check (the audit and its compliance gates), and a shared reference (the books, the appendices, the cookbook recipes). Once the team has the discipline, every new page, every new PDF, every new feature is built MX-aware on the first commit, not after the next audit catches it.

The framework is open. The standard is published. The dictionary, the audit tool, the cookbook, the books are all in the open. The audit is the entry point. The discipline is what keeps the gain.

## Next step

If your business publishes content that machines now read at scale (and in 2026 almost everyone is in this category), the audit is the cheapest way to find out where you stand. It costs less than a single integration project and produces a fix list your engineering team can act on directly, in specific files, against named issues. No vague quarter-long program of work; no consultants returning every month with new framing. The fixes are specific or they aren't fixes.

The result is a published corpus that machines can read correctly, a PDF estate that passes ISO 14289-1 validation, and a discipline layer that prevents the next drift. The audit is the entry point. The work is upstream.
