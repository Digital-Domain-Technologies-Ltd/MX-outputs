---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "AX vs MX - Agent Experience, Audience Experience, and Machine Experience Compared"
description: "How MX compares with Agent Experience and Audience Experience, cell by cell, with every claim sourced and the best fit for each kind of buyer calculated from the evidence."
author: "Tom Cranstoun"
created: "2026-10-14"
modified: "2026-12-03"
type: "web-page"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/compare/ax-vs-mx.cog.md
  servedAt: https://mx.allabout.network/compare/ax-vs-mx.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  x-mx-tityraMentioned: true
  contextProvides:
    - "How MX compares with Agent Experience and Audience Experience, with the best fit for each buyer role derived from sourced evidence."
  x-mx-twinOf: https://mx.allabout.network/compare/ax-vs-mx.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/compare/ax-vs-mx.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/compare/ax-vs-mx.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# AX vs MX - Agent Experience, Audience Experience, and Machine Experience Compared

> How MX compares with Agent Experience and Audience Experience, cell by cell, with every claim sourced and the best fit for each kind of buyer calculated from the evidence.

## Short answer

Two different disciplines share the initials AX. Agent Experience asks whether an AI agent can find your product, choose it and operate it correctly. Audience Experience asks whether a human audience takes in and keeps your message. Machine Experience (MX) asks whether any machine can read what you publish without having to guess.

They overlap less than the letters suggest. Agent Experience leads where an agent must act: its specification, AXAG, declares what each action is for, what it needs, how risky it is, and whether it is safe to repeat. MX leads where a machine must read: it defines the metadata a file carries wherever it travels, across web pages, PDFs, images, and code. Audience Experience is a practitioner term from events and communications work and has no published specification.

## How the comparison was built

Each cell below names its source and the date it was read. Each cell also has a fit strength: full when the source is specific, partial when it is general or indirect, none when nothing is published. The best fit for each kind of buyer is the highest total across the rows that matter to them. Nobody picked the winners by hand, and a role with no clear leader says so.

CogNovaMX wrote the MX drafts and publishes this page, so the method is laid out in full for you to check.

> **Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

### Where MX sits

Search Engine Optimisation (SEO) serves search engines, Generative Engine Optimisation (GEO) serves generative engines, Answer Engine Optimisation (AEO) serves answer systems, and Agent Experience (AX) serves agents; each addresses one machine audience or one kind of use. MX serves machines: it asks how an artefact keeps its meaning, provenance, authority, trust, and intent as it travels through machine ecosystems nobody can predict. [1, 2]

### Offer, scope and buyer

