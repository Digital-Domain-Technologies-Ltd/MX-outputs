---
"@context": https://mx.allabout.network/canon/context.json
title: "The PDF That Proves How It Was Made"
description: "Download a PDF that carries the verifiable record of its own making, then drop it into the live inspector and watch the proof check out in front of you."
author: "Tom Cranstoun"
created: "2026-06-23"
modified: "2026-11-23"
type: "blog-post"
tags: ["provenance", "reginald", "mx", "verifiability", "accessibility", "pdf-ua", "ai-governance"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/the-pdf-that-proves-how-it-was-made.md
  servedAt: https://mx.allabout.network/blog/drafts/the-pdf-that-proves-how-it-was-made.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "draft"
  contextProvides:
    - "A downloadable self-verifying PDF and a live inspector that proves its provenance chain in real time."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/the-pdf-that-proves-how-it-was-made.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/the-pdf-that-proves-how-it-was-made.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The PDF That Proves How It Was Made

Most documents ask you to trust them. You open a PDF and you take it on faith: that it's what it says it is, that it came from where it claims, that nobody quietly changed it on the way to you. You have no way to check. You just believe it, or you don't.

I wanted to show you a different kind of document, so I made one. It's a PDF, and it carries inside itself a record of exactly how it came to exist: who authorised it, which AI model drafted it, how it was rendered, and what material fed each of those steps. You don't have to take my word for any of it. You can download the file and check every claim yourself, in your browser, in about a minute.

## What is actually in the file

The PDF reads like any other document. A human can open it and read it. A screen reader can walk it heading by heading.

The difference is what travels alongside the words. Embedded in the file's own metadata is a step by step receipt of its production:

- A human authorised the work, named, with the authorisation recorded word for word.
- An AI model drafted the content, named as the actor, with a note that the human approved the work before it ran and would review it before it went public.
- A renderer produced the file, tied to the exact source by a content hash. Change one character of the source and the hash no longer matches.

That receipt is inside the file, rather than in a separate log sitting in some system you'd have to trust. Wherever the PDF goes next, into an email, a document store, a regulator's inbox, the evidence goes with it.

As AI starts to act rather than just answer, the question that matters isn't "what can the model do?" but "can you prove what it did?" A receipt that travels with the artefact is how you answer that, and this file is a small, working example.

## It is built for everyone, and every thing

A receipt only a sighted reader could use would miss half the point, so the same file that proves its making is also built to be read by everyone, and by every machine that meets it.

It's a tagged PDF, conformant to ISO 14289-1 (PDF/UA). In plain terms, it has a real structure: headings marked as headings, a defined reading order, a declared language. A screen reader moves through it as a structured document rather than guessing at a flat wall of text. The same metadata that makes it verifiable to an auditor is what makes it navigable to a person using assistive technology. Both come from the same discipline: state what the document is, don't leave anyone, human or machine, to guess.

> **Note:** This post describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

That matters more every month. In the United States the Americans with Disabilities Act is increasingly read to cover electronic documents, and in the European Union the European Accessibility Act (Directive 2019/882) requires a wide range of digital products and documents to be accessible. The same file also includes the accountability fields that AI-governance regimes such as the EU AI Act, the UK ICO guidance, and the NIST AI Risk Management Framework expect a business to be able to produce. None of that grants compliance, which stays the business's legal duty. What it does is make the documentation the business has to produce structured, machine-readable, and checkable on request.

## Try it yourself

Do this part yourself, because reading about verifiability is nothing like watching it happen.

1. **Download the PDF:** [how-this-pdf-was-made.pdf](https://mx.allabout.network/downloads/how-this-pdf-was-made.pdf)
2. **Open the live inspector:** [mx.allabout.network/tools/pdf-inspector.html](https://mx.allabout.network/tools/pdf-inspector.html#mx:f2a2767c) (the same link the cover QR code points to, deep-linked to this file)
3. **Drop the file in.** The inspector reads the PDF in your browser and shows you the provenance chain in real time: the human authorisation, the model that drafted it, the render step, and the source hash. Nothing is uploaded to me. The check runs on your machine.

You can also do it from the file itself. Scan the QR code on the document's cover and it takes you straight to the same inspector. Or, if you're the command-line sort, one line of ExifTool reads the whole chain straight out of the PDF.

The thing I want you to notice is that you aren't trusting me when you do this. You're trusting your own browser and your own eyes. That's the difference between a log and a receipt: one stays in someone else's system, the other stays with you.

## Why I think this is the shape of it

When people ask where the long-term record of an AI action should be kept, they tend to offer three boxes: the runtime that did it, the governance layer that watched it, or the compliance system that files it. My answer is that it belongs in none of them. It should be stored in the artefact itself, signed and self-describing, checkable by anyone holding standard tools, owned by no single system. The runtime, the control plane, and the compliance tool are all producers and indexers of receipts. None of them is the source of truth. The file is.

Download it, break it, try to fool the inspector. That's exactly the point. If you're building toward verifiable AI action and want to compare notes, I'd like to hear from you.

- **Tom Cranstoun**, Digital Domain Technologies Ltd (trading as CogNovaMX)
- **Email:** [tom.cranstoun@gmail.com](mailto:tom.cranstoun@gmail.com)
- **Web:** [allabout.network](https://allabout.network)
