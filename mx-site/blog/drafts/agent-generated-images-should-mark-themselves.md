---
"@context": https://mx.allabout.network/canon/context.json
title: "Your Agent Can Draw Now. The Picture Should Say So."
description: "A newsletter tip is doing the rounds: let your coding agent generate images and your web UIs stop looking bland. True, and worth doing. But a generated image is an AI action, and most pipelines forget that the second the file lands. I built image generation that runs on local hardware, logs the call, and marks every output as AI-generated in a way a machine can read. The pretty page is the easy part. The honest file is the point."
author: "Tom Cranstoun"
created: "2026-06-25"
modified: "2026-11-28"
category: "mx-content"
type: "blog-post"
tags: ["provenance", "ai-marking", "mx-foundations", "content-ops"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/agent-generated-images-should-mark-themselves.md
  servedAt: https://mx.allabout.network/blog/drafts/agent-generated-images-should-mark-themselves.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "Takes the practitioner tip that agent-generated images make web UIs less bland and turns it into the MX + REGINALD point: a generated image is an AI action, so it should travel with a machine-readable mark of its AI origin, a logged call, and provenance metadata. Describes a local-only image generator that does exactly that, and ties the marking to the direction of EU AI Act Article 50 and the C2PA content-provenance standard."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/agent-generated-images-should-mark-themselves.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/agent-generated-images-should-mark-themselves.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Your Agent Can Draw Now. The Picture Should Say So

In June 2026 a tip was doing the rounds, and it's a good one. If you let your coding agent generate images while it builds a web UI, and use those images as real assets rather than reaching for stock, the pages stop looking bland. The writer's reasoning was sharp: a chat-only coding assistant can't draw, so its output tends towards the same flat, text-heavy look everyone now reads as AI-built. Hand it the ability to make pictures and the work feels different.

I agree, and I wired it into my own toolchain the same day. But the moment I did, a different question took over, and it's the one this whole project exists to ask.

A generated image is an AI action. Where does that action get recorded?

## The file that cannot say what it is

Think about what lands on disk. An agent reads your prompt, calls a model, and writes a PNG into your assets folder. To the page, it's just an image. To the next system that meets it, a content management import, an accessibility checker, a partner ingesting your media library, a regulator asking how a published asset was produced, it's also just an image. Nothing on the file says a machine made it. Nothing says which prompt, which model, or when. The picture looks great and remembers nothing.

That's the same gap I keep writing about from different angles. A delay is what you build when you can't verify provenance on the spot. A bland page is what you ship when your agent can't draw. And an anonymous PNG is what you get when image generation treats "make it look good" as the whole job and "record what just happened" as nobody's job. The prettier the output, the more easily people forget that an AI produced it.

## What I built instead

So the image generator I added to the MX toolchain makes the picture pretty and the record honest in one pass. It runs against a Stable Diffusion server on local hardware, over localhost, with no hosted API in the path at all. That's a deliberate choice, and not only for privacy. For the regulated clients we work with, an image pipeline that sends prompts to someone else's cloud is a non-starter. An air-gapped one can run where the data has to stay.

When it writes the file, three things happen that a bare generator skips. The call tees to a local AI-action log, so there's a dated record of the prompt, the model, and the parameters that produced this asset. The image is decorated with MX metadata in its own carrier, travelling with the file rather than sitting in a database someone has to be trusted to query. And the metadata has an explicit mark: this asset was AI-generated. A machine that opens the file later can read that in the time it takes to parse a header. It doesn't have to guess, and it doesn't have to ask us.

## Why the mark matters beyond good manners

Marking AI-generated content isn't a courtesy that will stay optional. The European Union's AI Act, in [Article 50](https://artificialintelligenceact.eu/article/50/), sets transparency obligations that point squarely at this: systems generating synthetic image, audio, video, or text are expected to mark their outputs as artificially generated or manipulated, in a form a machine can detect. The industry is building shared plumbing for the same idea; the [Coalition for Content Provenance and Authenticity](https://c2pa.org/) has a standard for exactly this kind of travelling provenance. The direction of travel is clear, whichever instrument reaches you first.

> **Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

The point isn't that one library makes you compliant. It's that the cheapest moment to record an asset's AI origin is the instant the asset is born. Backfilling that mark across a media library nobody labelled is the expensive, lossy job you do later under deadline. Mark it at birth and the record is just there.

## What this does not claim

Let me be straight about scope, because overclaiming is how this whole field loses trust. A machine-readable mark doesn't prove the image is accurate, safe, or rights-cleared. It proves one specific thing: that the asset declares its own AI origin in a form a machine can check without taking our word for it. That's a small claim, and it's exactly as far as the metadata is entitled to go. The judgement about whether the image is fit to publish still belongs to a person.

Making content readable to machines is the floor, not the ceiling, here as in everything else we build. The trend that started this, agents drawing pictures so pages look less generic, is real and worth adopting. Just remember that the file your agent drew is doing two jobs now. It's decorating your page, and it's a record of an AI action. Build the pipeline that lets it tell the truth about the second job, and the first one costs you nothing extra.
