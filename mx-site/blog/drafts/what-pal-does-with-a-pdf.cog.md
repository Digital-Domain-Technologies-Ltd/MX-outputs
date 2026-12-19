---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "What Pal Does With a PDF"
description: "Pal reads PDFs safely, turns scans and documents into them, fits a newsletter to the page and asks before it spends your ink. See what it does at each step."
author: "Tom Cranstoun"
created: "2026-12-17"
modified: "2026-12-17"
version: "1.0"
type: "blog-post"
tags: ["pal", "pdf", "printing", "energy", "accessibility"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/what-pal-does-with-a-pdf.cog.md
  servedAt: https://mx.allabout.network/blog/drafts/what-pal-does-with-a-pdf.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/blog/drafts/what-pal-does-with-a-pdf.html
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "What Pal, the CogNovaMX personal assistant, does with PDFs: reading, converting, making, printing and citing them."
    - "Why a print is checked for its stage (final or draft) and its ink before it goes to the printer."
  x-mx-twinOf: https://mx.allabout.network/blog/drafts/what-pal-does-with-a-pdf.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/drafts/what-pal-does-with-a-pdf.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/drafts/what-pal-does-with-a-pdf.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# What Pal Does With a PDF

The PDF is the format everyone sends and nobody loves. It arrives as an invoice, a ticket, a board pack or a scanned letter, and it leaves as something you print. Pal is the personal assistant we build at CogNovaMX, and it can take a printed newsletter from first draft to the printer. That makes a good walk through what it does with a PDF at each step.

## Opening One

Click a link to a PDF in Pal and it doesn't vanish into your downloads folder, and it doesn't open in a viewer you can't control. Pal keeps the file and opens it in its own reader.

The reader does what you would expect: pages and contents down the side, find, zoom, rotate, and print. It also lets you write on the file. You can highlight, add a text box, draw or drop in an image, and Save writes those marks into a new copy, so the original stays as it arrived. Your notes and bookmarks belong to Pal rather than the file, so they are still there when you open the annotated copy.

One choice matters more than the rest. A PDF can carry its own scripts, and in Pal's reader they never run. A document is something to read, not a program to trust.

And because the reader is part of Pal, you can ask about the page in front of you. "What's the total on this invoice?" or "When does this policy renew?" gets an answer about that page.

## Making One From Anything

Pal's Convert page turns what you have into what you need. Drop in a scan, a Word document, a text file, a folder or a web link, or send a photo from your phone with the Share button, and Pal can make a PDF, a Word document, a spreadsheet, a web page and more. It can also take a page straight from a scanner on your network.

What makes it more than a file converter:

- **It asks before it guesses.** When it needs something it can't read from the input, such as which pictures to keep, it asks.
- **You see the document before it is made.** You can read and edit what Pal understood, then approve it. An input that looks wrong waits for you rather than being turned into something confident and mistaken.

## Writing One That Fits the Page

A newsletter in Pal is a markdown file, plain text with a few marks for headings and pictures. Pal shows it beside a live A4 preview, and Make PDF prints it to exactly the number of pages the newsletter asks for, two in this example.

Pal gets there by trying the real print. It lays the newsletter out, counts the pages, and steps the type and the pictures down a little at a time until everything fits, stopping at a size that is still comfortable to read. If the words won't fit at that size, it says so and asks you to cut some text rather than shrinking the type until nobody can read it.

A newsletter usually goes through several drafts, often marked up by hand on a printout. A draft prints its version number, so a marked-up page says which draft it was. The final leaves the number off.

## Printing Without Wasting Ink

This is where the example taught us something.

It had a cream page colour. It looked warm on screen. On paper it soaked every sheet edge to edge, used a lot of ink and looked worse than plain white. We made a second copy without the colour for printing, and then realised the obvious problem: anyone who opens the screen copy and presses Print still gets the cream.

So the page is now white, full stop. A design gets a coloured page only when it asks for one. Photographs are toned for paper too: their darkest areas, where most of a picture's ink goes, print as a soft grey, and nothing in the picture changes but how much ink it takes.

Before anything goes to the printer, Pal checks:

- **Is this the final copy or a draft?** It reads the answer from the file itself, and when it can't tell, it asks. Printing a draft on the good paper is a waste you only notice afterwards.
- **Does this design fill the page with ink?** Pal measures how much of each page the ink covers. A page coloured to the edge, or a very dark design, waits until you say you're sure. The plain version is the one it recommends.

When you choose the plain version, Pal measures both and records the ink you didn't use. The paler the colour, the smaller the saving. A dark page is where it counts.

## Finding the Page That Says So

Pal also keeps an offline library of PDFs and notes on subjects you choose. When it answers from that library, it names the file and the page, so you can open the page and check. It never sends a question from the library out to the internet.

## Why We Built It This Way

Machine Experience (MX) is our practice of making information work for the machines that read it as well as the people. Every step above follows the same few rules: read what the file states before guessing, ask when it doesn't say, show the person the result before it is final, and don't spend what you don't need to. The rule about spending applies to computing and energy, and on a printer it applies to ink and paper.

A PDF is usually where a piece of work ends up, which makes it the last chance to get things right. Pal treats it that way.
