---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Become an Accredited Operator | CogNovaMX Accreditation Programme"
description: "The route for agencies and implementers who put MX into client work. Accredited operators issue signed MX Evidence Claims and award the MX Compatible badge. Three tiers, admission by application and audit, waitlist open."
author: "Tom Cranstoun"
created: "2026-05-31"
modified: "2026-12-02"
type: "article"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/training/accredited-operator.cog.md
  servedAt: https://mx.allabout.network/training/accredited-operator.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  x-mx-tityraMentioned: true
  contextProvides:
    - "The CogNovaMX Accreditation Programme, the claims authority for the open MX standard and the route for agencies and implementers. Accredited operators issue signed MX Evidence Claims within named predicate vocabularies and award the MX Compatible badge. Three tiers (Approved, Accredited, Audit-Grade), admission by application and audit, fees set on application, the bundled MX PDF Inspector CLI, and the waitlist."
  x-mx-twinOf: https://mx.allabout.network/training/accredited-operator.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/training/accredited-operator.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/training/accredited-operator.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Become an <span class="accent">Accredited Operator.</span>

<div class="section section section-deep" agent-visible="true">

<div class="section-inner blog-page" role="presentation">

**This is the route for agencies and implementers who put MX into client work and want to stand behind it. The CogNovaMX Accreditation Programme accredits practitioners to issue MX Evidence Claims and award the MX Compatible badge on their deliverables. Admission is by application and audit, across three tiers.**

An MX Evidence Claim is a signed, dated, revocable statement about a digital artefact that cites a named external vocabulary. It records the evidence an artefact carries. It does not grant compliance to the artefact or its publisher.

The programme runs the MX standard, which is stewarded by CogNovaMX; ownership and governance pass to the Gathering after donation. It is the only accrediting body CogNovaMX operates. Other accrediting bodies may exist for the same standard, by design.

The programme is moving from Stage 0 (standard ratification and internal training) into Stage 1 (Tier 1 admissions). To be in the first cohort, join the waitlist below. We will contact you when applications open for your tier and predicate vocabulary.

## What accreditation gives you

A current accreditation gives you four things a non-accredited practitioner does not have:

- **Third-party claims.** The right to issue MX Evidence Claims about external clients' artefacts, within the predicate vocabularies your accreditation covers.
- **Display rights.** The right to award and display the MX Compatible badge on those deliverables.
- **A verifiable status.** An accreditation reference URL, published as an attested record signed by CogNovaMX. Clients and regulators resolve it to check your current status (active, suspended, or revoked).
- **A listing.** An entry in the public Accredited Operator directory, which clients and procurement teams use to find a practitioner in their domain.

Each accreditation is scoped to one or more named predicate vocabularies. Accreditation for WCAG 2.2 does not extend to EU AI Act Article 13 transparency obligations. Each vocabulary is a separate extension, applied for through the same process.

**Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

The seed-phase vocabularies are WCAG 2.2 and EU AI Act Article 13. Article 13 is targeted for Stage 3.

## Two programmes, kept distinct

The Accreditation Programme is the claims authority: it accredits individual operators to issue claims, with fees set on application for each vocabulary, and independence rules. The agency partner programme is a separate, company-level channel that grades an agency's delivery capability. It does not accredit anyone to issue claims. If you are an agency and want to know which fits, [talk to us](https://mx.allabout.network/about/contact.html).

