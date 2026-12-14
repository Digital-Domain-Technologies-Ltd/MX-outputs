---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Tagged PDFs Are MX"
description: "The same structure tree that makes a PDF accessible to screen-reader users makes it understandable to machines. Accessibility law and machine readability converge on the same technical artefact. MX is not just HTML."
author: "Tom Cranstoun"
created: "2026-04-29"
modified: "2026-11-23"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/tagged-pdfs-are-mx.cog.md
  servedAt: https://mx.allabout.network/blog/tagged-pdfs-are-mx.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "The same structure tree that makes a PDF accessible to screen-reader users makes it understandable to machines. Accessibility law and machine readability converge on the same technical artefact. MX is not just HTML."
  x-mx-twinOf: https://mx.allabout.network/blog/tagged-pdfs-are-mx.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/tagged-pdfs-are-mx.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/tagged-pdfs-are-mx.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Tagged PDFs Are MX

## MX is not just HTML

A common shorthand for Machine Experience is "structured HTML for AI agents." That shorthand is convenient and incomplete. The web isn't a single carrier. A modern publisher ships HTML pages, PDF reports, DOCX contracts, MP4 demos, audio interviews, CSV datasets, and ICS calendar feeds. Every one of those carriers either declares the structure a machine needs to act, or leaves it to be reconstructed by inference. MX is the discipline of choosing the first option in every format you publish, not just the one that renders in a browser.

ISO 14289-1 (PDF/UA) is the PDF-specific accessibility standard. The rules themselves mostly point at WCAG: EN 301 549, the European standard prepared to support the European Accessibility Act, applies WCAG-based requirements to downloadable documents, PDFs included, and the US Section 508 standards apply WCAG 2.0 Level AA to electronic documents. A tagged, PDF/UA-structured file is a common way to meet those requirements in a PDF. The European Accessibility Act (Directive (EU) 2019/882, in force across the EU since 28 June 2025) is the most precisely codified digital instrument, its scope covers PDFs, e-books, ATMs, ticket machines, and banking apps. Equivalent obligations flow from Section 508 of the US Rehabilitation Act (agencies of the federal government and recipients of its funding), the UK Public Sector Bodies Accessibility Regulations 2018, and disability discrimination legislation in Australia and Canada. Through different legal mechanisms, they ask the same things of a PDF: a structure tree, marked content, declared reading order, language tags, and metadata. The laws speak the language of disability inclusion. What they produce, by happy convergence, is the artefact a machine reader needs.

**Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

## What a tagged PDF actually is

Open a PDF in a viewer that shows the document tree. An untagged PDF is a sequence of positioned glyphs and pictures. The viewer can render it because rendering only requires geometry: this character at this point, that picture at that rectangle. Nothing in an untagged PDF declares that a particular glyph cluster is a heading, or that one block of text is a paragraph and another is a caption. Nothing says that this row of cells belongs to that table, or that the reading order runs down the left column before the right rather than line by line straight across.

A tagged PDF holds an additional structure inside the file: a tree of `<Document>`, `<Sect>`, `<P>`, `<H1>` through `<H6>`, `<L>` for lists, `<LI>` for items, `<Table>` with proper `<TR>`, `<TH>`, `<TD>` nesting, `<Figure>` with alternative text, `<Caption>` bound to the figure or table it describes. The /MarkInfo dictionary declares that the content is marked. The XMP packet can name the conformance level through `pdfuaid:part`, and that declaration is honest only when a PDF/UA validator passes the document. Every glyph in the visible page belongs to a node in this tree. The visible page is unchanged. The structure is added alongside.

## Human accessibility equals machine readability

A screen-reader user navigating a tagged PDF jumps between headings, lists, and tables using the structure tree. The viewer reads the marked content in declared reading order. The user hears "level two heading: Methods" rather than a slurred run of letters across a column boundary.