| Dimension | MX (Machine Experience) | AX (Audience Experience) | AX (Agent Experience) | CogNovaMX (MX originator) | Tityra (a DDT trading name, sells the audit) |
|---|---|---|---|---|---|
| **Pricing** | Free and open: MIT-licensed canon and draft standards. [1] | No priced offer found; a practice term used by event and communications agencies. [3, 4] | Free: the AXAG specification and CLI are open; Microsoft publishes its measurement method free. [5, 6] | AX Audit, PDF triage and remediation training (the client's team remediates) priced on scope; attested publisher listing priced as a yearly fee plus a one-time signing fee. [7, 8] | Free Initial Audit up to 10 pages, then a Pro or Enterprise workspace with monthly In-Depth Audits and weekly monitoring; prices are published on tityra.com. [9] |
| **Lowest-cost way in** | Read the canon and the three llms corpora at no cost. [1, 2] | Not published. [4] | Annotate one element with AXAG and run the open CLI. [5] | Free Intro book; audits are priced on scope. [7, 10] | free Initial Audit of up to 10 pages, subject to eligibility, reviewed by the team before delivery. [9] |
| **Scope** | Metadata and instructions on any published asset (web page, PDF, image, video, code) so machines read it without inference. [2, 10] | How human audiences take in and retain a message, mainly at events and in corporate communication; no agreed boundary. [3, 4] | The experience AI agents have discovering, choosing and using a product, platform or API; AXAG narrows it to agent-operable interface actions. [5, 6, 11] | AX Audit, PDF triage and remediation training (PDF Wash run by accredited suppliers), PDF creation and attestation for EU AI and Accessibility as a named direction, Intent CMS, books, training, hosting and an attested publisher registry. [7] | AX Audit of websites and digital content, including the first PDF discovered. [9] |
| **Deliverables** | Field dictionary, JSON Schema, JSON-LD context, draft notes MXS-01 to MXS-04, three llms corpora. [1, 2] | No defined deliverable; event journey maps are one practitioner tool. [3] | AXAG: annotations, a semantic manifest, generated MCP tool definitions, CI linting. Microsoft: an evaluation method. [5, 6] | Audit report, PDF triage and remediation training, books, registry listing. [7] | PDF report with documented findings and practical recommendations. [9] |
| **Ideal buyer** | Any publisher whose content machines read: sites, documents, media, code. [2] | Event, communications and training teams. [3] | Product, platform, API and SaaS teams whose users act through agents. [5, 6] | Publishers, agencies and organisations with document estates; named verticals include cultural heritage, journalism and newsrooms, writers and authorship, and youth-safety niches. [7] | Publishers and media, ecommerce and retail, SaaS and technology, agencies and partners. [9] |
| **Partner and reseller route** | Open standard: any vendor may implement it and extend it in its own x-vendor- namespace. [1] | Not published. [4] | Open-source contribution and governance model. [5] | Accredited operator programme; DDT trains and accredits the suppliers that run PDF Wash. [7] | Agencies and partners named as a buyer group. [9] |
| **Standardisation path** | Draft notes MXS-01 to MXS-04, MIT licensed, proposed to The Gathering; not ratified. [1, 12] | None found. [4] | AXAG: versioned specification, conformance levels, validation rules, governance model. AX itself: community site led by Netlify, no specification. [5, 11] | Originator of the MX drafts. Its stewardship statement: "CogNovaMX stewards the common MX vocabulary today and dogfoods it first; ownership and governance pass to the Gathering after donation." [12] | Uses MX; no standards role of its own. [9] |

### Discipline and readiness

| Dimension | MX (Machine Experience) | AX (Audience Experience) | AX (Agent Experience) | CogNovaMX (MX originator) | Tityra (a DDT trading name, sells the audit) |
|---|---|---|---|---|---|
| **Compliance evidence** | Inherits existing accessibility standards (WCAG, PDF/UA) rather than redefining them; evidence, never a compliance grant. [2] | Not addressed. [4] | AXAG frames agent access as accessibility guidelines; no legal regime mapped. [5] | PDF triage and remediation training against PDF/UA; a heuristic PDF/UA check in every audit; no legal or regulatory guarantee under any regime. [7] | Reviews the first PDF discovered; makes no legal or regulatory claim. [9] |
| **Metadata discipline** | Three-zone frontmatter with dictionary-defined fields, carried in HTML, PDF (XMP), images and code. [1, 13] | Not addressed. [4] | Reserved axag- attributes on interface elements: intent, entity, action type, parameters, risk, scope, versioning. [14] | Applies the MX canon plus a vendor extension pack that is stripped from published output. [1] | Machine-readability assessment; no metadata authoring offered. [9] |
| **Governance** | Provenance, attestation and status fields; MX is public and published under MIT. Stewardship: "CogNovaMX stewards the common MX vocabulary today and dogfoods it first; ownership and governance pass to the Gathering after donation." [1, 13] | Not addressed. [4] | Risk classification, confirmation gates, approval roles and counts, tenant boundaries. [14] | A registry for signed attestation, so a publisher has an attested record it can show; COG trust wrapper on files. [8, 12] | Every report reviewed by a team member before delivery. [9] |
| **AI-readiness** | Content an LLM, crawler or agent can interpret without inference; boundary notes separate MX from GEO. [2] | Not addressed. [4] | Microsoft measures propensity (does the agent choose you) and efficacy (does it use you correctly) over repeated runs. [6] | Audit scores machine-readability with performance, accessibility, SEO and security, and measures what agents miss before JavaScript runs. | Machine-readability assessment: can software access, interpret and use the content. [9] |
| **Agent-readiness** | Declared actions on object cards (name, target, verifiability) shown alike to humans and agents; no transaction semantics. [13] | Not addressed. [4] | Agent-operable actions with typed parameters, preconditions, side effects and generated MCP tools. [5, 14] | Audit checks agent discovery files and agent navigation. [7] | Access and structure for AI agents; no action layer. [9] |
| **CMS and API compatibility** | Carrier-neutral: YAML frontmatter, HTML meta, JSON-LD, XMP, code comments; any CMS can emit it. [1, 12] | Not addressed. [4] | Framework-level HTML annotations; manifests map to MCP; Microsoft targets SDKs, APIs and CLIs. [5, 6] | Audit is CMS-agnostic; its own site is generated from markdown by Intent CMS, a product of its own. [7] | Any website; CMS not a factor. [9] |

### MX concepts

| Dimension | MX (Machine Experience) | AX (Audience Experience) | AX (Agent Experience) | CogNovaMX (MX originator) | Tityra (a DDT trading name, sells the audit) |
|---|---|---|---|---|---|
| **COG metadata governance** | COG: a trust wrapper carrying attestation and stewardship metadata on a file. [12] | Not addressed. [4] | The semantic manifest compiled from annotations is the nearest analogue. [5] | Authors and runs cogs across its estate; the specification is published under MIT, with proposals reviewed at The Gathering. [12] | Not offered. [9] |
| **Attested publisher record** | The standard leaves attestation and corroboration to a registry, not a schema. [1] | Not addressed. [4] | Not addressed. [5] | CogNovaMX's registry: an attested publisher listing with registry-served discovery. [8] | Not offered. [9] |
| **MX carrier formats** | Markdown frontmatter, HTML meta, PDF XMP, image metadata; code carriers in MXS-04. [1, 12] | Not addressed. [4] | HTML attributes compiled to a JSON manifest. [5] | Books from MX Printworks carry embedded MX metadata in every edition. [15] | Not offered. [9] |
| **MX compliance stack (WCAG, EAA, PDF/UA)** | Inherits WCAG and PDF/UA as discoverability and accessibility baselines. [2] | Not addressed. [4] | Not addressed. [5] | PDF/UA triage, remediation training and PDF Wash run by accredited suppliers for EAA-exposed PDF estates. [7] | First PDF discovered is reviewed; more on request. [9] |
| **MX agent affordances** | actions[] with name, target, verifiability and withheldFrom; runbook field instructs the next machine. [13] | Not addressed. [4] | Intent, action type, parameters, risk, confirmation, approval and idempotency per element. [14] | Audit checks discovery files and agent navigation. [7] | Not offered. [9] |
| **MX lifecycle state** | lifecycle (production to deprecated), status and stability fields. [13] | Not addressed. [4] | axag-version, axag-deprecated, axag-deprecated-replacement, axag-since. [14] | Content state routes each page from draft to published. [1] | Repeat audits track change over time. [9] |
| **MX governance frameworks** | Positioned as evidence for AI-governance regimes, never a compliance grant. [2] | Not addressed. [4] | Safety and governance model inside the specification (risk, approvals, tenant scope). [5, 14] | Audit-plus-attestation evidence for regulated buyers, with a local-model option. [7] | Not offered. [9] |
| **MX AI-readiness scoring** | Conformance levels, not a score. [2] | Not addressed. [4] | Propensity and efficacy measured over repeated runs (Microsoft); conformance levels (AXAG). [5, 6] | Audit scores five areas and checks five agent tasks. | Documented findings; no published score. [9] |
| **MX metadata canon (fields-data.yaml, fields-data-carriers.yaml)** | fields-data.yaml (MXS-01 to MXS-03) and fields-data-carriers.yaml (MXS-04); the YAML is authoritative over prose. [1] | Not addressed. [4] | Its own canonical vocabulary under the axag- prefix; no MX alignment. [14] | Maintains the canon and publishes it at stable URLs. [1] | Not offered. [9] |
| **MX standards drafts (MXS-01 to MXS-04)** | MXS-01 Core Metadata, MXS-02 Extensions, MXS-03 Provenance, MXS-04 Carrier Formats; all proposed. [12] | Not addressed. [4] | Not addressed. [5] | Authored the drafts. [12] | Not offered. [9] |
| **MX publishing pipeline (Printworks)** | Not part of the standard. [1] | Not addressed. [4] | Not addressed. [5] | MX Printworks, the publishing arm: books carrying embedded MX metadata. [15] | Not offered. [9] |

### Agent Experience concepts

| Dimension | MX (Machine Experience) | AX (Audience Experience) | AX (Agent Experience) | CogNovaMX (MX originator) | Tityra (a DDT trading name, sells the audit) |
|---|---|---|---|---|---|
| **Declared intent** | purpose states a document's intended use, not an operation. [13] | Not addressed. [4] | axag-intent in entity.verb form. [14] | Not offered beyond the MX fields. [1] | Not offered. [9] |
| **Action semantics** | actions[] names an action and its target. [13] | Not addressed. [4] | Action types read, write, delete, navigate. [14] | Not offered beyond the MX fields. [1] | Not offered. [9] |
| **Constraints** | withheldFrom limits an action by audience. [13] | Not addressed. [4] | Parameter types, ranges, patterns, preconditions, rate limits, cooldowns. [14] | Not offered beyond the MX fields. [1] | Not offered. [9] |
| **Idempotency** | Not defined. [13] | Not addressed. [4] | axag-idempotent declares whether an action is safe to repeat. [14] | Not offered. [1] | Not offered. [9] |
| **Error taxonomy** | Not defined. [13] | Not addressed. [4] | Validation and runtime error codes. [16] | Not offered. [1] | Not offered. [9] |
| **Safety model** | verifiability per action; provenance and attestation per file. [13] | Not addressed. [4] | Risk levels none to critical, confirmation and multi-party approval, scope and tenant boundaries. [14] | Registry attestation of the publisher: an attested record it can show. [8] | Not offered. [9] |
| **Semantic manifests** | Per-file frontmatter and an llms.txt index; no operation manifest. [1, 10] | Not addressed. [4] | Annotations compile to a semantic manifest of operations, parameters and safety boundaries. [5] | Publishes all three llms corpora. [10] | Not offered. [9] |
| **Agent discovery metadata** | llms.txt, llms-full.txt and llms-understanding.txt; a JSON-LD context for the field dictionary. [1, 10] | Not addressed. [4] | axag-visible and axag-operable; Microsoft treats discovery as propensity. [6, 14] | Audit probes discovery files (llms.txt, robots.txt, agent cards). [7] | Checks whether machines can access the content. [9] |
| **Operational affordances** | runbook gives the next machine its instructions. [13] | Not addressed. [4] | Workflow steps, side effects, postconditions and MCP tool generation. [5, 14] | Not offered beyond the MX fields. [1] | Not offered. [9] |

### Audience Experience concepts

| Dimension | MX (Machine Experience) | AX (Audience Experience) | AX (Agent Experience) | CogNovaMX (MX originator) | Tityra (a DDT trading name, sells the audit) |
|---|---|---|---|---|---|
| **Clarity** | Machine clarity: no inference needed; human prose clarity is out of the standard's scope. [10] | Speaking in the audience's language and from its perspective. [3] | Not addressed. [5] | Not offered beyond the audit. [7] | Not offered. [9] |
| **Hierarchy** | Not defined. [1] | Not addressed in the sources found. [3, 4] | Not addressed. [5] | Audit runs accessibility passes over each page. | Identifies issues with content structure. [9] |
| **Comprehension** | The next reader interprets the file without inference. [2] | Maximising uptake, embedding and retention of information. [3] | Efficacy: does the agent use the technology correctly. [6] | Not offered beyond the audit. [7] | Can software interpret the content. [9] |
| **Brand alignment** | Not defined. [1] | Experiencing an organisation's values and messages. [3] | Not addressed. [5] | Not offered. [7] | Not offered. [9] |
| **UX structure** | Not defined. [1] | Journey design for engagement, drawing on several disciplines. [4] | Builds on developer experience: watch real use, then measure. [6] | Not offered. [7] | Not offered. [9] |

### Search concepts

| Dimension | MX (Machine Experience) | AX (Audience Experience) | AX (Agent Experience) | CogNovaMX (MX originator) | Tityra (a DDT trading name, sells the audit) |
|---|---|---|---|---|---|
| **SEO audit** | Not part of the standard; MX is defined as distinct from SEO and GEO. [2] | Not addressed. [4] | Not addressed; GEO overlaps only with propensity. [6] | Audit scores SEO alongside machine-readability. | Not offered; SEO, GEO and AEO are named as a separate concern. [9] |
| **Keyword analysis** | Not addressed. [1] | Not addressed. [4] | Not addressed. [5] | Not offered. [7] | Not offered. [9] |
| **Technical SEO** | Not addressed. [1] | Not addressed. [4] | Not addressed. [5] | Audit covers performance and crawler directives. | Not offered. [9] |
| **Schema markup** | Standards first: a JSON-LD context aligns MX fields to existing vocabularies; MX fills the gaps. [1] | Not addressed. [4] | Not addressed. [5] | Audit extracts and checks structured data. | Not offered. [9] |
| **Editorial clarity** | Not addressed. [1] | Message uptake and retention. [3] | Docs agents read while they work are the first fix. [6] | Not offered. [7] | Not offered. [9] |

### Fit strength behind each cell

Each cell has a fit strength: full (published and specific) scores 2, partial (published but general or indirect) scores 1, none (not published) scores 0.

| Dimension | MX (Machine Experience) | AX (Audience Experience) | AX (Agent Experience) | CogNovaMX (MX originator) | Tityra (a DDT trading name, sells the audit) |
|---|---|---|---|---|---|
| Pricing | Full | None | Full | Full | Full |
| Lowest-cost way in | Full | None | Full | Partial | Full |
| Scope | Full | Partial | Full | Full | Full |
| Deliverables | Full | Partial | Full | Full | Full |
| Ideal buyer | Partial | Partial | Full | Full | Full |
| Partner and reseller route | Full | None | Partial | Full | Full |
| Standardisation path | Full | None | Full | Full | None |
| Compliance evidence | Partial | None | Partial | Full | Partial |
| Metadata discipline | Full | None | Full | Full | Partial |
| Governance | Full | None | Full | Full | Partial |
| AI-readiness | Full | None | Full | Full | Full |
| Agent-readiness | Partial | None | Full | Full | Partial |
| CMS and API compatibility | Full | None | Full | Partial | Partial |
| COG metadata governance | Full | None | Partial | Full | None |
| Attested publisher record | Partial | None | None | Full | None |
| MX carrier formats | Full | None | Partial | Full | None |
| MX compliance stack (WCAG, EAA, PDF/UA) | Partial | None | None | Full | Partial |
| MX agent affordances | Partial | None | Full | Partial | None |
| MX lifecycle state | Full | None | Partial | Full | Partial |
| MX governance frameworks | Partial | None | Partial | Full | None |
| MX AI-readiness scoring | Partial | None | Full | Full | Partial |
| MX metadata canon (fields-data.yaml, fields-data-carriers.yaml) | Full | None | Partial | Full | None |
| MX standards drafts (MXS-01 to MXS-04) | Full | None | None | Full | None |
| MX publishing pipeline (Printworks) | None | None | None | Full | None |
| Declared intent | Partial | None | Full | None | None |
| Action semantics | Partial | None | Full | None | None |
| Constraints | Partial | None | Full | None | None |
| Idempotency | None | None | Full | None | None |
| Error taxonomy | None | None | Full | None | None |
| Safety model | Partial | None | Full | Partial | None |
| Semantic manifests | Partial | None | Full | Partial | None |
| Agent discovery metadata | Full | None | Full | Full | Partial |
| Operational affordances | Partial | None | Full | None | None |
| Clarity | Partial | Full | None | None | None |
| Hierarchy | None | None | None | Partial | Partial |
| Comprehension | Partial | Full | Partial | None | Partial |
| Brand alignment | None | Partial | None | None | None |
| UX structure | None | Partial | Partial | None | None |
| SEO audit | None | None | None | Partial | None |
| Keyword analysis | None | None | None | None | None |
| Technical SEO | None | None | None | Partial | None |
| Schema markup | Partial | None | None | Full | None |
| Editorial clarity | None | Partial | Partial | None | None |

### Best fit by role

Each role names the rows that decide it and the kinds of offering that compete for it. The best fit is the highest total of fit strengths across those rows; a tie names every leader. A leader scoring below 50 per cent of the maximum is reported as no strong fit.

| Role | Best fit | Score | Next | Deciding rows |
|---|---|---|---|---|
| Product or platform team making an interface or API operable by agents | AX (Agent Experience) | 16 of 16 | MX (Machine Experience) (6) | Agent-readiness, Declared intent, Action semantics, Idempotency, Error taxonomy, Safety model, Semantic manifests, Operational affordances |
| Publisher wanting content read correctly by AI without inference | MX (Machine Experience) | 12 of 12 | AX (Agent Experience) (9) | AI-readiness, Metadata discipline, MX carrier formats, MX metadata canon (fields-data.yaml, fields-data-carriers.yaml), Agent discovery metadata, MX lifecycle state |
| Organisation with a PDF and document estate under accessibility law | CogNovaMX (MX originator) | 12 of 12 | Tityra (a DDT trading name, sells the audit) (3) | Compliance evidence, MX compliance stack (WCAG, EAA, PDF/UA), Governance, MX governance frameworks, Attested publisher record, MX carrier formats |
| Brand, UX or communications team | AX (Audience Experience) | 6 of 10 | MX (Machine Experience) (2) | Clarity, Comprehension |
| Marketing team chasing search visibility | No strong fit (leader: CogNovaMX (MX originator)) | 4 of 10 | Tityra (a DDT trading name, sells the audit) (0) | Schema markup |
| Small site wanting a first, low-cost look at machine-readability | Tityra (a DDT trading name, sells the audit) | 6 of 6 | CogNovaMX (MX originator) (5) | Lowest-cost way in, AI-readiness, Deliverables |
| Agency adding an AX Audit to its own services | CogNovaMX (MX originator) | 6 of 6 | Tityra (a DDT trading name, sells the audit) (5) | Partner and reseller route, Metadata discipline, Deliverables |
| Sponsor or standards body backing an open standard | MX (Machine Experience) = CogNovaMX (MX originator) | 6 of 6 | AX (Agent Experience) (3) | Standardisation path, MX standards drafts (MXS-01 to MXS-04), MX metadata canon (fields-data.yaml, fields-data-carriers.yaml) |

### MX llms corpus

| Element | What it is and how it is served |
|---|---|
| **llms.txt** | Curated index of the site (its own description), pointing to every key page and book. [10] |
| **llms-full.txt** | Every published page concatenated in markdown, for AI agent training and retrieval; follows the llms-full.txt convention. [17] |
| **llms-understanding.txt** | Every public MX draft note offered to The Gathering, in one markdown file meant to be read end to end. [2] |
| **HTML wrapper requirement** | Common Crawl indexes HTML, so a Cloudflare Worker serves llms.txt and llms-full.txt as text/html. Measured on 2026-10-14: llms-understanding.txt is still served as text/plain. [18, 19] |
| **Ingestion strategy for LLMs** | Serve as text/html, list in sitemap.xml and link from the page head; each corpus is rebuilt from the site source. [18] |
| **Governance path** | Stewardship: "CogNovaMX stewards the common MX vocabulary today and dogfoods it first; ownership and governance pass to the Gathering after donation." llms-understanding.txt is the review bundle of the drafts offered to The Gathering. [2] |

### Sources

1. MX Canon - Public Mirror. https://mx.allabout.network/canon/ (retrieved 2026-10-14).
2. mx.allabout.network llms-understanding.txt. https://mx.allabout.network/llms-understanding.txt (retrieved 2026-10-14).
3. Andrew Blenkinsop: What is AX - Audience Experience. https://www.linkedin.com/pulse/what-ax-audience-experience-andrew-blenkinsop (retrieved 2026-10-14).
4. aeStranger: Audience engagement and audience experience. https://aestranger.com/audience-engagement-audience-experience/ (retrieved 2026-10-14).
5. AXAG Standard: Agent Experience Accessibility Guidelines. https://axag.org/ (retrieved 2026-10-14).
6. Microsoft Developer: What is Agent Experience (AX)?. https://developer.microsoft.com/blog/what-is-agent-experience-ax/ (retrieved 2026-10-14).
7. CogNovaMX services. https://mx.allabout.network/services/ (retrieved 2026-10-14).
8. CogNovaMX publisher registry listing. https://mx.allabout.network/reginald/ (retrieved 2026-10-14).
9. Tityra AX Audit. https://tityra.com/ (retrieved 2026-10-14).
10. mx.allabout.network llms.txt. https://mx.allabout.network/llms.txt (retrieved 2026-10-14).
11. agentexperience.ax. https://agentexperience.ax/ (retrieved 2026-10-14).
12. A standard that knows what it isn't. https://mx.allabout.network/blog/a-standard-that-knows-what-it-isnt.html (retrieved 2026-10-14).
13. MX field dictionary (fields-data.yaml). https://mx.allabout.network/canon/fields-data.yaml (retrieved 2026-10-14).
14. AXAG canonical vocabulary. https://axag.org/docs/specification/vocabulary (retrieved 2026-10-14).
15. MX Printworks. https://mx.allabout.network/about/printworks.html (retrieved 2026-10-14).
16. AXAG error semantics. https://axag.org/docs/specification/error-semantics (retrieved 2026-10-14).
17. mx.allabout.network llms-full.txt. https://mx.allabout.network/llms-full.txt (retrieved 2026-10-14).
18. llms.txt guide: serve it as HTML. https://mx.allabout.network/blog/llms-txt-guide.html (retrieved 2026-10-14).
19. Live Content-Type headers of the three llms corpora. https://mx.allabout.network/llms-understanding.txt (retrieved 2026-10-14).

## Which one do you need?

If agents act on your behalf in your product, through search, checkout or account changes, start with Agent Experience and the AXAG specification. If machines need to read what you publish correctly, start with MX. If your concern is how people at an event or in a campaign take in your message, that is Audience Experience, and it sits beside both rather than replacing either.

Most businesses that publish and transact need MX and Agent Experience together. MX makes the content trustworthy to read, and Agent Experience makes the actions safe to take.

[Tityra](https://tityra.com) runs a free Initial Audit of up to 10 pages, subject to eligibility, and reports where an agent can and can't find information, read it, and act on it. It shows where your own site stands.