Agencies and partners can also white-label the [AX (Agent Experience) Audit](https://tityra.com), with Expert Review, for their clients.

## Three tiers

Each tier is a statement about your competence, not a property of any single claim. Renewal is annual, subject to the audit obligations.

### Tier 1 Approved Operator

For in-house teams who want a verifiable identity the programme acknowledges, without taking on third-party scope. You issue *self* claims about your own published artefacts, at any level the standard allows. Admission needs documented controls, methodology evidence, and a worked example claim against your own work.

### Tier 2 Accredited Operator

For agencies and implementers who issue claims on behalf of external clients. You issue *third-party* claims within named predicate vocabularies. Admission needs operational independence from each subject's publisher, a methodology that matches the relevant external standard, signing-key custody discipline, and three real sample claims reviewed by the CogNovaMX audit team.

### Tier 3 Audit-Grade Operator

For assurance firms whose claims are read by regulators, judges or oversight committees. Adds a methodology audit, independent peer review of issued claims, professional indemnity insurance, named individual signing authorities, and a five percent sample of issued claims checked every year. Suited to regulated-sector work.

## MX PDF Inspector CLI

Active accreditation includes the MX PDF Inspector CLI, the flagship operator tool in the seed phase. It uses the same detection core as the [public MX inspector](https://mx.allabout.network/tools/mx-inspector.html), packaged for the command line.

It classifies each PDF into one of three tiers (MX Compatible, EAA Tagged Only, Plain). For each file it reports tagged structure, MX metadata, provenance schema version and accountable parties. Run it in a CI step or by hand against a folder of deliverables.

It runs locally and makes no network calls. The PDFs an operator checks are often confidential: draft contracts, unpublished audit reports, regulatory submissions, board papers. Verification stays in the operator's pipeline, not ours. Clients can re-check any deliverable in the public inspector, so the claim and the published artefact agree.

Three groups use it routinely:

- Tier 2 and Tier 3 operators gate every client deliverable on it in CI.
- Tier 1 in-house teams gate internal releases.
- Procurement and oversight reviewers run it at intake, to check supplier claims before payment.

The CLI is bundled with active accreditation at every tier during the seed phase, and access renews with it. One detection core serves the public inspector, our own PDF publishing pipeline, our regression tests and the operator CLI. A regression in any of them fails all of them the same way. The blog post [The Inspector You Can Audit Yourself](https://mx.allabout.network/blog/provenance/the-inspector-you-can-audit-yourself.html) walks through the four-layer structure.

### Install and platforms

The CLI is a self-contained Node.js distribution with no runtime npm dependencies. The PDF parser and the detection core ship vendored inside it. Installing pulls nothing from the public registry, and inspecting makes no network calls. The distribution is about two megabytes, including the bundled test pack.

It runs wherever Node.js 18 or later runs: Linux, macOS, and Windows. On Windows it installs through npm and exposes the same `mx-pdf-inspect` command, with no WSL or Cygwin needed. The install is the same everywhere: unpack the tarball, run `npm install -g .` inside it, then run `mx-pdf-inspect <path>` from any shell. It works the same in Docker containers, GitHub Actions runners, GitLab CI jobs and any other Node-capable environment.

The test pack ships two runners that give the same verdict on the same fixtures:

- **Node runner.** Run as `npm run test-pack`. The cross-platform default; it needs only Node.
- **Bash runner.** A shell script, the legacy POSIX path; it needs `bash` and `jq`, runs natively on macOS and Linux, and runs on Windows from WSL or Git Bash.

A clean pass confirms that the CLI, the vendored PDF parser and the detection core all loaded correctly, checked against a known-good MX Compatible fixture in the pack.

For CI it uses three exit codes:

- `0` when every PDF meets the configured minimum tier (MX Compatible by default).
- `1` when at least one falls below it.
- `2` when something failed to load or no PDFs were found.

`--json` gives structured per-file output. `--min-tier` accepts EAA Tagged Only PDFs on a given build, for projects where the full MX evidence chain is not yet in place. `--recursive` walks a directory tree, so one CI step can check every PDF a build emits.

A non-accredited evaluation copy (60 days, one machine, no commercial use) is available on request. Join the waitlist and mention the evaluation in your notes.

## Fees

Fees fund the audit programme, the registry infrastructure and its governance. Fees are set on application, for each tier and predicate vocabulary. Agency partners running Tier 2 across several vocabularies can negotiate volume discounts.

## How admission works

Admission is by application followed by audit. Training can prepare a candidate to apply, but it grants no accreditation and no tier, and neither does a written test: you arrive with a working methodology, and we audit it. The route is the same at every tier; the bar rises at each level. Workshops for teams, in person or remote, are a separate [training](https://mx.allabout.network/training/) offer, booked through the [contact page](https://mx.allabout.network/about/contact.html).

1. **Application.** You submit a methodology document, your signing-key custody arrangements, evidence of operational independence (Tier 2 and above), and three sample claims. The fee for this stage is set on application and is payable on submission.
2. **Audit.** The CogNovaMX audit team reviews the methodology against the predicate vocabulary, checks the sample claims against the standard's lookup surfaces, and verifies the responsible-person identifier chain end to end.
3. **Determination.** Accreditation is granted, granted with conditions, or refused with reasons. When granted, your accreditation reference URL is published as an attested record and you appear in the public Accredited Operator directory.
4. **Maintenance.** Each year, a fee and a sample audit (five percent at Tier 3, lower at Tiers 1 and 2), plus surveillance of issued claims. Suspension or revocation follows if the audit programme finds a material failing.

## Join the waitlist

Stage 1 admissions are opening. To be considered for the first cohort, leave your details below and tell us the tier and predicate vocabulary you want. We will contact you when applications open for your scope.

<div class="mx-form-row">

Your name

</div>

<div class="mx-form-row">

Your email

</div>

<div class="mx-form-row">

Organisation

</div>

<div class="mx-form-row">

Tier you are aiming at Choose a tier Tier 1 Approved Operator (self-attestation) Tier 2 Accredited Operator (third-party claims) Tier 3 Audit-Grade Operator (regulated scope) Not sure yet

</div>

<div class="mx-form-row">

Predicate vocabulary you want to start with Choose a vocabulary WCAG 2.2 (available at Stage 2) EU AI Act Article 13 (target Stage 3) Both of the above Other (tell us in the note)

</div>

<div class="mx-form-row">

Anything else we should know (optional)

</div>

<div class="mx-form-row mx-form-row--checkbox">

CogNovaMX may contact me at this email about the accreditation programme. I understand that joining the waitlist is not an application and does not commit me to anything.

</div>

Join the waitlist

## How this relates to The Gathering

[The Gathering](https://mx.allabout.network/the-gathering/) is the standards body that reviews proposals to the open MX standard behind the programme. It has no products, no commercial interests and no role in admitting or revoking accreditations. The programme is a CogNovaMX product. When the standard changes through Gathering ratification, the programme follows it, never the reverse.

If you want machine-readable PDFs, websites or print materials made for you rather than accreditation to make them yourself, start with [MX for PDFs](https://mx.allabout.network/learn/mx-for-pdfs.html) and [MX Printworks](https://mx.allabout.network/about/printworks.html).

**Related reading**

<div class="see-also-links">

[MX for PDFs](https://mx.allabout.network/learn/mx-for-pdfs.html) [What is MX](https://mx.allabout.network/learn/what-is-mx.html) [Training](https://mx.allabout.network/training/) [All services](https://mx.allabout.network/services/)

</div>

</div>

</div>
