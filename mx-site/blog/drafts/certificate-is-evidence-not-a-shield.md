---
"@context": https://mx.allabout.network/canon/context.json
title: "Your ISO 42001 Certificate Is Evidence, Not a Shield"
description: "An ISO 42001 certificate proves you run a management system. It does not grant EU AI Act conformity. This is the gap between the two, and what MX and REGINALD do about it."
author: "Tom Cranstoun"
created: "2026-06-05"
modified: "2026-11-23"
category: "mx-content"
type: "blog-post"
tags: ["eu-ai-act", "iso-42001", "conformity-assessment", "presumption-of-conformity", "harmonised-standards", "ai-governance", "provenance", "reginald", "evidence-vehicle"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/certificate-is-evidence-not-a-shield.md
  servedAt: https://mx.allabout.network/blog/drafts/certificate-is-evidence-not-a-shield.md
  audience: [humans, machines]
  stability: "experimental"
  x-mx-contentState: "draft"
  contextProvides:
    - "Your ISO 42001 Certificate Is Evidence, Not a Shield"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/certificate-is-evidence-not-a-shield.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/certificate-is-evidence-not-a-shield.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Your ISO 42001 Certificate Is Evidence, Not a Shield

**OUTLINE PLAN - not the finished post.** This file is the structure, argument, sources, and build checklist for a long-form piece in the MX blog series. Promote to full prose in a later pass, then flip `x-mx-contentState` to `published` and `status` to `published`.

**Tom Cranstoun** · The Machine Experience Authority · CogNovaMX Ltd

---

## Why this post, why now

The BSI "AI standards application and interactions in assessments" piece, and the wider 2026 standards literature, all circle one distinction that buyers keep collapsing: holding a certificate against a standard isn't the same as being compliant with the law. High-risk obligations under the EU AI Act, conformity assessment among them, apply from 2 December 2027 for stand-alone systems and 2 August 2028 for systems embedded in regulated products, after the AI Omnibus deferral. On 14 October 2026 the first harmonised standard, EN 18286:2026 on quality management, was cited in the Official Journal, and the citation is already being read as more than it is. Businesses are buying ISO/IEC 42001 certification and assuming it closes the regulatory question. It doesn't. This post draws the line cleanly, and shows how MX and REGINALD stay on the right side of it.

The angle is the one CogNovaMX already holds in every other surface: an evidence vehicle, never a compliance grant. The market's own standards bodies are now drawing the same line. The post rides that, it doesn't fight it.

## Thesis (one sentence)

A standards certificate proves you run a system, only an OJEU-cited harmonised standard grants presumption of conformity, and the documentation an assessor must read fills the gap between them: MX makes it machine-readable and REGINALD makes it verifiable.

## Audience

- Primary: the buyer or compliance lead who has been told "get ISO 42001 and you are covered". Mid-market, regulated-adjacent, EU-facing.
- Secondary: the auditor, the notified body, and the machine that walks the evidence chain. Name the machine explicitly as an audience; the metadata behind the post is for it.
- Register: tight by default, neutral English (this publishes to mx-site), first-person, no superlatives, hyphens not em-dashes.

> **Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

(The disclaimer above is mandatory at the first substantive mention of named legislation. Keep it in the final post, placed before the first deep reference to the EU AI Act.)

## Section structure (the argument beats)

1. **The misread.** Open on a scene any compliance lead knows: a certificate framed on the wall, a regulator's letter on the desk, and the quiet assumption that the first answers the second. State the gap plainly. (Mirror the padlock open of "Provenance You Can See" without repeating it.)

2. **Standard versus regulation.** A regulation is the law, it states the duty. A standard is a tool, it describes a way to meet a duty. ISO/IEC 42001 is an AI management-system standard, the discipline of governing AI, not a statement of what any specific law requires. Certifying against it proves you operate the management framework; it says nothing about whether a particular high-risk system meets a specific legal requirement.

3. **The presumption-of-conformity mechanism.** EU AI Act Article 40: a high-risk system conforming to a relevant harmonised standard is presumed to conform to the matching legal requirements. This is the real prize, it flips the burden onto the regulator. But it attaches only to harmonised European standards published and cited in the Official Journal of the EU, shaped through a Commission standardisation request, and with an Annex ZA mapping to the Act's requirements.

4. **Where ISO 42001 stands, and what EN 18286 changed.** ISO/IEC 42001 is an international standard. No Annex ZA, not OJEU-cited, so no presumption of conformity. The first cited standard is **EN 18286:2026**, "Artificial intelligence - Quality management system for EU AI Act regulatory purposes", published in the Official Journal by Commission Implementing Decision (EU) 2026/2274 on 14 October 2026. It's a quality management system standard drafted for the Act, not a European copy of 42001. Its presumption reaches only the requirements its Annex ZA maps, and Article 40 ties that mechanism to the high-risk requirements of Articles 8 to 15. Don't name an article-level scope until the annex has been read. As a quality management standard it shows how a provider runs compliance, not that a given system meets the accuracy, robustness, or safety bar. So a 42001 certificate is still evidence of accountability that an assessor reads, and even EN 18286 is a presumption about the provider's processes, not a shield over the system.

5. **What a conformity assessment inspects (Article 43).** Walk the technical documentation (Article 11 / Annex IV), the logging (Article 12), risk management, data governance, human oversight, accuracy, and robustness. The assessor's job is to trace a requirement to the evidence that satisfies it. This is a documentation exercise. The certificate is one input; the evidence chain is the work.

6. **The honest line, stated outright.** Standards and certificates are evidence, not compliance. Sold as "queryable, verifiable evidence" they're exactly what regulators, auditors, and notified bodies need. Sold as "compliance in a box" they collapse on the first inquiry. This is the CogNovaMX position, said plainly.

7. **Where MX and REGINALD fit (the two pillars).** MX makes the documentation machine-readable: provenance, context, and intended use travelling with the file, so an assessor or an agent reads the evidence in one fetch. REGINALD makes it machine-trustworthy: tamper-evident provenance records that travel with each file, sequence-bound and gap-detectable, plus registry attestation a client verifies for itself. Together they produce the evidence pack a conformity assessment consumes. Point at the provenance records and the regime registry (which tracks harmonised-standard status per entry).

8. **The honest limits.** MX and REGINALD don't grant conformity, stand in for a notified-body assessment, or make a false claim true. They make the documentation the business already owes structured, tamper-evident, and verifiable on request. The legal duty stays with the business.

9. **How to start.** Practical first move: stop treating the certificate as the destination. Make the evidence behind it machine-readable now, sign the records that an assessment will demand, and track which standards are OJEU-cited so you know when real presumption of conformity becomes available. Start with the systems where a wrong answer is costly.

## Proof points to land (must be accurate, cite sources)

- Article 40 grants presumption only via harmonised standards cited in the OJEU.
- ISO/IEC 42001 carries no Annex ZA and isn't OJEU-cited.
- EN 18286:2026 (quality management system, CEN-CENELEC JTC 21) was cited by Commission Implementing Decision (EU) 2026/2274, published and in force 14 October 2026; presumption covers only the requirements its annex maps (scope unread; never state it as Article 17).
- High-risk obligations apply from 2 December 2027 (Annex III) and 2 August 2028 (Annex I) after the AI Omnibus deferral.
- ISO/IEC 42005 (AI system impact assessment) bridges management-level governance and the duties owed for each deployment.

## Sources / further reading

- EU AI Act Article 40 (harmonised standards and presumption of conformity).
- EU AI Act Article 43 (conformity assessment).
- ISO/IEC 42001 (AI management systems).
- ISO/IEC 23894 (AI risk management).
- ISO/IEC 42005 (AI system impact assessment).
- Commission Implementing Decision (EU) 2026/2274 (OJ L 2026/2274, 14.10.2026), citing EN 18286:2026: http://data.europa.eu/eli/dec_impl/2026/2274/oj
- BSI insight: "AI standards application and interactions in assessments" (the trigger piece).
- Cross-references: DLA Piper and ISMS.online on harmonised standards and the presumption mechanism.
- The CogNovaMX regime registry, which records harmonised-standard and OJEU-citation status per standard.

## Metadata and SEO plan (for the final post)

- Keep title under the description-length cap; lead the description with the gap, not the brand.
- JSON-LD: BlogPosting plus the standard mx-site Organization reference; FAQ block answering "Does ISO 42001 make me EU AI Act compliant?" (answer: no, and why).
- Tags as set in frontmatter; canonical to the mx-site blog URL once promoted.
- Internal links: "Provenance You Can See", the readiness-inspector post, the learn pages on what MX is.

## Build checklist (when promoting to full prose)

- [ ] Write the full prose from this skeleton; one idea per sentence; cut hedging.
- [ ] Keep the legal disclaimer at the first substantive mention of the EU AI Act.
- [ ] Neutral English throughout (publishes to mx-site); no em-dashes.
- [ ] Run the six humanizer scanners (PRIORITY-1 SCAN A through F) before publication.
- [ ] Verify every regulatory claim against a current source; dates and OJEU-citation status change.
- [ ] Flip `x-mx-contentState` to `published`, `status` to `published`, bump `version`.
- [ ] Generate the page and confirm the source frontmatter travels with it.
- [ ] Cross-link from the related posts and the blog index.

---

*Tom Cranstoun is the Machine Experience Authority and founder of the MX community. He consults on MX strategy through CogNovaMX Ltd.*
