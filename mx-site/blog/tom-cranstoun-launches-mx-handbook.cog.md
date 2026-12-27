---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Tom Cranstoun Launches MX: The Handbook"
description: "Tom Cranstoun's MX: The Handbook turns a 2024 CMS Critic insight into a practical self-check guide for the AI agent era: what AI agents need from a website, and how to check for yourself whether yours provides it."
author: "Tom Cranstoun"
created: "2026-04-22"
modified: 2026-12-24
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/tom-cranstoun-launches-mx-handbook.cog.md
  servedAt: https://mx.allabout.network/blog/tom-cranstoun-launches-mx-handbook.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "Tom Cranstoun's MX: The Handbook turns a 2024 CMS Critic insight into a practical self-check guide for the AI agent era: what AI agents need from a website, and how to check for yourself whether yours provides it."
  x-mx-twinOf: https://mx.allabout.network/blog/tom-cranstoun-launches-mx-handbook.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/tom-cranstoun-launches-mx-handbook.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/tom-cranstoun-launches-mx-handbook.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Tom Cranstoun Launches MX: The Handbook: A Practical Guide to Building Websites AI Agents Can Actually Use

Author and CMS veteran Tom Cranstoun has published the first volume in his Machine Experience series, turning a 2024 CMS Critic insight into a practical self-check guide for the AI agent era.

Two years ago, Tom Cranstoun wrote a piece for CMS Critic identifying what he called the *AI tipping point*: the moment when designing for machines became as important as designing for humans. That article landed. It named a conversation the CMS community had been circling without quite articulating.

Now that insight has a book.

*MX: The Handbook*, published 2 April 2026 by CogNovaMX, is a practical self-check guide to what Cranstoun calls Machine Experience (MX): the discipline of designing digital systems so that AI agents can read, trust, and act on them reliably.

## Why this matters to CMS professionals

The timing is not accidental. The problem, as Cranstoun documents throughout the book, is that most websites are built for humans: visually rich, JavaScript-heavy, and structurally ambiguous. That works fine when a person is doing the reading. It fails quietly and permanently when the reader is an AI agent.

> AI agents don't click, don't scroll, and don't forgive ambiguity. They parse your HTML, evaluate your metadata, and make decisions in milliseconds. If your content isn't structured for them, they move on.

The CMS layer is at the centre of this. Every content management system in production today either helps or hinders an AI agent's ability to work with the content it serves. The Handbook gives CMS teams the checks to find out which side of that line they are on, using a browser, view source, a plain fetch and free public validators.

## The January 2026 tipping point

January 2026 was the month the platform assumptions changed. Amazon launched Alexa+, a generative assistant that can transact across third-party sites on a user's behalf. Microsoft launched Copilot Checkout, embedding agent-mediated purchase flows into the Edge browser and Windows shell. Google launched the Universal Commerce Protocol (UCP), defining a machine-readable contract between retailers and agents. Anthropic launched Claude Cowork, giving organisations long-running agent sessions that operate across documents, sites and services.

Four launches in a single month, from four of the largest platform holders on the internet, each pointing at the same target: machines that act on web pages rather than merely index them. The question is no longer *whether* AI agents will visit your site. They already are. The question is whether they can get anything done when they arrive.

## Silence as a failure mode

CMS teams are used to visible failures. A broken template throws an error. A 404 shows up in the log. A failed deployment lights up the dashboard red. Machine Experience failures don't behave like that.

When an agent can't read your page, it doesn't complain. It doesn't file a bug. It just picks a different source, or returns an answer that doesn't include you, or silently routes its user to a competitor whose HTML was easier to parse. There is no alert. There is no ticket. The loss is invisible to the team that caused it.

This is the failure mode the Handbook is built to surface. Cranstoun calls it *quiet abandonment*: the gradual, measurable erosion of machine-mediated reach as agents learn to avoid content they can't trust. By the time analytics catches up, the behaviour is baked in.

## What the book covers

*The Handbook* is structured as a practical self-check guide rather than a strategic overview. It forces no implementation: it shows what to look for and how to check it, and leaves the fix to the reader, with the detail in *MX: The Protocols*. Cranstoun is explicit about the audience: frontend developers, UX designers, technical leads, QA engineers, and business leaders who want checks they can run themselves.

The chapters cover:

