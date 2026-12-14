---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "The CMS Vocabulary War Has Started"
description: "Every major CMS has rebranded as an 'AI operating system'. The label is the easy part. What an agent runs against decides who survives."
author: "Tom Cranstoun"
created: "2026-05-09"
modified: "2026-11-28"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/cms-vocabulary-war.cog.md
  servedAt: https://mx.allabout.network/blog/cms-vocabulary-war.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "Every major CMS has rebranded as an 'AI operating system'. The label is the easy part. What an agent runs against decides who survives."
  x-mx-twinOf: https://mx.allabout.network/blog/cms-vocabulary-war.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/cms-vocabulary-war.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/cms-vocabulary-war.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The CMS Vocabulary War Has Started

Every major CMS has picked up a new label in the past six months. The wording varies a little: "AI Content Operating System", "AI-ready content infrastructure", "the platform agents reach for first". The label is the easy part. What sits underneath the label, and how an AI agent executes against it, is the part that decides which of these vendors is still standing in 2027.

## Everyone is an operating system now

Sanity has relaunched as an "AI Content Operating System". Adobe is positioning Experience Manager as the AI-ready enterprise platform of choice. Contentful talks about "content infrastructure" rather than a CMS. Notion is quietly becoming the place AI pipelines reach for when they need a working surface for notes, briefs, and intermediate state. Every vendor in the content category has, in the same window, picked up the same vocabulary.

The reason for the rebrand is real. Structured content is the fuel that powers AI agents. Whoever owns the layer the agents read from owns the workflow that follows. Search distribution shifted in the late nineties. Social distribution shifted in the late noughties. Agent distribution is shifting now, and the vendors who run their planning cycle on quarterly earnings can already see the line. They're racing to claim the first-mover position before the customer has finished evaluating the question.

That's fine, as far as it goes. The trouble is that the new label is the easy part. What lies underneath is the difficult part, and in most of these cases it's the same SaaS product the vendor was already selling, with a small adapter glued on the front.

## We have seen this script before

In 2015 every B2B software company became a "platform". The word arrived because Salesforce had just taught the market that platform companies traded at higher multiples than product companies, so every SaaS vendor adopted the label. Some of them were real platforms, in the sense that third parties could build self-contained businesses on top of them, and what those businesses ran on belonged to anyone who wrote against the API. Most just added an integrations page and rewrote the homepage.

The platform claims that survived the cycle were the ones where the foundation the customer ran on belonged to them. On the open web that turned out to be an HTML page on a domain the publisher owned. On iOS and Android it was a binary that could be archived, re-signed, and installed elsewhere when the store relationship turned. With Salesforce, it was a schema customers could mostly export and rebuild on other infrastructure. The platform claims that didn't survive the cycle were the ones where, when the vendor relationship ended, the customer was left with nothing they could run anywhere else.

The same line is being drawn in 2026. The "AI Content Operating System" claims that will survive are the ones where what an agent runs against belongs to the publisher. The ones that won't are the ones where the vendor's database is still the only place that content can be read and validated.

## What does an agent actually run against?

You can describe every operating system by naming what it runs. On Unix that's a process. On the web that's an HTTP request against a URL. In Schema.org's vocabulary it's a typed thing with properties. Whatever the smallest item of execution turns out to be, the rest of the system is convenience built around it.

If a vendor sells you an "AI Content Operating System", the first question is straightforward: against what, exactly, does an agent execute? Is it a content record in the vendor's CMS? A schema definition stored against the vendor's GraphQL endpoint? A prompt template stored inside the vendor's authoring tool? An MCP tool call that the vendor's server resolves? Each of those choices brings a different commitment, different exit costs, and a different kind of long-term risk.

Three pressures will pull on whichever choice the vendor makes. First, the target has to be portable, because an agent can't guarantee it'll speak only one vendor's protocol throughout a multi-step workflow. Second, it has to be self-describing, because an agent can't afford to round-trip to a remote service every time it needs to know whether a record is current, in scope, or licensed for the use it's about to make. Third, it has to be verifiable on receipt, because an agent that cites a record without checking provenance produces hallucinations the user has no way to audit.

If the vendor's answer can't meet those three tests, the operating-system label is decoration. The customer is still buying a product. They will discover this when they try to take their content to a second agent platform and find that whatever it fetches only resolves inside the vendor's product walls.

## SaaS with an MCP server bolted on is not an operating system

The most common pattern in the new wave of "AI Content Operating System" launches is the vendor's existing SaaS CMS, plus an MCP server at the front door. The MCP server lets an AI agent call the vendor's existing API in a slightly more polite way. That's useful work. In many of these announcements it's also the only thing that has changed. The CMS still owns the content. The agent is still a guest. The vendor still owns the database, the auth boundary, and the contractual terms.

