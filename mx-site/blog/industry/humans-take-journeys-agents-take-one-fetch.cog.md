---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Humans Take Journeys, Agents Take One Fetch"
description: "Google's September 2026 spam update prompted a common reading in the SEO community: the update rewards the usefulness of a page and stops chasing links. Whether or not that is Google's intent, it describes how an AI agent reads. A person follows a journey because a journey limits what they must hold in mind at once. Most agents read one file in isolation and decide, without following a link: humans want a drip feed, machines want it all at once. MX supplies the layers that let one page serve both readers."
author: "Tom Cranstoun"
created: "2026-09-28"
modified: "2026-10-29"
type: "blog-post"
tags: ["google", "spam-update", "agentic-web", "single-fetch", "user-journeys", "cognitive-load", "jevons-paradox", "mx"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/industry/humans-take-journeys-agents-take-one-fetch.cog.md
  servedAt: https://mx.allabout.network/blog/industry/humans-take-journeys-agents-take-one-fetch.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  x-mx-tityraMentioned: true
  contextProvides:
    - "Google released the September 2026 spam update on 24 September 2026; its Search Status Dashboard says it applies globally and to all languages and may take up to two weeks to roll out, and says nothing about what the update targets."
    - "The SEO community's reading of the update, that it evaluates usefulness rather than chasing links, is an interpretation, not a statement from Google."
    - "A human reader uses a journey across several pages to limit what they must hold in working memory at once; an AI agent judges a page by what a single fetch returns and gains nothing from being led."
    - "Most agents read one file and decide without following links; MX is built for a machine reading a file in isolation. This extends Mark Baker's Every Page Is Page One: for a machine, each page is usually the only page."
    - "Humans want a drip feed and machines want everything at once; MX says design for both."
    - "Cheap machine decisions multiply (the Jevons argument), so a document is read by more machines, each of which usually sees one fetch of it."
    - "MX adds the layers a single fetch needs: what the page is, where it sits in the journey, who stands behind it, and whether it is current, declared inside the page, while the visible journey stays for people."
  x-mx-twinOf: https://mx.allabout.network/blog/industry/humans-take-journeys-agents-take-one-fetch.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/industry/humans-take-journeys-agents-take-one-fetch.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/industry/humans-take-journeys-agents-take-one-fetch.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Humans Take Journeys, Agents Take One Fetch

On 24 September 2026 Google released its September spam update. The [Search Status Dashboard](https://status.search.google.com/incidents/XhUDXP7A67iHCD2kmbVu) entry is short: "Released the September 2026 spam update, which applies globally and to all languages. The rollout may take up to two weeks to complete." Google didn't say what the update targets.

The SEO community filled the gap. A summary on Reddit's r/DoSEO put it in one line: "It doesn't chase links; it evaluates real usefulness". Other advice follows from that: judge each page on first-hand experience and unique value, don't rush to change URLs or add redirects while rankings settle, and assess the impact only once results have settled.

That reading is an interpretation, not a statement from Google. Right or wrong about Google, it describes how an AI agent reads your site.

## An Agent Judges the Page It Fetched

An agent sent to answer a question about your business doesn't take the journey you designed. Most agents read one file and decide. They don't open the menu, click through to the next step or come back later for the terms. A few follow a link or two, but you can't design for the few. An agent doesn't experience the site the way a visitor does: the landing page that sets the scene, the menu that narrows the choice, the next step that answers the question the last one raised.

This is the case MX is built for: a machine reading a file in isolation. It might be a web page, a PDF or a policy exported from the system that produced it. Whatever arrives has to explain itself, because nothing around it will.

Technical writers reached a version of this idea long before agents did. Mark Baker's book [Every Page Is Page One](https://xmlpress.net/publications/eppo/) argues that readers arrive from a search, not from the table of contents, so each page has to stand on its own. For a machine, it's stricter still: page one is usually the only one it reads.

So whatever the page needs to be understood has to be in the fetch. If the price is behind a tab, the terms on another page, and the date it was last checked nowhere at all, the agent works from the part it got. It won't reach the rest, and rather than say so, it fills the gap with a guess.

A content strategy built on journeys was sensible when every reader was a person. A page could lean on the one before it. It could leave context to the menus and links, because the navigation was always there. An agent reading a single fetch gets the page without the journey around it.

## Why People Need Journeys

None of this makes journeys a mistake. People like them for a good reason.

We can only hold so much in mind at once. Present twenty options side by side and a person struggles to compare them. Present five, then the next five, and they can reason about each set. A good journey is a way of limiting how much someone has to carry at each step. Progressive disclosure, tabs, accordions and a clear next step all exist because too much at once is overwhelming. That's cognitive overload, and good design is built to prevent it.

A machine has no such limit. It can hold the whole page, every specification, every review and every term, as easily as it holds one line. What it lacks is the context a person picks up along the way. Being led is no help to it. It wants everything, in the fetch it made.

Humans want a drip feed. Machines want it all at once. That's the conflict: the same page is asked to hold back for one reader and to say everything for the other.

## Where Jevons Comes In

I expect the number of single fetches to rise. I've written about [Jev](https://mx.allabout.network/blog/agent-web/a-decider-is-only-as-good-as-its-state.html), TypeSafe's decision model, named after William Stanley Jevons. His paradox says that making a resource cheaper tends to increase total use rather than reduce it. I've [measured](https://mx.allabout.network/blog/agent-web/i-built-a-decider-and-measured-it.html) my own Jev-style rebuild, running on a small local model, making a decision in about a tenth of a second at no marginal cost. Hosted Jev, called through TypeSafe's API, took a median 264 ms a decision and cost $0.0070 for 354 decisions. Neither costs much, and I've argued that [cheap decisions multiply](https://mx.allabout.network/blog/industry/nobody-got-fired-for-using-geo.html).

Follow that to a single page. A router fetches it to decide which model should handle it. A decider fetches it to check whether it's current. Another asks who owns it, and another whether it may be quoted. Each of those is one fetch, made by a machine with no interest in the journey. The more of them there are, the more of your content's life is spent being read one page at a time. Every one of those reads that has to guess also costs [energy that a declared answer would save](https://mx.allabout.network/blog/reduce-inference-save-energy.html).

## What MX Adds

MX leaves the journey in place and adds the layers a single fetch needs, inside the page, where a person doesn't have to look at them and a machine can't miss them.

- **What the page is.** A title, a description and a type the machine reads directly, rather than inferring them from the layout.
- **Its place in the journey.** Declared relationships to the pages before and after it, and to the collection that holds it. The journey a person walks becomes a set of references a machine can read in the one file, without having to follow any of them.
- **Who stands behind it.** An author, a maintainer and a point of contact, so the claims on the page can be attributed.
- **Whether it's current.** A modified date and a version, so a decider asking "is this still true?" has an answer rather than a guess.

A person sees the page as it always was: the scene set, the choice narrowed, the next step clear. A machine sees the same page with its context declared. The visible design limits what the human has to hold at once. The metadata gives the machine everything in one go. Both describe the same content.

This is the thinking behind the line the [MX Manifesto](https://mx.allabout.network/manifesto) opens with: "MX is to machines what UX is to users". UX designed the journey. MX makes sure each step of it can stand on its own.

## Design for Both

The practical test is simple. Take any page on your site and fetch it on its own, without the pages around it. Ask what a reader would know if that fetch were all they had. Is it clear what the page is, who's responsible for it, when it was last checked and where it fits? If the answer depends on the journey, a machine doesn't have it.

The community reading of the spam update points the same way, whatever Google's intent turns out to be: judge the page on what it offers. Agents already work like that. MX doesn't ask you to choose between the two readers. Keep the drip feed for the people who need it, and declare in every page what a machine reading it alone needs to know. That's design for both.

## Related

- [Nobody Got Fired for Using GEO](https://mx.allabout.network/blog/industry/nobody-got-fired-for-using-geo.html): why cheap decisions multiply, and why MX is worth promoting before the market asks.
- [A Decider Is Only as Good as Its State](https://mx.allabout.network/blog/agent-web/a-decider-is-only-as-good-as-its-state.html): what a decision model is, and why its calibration stops at the state it's handed.
- [I Built a Decider and Measured It](https://mx.allabout.network/blog/agent-web/i-built-a-decider-and-measured-it.html): the local rebuild, and what embedded MX metadata did to its accuracy.
- [Reduce Inference, Save Energy](https://mx.allabout.network/blog/reduce-inference-save-energy.html): the Jevons paradox applied to the energy AI inference uses.
- [Load the Answer, Not the Estate](https://mx.allabout.network/blog/agent-web/load-the-answer-not-the-estate.html): why an agent should read a stated conclusion rather than crawl to infer one.
- [Why Use MX](https://mx.allabout.network/blog/why-use-mx.html): why a file needs metadata that travels with it, so the machine that meets it next doesn't have to guess.

## Where Your Own Content Stands

A single fetch shows what an agent can know about your page. Whether your pages declare enough to be read that way is what an AX (agent experience) audit measures.

- [Get in touch about an AX audit](https://tityra.com)
