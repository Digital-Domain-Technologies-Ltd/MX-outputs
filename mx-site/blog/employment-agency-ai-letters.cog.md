---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "The Letter the Law Says You Have to Send"
description: "Employment agencies in New York must notify candidates when an automated tool influenced a hiring decision. Most of those letters are inaccessible PDFs with no provenance record. MX closes both gaps in one artefact."
author: "Tom Cranstoun"
created: "2026-06-17"
modified: "2026-11-23"
type: "blog-post"
tags: ["employment", "nyc-ll144", "ada", "hic", "ai-decisions", "pdf-accessibility", "provenance", "regulated-industries"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/employment-agency-ai-letters.cog.md
  servedAt: https://mx.allabout.network/blog/employment-agency-ai-letters.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  refersTo:
    - https://mx.allabout.network/blog/tagged-pdfs-are-mx.html
    - https://mx.allabout.network/blog/who-answers-when-the-machine-decides.html
  contextProvides:
    - "Employment agency AI letter use case: NYC Local Law 144, ADA-accessible PDFs, HIC provenance in one artefact"
  x-mx-twinOf: https://mx.allabout.network/blog/employment-agency-ai-letters.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/employment-agency-ai-letters.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/employment-agency-ai-letters.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

Somewhere in New York City right now, a candidate is waiting to hear back from an employer that used an automated tool to screen applications. Under NYC Local Law 144, that employer had to conduct a bias audit of the tool before using it and give candidates notice that it was used. They also have to tell candidates how to request an alternative selection process.

> **Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

Most employers aren't doing any of this correctly. And the ones trying are producing a letter that is, in almost every case, three different problems at once.

## What the letter has to do

It has to tell the candidate an automated tool was involved. It has to name the person or team accountable for that decision. It has to be accessible - an untagged PDF shuts out a screen reader user. And it has to be something the employer can show to a regulator if asked: a record with a date, a policy reference, and a verifiable provenance chain.

That's a lot to ask of a letter that most HR teams are still producing as a Word document converted to PDF and emailed as an attachment.

## Three problems in one document

**The accessibility problem.** Most PDFs produced by HR teams aren't tagged. An untagged PDF is a flat image to a screen reader - it reads as a series of characters with no structure, no reading order, and no logical navigation. A screen reader user can't tell the subject line from the body. They can't jump to the action the letter requires. They can't determine which paragraph they're in. The ADA requires electronic communications to be accessible; an untagged PDF fails that test before anyone opens it.

**The provenance problem.** The letter says a decision was made, but it doesn't say how, by whom, under which policy version, or what the human who signed it off reviewed before it was sent. If the candidate contests the decision under LL144, the employer needs to reconstruct that trail. If a regulator asks, they need to produce it. Most employers can't. The record was in someone's head, or in a system log nobody thought to export, or in a model's inference path that was never captured.

**The Human-in-Command problem.** Automated employment tools don't make decisions. People do, using outputs from tools. The law knows this - LL144 doesn't regulate the tool's decision; it regulates the employer's use of it. But most letters read as if the machine decided and the human signed off. That framing is legally and practically wrong, and it's the framing that makes regulators nervous. What the letter needs to show is that a named person reviewed the tool's output, held authority over the outcome, and directed the action. That's Human-in-Command: the machine operated inside a declared boundary, the human held authority over it, and the record proves it.

## One PDF, all three

A properly built employment letter is a tagged PDF with an MX provenance structure embedded in it. The structure tree makes it navigable to a screen reader - heading, body, action paragraph, contact, all in the right order. The MX metadata records the AI provenance: which model or tool contributed, what the input was, the policy version governing the decision, the timestamp, and the name of the person accountable. The Human-in-Command declaration goes in the same record: this decision was made by a human, the tool's output was reviewed, the scope of the tool's authority was declared, and the artefact you're holding is the proof.

The candidate receives a letter. Their screen reader navigates it correctly. If they request an explanation, the employer can open the PDF's own metadata and walk the full chain in five minutes. If a regulator asks for the record, the employer produces the same PDF. Everything needed to answer every question the law puts to the employer is in the file, and it goes wherever the PDF goes.

That isn't a compliance workaround. It's what the law was designed to produce - a record the candidate can read and the regulator can verify, in one step, without the employer having to reconstruct anything.

## Why this matters beyond employment

Employment is the use case the law reached first because the harms are visible and the victims can complain. The same pattern - an AI-assisted decision, an accessible document, a human-accountable record - is coming for lending, insurance, healthcare, and any other sector where automated tools affect decisions about individuals.

The employers and agencies that build this into their document workflow now have a reusable pattern. The ones that treat each LL144 notice as a one-off compliance task will build the same thing again for each of the next twelve regulations.

The two posts that cover the technical underpinnings: [Tagged PDFs Are MX](https://mx.allabout.network/blog/tagged-pdfs-are-mx.html) on why the accessibility and machine-readability requirements converge on the same structure tree, and [Who Answers When the Machine Decides?](https://mx.allabout.network/blog/who-answers-when-the-machine-decides.html) on the accountability gap the letter has to close.

If you want to see what this looks like in practice - a real employment letter produced by the same pipeline - get in touch: [info@cognovamx.com](mailto:info@cognovamx.com).
