---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "A Standard That Knows What It Isn't"
description: "A preview of Chapter 21 of MX: The Protocols, why the MX standard stays small, defers to DCAT, Schema.org, EXIF, and IETF, and why that restraint is the architecture, not a limitation."
author: "Tom Cranstoun"
created: "2026-04-19"
modified: 2026-12-24
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/a-standard-that-knows-what-it-isnt.cog.md
  servedAt: https://mx.allabout.network/blog/a-standard-that-knows-what-it-isnt.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "A preview of Chapter 21 of MX: The Protocols, why the MX standard stays small, defers to DCAT, Schema.org, EXIF, and IETF, and why that restraint is the architecture, not a limitation."
  x-mx-twinOf: https://mx.allabout.network/blog/a-standard-that-knows-what-it-isnt.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/a-standard-that-knows-what-it-isnt.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/a-standard-that-knows-what-it-isnt.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# A Standard That Knows What It Isn't

Most metadata standards tell you what they cover. They publish a vocabulary, define every field, claim a scope, and ask implementers to adopt the whole surface. MX is different. MX is an open standard for Machine Experience, and what it's careful about above all is what it doesn't define.

This post previews Chapter 21 of *MX: The Protocols*, which publishes in January 2027. The chapter names the field dictionary and the standards that govern it. This preview gives you the architecture in five minutes: why MX is small, what it defers to, how it extends, and where the governance lives.

## The problem the architecture solves