An AI agent ingesting the same tagged PDF reads exactly the same tree. It locates sections by heading level. It walks tables row by row knowing which cell is a header and which is data. It pairs figures with their captions. It honors the declared reading order rather than guessing across multi-column layouts. What the screen reader does for the human, the agent does for the machine: one piece of cognitive work, performed against the same metadata and producing the same correct answer.

The convergence follows from treating "what does this content mean" as a separate question from "how does it render." Once you separate the two, one answer about meaning serves every consumer that needs it: people who can't see the rendering, people on small screens, people in noisy environments, agents reading the document programmatically, search engines indexing the content, downstream pipelines extracting facts. Render is for one audience; meaning is for everyone.

## The cost of an untagged PDF

An agent confronted with an untagged PDF has two options. It can fall back to optical-character-recognition style reconstruction: rasterise the page, run vision, segment into regions, classify each region as heading or paragraph or caption, group regions into a logical reading order, attempt to recover table rows and columns. This is expensive in compute, brittle on multi-column layouts, and frequently wrong. Or it can extract the raw text stream and treat the document as flat prose, losing every structural signal.

Both fallbacks introduce errors. Heading levels are guessed, often inverted. Tables collapse into ribbon text where adjacent cells run together. Captions detach from their figures. Footnotes interleave with body text. Reading order leaks across columns and breaks sentences in half. The agent, having reconstructed something approximating the document, then tries to answer questions against that reconstruction. The errors compound: a wrong heading level produces a wrong section boundary which produces a wrong scope for a query which produces a wrong answer.

The user reading the agent's answer can't see the reconstruction step. They see a confident statement that may or may not reflect the source. When the agent has visibly hallucinated, the failure is at least visible. When the agent has confidently misread an untagged PDF, the failure looks identical to a correct reading until the user goes back to the source and checks. Many users don't check.

## Inference, hallucination, and energy

Reconstruction has three costs and they all compound across an industry of trillions of agent reads per year.

The first is inference cost. Vision-based document reconstruction runs full frame analysis over every page; tagged ingestion is a structured tree walk. The compute differential is one to two orders of magnitude depending on document complexity. Multiply by every agent reading every PDF on every site. Tagged carriers are a measurable energy reduction at industry scale.

The second is hallucination rate. An agent that has misread a table will quote made-up numbers from it. An agent that has interleaved footnotes with the main text will attribute body claims to footnote authors and vice versa. An agent that has lost the reading order will summarize the right-hand column when asked about the left. Tagging removes the reconstruction step that introduces these errors. Hallucination isn't eliminated, but its structural class is.

The third is downstream cost. A misread answer becomes a citation in a research summary, a clause in a generated contract, a row in a generated dataset. The error propagates outward through the chain of agents that read the first agent's output. Catching it where the structure was first lost, rather than where the propagated error finally surfaces, is the only economically defensible place to fix it.

Accessibility compliance, viewed through this lens, is a compute, accuracy, and energy investment that pays back across every machine read of the document for the rest of its life, rather than a tax. Disability inclusion justifies the work; machine reading multiplies the return, whatever the jurisdiction.

## Every carrier beyond PDF needs a structure tree

The PDF case generalises. Every non-HTML carrier faces a similar structure decision and has a matching standard.

DOCX carries its structure in the OOXML schema: paragraphs marked with style names, headings with outline levels, tables with row and cell roles. Word writes this by default; export pipelines often strip it. The mitigation is to publish DOCX with styles preserved rather than flattened to direct formatting.

EPUB inherits HTML semantics inside a spine of XHTML files plus a navigation document declaring the reading order. EPUB Accessibility 1.1 (the W3C-recommended specification) demands the same heading hierarchy, alternative text, and declared language that HTML accessibility demands. A non-conforming EPUB looks fine in a reader and reads as flat prose to an agent.

Audio and video carriers need transcripts and captions, and increasingly need WebVTT cues with declared roles for speakers, sounds, and chapter boundaries. The transcript is the structural carrier. An agent asked "what was said about X around minute thirty" can't answer from the recording alone unless it has been transcribed and the transcript is reachable.

