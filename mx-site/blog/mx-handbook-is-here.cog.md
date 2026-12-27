---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "MX: The Handbook Is Here"
description: "The practical self-check guide to Machine Experience: what AI agents, screen readers and everything in between need from your website, and how to check for yourself whether it provides it. Available now as PDF and print."
author: "Tom Cranstoun"
created: "2026-04-10"
modified: 2026-12-24
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/mx-handbook-is-here.cog.md
  servedAt: https://mx.allabout.network/blog/mx-handbook-is-here.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "The practical self-check guide to Machine Experience: what AI agents, screen readers and everything in between need from your website, and how to check for yourself whether it provides it. Available now as PDF and print."
  x-mx-twinOf: https://mx.allabout.network/blog/mx-handbook-is-here.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/mx-handbook-is-here.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/mx-handbook-is-here.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# MX: The Handbook Is Here

<figure>
<img src="https://mx.allabout.network/images/handbook-book.webp" loading="eager" width="150" height="219" alt="MX: The Handbook, book cover" />
</figure>

In January 2026, Amazon launched Alexa+. Microsoft launched Copilot Checkout. Google launched UCP. Anthropic launched Claude Cowork. The infrastructure for machines to act on web pages arrived in a single month.

Your website was not ready. Neither was mine. Neither was almost anyone's.

That is why I wrote this book.

## The problem is not intelligence, it is guessing

Over 40% of models on Hugging Face have fewer than 100 million parameters. The agent visiting your product page might be Claude with a million-token context window, or it might be a local model running on a phone with 4,000 tokens to work with. You cannot detect which one it is, User-Agent strings are trivially spoofed.

When an agent encounters incomplete information, it does what any system does with missing data: it fills in the gaps. In AI, we call that hallucination. In web development, we call it a bug.

Machine Experience is the practice of making the gaps disappear.

## What MX actually means in practice

MX is a discipline, the same way UX is a discipline for human interfaces; MX is the discipline for machine interfaces.

The core insight came from Steve Krug's "Don't Make Me Think", applied to a different audience. When a human has to think about how to use your interface, you have failed at UX. When an AI agent has to think about what your page means, you have failed at MX. The agent will guess. The guess may be wrong. The user relying on that agent will get wrong information about your business.

Every check in The Handbook follows the same principle: be explicit. State what something is. State what it costs. State where it lives. State who wrote it and when. If the information exists, surface it in the DOM where any agent, from a billion-parameter model to a hundred-million-parameter crawler, can find it without inference.

## What is in the book

The Handbook is a self-check guide. It sets out what agents need from a site, and shows you how to check for yourself whether yours provides it, using a browser, view source, a plain fetch and free public validators. It forces no implementation on you: how you fix what you find is your call, and the detail is covered in *MX: The Protocols*.

Chapters 0 to 3 establish how agents arrive and how they read your pages: what they can and cannot perceive, and the principles that make the difference between a page that works and one that leaves a machine guessing.

Chapters 4 to 8 are the checks. Content architecture. Structured data and metadata. Navigation, crawling, and access. Discovery files and agent interfaces. JavaScript and rendering. Each chapter says what to look for and how to see it the way a machine does.

Chapter 9 is the self-check hub, every check gathered by audit dimension, so you can check that your pages serve machines as well as they serve humans.

Chapter 10 catalogues the anti-patterns. The things teams do that actively break agent comprehension. Hidden state behind JavaScript toggles. Prices that only appear after interaction. Forms with no semantic structure. Each one with how to spot it and why it hurts.

Chapter 11 turns what you find into action: what to fix first, the business case, and who to involve.

## Who this is for

Frontend developers checking their markup before and after every change. UX designers exploring the machine side. Technical leads making architectural decisions. QA engineers who need repeatable checks. Business leaders who want to understand why their competitors' products appear in AI answers and theirs do not.

The book works from both ends. Developers start at the front and work forward. Business leaders start at Chapter 11 and work back.

## The standards hierarchy

MX does not replace anything you already do well. Everything that benefits SEO also benefits MX. Everything that benefits accessibility also benefits MX. Established web standards, HTML semantics, WCAG, Schema.org, Open Graph, Dublin Core, come first. MX adds governance and lifecycle metadata where those standards leave gaps.

A well-built MX page is a well-built SEO page and a well-built accessible page, and AI answer engines can cite it without guessing. The patterns compound.

## Get the book

**MX: The Handbook** is available now.

- PDF, £25, instant download
- Print (UK), £35, posted paperback
- Print (Worldwide), £40, posted paperback

[**Buy the book**](https://mx.allabout.network/books/handbook.html)

ISBN 978-1-0676384-0-5. Published by Digital Domain Technologies Ltd, trading as CogNovaMX.

New to MX? Start with the free [Introduction](https://mx.allabout.network/books/introduction.html). Want the full strategic picture and the implementation detail? [MX: The Protocols](https://mx.allabout.network/books/protocols.html) is expected in January 2027, as a PDF.
