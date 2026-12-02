---
"@context": https://mx.allabout.network/canon/context.json
title: "The label is the easy five percent"
description: "The EU's Code of Practice on labelling AI content is being read as a story about an icon. The icon is the easy part. The expensive part is the provenance record behind it, and it arrives as a customer questionnaire long before it arrives as a fine."
author: "Tom Cranstoun"
created: "2026-06-24"
modified: "2026-11-23"
category: "mx-content"
type: "blog-post"
tags: ["provenance", "eu-ai-act", "labelling", "reginald", "procurement"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/provenance/the-label-is-the-easy-five-percent.md
  servedAt: https://mx.allabout.network/blog/drafts/provenance/the-label-is-the-easy-five-percent.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "The EU's Code of Practice on labelling AI content is being read as a story about an icon. The icon is the easy part. The expensive part is the provenance record behind it, and it arrives as a customer questionnaire long before it arrives as a fine."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/provenance/the-label-is-the-easy-five-percent.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/provenance/the-label-is-the-easy-five-percent.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The label is the easy five percent

In June 2026 Fabio Marcello Salvadori, a sovereign-AI architect writing in his Signals from the AI Edge newsletter, published a short piece with a long shadow. His argument, stripped down: everyone is reading the EU's new Code of Practice on labelling AI-generated content as a story about an icon you drop in the corner of an image, and that part is the easy five percent. The expensive ninety-five percent is the paper trail sitting behind it.

He is right, and it's worth saying why in plain terms, because this is the argument I have been making for two years and he has framed the hard part more sharply than I had.

> **Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

## The label is not the question

Read past the label and the regulation is asking a much harder set of questions. Who generated this? Who changed it? Did a person review it? Who's accountable for publishing it? And can you still prove all of that to a regulator six months from now, when nobody in the building remembers how the content was made?

That's a provenance problem, which is a plain way of saying you need a reliable record of where a piece of content came from and what happened to it on the way out. Most businesses have no such record. They can put an icon on an image in an afternoon. They can't answer the five questions, because no one ever requested a feature that kept the answers.

## The mark has to survive the real world

Salvadori also names what most of the coverage misses: marking content at the moment of creation is the easy bit. The hard bit is that the mark has to survive contact with the world. A screenshot, a crop, a re-compression, a paraphrase, a translation: any one of them can quietly strip a marker kept in the wrong place. A label painted on the outside of a file doesn't travel. The moment the file is copied into a slide, summarised by an assistant, or pulled one chunk at a time into a retrieval system, the label is gone and the questions come back unanswered.

This is the whole reason I keep insisting the metadata belongs inside the file, and has to travel with it. A marker that only exists on the page you published is gone the first time a machine touches your content. We wrote about [the field that lets a file say it was made by a machine](https://mx.allabout.network/blog/the-eu-wants-ai-content-to-mark-itself.html) when the Code first landed. The field is the easy five percent. Making it survive, and making it provable, is the rest.

## It arrives as a questionnaire, not a fine

The headline number is real. The Code points at obligations under Article 50 of the EU AI Act, which apply from 2 August 2026 whether you sign the Code or not. They fall in the penalty tier that reaches fifteen million euros or three percent of worldwide turnover, which is the source of the "€15M label" framing.

But the fine isn't what reaches you first, and it isn't the thing most companies should be planning around. What reaches you first is a vendor questionnaire. Your European customers will start asking whether your systems can mark their outputs, whether those marks survive once the content leaves your platform, and whether you can prove any of it without them having to take your word for it. They will ask months before any national authority is involved, because the obligation runs down their supply chain to you. For a large buyer, the cheapest answer is to push that duty onto every supplier in a procurement form.

That's the timeline that matters. Not "a regulator might fine us in 2027". It's "a customer will ask us to prove this in the third quarter, and the bid is set aside if we cannot". I have [written before](https://mx.allabout.network/blog/the-fine-is-not-the-point.html) that the fine isn't the point; the evidence is. This is the same lesson with a deadline attached. The companies that filed provenance under "things we will get to eventually" just found out it's a legal exposure with a date on it.

## What the record actually has to contain

Strip the regulation back and a usable record answers the five questions for any given item, and keeps answering them after the file has left your hands. Who generated it. Who changed it. Whether a human reviewed it. Who's accountable. And it has to be checkable by a third party who won't simply take your word.

That splits cleanly into two jobs. The first is making the content machine-readable, so the marker and the record travel inside the file rather than on the page around it. The second is making it machine-trustworthy, so a customer or a regulator can verify the record wasn't edited after the fact. The first is MX. The second is REGINALD. A label answers neither on its own; it just tells you the questions have arrived.

## A two-minute self-check

So I built the questionnaire your EU customer is about to send you. It asks the five questions, plus the three that decide whether your answers survive contact with a machine, and it scores where you stand: ready, partial, or holding nothing but the label. It also tells you which records you are missing, so the gap is a list, not a worry.

Take the [provenance readiness check](https://mx.allabout.network/reginald/provenance-readiness-check.html). It takes about two minutes, asks for nothing but your own honest answers, and stores nothing.

If it tells you what I suspect it will, send me your domain at [info@cognovamx.com](mailto:info@cognovamx.com) and I'll show you exactly what a machine sees when it reads your content, and what a dated, attested record of it would look like. The first five pages are free.