CSV datasets need column-name headers and a published schema. CSVW, a W3C recommendation, lets a CSV declare its column types, units, primary keys, and relationships in a JSON-LD descriptor. An agent ingesting an untyped CSV guesses column meanings. An agent ingesting a CSVW-described CSV reads the schema and acts correctly.

The pattern is the same across every format. Render is for one audience. Meaning is a separate layer that has to be added deliberately, in the format's native idiom, every time. MX is the discipline that says the meaning layer is mandatory in every carrier you publish, not optional in some and default in others.

## What publishers should do

The first action is to audit every published PDF on the site for tagging. Open each one in a tool that can show the structure tree, or run an automated check against the PDF/UA conformance criteria. Any document that isn't tagged needs to be regenerated from its source through a pipeline that produces a tagged output. For pandoc users, headless Chrome with `--export-tagged-pdf` reads HTML and emits a tagged PDF whose structure comes from the HTML accessibility tree. Investments in HTML semantic correctness flow directly into the PDF output.

The second action is to validate before declaring. Tagging alone doesn't make a PDF conformant. The `pdfuaid:part` XMP property tells every validator and assistive-technology vendor to check the document against ISO 14289, so it belongs only where that standard is met. Run a validator such as veraPDF on the finished output and write the property only on a pass. A document that fails keeps its tags and goes without the claim until the faults are fixed.

The third action is to extend the discipline beyond PDF. Audit DOCX exports for preserved styles. Audit EPUB packages for navigation documents. Audit video pages for transcripts and captions. Audit CSV downloads for headers and a schema descriptor. Make the meaning layer a publishing requirement, not a publishing afterthought.

The fourth action is to put the audit in front of the publish step rather than after it. A pre-deploy gate that fails the build when an untagged PDF would ship costs a few seconds of CI time and prevents the document from reaching the public corpus where every machine read of it would compound the original omission.

## CogNovaMX follows the standard

This isn't advice given from a distance. CogNovaMX, trading name of Digital Domain Technologies Ltd, publishes its own books, white papers, and audit reports as tagged PDFs and holds them to the ISO 14289-1 (PDF/UA) check. Every public PDF on [mx.allabout.network](https://mx.allabout.network/) has a structure tree and marked content. At render, veraPDF validates the finished document, and the PDF/UA-1 identification (`pdfuaid:part=1`) goes into the metadata packet only on a pass. A failing file gets no identification, and a gate refuses any tracked PDF holding one it hasn't earned. The publishing pipeline runs an automated tagging gate before deploy, so an untagged PDF can't be published by accident.

The ISO 14289-1 (PDF/UA) check is the bar we hold ourselves to before we recommend it to clients. Where one of our files doesn't pass yet, it says so by going without the identification. The same audit suite that we sell to customers we run on our own site, every release, on every PDF we ship.

## Provenance, lifecycle, and agent affordances in the metadata

The ISO 14289-1 conformance claim and the structure tree are the core of PDF accessibility. The XMP packet that records the conformance claim has room for considerably more, and an agent that has just opened a PDF is asking more questions than "is this tagged".

The questions sort into four groups.

**Identity and provenance.** Where did this PDF come from, and is the version I have the current one? A canonical URL declared in the XMP tells an agent receiving the artefact via email or Slack where the official copy lives. A source repository and commit SHA tell it which precise build produced the document. Supersedes and superseded-by links carry the version chain so an agent reading a year-old contract can follow the pointer to its replacement before quoting from it. Cryptographic signing, the work the <a href="https://reginald.allabout.network/" rel="noopener">REGINALD</a> project does, closes the spoofing problem on top. An agent reading a provenance-attested PDF hallucinates less, it has verified origin and version to cite rather than inferences to make. As the EU AI Act and digital-records legislation converge on the same requirement, that companies and public bodies demonstrate the provenance of content AI acted on, REGINALD's attestation provides that answer at any point in the document's life. MX makes the PDF machine-readable. REGINALD makes it machine-trustworthy.

