---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "A Machine Can Read a Blurry Photo. It Should Not Have To."
description: "Modern AI can pull opening hours off a smudged shop window and name the trainer under a chair. It does it by spending inference: pattern matching, context, world knowledge and a guess. If the photo carried its own location and an MX block, the machine could read the answer instead of working it out. Across a whole website, that difference adds up, and our audits now put a modelled figure on it."
author: "Tom Cranstoun"
created: "2026-12-14"
modified: "2026-12-14"
version: "1.0"
category: "mx-content"
type: "blog-post"
tags: ["metadata", "images", "inference", "provenance", "mx-foundations", "renewable-inference"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/a-machine-can-read-a-blurry-photo-it-should-not-have-to.cog.md
  servedAt: https://mx.allabout.network/blog/a-machine-can-read-a-blurry-photo-it-should-not-have-to.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "Explains how multimodal AI reads low-resolution images (patterns, context, world knowledge, admitted uncertainty), then argues that an image carrying geolocation and an MX block lets a machine read facts it would otherwise infer, cutting inference waste. Notes that AX audits now model the waste across a whole site from sampled pages, caveated as a model calculation."
  x-mx-twinOf: https://mx.allabout.network/blog/a-machine-can-read-a-blurry-photo-it-should-not-have-to.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/a-machine-can-read-a-blurry-photo-it-should-not-have-to.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/a-machine-can-read-a-blurry-photo-it-should-not-have-to.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# A Machine Can Read a Blurry Photo. It Should Not Have To

We have all taken that photo. A shop window from across the street, zoomed in until the opening hours turn to mush. A screenshot pulled from a video, grainy enough that you squint and guess.

Hand the same image to a modern AI model and it'll often tell you the shop opens at 8:30, shuts on Sunday, and that the trainer under the chair in the background has three stripes on it. That looks like magic, but it's effort, and somebody pays for it.

## How a machine reads a mess

A person looks at a photo and sees objects. A vision model sees a grid of numbers for hue and brightness. Trained on billions of images, it learns shapes and textures rather than relying on sharp lines. Even a heavily pixelated picture keeps the contrast between light and dark areas, and that forms a fingerprint of shapes: three parallel stripes, the blocky curve of a handwritten 9.

Then comes context. Older optical character recognition needed clean text; a smudged letter defeated it. Today's systems pair vision with a language model and read the whole scene:

- **Layout.** A vertical list of numbers beside short words on a shop window is probably a timetable.
- **World knowledge.** Seven rows, values that look like "8:30" and "9", and a red header above them: it probably says "Opening Hours", and the word at the bottom is likely "Closed".
- **Spatial cues.** A footrest beside a seated person narrows the setting to a barber's, a salon or a cafe.

And a well-built system says when it's guessing. A low-resolution image has lost real data, so no reader, human or machine, gets it right every time. The risk is that the model fills the gap with what it expected to see. The honest workflow separates what was observed from what was estimated.

The machine is a good detective. It combines faint clues with a great deal of general knowledge and reaches a careful conclusion. Detective work is slow and expensive.

## Every deduction is a bill

Each of those steps is inference. Pattern matching, scene reading and checking its own confidence all run on hardware, use electricity, and take time. When an agent asks "where was this photo taken?" or "what is this a picture of?", and the file says nothing, the model has to work it out from the pixels. Then the next agent does the same thing. Then the next.

Now suppose the photo had answered for itself.

A photo can carry its own location in its Exchangeable Image File Format (EXIF) GPS fields; most phone cameras write them unless told not to, and a tool such as [ExifTool](https://exiftool.org/) reads them in a moment. It can carry a title, a description, a creator and a reuse policy in its Extensible Metadata Platform packet, the metadata carrier [Adobe designed](https://developer.adobe.com/xmp/docs/) and later made an ISO standard. It can carry a Machine Experience (MX) block in that same packet: what the image shows, who made it, what it may be used for, and where the canonical copy lives. We showed how to read all of that from a file in [Ask the Image What It Knows](https://mx.allabout.network/blog/ask-the-image-what-it-knows.html).

With that metadata in place, "where was this taken?" becomes a lookup. "What does this show?" becomes a lookup. The model reads a few hundred bytes of declared fact instead of reasoning across a few megabytes of pixels. Nothing is guessed, so nothing is hallucinated, and the answer is checkable: the file says it, and it can be signed.

The same is true of any MX-type attribute, not only on images. Anything a page declares in a form machines can read is a fact no machine has to infer. Declared facts are cheaper than deduced ones, and they're more likely to be right.

## Across a whole site

One photo is a rounding error. A website isn't.

Take a site with a few thousand pages and a handful of images on each. Every agent that wants to understand those images, and there are now a great many agents, either reads what the files declare or infers it from the pixels. Multiply the inference by the images, by the pages, and by every visiting agent, and the waste stops being trivial.

So our agent experience (AX) audits now estimate it. We can't afford to run a vision model over every image on every page of a client's site; that would itself be the waste we're measuring. Instead the audit takes the most common number of images on the pages it samples and scales that to the whole sitemap. It then estimates the extra inference those images cost a machine that has to work them out rather than read them. When the figure is large, it goes into the executive summary.

It's a model calculation, and the report says so. The real figure depends on which models visit, how often, and what they're asked. The estimate gives an order of magnitude, enough to show whether a site is quietly asking every visiting machine to do detective work that a few fields of metadata would have made unnecessary.

## The takeaway

Machines don't sharpen a blurry photo by inventing the missing pixels. They reason from faint clues and a lot of general knowledge, and they do it well. They should save that skill for the images that need it.

For the rest, write the answer into the file. Give the photo its location, its subject and its MX block when it's created, not years later. Then the next machine reads what you meant instead of guessing, and spends nothing working it out. That practice, files that explain themselves to machines, is what the [MX books](https://mx.allabout.network/books/) teach.