An MCP server is an interface, not a runtime. It's the modern equivalent of putting an OAuth-secured REST endpoint in front of a database in 2010 and calling it a platform. The interface is welcome. What runs underneath hasn't changed.

Three smell tests separate marketing from architecture. First, can the customer run whatever the agent fetches offline, against an unrelated one, without the vendor's authentication service in the loop? If not, that content is held in the vendor's database. Second, does it carry its own license terms, scope of use, audience, and status, or are those terms kept in the vendor's admin UI? If the terms are in the admin UI, an agent that retrieves the content downstream has no way to apply them. Third, when the content leaves the vendor's premises, does anything sign it as authentic? If nothing signs it, the agent has the content but can't tell whether it's current or fabricated.

Apply those three tests to most of the recent rebrands and the operating-system claim falls apart. The product is fine. The product was always fine. The "operating system" label is just oversold.

## Cog files

I have been working through this question for two years, in conversations with publishers, AI vendors, accessibility regulators, and the AI agents themselves. The answer that keeps surviving contact with reality is the cog file.

A cog file is a portable, machine-readable piece of content that an agent can read, validate, and act on without a human in the loop. It carries its own contract. License terms, audience, status, scope, provenance, and integrity signature are stored inside the file rather than in a remote database the agent has to query. It's delivered as markdown plus YAML frontmatter, a format that every modern AI tool, every static-site engine, and every content pipeline already parses without any vendor-specific software in the path.

Cog files come in two forms that mirror what an agent needs from content. An info-cog describes something: a product page, a policy, a glossary entry, a service description, a knowledge-base article, a manuscript chapter. An action-cog does something: it contains a runbook an agent can execute, a prompt template that names its own model and tools, a workflow with declared inputs and outputs. Both classes are explicit, so the agent doesn't have to infer intent from prose.

That answers the question. An agent runs against a cog file. The interface is markdown plus YAML, which has a thirty-year head start on every proprietary content format. The verification layer is REGINALD, which signs and indexes cog files so an agent can check, before quoting, that the file is current and from the named source.

The rest of the MX work has been pointing to this two-pillar pattern. MX makes content machine-readable. REGINALD makes it machine-trustworthy. The combined effect is fewer hallucinations, because agents cite attested facts rather than inferences. Lower inference cost and energy, because agents don't have to reconstruct meaning from unstructured text. Readiness for the provenance requirements that the EU AI Act, the European Accessibility Act, and emerging digital-records legislation are beginning to write into law.

**Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

None of this requires a vendor relationship. A publisher who writes content as cog files and signs them with REGINALD owns what the agent runs against on day one. If the authoring CMS shuts down, the file keeps working. If your chosen agent platform gets acquired and the API changes, the file keeps working. If a regulator asks who said this and when, the file answers.

## What to ask your CMS vendor

Five questions separate the vendors whose architecture will survive the cycle from the vendors who will quietly retire the operating-system label two years from now.

- What exactly does an agent execute against in your AI Content Operating System? Name it.
- Can I read and validate that without your software in the loop? Show me the file.
- Where do the license terms, scope, and provenance live: in the file, or in your database?
- What signs the content once it leaves your premises, so an agent can verify it's genuine and current?
- If your company is acquired and the API changes, what survives in the agent's hands? What needs to be rebuilt?

The answers separate vendors quickly. The ones who can name what an agent runs against, point at the file, and show the signature will still have customers operating their platforms in 2028. The ones who change the subject back to the dashboard, the integrations page, or the partner network are telling you, without meaning to, that they sold a product and called it infrastructure.

The vocabulary war has started. The architecture war comes next. Choose the vendors whose content keeps working when the vendor stops.

## Three ways forward

The first is hiring us. If your CMS is on the list above and you want a clear answer to those five questions for your own estate, that's what CogNovaMX does. We run audits that name the gaps where machine readers stumble and miss what you meant, we advise on what to change first, and we train teams to write and ship content that survives the agent layer.

The second is joining the work. I founded [The Gathering](https://tg.community), the open community building the standards behind all of this. The Gathering is vendor-neutral, run by editors, contributors, content authors, accessibility specialists, and AI engineers who want the agent web to be readable by everyone. If that describes your role, the door is open.

The third is reading the books. There are three: a [free introduction](https://mx.allabout.network/books/introduction.html), the [Handbook](https://mx.allabout.network/books/handbook.html), and [The Protocols](https://mx.allabout.network/books/protocols.html) (publishing in January 2027).