**Recency and lifecycle.** Is this still the truth? An expiry date marks content that stops being valid on a known day: pricing PDFs, SLAs, compliance reports, time-bound regulatory text. A review-by date is softer; it says the document is scheduled for editorial review, not retirement. A correction-SLA tells the consumer how fast errors will be fixed when found. An agent indexing a corpus can prune stale content from its working set with one comparison rather than a full read.

**Action affordances.** What may I do with this, and what should I do next? A machine-readable license URI lets an agent decide reuse without parsing prose. Reuse-terms expand on the license to cover edge cases its text doesn't address: training-data inclusion, summarization, derivative work. Agent-instructions gives AI consumers an explicit message ("cite as X", "summarize but link back", "do not reproduce verbatim"). Related-docs gives the agent a curated reading list to fetch for context. For documents describing a service or dataset, an API or data endpoint sends the agent to the operational entry point rather than leaving it to re-derive the URL from prose.

**Semantics and structure.** What's this about, in machine-resolvable terms? A summary is a one- or two-sentence abstract that lets an agent decide if the artefact is relevant before reading the body. Topic identifiers, given as Wikidata QIDs or Schema.org Concept URLs, lift "tags" from free text to a stable, queryable taxonomy. Named-entity identifiers (Wikidata for people and institutions, ORCID for authors, domain names for the bodies that own them) let a corpus indexer build an entity graph from metadata alone, without entity extraction. A speakable summary is the voice-friendly version, suitable for an assistant to read aloud when the user asks what the document covers. Conforms-to lists the standards the document declares conformance to (PDF/UA-1, WCAG 2.1, MX Core Level 3) so the agent can read one field and know which contracts the artefact claims.

And a fifth group, often overlooked: **negative space**. What should an agent *not* do with this artefact? A training-data policy is the embedded equivalent of the robots.txt training-corpus directive. Unlike the directive, it survives copying and syndication. A no-LLM-reprocess flag asks consumers to quote rather than rewrite, the right setting for legal text and official records. A do-not-index flag is the embedded analog of robots.txt noindex, useful for documents that are technically reachable but shouldn't appear in public search.

None of these need to be invented. Most have analogues in Dublin Core, Schema.org, and the IETF metadata vocabularies. The contribution MX makes is consolidating them into one namespace that agents read once and rendering them in the carrier-native idiom every time the document is emitted, so they survive the copying and reformatting that normally strips them away. The XMP packet of a tagged PDF is one rendering. Page-level `<meta name="mx:...">` tags are another. JSON-LD on the canonical URL is a third. Each rendering repeats the same governance signals; together they make the document legible to the next agent that has to act on it.

## Conclusion

MX has been described, fairly, as the practice of treating machines as a first-class audience for structured HTML. The description is correct as far as it goes. It's also narrower in scope than the practice itself.

The web has always been a multi-carrier medium. People download contracts as PDFs, datasets as CSVs, podcasts as MP3s, slide decks as DOCX, code as Markdown. Each carrier has its own native structure idiom. Each idiom either declares meaning or hides it. Where the meaning is declared, machines do less work, hallucinate less often, and consume less energy. Where it's hidden, every read pays the cost again.

Accessibility legislation across major markets, by mandating structure for human-disability reasons, has set up a regulatory tailwind that matches the machine readability case exactly. Wherever the legal obligation originates, the EU's EAA, Section 508 in the United States, the UK's Equality Act, equivalent laws in Australia and Canada, the law and the machine experience ask for the same compliance. The effort that satisfies the human auditor also satisfies the agent that reads the document later.

Treat every carrier as MX. Publish the structure that the standard for that carrier mandates. The compounding return on a few seconds of pipeline time at publish accrues across every machine read for the rest of the document's life.
