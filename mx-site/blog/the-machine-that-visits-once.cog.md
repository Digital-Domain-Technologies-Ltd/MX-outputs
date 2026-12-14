---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "The Machine That Visits Once"
description: "You can't know which kind of machine will read your page: a small model on a phone, a scraper, a converter that flattened your layout to text. It visits once and leaves. Here's what our audit sees that a human review misses, and how one fix can serve every visitor you'll never meet."
author: "Tom Cranstoun"
created: "2026-06-12"
modified: "2026-11-10"
type: "blog-post"
tags: ["machine-experience", "accessibility", "accessibility-tree", "agents", "redundancy", "web-audit", "mx"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/the-machine-that-visits-once.cog.md
  servedAt: https://mx.allabout.network/blog/the-machine-that-visits-once.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  contextProvides:
    - "Why pages must carry the same meaning in several channels: there is no single kind of machine visitor, and machines do not follow journeys."
  x-mx-twinOf: https://mx.allabout.network/blog/the-machine-that-visits-once.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/the-machine-that-visits-once.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/the-machine-that-visits-once.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The Machine That Visits Once

When a machine lands on your page, you don't know what it is. It might be a small model on someone's phone, working inside a tight memory budget. It might be a full-scale agent with browsing tools. It might be a plain scraper that never runs a model at all. It might be a language model that never saw your page, only a converted text copy with the layout and scripts stripped out. It might be a coding agent that fetches the page once and moves on.

Each of these reads something different. One sees your raw markup. One sees a text projection. One consults the accessibility tree. One parses your structured metadata. None of them see your visual design. The colour, the position, the size, the carefully weighted hero image: invisible to every single one.

And here's the part that changes how you design: it will visit once.

## Humans Follow Journeys. Machines Don't

Your human visitors need guiding. People can't take in everything at once, so a good site walks them through it: a landing page, a benefits page, a pricing page, a form. That journey is real design work and it matters.

Machines are the opposite. A machine hits one page, takes what it can read, and leaves. It won't click through to the explainer or scroll back to the page where you defined your terms. If your meaning only emerges across the journey, a machine that lands mid-journey gets nothing.

So every page has to stand alone for the machine while the journey still works for the human. That's not a trade-off. They're complementary designs on the same pages, and the sites that get both right are the ones machines quote correctly.

## Redundancy Is the Design Answer

You can't predict the visitor, so you stop trying. Carry the same meaning in several channels at once: in the page's semantic structure, in the accessibility tree, in the metadata, in plain text. Whichever channel a visitor can read, the meaning survives the trip.

A page that keeps its meaning in one channel fails every visitor that lacks that channel. Prices that live only in an image fail everyone who can't see pixels. A button that's really a styled box fails everyone who reads structure instead of looking at it. The fix is never exotic. It's redundancy.

## What the Tree Shows That Your Eyes Don't

The accessibility tree is the version of your page that screen readers consume, and several kinds of machine visitor read it too. It's also where a visual review misses the most, because the page can look perfect while the tree is full of holes.

Our audit reads each page the way a tree consumer does. The same defects come up on site after site:

- **Buttons that aren't buttons.** A styled box wired to respond to clicks. It looks like a button and works fine for a mouse user, yet the tree holds nothing you can press.
- **Links that all say the same thing.** "Read more. Read more. Read more." Strip away the layout, as every machine does, and no one can tell where any of them go.
- **Form fields labelled by their placeholder.** The hint vanishes the moment someone types, and in a text projection it was never a label at all.
- **Data locked inside images.** The price list, the chart, the opening hours: pixels only. No agent and no screen reader can read them.
- **Wiring that points at nothing.** A label that references an element that isn't on the page. The page renders fine. The name silently resolves to nothing.

The pattern behind the patterns is the one worth paying for: these defects repeat, because they live in templates. A clickable box that appears on forty pages isn't forty problems. It's one line in one component, and one fix clears it everywhere. Our reports group findings that way deliberately: fix the template once, not the pages one by one.

And because screen readers consume the same tree the machines do, every one of these fixes serves your human visitors and your machine visitors at the same time. That's the quiet economy of the whole approach. One fix, every audience.

## Look at Your Own Tree

You can inspect this yourself, today, on any page you own. Right-click the page and choose Inspect. In the Elements panel, click the `>>` icon, choose Accessibility, and toggle "Show Accessibility Tree". What appears is what tree consumers receive. If a control or a heading you care about is missing from that view, it's missing for them.

Chrome's DevTools will even help you reason about what you find: the AI Assistance panel accepts "Review accessibility" against any element you select.

Try it on your highest-value page. Find your buy button in the tree. Find your price. If you can't, the machine that visits once can't either, and it already left.
