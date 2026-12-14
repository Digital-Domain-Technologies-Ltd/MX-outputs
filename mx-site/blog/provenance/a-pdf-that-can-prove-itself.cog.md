---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "A PDF That Can Prove Itself"
description: "Every PDF this site produces now carries its own evidence chain inside its XMP packet. Open the file with no network and no source repo and an inspector can still read who made it, when, what it was rendered from, and what the chain is silent about. The honest absence matters as much as the present steps."
author: "Tom Cranstoun"
created: "2026-05-26"
modified: "2026-11-28"
category: "mx-content"
type: "blog-post"
tags: ["practitioner", "provenance", "mx-foundations"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/provenance/a-pdf-that-can-prove-itself.cog.md
  servedAt: https://mx.allabout.network/blog/provenance/a-pdf-that-can-prove-itself.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "Every PDF this site produces now carries its own evidence chain inside its XMP packet. Open the file with no network and no source repo and an inspector can still read who made it, when, what it was rendered from, and what the chain is silent about. The honest absence matters as much as the present steps."
  x-mx-twinOf: https://mx.allabout.network/blog/provenance/a-pdf-that-can-prove-itself.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/provenance/a-pdf-that-can-prove-itself.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/provenance/a-pdf-that-can-prove-itself.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# A PDF That Can Prove Itself

A PDF is a thing that travels. It leaves the system that produced it, gets emailed, attached to a deal room, dropped in a shared drive, printed and rescanned, forwarded to a regulator. Wherever it lands, the question waiting for it is the one this blog has been writing about for two months: who made this, when, on what authority, and has it been changed.

Before this work, the answer was: open the source repo on your own machine, look up the provenance record kept beside the original, and trust that the PDF in your hand matches it. Which isn't really verification. The chain depends on the inspector having filesystem access at the right moment, and on the PDF in their hand being the one the record describes. Two assumptions, both broken on the email path most PDFs take.

The cleaner answer is the one the file should give for itself. The PDF should carry its own evidence chain inside, in a structured form a machine can extract without a network connection, access to the source tree, or any of the operator's cooperation. That's what shipped.

## What the file now says

Every PDF produced through this site's render pipeline now carries its full AI provenance chain in the XMP metadata packet at the front of the file. XMP is the same place ISO 14289 puts its accessibility conformance declaration; reading it's one exiftool call:

    exiftool -b -XMP-mx:ProvenanceAiPayload report.pdf | jq '.steps'

The `-b` flag isn't optional. Without it exiftool prepends a label and jq breaks at column eleven. With it, you get back the same JSON the provenance record beside the source carries.

A typical chain from a hub-direct render now reads as two steps:

    [
      {
        "stepId": "no-upstream-provenance",
        "agent": "mx.pdf.sh",
        "outcome": "skipped",
        "intent": "No provenance record existed for the source artefact when this PDF was rendered. The evidence chain for this PDF begins at the pdf-render step that follows. No claim is made about the authoring, review, signing, or any pre-render handling of the source markdown."
      },
      {
        "stepId": "pdf-render",
        "agent": "mx.pdf.sh",
        "outcome": "pass",
        "inputs": {
          "source": "possible.md",
          "doctype": "report",
          "sourceSha": "807e45d482d3c3d520f958592b70dcb7d0d15724",
          "canonicalUri": "https://raw.githubusercontent.com/Digital-Domain-Technologies-Ltd/MX-hub/main/possible.md"
        }
      }
    ]

Those two steps are the machine's own account of the render, written as the file is made. The chain doesn't end there. Before the file ships, a human-check step joins it: the record of a person who reviewed the output and stands behind it. The AI attaches the trail; a human checks it. A chain that carried only the machine's work, with no human in it, is treated as incomplete, and we don't ship it. A shipped file names both the machine that produced it and the human accountable for it.

Two things in that chain need a closer look, because the design depends on them.

## The honest absence

The first step says, explicitly, that the chain begins at this render. The PDF isn't claiming to know who wrote the source markdown, when it was last reviewed, whether anybody signed it, or which version of which review process passed it. The chain in the PDF only claims what it can back up.

This matters more than it might look. The temptation when building a provenance system is to make the chain look complete. The file is signed, the chain exists, the status badge says "verified"; the inspector relaxes. If the chain is silent about pre-render history, the same temptation is to fill the silence with confident-sounding boilerplate that suggests due process happened upstream when nothing of the kind has been recorded.

A chain that lies about its own completeness is worse than none at all. The next inspector who finds the lie discounts every chain after it. Provenance is a system that depends on the cheap parts being honest so the expensive parts (the signing, the verification, the registry) have somewhere to land. The cheapest part is admitting when the chain begins; pull that out and the whole thing breaks.

The marker step records the absence by name. `stepId: no-upstream-provenance`, `outcome: skipped`. An inspector extracting the chain knows on the first read: this PDF was rendered, the render itself is recorded, and any claim about what happened before that must come from somewhere else. The file hasn't promised what it can't back up.

When the chain DID exist before this render (an audit PDF already holds the steps that produced its report, in sequence, ahead of `pdf-render`), no marker fires. The render simply appends. Honesty by construction: the marker records the absence of a fact rather than asserting a different one.

## The render's own facts

The second step is the render itself. Three things in its `inputs` block tie the chain to a specific source forever.

`source` names the file the render consumed by basename. Useful for human readers; not enough on its own to identify which `possible.md` (yesterday's commit or today's, after this morning's humanizer pass or before).

`sourceSha` is the content-addressed identifier of the source. Specifically, git's `hash-object` SHA-1 of the source markdown's bytes. The same SHA git would compute if the source were committed to a tree. Two consequences. First, the chain points at one specific version of the source, forever. The SHA changes when the source bytes change, so re-rendering after an edit produces a chain that points at a different SHA, while the old PDF still points at what it consumed. Second, the SHA is verifiable by anyone with the source: clone the repo, `git hash-object possible.md`, compare. If the hashes match, the PDF was rendered from this exact source; if they don't, the markdown has moved on.

`canonicalUri` records the public address the source declares on itself. For published files this is a `raw.githubusercontent.com/...` URL; for internal-only files it can be any URI the owner has agreed on as the canonical address. The chain ties the SHA to a fetchable location. The inspector with network access can fetch the URI, hash it, and confirm both the content and the address.

`doctype` records the render mode (report, blog-post, letter, book, etc.) so the chain captures how the file was rendered as well as what. Two PDFs of the same source produced under different doctypes are separate artefacts, and their chains say so.

## Why the deterministic side gets the same step

The chain runs on two streams. The AI stream carries every step that involved non-deterministic processing (LLM calls, multi-agent collectors, human-committed edits). The deterministic stream carries every step that's rule-driven (a gate verdict, a CSV check, a probe result, a render with declared parameters).

A render is on the deterministic side of that line. Same source, same doctype, same toolchain produce the same bytes; if the markdown changes, the SHA changes and the chain says so. So the render's facts go in BOTH streams: into the AI one because it's the step the inspector cares about reading inside the PDF, and into the deterministic one because the render IS rule-driven.

The two streams aren't redundant. The AI record travels in metadata, embedded inside the artefact, surfaced for AI-governance regimes (EU AI Act, UK ICO, NIST AI RMF, Colorado AI Act). The deterministic record is stored beside it on disk, larger and more detailed: an account of how the checks ran that cites no regime. Each reader gets one frame, and so does each file. The cross-reference is by mutual `companion` pointer at the top of each.

## What an inspector does with this

The simplest path: open the PDF in any tool that exposes XMP and read the `mx:ProvenanceAiPayload` field. Acrobat, Apple Preview's metadata inspector, every command-line PDF tool. The JSON pasted above is what they get back.

The verifying path: clone the repo (if the chain's `canonicalUri` is one they can reach), run `git hash-object` on the source, compare to the chain's `sourceSha`. If they match, the PDF was produced from exactly that source, and the chain is honest about what happened to it on its way to PDF. If they don't match, the PDF still verifies as having been rendered from SOME version of the source; the inspector then has to decide whether the divergence matters.

The investigating path: fetch the `canonicalUri` over the network, hash the bytes, compare. Same logic, no repo needed. The URL is part of the chain; the inspector doesn't have to take the operator's word for which file is canonical.

The skeptical path: when there's no upstream provenance, the chain says so. The inspector knows on first read that the chain only claims what happens from the render forward. Everything before is asserted by other mechanisms (the source's own provenance, the signing chain on the source repo, the publisher's reputation, libel law) and the inspector can ask whoever is supplying the PDF to provide those mechanisms separately. The chain hasn't lied about what it doesn't know.

## What this is not

It isn't a guarantee that the source is true. The render captures who rendered what, when, against which canonical address. It doesn't capture whether the source's claims are factually correct. A signed, verified chain on a PDF that says the moon is made of cheese verifies that someone published the claim, not that it's true.

**Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

It isn't a substitute for a regulator. The chain is queryable, verifiable evidence about the file. Whether the file complies with the EU AI Act, the European Accessibility Act, or any other regulatory regime remains a legal duty of the publisher. The chain gives a regulator the records they expect to find; it doesn't interpret those records on the publisher's behalf.

It's not the end of the work. The chain is one layer. The signing chain on the publisher's identity (DIDs, key rotation, transparency logs) is another. The accessibility declarations elsewhere in the PDF (`StructTreeRoot`, and the PDF/UA-1 identification `pdfuaid:part=1` where veraPDF passes the file) are another. Together they answer the four medieval questions; alone, none of them does. Provenance is a system, and this is its metadata layer.

## How to use it

If you publish PDFs through this site, you already use it. The pipeline does the work. There's nothing to configure, nothing to opt into, and the existing audit PDFs (which carried full provenance chains before this morning's change) still produce the same chains they always did. The change closes the gap for hub-direct PDFs of arbitrary markdown sources, which previously shipped with the XMP metadata block but without the AI payload inside it.

If you receive a PDF this site produced, extract the chain with one command:

    exiftool -b -XMP-mx:ProvenanceAiPayload <file>.pdf | jq .

Pipe through `jq '.steps'` to see just the chain. Use `jq '.steps[].stepId'` for the step names, or `jq '.steps[] | select(.stepId == "pdf-render") | .inputs'` for the source's identifying inputs in one line.

If you publish PDFs through a different pipeline, the chain's format is open, and the convention is the one any provenance regime ought to land on: a record that's honest about where it begins, ties to specific bytes by content hash, and travels inside the file wherever it goes.

The PDF should be able to prove itself. The ones we produce can.

Tom Cranstoun is the Machine Experience Authority and founder of the MX community. He consults on MX strategy through CogNovaMX Ltd.
