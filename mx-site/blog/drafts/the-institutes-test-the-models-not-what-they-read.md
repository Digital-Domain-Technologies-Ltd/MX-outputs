---
"@context": https://mx.allabout.network/canon/context.json
title: "The institutes test the models, not what they read"
description: "Governments in Asia, Europe, North America, Africa and Oceania now back AI safety and security institutes. They test models. Whether a machine can show what it read is still open."
author: "Tom Cranstoun"
created: "2026-12-01"
modified: "2026-12-01"
type: "blog-post"
tags: ["ai-policy", "ai-security-institutes", "assurance", "provenance", "public-sector"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/the-institutes-test-the-models-not-what-they-read.md
  servedAt: https://mx.allabout.network/blog/drafts/the-institutes-test-the-models-not-what-they-read.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "draft"
  x-mx-tityraMentioned: true
  contextProvides:
    - "A world map of the government AI safety and security institutes, what they evaluate, and the evidence question about inputs that sits outside that work."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/the-institutes-test-the-models-not-what-they-read.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/the-institutes-test-the-models-not-what-they-read.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

If you publish content that machines read, or you buy AI that reads it, you can now name the public bodies that test frontier models. You can also see the question none of them is set up to answer: can the machine show what it read, where that came from and who approved it?

## Who the institutes are

The first institutes appeared in 2023 and 2024. Since then the set has grown and changed names. The list below follows the sources named in each row.

| Where | Body | What we can say |
|-------|------|-----------------|
| United Kingdom | [AI Security Institute](https://www.gov.uk/government/organisations/ai-security-institute) | Founded in November 2023 as the AI Safety Institute and renamed in 2025. Publishes the open-source Inspect evaluation framework. |
| United States | [Center for Advancing Innovation and Standards for Super Intelligence (CAISSI)](https://www.nist.gov/caisi), at NIST | Began as the US AI Safety Institute, became the Center for AI Standards and Innovation on 3 June 2025, and now carries the CAISSI name on NIST's own page. |
| European Union | [European AI Office](https://digital-strategy.ec.europa.eu/en/policies/ai-office) | Part of the European Commission. It implements the AI Act and evaluates general-purpose models. |
| Japan | [Japan AI Safety Institute](https://aisi.go.jp/) | Secretariat at IPA, set up in February 2024. |
| South Korea | Korea AI Safety Institute | Under ETRI, launched on 27 November 2024. |
| Singapore | [Singapore AI Safety Institute](https://sgaisi.sg/) | Hosted by the Digital Trust Centre at NTU, designated on 22 May 2024. |
| Canada | [Canadian AI Safety Institute](https://ised-isde.canada.ca/site/ised/canadian-artificial-intelligence-safety-institute) | Launched on 12 November 2024 with C$50 million over five years. |
| France | INESIA | Announced on 31 January 2025 and steered by two government bodies, DGE and SGDSN. |
| Australia | Australian AI Safety Institute | Announced on 25 November 2025, operating in 2026. |
| India | IndiaAI Safety Institute | Announced in January 2025 under the IndiaAI Mission. We could not confirm that it is operating. |
| Germany | AI Safety and Security Institute Germany | Began work on 31 August 2026, with BSI and BNetzA at its core. It is not a member of the network below. |
| Kenya | Network member only | A national institute appears only in draft policy. |

China sits differently. The China AI Safety and Development Association launched in February 2025, but Carnegie describes it as not a government body, and its role is representation rather than testing.

The institutes also work together. On 9 December 2025 the former International Network of AI Safety Institutes became the [International Network for Advanced AI Measurement, Evaluation and Science](https://www.gov.uk/government/news/efforts-to-share-best-practices-on-ai-measurement-and-evaluations-driven-forward-through-the-international-network-for-advanced-ai-measurement-evalua). The UK coordinates it. Its ten members are Australia, Canada, the European Union, France, Japan, Kenya, the Republic of Korea, Singapore, the United Kingdom and the United States. The new name tells you where the work is heading: measurement science.

> **Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

Only one body on that list is a regulator. The European AI Office implements the EU AI Act. The others evaluate, publish research and share practice.

## What they test

The institutes evaluate frontier models: what they can do, how they can be misused (cyber, chemical and biological risk, loss of control), and how to measure both well. The UK institute shows the pattern. One of its studies looked at [container sandbox escape](https://www.aisi.gov.uk/research/quantifying-frontier-llm-capabilities-for-container-sandbox-escape). Frontier models escaped misconfigured containers readily and hardened ones rarely. It's a useful, testable result about a model and its environment.

The UK Budget of 28 October 2026 added "an additional £120 million for the AI Security Institute" and says the institute will "advance the technical best practices for secure AI" ([GOV.UK, Budget 2026](https://www.gov.uk/government/publications/budget-2026-document/budget-2026-html)).

## The gap they leave

An evaluation tells you how a model behaves under test. In production it reads your pages, policies and records, and the evaluation says nothing about whether those inputs were current, who wrote them or who approved them. We found no institute work that sets out to measure that, and the public material we checked doesn't describe it.

We work in that gap. MX puts a file's provenance, context and intended use inside the file, so a machine reading it can check it. REGINALD records who stands behind a piece of content, so a machine can decide whether to trust it. Neither is a certification or an approval from any institute, and neither grants compliance with anything. Both give a buyer something to test.

## Three things to check

**If you publish content,** check what a machine sees on your own pages. Can it tell who wrote a page, when it was written and what purpose it serves?

**If you buy AI,** add one question to the supplier conversation: when your system answers, can it show what it read and who approved it? Ask for the evidence, not the assurance.

**If you work at an institute,** we would like to hear how inputs figure in your measurement agenda. We follow the public feeds of the bodies above and will update our reading as they publish.

The [AX (agent experience) audit](https://tityra.com) shows what your content looks like to a machine, with evidence on every finding.
