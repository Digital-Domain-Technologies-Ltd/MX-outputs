---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "EAA PDF Accessibility Remediation | Directive (EU) 2019/882"
description: "The European Accessibility Act has applied since 28 June 2025. We audit PDF estates and train your team to tag and document each file. Check a PDF free."
author: "Tom Cranstoun"
created: "2026-05-31"
modified: "2026-11-23"
type: "article"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/services/eaa/index.cog.md
  servedAt: https://mx.allabout.network/services/eaa/index.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  x-mx-tityraMentioned: true
  contextProvides:
    - "EAA PDF remediation from CogNovaMX. The European Accessibility Act (Directive 2019/882) has applied since 28 June 2025. Covers what a tagged PDF/UA file carries, three offers (Triage Audit; Remediation Training, in which the client's team does the remediation under guidance; PDF Wash, run by an accredited supplier on your infrastructure, with our monthly audit as the independent check), the MX Document Accessibility note, and the limit: the service carries the evidence trail and makes no legal claim that a file meets the Act."
  x-mx-twinOf: https://mx.allabout.network/services/eaa/index.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/services/eaa/index.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/services/eaa/index.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# EAA PDF <span class="accent">Remediation.</span>

<div class="section section section-deep" agent-visible="true">

<div class="section-inner blog-page" role="presentation">

**Your PDFs are read by screen readers and by machines, and the European Accessibility Act sets expectations for the ones you publish. We find the files that fall short, train your team to fix them, and leave each one with a tagged, declared evidence trail that anyone can check.**

The European Accessibility Act (Directive 2019/882) has applied since 28 June 2025. It covers consumer-facing digital products and services placed on the EU market. The expectations it sets for web pages reach the public-facing PDFs that go with them: white papers, datasheets, regulatory filings, contracts and training materials. The directive excludes healthcare and education services.

**Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

Start by checking one file yourself. The [MX inspector](/tools/mx-inspector.html) reads a PDF in your browser and shows what an accessibility verifier would see. Nothing uploads.

<a href="/tools/mx-inspector.html" class="btn btn-free">Inspect a PDF free</a> <a href="/about/contact.html" class="btn btn-secondary">Start an EAA enquiry</a>

## What an accessible PDF carries

In practice, the baseline for an accessible PDF is ISO 14289-1 (PDF/UA), the international tagged-PDF standard. A file tagged to it carries:

- A structure tree with every paragraph, heading, list, table, and figure tagged.
- An explicit language declaration and document title.
- Alt text on every figure, with decorative images marked as artefacts.
- A reading order that matches the visual layout.
- An accessibility statement in the file metadata, backed by readiness evidence the publisher can show.
- An XMP packet recording the PDF/UA part (`pdfuaid:part=1`, PDF/UA-1, ISO 14289-1), written once the file passes a PDF/UA validator.

A PDF exported without tagging carries none of these. It is a byte stream whose structure only the original author could reconstruct.

## What we deliver

Three offers, sized to your estate. Pricing is on [tityra.com](https://tityra.com).

<div class="proposition-grid">

<a href="/about/contact.html" class="proposition-card"></a>

### Triage Audit

A representative subset of your PDF estate runs through our scripted audit pipeline, then human review. You get a written report on ISO 14289-1 tagged structure, MX metadata, provenance, and per-document Level 1, 2 and 3 findings, with a ranked remediation plan.

<a href="/about/contact.html" class="proposition-card"></a>

### Remediation Training

Your team remediates a representative subset to Level 3 under our guidance: tag the structure, record the evidence of AX (Agent Experience) readiness, keep the check trail. They finish with the method and the toolchain to do the rest of the estate, and both stay with you.

<a href="/about/contact.html" class="proposition-card"></a>

### PDF Wash (run by an accredited supplier)

An automation pipeline wrapped around your publishing workflow, so new PDFs are tagged before they reach the public site. It uses Adobe Acrobat Pro guided actions, the Adobe AutoTag API, or low-code orchestration through Microsoft Power Automate or SharePoint flows. The pipeline runs on your infrastructure and an accredited supplier operates it, works the held queue and reports to you. We train and accredit the supplier, and our monthly audit is the independent check that the wash is working. The supplier sets the price of the service.

</div>

## MX Document Accessibility note

Each offer follows the MX Document Accessibility note, an open-standard specification we wrote and contribute through [The Gathering](/the-gathering/). It makes remediation auditable: tag the structure, record the evidence of AX readiness, keep the check.

A file with MX Document Accessibility metadata can be checked by any verifier, so the reader does not have to take the publisher's word for it.

Further reading: [Tagged PDFs are MX](/blog/tagged-pdfs-are-mx.html) and [MX for PDFs](/learn/mx-for-pdfs.html).

## What this service does not do

It makes no legal claim that your PDFs meet the EAA or any other regulation. Meeting the law remains the publisher's legal duty.

What it gives you is the evidence: tagged PDFs that carry evidence of AX readiness anyone can verify, supporting evidence for your accessibility statement, and the check trail an auditor expects to see. We sell it as a remediation and documentation discipline, never as a legal sign-off.

## Next step

Tell us about your PDF estate and your timeline. We reply with a triage scope and a price within two working days.

<a href="/about/contact.html" class="btn btn-free">Start an EAA enquiry</a>

EAA enquiries come straight to us. You can also email <info@cognovamx.com>.

</div>

</div>