- How AI agents actually read your HTML: the served markup, not the rendered page. What the parser sees, and what it skips.
- Semantic HTML and Schema.org: what to check, and how to see your markup the way a machine does.
- Navigation, JavaScript, and the anti-patterns that silently break machine comprehension, including the routing patterns agents cannot follow.
- Metadata that earns trust: the difference between claims an agent will accept and claims it will flag.
- Testing methodology for AI readability, including the tools and checks that belong in CI.
- The Business Imperative: a chapter written for leaders who need the case in boardroom language, not developer shorthand.

Underpinning all of it is what Cranstoun calls the five agent tasks. Fail one task, and the job fails, not with an error message, but with silence.

## The Five Agent Tasks

The framework names the five tasks an agent attempts between first encounter and completed action. Each task has specific structural requirements on the content side.

<figure>
<img src="assets/handbook-figure-03-1-agent-task-feasibility.svg" loading="lazy" width="720" alt="Decision tree showing how an AI agent evaluates whether it can complete a task: can I find the target, can I identify the form, do I have the required context. Each branch labels the specific structural failure that sends the agent away: no sitemap or semantic HTML, no form labels or ARIA, no Schema.org pricing or availability data." />
<figcaption><em>Figure 1: How an AI agent evaluates task-completion feasibility. Adapted from</em> MX: The Handbook<em>, Chapter 3.</em></figcaption>
</figure>

1. Discovery: the agent has to find the page at all. That means crawlable routes, served HTML, unambiguous canonicals, and a sitemap the agent can trust. Single-page applications that render everything client-side fail here before anything else is tested.
2. Citation: the agent has to decide whether the page is worth quoting. That depends on clear authorship, visible publication dates, structural hierarchy the parser can follow, and metadata that identifies the page as authoritative on its topic.
3. Compare: the agent has to extract the attributes that let it weigh this page against alternatives. Specifications, capabilities, constraints, if these are locked inside images or hidden behind interactive widgets, the comparison silently excludes you.
4. Pricing: the agent has to read cost, currency, availability, and any conditions attached. Prices rendered as images, or loaded after a user interaction, do not appear in the comparison.
5. Purchase confidence: the agent has to believe its user will be safe completing the transaction. That means verifiable business identity, return policies in machine-readable form, and provenance signals the agent can cross-check.

The Handbook treats each task as a testable checkpoint, with the checks that show whether a page satisfies it and the anti-patterns that quietly fail it.

## The book series

*The Handbook* is the second entry point into a three-book series. The free *MX: The Introduction* (53 pages, no sign-up required) makes the business and technical case and provides a five-step action framework. It is available at [mx.allabout.network/books/introduction.html](https://mx.allabout.network/books/introduction.html).

*MX: The Protocols*, expected in January 2027, as a PDF, is the definitive architectural reference: 800 pages covering the full MX discipline including the Session Inheritance Problem, Identity Delegation for agent-mediated commerce, and the Entity Asset Layer for sovereign digital assets.

| Book                 | Format      | Price         | Published  |
|----------------------|-------------|---------------|------------|
| MX: The Introduction | PDF         | Free          | April 2026 |
| MX: The Handbook     | PDF / Print | £25 / £35-£40 | April 2026 |
| MX: The Protocols    | PDF         | £99           | Expected January 2027 |

The MX book series

## About the author

Cranstoun has been building content systems since 1977, before the term CMS existed. He co-authored Superbase, worked on the BBC's electronic newsroom, led the world's largest Adobe Experience Manager implementation at Nissan-Renault (500-plus staff, 200-plus websites, 30 languages, five brands), and has held roles at Ford, EE, Jaguar Land Rover, and Twitter/X.

He is a long-standing member of Boye & Company's CMS Experts community and the founder of [The Gathering](https://tg.community/), an open standards body governing the COG metadata specification for machine-readable documents.

His 2024 CMS Critic article is the piece that started this particular thread. *The Handbook* is where it leads.

## Where to get it

*MX: The Handbook* is available in PDF (£25, instant download) and print editions (£35 UK, £40 worldwide) at [mx.allabout.network/books/handbook.html](https://mx.allabout.network/books/handbook.html).

The free Introduction is at [mx.allabout.network/books/introduction.html](https://mx.allabout.network/books/introduction.html).

For *MX: The Protocols*, join the waitlist at [mx.allabout.network/books/protocols.html](https://mx.allabout.network/books/protocols.html).

Consultancy, training, and speaking enquiries: <info@cognovamx.com>.

------------------------------------------------------------------------

*Tom Cranstoun is a contributor to CMS Critic and a member of Boye & Company's CMS Experts community.*