A machine-readable metadata standard has a failure mode. It grows to describe everything, collides with existing standards, and forces implementers to choose. Does this dataset use MX database vocabulary or DCAT? Does this image use MX media fields or [Schema.org](https://schema.org)? Does this API use MX code fields or OpenAPI? Every collision is a fork. Every fork splits the community.

MX refuses the collision. The principle is stated in Appendix M of The Protocols: **reuse existing standards, don't duplicate them**. When [Schema.org](https://schema.org) defines `ImageObject` with `width`, `height`, `encodingFormat`, and `creator`, MX doesn't publish its own image vocabulary. When DCAT v3 defines `Dataset`, `Distribution`, and `accessURL`, MX doesn't invent a database profile. When IETF defines the RFC format for standards-document authoring, MX uses it for standards proposals instead of building its own.

MX is what's left after you subtract what the established standards already cover. What's left turns out to be a small, coherent vocabulary about governance: identity, provenance, machine-readable instructions, conformance, the rules for extending MX without polluting it. That's the scope of the four proposed standards that went into public review in April 2026.

## The four proposed standards

The Gathering, the independent, community-governed body behind MX, currently has four proposed standards awaiting community ratification via Stream. None is final. All are stable enough to build against, and all will evolve through public review.

MXS-01 Core Metadata (proposed): the identity vocabulary every MX-aware document carries. Title, author, created, modified, version, description, tags, audience, status, license, maintainer. Plus the two-zone frontmatter model that keeps Zone 1 for document identity and Zone 2 (the `mx:` block) for operational metadata. Three conformance levels: Level 1 is the baseline every MX document must satisfy; Level 2 adds complete metadata; Level 3 adds AI-specific fields.

MXS-02 Extensions (proposed): the namespace policy. Standard fields carry no prefix and belong to The Gathering. Vendor public extensions use `x-vendor-` (for CogNovaMX, `x-mx-`). Vendor private extensions add a `-p-` marker (for CogNovaMX, `x-mx-p-`). The prefix is the policy: every reader of a cog can tell at a glance whether a field belongs to the core, to a named vendor, or to a vendor's operational private layer. The convention follows HTTP custom-header practice.

MXS-03 Provenance (proposed): attribution, trust, maintenance, and decision-record references. The fields that establish who created content, how it was derived, who maintains it, and what governance decisions shaped it. This is the layer that turns a cog from text that claims to be a guide into one with a traceable origin and a nominated maintainer. The declared fields in MXS-03 are verified at scale by <a href="https://reginald.allabout.network/" rel="noopener">REGINALD</a>, the public registry where cogs are signed and registered so any agent can confirm provenance is genuine, not just claimed. MX makes content machine-readable. REGINALD makes it machine-trustworthy.

MXS-04 Carrier Formats (proposed): code. Source files in JavaScript, TypeScript, Python, Go, shell, and CSS carry metadata through their native mechanisms (JSDoc, CSS comments, and SQL or script header blocks). MXS-04 specifies the field vocabulary for those carriers: function-level and inline code annotations, plus API surface and test metadata. Databases and media are explicitly not in scope.

That's the entire active family. Two earlier drafts were deferred. An AI/Agent Policy draft was shelved because adjacent efforts at W3C, NIST, and IEEE are still converging, and standardizing an MX-specific AI vocabulary now would risk forking. A Profile-Specific Metadata draft was withdrawn after the canon split because the profiles it was going to cover had either moved to MXS-04 or to external standards.

## The three-file canon

The proposed standards have a machine-readable form. Three sibling YAML files hold it, published at stable URLs so any implementer can fetch them directly.

[`fields-data.yaml`](https://mx.allabout.network/canon/fields-data.yaml) is the core, 62 fields, each with a definitive one-sentence description. Identity, classification, relationships, lifecycle, folder metadata, Dublin Core and [Schema.org](https://schema.org) pass-through fields, and the genuineness family (`proofOfAuthorship`, `integritySignature`, `provenancePedigree`) that anchors the trust lens. This is what MXS-01 specifies.

[`fields-data-carriers.yaml`](https://mx.allabout.network/canon/fields-data-carriers.yaml) is the carriers companion, 2 fields. Code-specific provenance only: `sourceRepo` and `derivedFromCommit`. What the code does (signatures, APIs, tests, type systems, inline annotations) is out of MX scope and defers to each language's own documentation convention (JSDoc, Python docstrings, Doxygen, rustdoc, godoc). This is what MXS-04 v1.1-proposed specifies.

[`cognovamx-fields.yaml`](https://mx.allabout.network/canon/cognovamx-fields.yaml) is a vendor extension example pack, 206 fields carrying CogNovaMX-specific workflow vocabulary, each with a definitive description. It isn't part of MX proper. Other vendors author parallel files under the same three-tier pattern using their own `x-vendor-` prefix.

Tooling loads all three and merges them into a unified view. A document using a standard field has no record of its source file. That's the point.

## What MX defers to

This is the table that defines the architecture. When the content on the left needs a vocabulary, MX points at the external standard on the right and doesn't duplicate.

| Content type | Defer to |
|----|----|
| Images, video, audio, creative works | [Schema.org](https://schema.org) (`ImageObject`, `VideoObject`, `AudioObject`, `CreativeWork`, `license`) |
| Embedded media metadata | EXIF, IPTC, XMP, ID3 |
| Datasets and data catalogs | DCAT v3 |
| Tabular schemas (CSV, database columns, keys) | CSVW |
| Generic resource identity (dates, rights, formats, language) | Dublin Core |
| API surface specification | OpenAPI |
| Accessibility | WCAG 2.1, ARIA |
| Standards-document authoring | IETF RFC format |
| Package manifests | `package.json`, `pyproject.toml`, equivalents |

A cog describing a dataset declares its MX identity fields (title, author, created) and then includes a DCAT or CSVW block with the dataset-specific vocabulary. The MX identity comes from MXS-01. The dataset vocabulary comes from DCAT or CSVW. There's no conflict because there's no overlap.

This is why the IETF RFC format is in the table. The Stream platform The Gathering uses for its own standards drafts adopts RFC frontmatter (`title`, `abbrev`, `docname`, `normative`, `informative`) and RFC body structure (`--- abstract`, `--- middle`, `--- back`). That choice is the same principle applied consistently rather than a contradiction of MX's own metadata standard. Standards-document authoring is the IETF's domain, and MX defers there too.

## Why this matters

The discipline looks austere; a standard this small feels suspiciously incomplete until you read it as a deliberate scoping decision rather than an oversight.

Three things follow from the scoping.

Compatibility with other tools follows directly. A cog that carries [Schema.org](https://schema.org) for its media, DCAT for its datasets, and OpenAPI for its API surface is simultaneously a valid MX document, a valid [Schema.org](https://schema.org) document, a valid DCAT document, and a valid OpenAPI document. No translation layer is needed. No converter has to run. The existing tool chains for each external standard work directly on MX content.

Extensibility is explicit. When a vendor needs fields MX doesn't define, MXS-02 provides the mechanism. The `x-vendor-` prefix is a visible, auditable marker. A cog reader meeting an unfamiliar prefixed field knows at once that a vendor added it and that it makes no claim on the core vocabulary. The namespace is the honest declaration: *this is my extension, not The Gathering's standard, read at your discretion*.

The small core stays manageable. The community can read it. Conformance is achievable. Review cycles are bounded. The Gathering's governance model, open participation, consensus ratification, no membership, only works when the specification is small enough that the community can hold it in its collective head.

## Where to look it up

Four public artefacts carry the material. Each has a distinct job and a different shape, and together they let a reader pick up MX in whichever form suits them.

The source drafts: [github.com/ddttom/mx-shared-gathering, at the archive tag](https://github.com/ddttom/mx-shared-gathering/tree/pre-first-proposal-archive). This was the reading copy: the `.cog.md` files that carried MXS-01 to 04 in their authored form, YAML frontmatter included, which Appendix U cites. They were withdrawn from the repository's main branch on 2026-11-30 and are kept unchanged at the `pre-first-proposal-archive` tag, so you can still read them end-to-end there, and a citation to a specific clause still resolves. Each new proposal is published from a repository of its own, made from [the TG-Community template](https://github.com/TG-Community/stream-draft-template), and editorial issues are raised there. The first is [draft-cranstoun-mx-cms-provenance](https://github.com/ddttom/draft-cranstoun-mx-cms-provenance).

The machine-readable canon: `/canon/`. Three YAML files that are the actual source of truth behind the four drafts. `fields-data.yaml` holds the core vocabulary (MXS-01 + MXS-02 + MXS-03). `fields-data-carriers.yaml` holds the code-carrier vocabulary (MXS-04). `cognovamx-fields.yaml` is the CogNovaMX vendor extension example pack, not part of MX proper, but useful as a reference for other vendors authoring their own `x-vendor-` files. Tooling that validates MX documents should fetch from here. When the YAML and the prose disagree, the YAML is authoritative by definition; a drift checker confirms the two match.

The Stream RFC drafts: one repo per standard under [TG-Community](https://github.com/TG-Community): `draft-cranstoun-mx-core-metadata`, `draft-cranstoun-mx-extensions`, `draft-cranstoun-mx-provenance` and `draft-cranstoun-mx-carrier-formats`. Same content as the source drafts, converted into IETF RFC format for Stream's review process, the frontmatter keys (`title`, `abbrev`, `docname`, `normative`, `informative`) and body delimiters (`--- abstract`, `--- middle`, `--- back`) that Stream expects. These are the versions The Gathering reviews and ratifies through [stream.tg.community](https://stream.tg.community). They carry the formal RFC 2119 language ("MUST", "SHOULD", "MAY") on which the conformance levels depend.

The book: Appendix M of *MX: The Protocols* is the prose reference for every field the drafts cite: definitions, types, validation values, profile membership, usage examples, cross-references. Sections 22 through 27 cover the field dictionary, folder metadata, the book-manuscript template, the carrier format map and its HTML writing guide, and the canon-layout explanation with the external-standards deferral table. Appendix U is the short architecture companion to Chapter 21, the same "defer to existing standards" argument this blog previews, in a form the book can link to from any chapter that needs it.

Four artefacts, one set of drafts. Source for reading, YAML for tooling, RFC for formal review, book for reference prose. Pick whichever entry point fits the job; they all lead to the same specification.

## Chapter 21 goes further

This preview hits the architecture and the rationale. Chapter 21 of *MX: The Protocols* goes further. It traces the full three-pass reading model a machine uses to comprehend a cog, walks through the economics of shared vocabulary, and covers author-facing guidance (what to include at each conformance level). It also explains how participation through The Gathering's Stream process works. The chapter reads as reference material, the authoritative place to send a reader who has understood the cog format from Chapter 20 and now needs to know what governs it.

The book is expected in January 2027, as a PDF. The standards described in Chapter 21 will, by then, have been through several weeks of Stream review. Where a field has changed, the chapter will track it. Where a standard has been ratified, it'll say so.

If you're building content for machine consumption, Chapter 21 describes the architecture behind your work. You don't need to wait for the book. The archived drafts are fixed at their tag. The deferrals are real. The extensibility mechanism is published. The standard stays small because the discipline is tight.

And because The Gathering's process is open and requires no membership, if you have a view on how MX should evolve, Stream is how you contribute. The cog format you use in a year will reflect whoever engages between now and then, including, potentially, you.

------------------------------------------------------------------------

*MX: The Protocols publishes in January 2027. Chapter 21 is "The Fields and the Standards." Source drafts, archived: [github.com/ddttom/mx-shared-gathering at pre-first-proposal-archive](https://github.com/ddttom/mx-shared-gathering/tree/pre-first-proposal-archive). Machine-readable canon: `/canon/`. Stream RFC drafts: [github.com/TG-Community](https://github.com/TG-Community) (the four `draft-cranstoun-mx-*` repos). Review: [tg.community](https://tg.community) · [Stream](https://stream.tg.community). Book reference: Appendix M and Appendix U of *The Protocols*.*
