---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "€15 Million. Does Your CMS Know What It Published?"
description: "EU AI Act Article 50 transparency obligations are now in force. Most enterprise CMS platforms struggle to prove where content came from. See how REGINALD helps."
author: "Tom Cranstoun"
created: "2026-06-15"
modified: 2026-12-24
type: "blog-post"
tags: ["eu-ai-act", "article-50", "reginald", "provenance", "compliance", "cms", "c2pa"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/2-august-2026-article-50-reginald.cog.md
  servedAt: https://mx.allabout.network/blog/2-august-2026-article-50-reginald.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "EU AI Act Article 50 enforcement starts 2 August 2026 for new AI systems (2 December 2026 for pre-existing systems). Machine-readable provenance required. REGINALD (Ed25519 signatures, C2PA-compatible) is the natural compliance infrastructure. Code of Practice published June 2026 points toward C2PA-style signed metadata."
  x-mx-twinOf: https://mx.allabout.network/blog/2-august-2026-article-50-reginald.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/2-august-2026-article-50-reginald.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/2-august-2026-article-50-reginald.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# 2 August 2026. €15 Million. Does Your CMS Know What It Published?

Under the EU AI Act's Article 50, transparency obligations are enforceable law. The fines are real: up to €15 million, or 3% of your global annual turnover, whichever hurts more.

> **Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 200"><title>From Article 50 to machine-readable proof of origin</title><defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#1a3a5c"/></marker></defs><rect x="20" y="60" width="160" height="80" rx="8" fill="#e8edf2" stroke="#1a3a5c" stroke-width="2"/><text x="100" y="95" text-anchor="middle" font-size="15" font-weight="bold" fill="#0a1628">AI Act Article 50</text><text x="100" y="118" text-anchor="middle" font-size="13" fill="#0a1628">Enforceable law</text><rect x="230" y="60" width="160" height="80" rx="8" fill="#e8edf2" stroke="#1a3a5c" stroke-width="2"/><text x="310" y="95" text-anchor="middle" font-size="15" font-weight="bold" fill="#0a1628">Code of Practice</text><text x="310" y="118" text-anchor="middle" font-size="13" fill="#0a1628">Published June 2026</text><rect x="440" y="60" width="160" height="80" rx="8" fill="#e8edf2" stroke="#1a3a5c" stroke-width="2"/><text x="520" y="95" text-anchor="middle" font-size="15" font-weight="bold" fill="#0a1628">C2PA standard</text><text x="520" y="118" text-anchor="middle" font-size="13" fill="#0a1628">Signed metadata</text><rect x="650" y="60" width="130" height="80" rx="8" fill="#e8edf2" stroke="#1a3a5c" stroke-width="2"/><text x="715" y="95" text-anchor="middle" font-size="15" font-weight="bold" fill="#0a1628">Proof of origin</text><text x="715" y="118" text-anchor="middle" font-size="13" fill="#0a1628">Machine-readable</text><line x1="180" y1="100" x2="228" y2="100" stroke="#1a3a5c" stroke-width="2" marker-end="url(#arr)"/><line x1="390" y1="100" x2="438" y2="100" stroke="#1a3a5c" stroke-width="2" marker-end="url(#arr)"/><line x1="600" y1="100" x2="648" y2="100" stroke="#1a3a5c" stroke-width="2" marker-end="url(#arr)"/></svg>

Here is what the regulation requires: if your system generates, assists, or significantly shapes content intended for the public, it must carry **machine-readable proof of its origin**. Not a disclaimer in small print. Not a policy page. Machine-readable. Detectable by other systems. Verifiable.

For most enterprise CMS platforms, that requirement lands somewhere between "difficult" and "architecturally impossible." Not because the content teams are careless. Because the systems underneath them were never designed to track the origin of a sentence.

---

**The provenance problem is a structural one.**

Modern content pipelines are multi-handed. A product description might start as a brief drafted by a human, refined by an LLM, reviewed by an editor, localised by an AI translation service, and published through a headless CMS into five markets simultaneously. Ask that system which parts are "AI-generated" and it'll look at you blankly.

Article 50 doesn't care about the complexity of your pipeline. It cares about the output. If an AI was materially involved, the content must be marked. Machine-readably. At publication. Not retrospectively.

---

**What machine-readable provenance actually looks like.**

The European Commission's [Code of Practice on Transparency of AI-Generated Content](https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content), published in June 2026, points toward technical standards like C2PA (Coalition for Content Provenance and Authenticity) as the implementation mechanism. C2PA works by attaching signed, verifiable metadata to content at the point of creation or modification: a chain of custody that survives republication, aggregation, and AI scraping.

This is precisely the problem REGINALD was designed to solve.

REGINALD (the Registry for Genuine Information, Notarised Authentication, and Legitimate Documentation) issues an Ed25519-signed attestation for each COG submitted to it. The attestation binds a digest of the submitted content to the registry's signing key, published as a DID document any verifier can resolve, and records when the registry received it. A verifier re-hashes the content, resolves the key, and checks the signature without asking the registry to vouch for the answer. What the attestation dates is the submission. When a document was written, revised, or AI-assisted is the publisher's own claim, carried inside the content and covered by the digest rather than observed by the registry.

For a CMS publisher, this means each submitted document has a dated, signed record a third party can check against the bytes. Origin, revision history, reviewers, and any AI involvement travel in the document's own metadata, which the publisher hosts and the attestation covers by digest, so the evidence stays with the file rather than in a database somebody else controls. Submitting is the publisher's act, and that's the honest limit: the registry holds what it was sent, and a document nobody submits leaves no record of its own absence.

---

**The compliance question is really a content infrastructure question.**

"Are we compliant with Article 50?" is the wrong question. The right question is: does our content infrastructure know what it published, who created it, and how it came to exist?

If your documents carry their own provenance, Article 50 compliance is a byproduct, not a project. If they don't, the August deadline arrives with no plan from most legacy CMS vendors to meet it.

The companies that will navigate this cleanly are the ones that treated document provenance as infrastructure from the start: not a legal feature bolted on before a deadline, but a structural property of every file they publish.

MX was built for exactly that job. The deadline just made it urgent for everyone else.

---

**A note on scope.** The 2 August deadline applies in full to any system placed on the market from that date. For generative systems already on the market before it, the AI Omnibus gives providers a transitional period, to 2 December 2026, to implement the Article 50(2) machine-readable marking. That extension is narrower than it sounds: it covers the provider's marking duty and nothing else. The deployer duties aren't extended - labelling deepfakes, labelling AI-generated text on matters of public interest, and disclosing a chatbot's nature all apply from 2 August 2026, however long the underlying model has been deployed. If your CMS is publishing AI-generated text on matters of public interest from August 3 onwards, the labelling duty applies regardless of when you deployed the model.

---

If you're a CMS vendor, a digital agency, or a publisher with AI-generated content in your stack and no provenance layer beneath it, [I'm happy to talk](https://mx.allabout.network/about/contact.html).

---

*Tom Cranstoun leads Digital Domain Technologies Ltd, trading as CogNovaMX, and founded the Machine Experience (MX) practice. MX: The Handbook is available now. MX: The Protocols is expected in January 2027, as a PDF.*
