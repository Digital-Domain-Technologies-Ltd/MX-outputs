---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Data Sovereignty and the Web We're Building"
description: "Understanding jurisdictional and ownership aspects of data sovereignty for web professionals building modern content systems."
author: "Tom Cranstoun"
created: "2026-04-02"
modified: "2026-11-10"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/data-sovereignty.cog.md
  servedAt: https://mx.allabout.network/blog/data-sovereignty.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "Understanding jurisdictional and ownership aspects of data sovereignty for web professionals building modern content systems."
  x-mx-twinOf: https://mx.allabout.network/blog/data-sovereignty.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/data-sovereignty.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/data-sovereignty.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Data Sovereignty and the Web We're Building

## Two Meanings

First meaning: where your data lives determines which laws apply to it. Store customer data on servers in Germany, and German law governs it regardless of where your company operates. Keep it in California, and you're subject to CCPA. This is data sovereignty as jurisdiction.

Second meaning: who controls your data. Can you export it? Can you move it to another platform? Who decides what happens to it? This is data sovereignty as ownership.

Both matter, but for different reasons.

## Jurisdiction Matters More Than You Think

The jurisdictional question isn't just for lawyers. If you're running an e-commerce site or handling customer information, server location affects everything from GDPR compliance to how law enforcement can access your data.

The US CLOUD Act lets American authorities demand data from US companies regardless of where it's stored. GDPR gives EU regulators power over any data about EU citizens. China, Russia, and India require certain data types to stay within their borders.

Cloud providers now offer region-specific data centers specifically for this reason. You choose where data lives, not just for performance but for legal protection.

This gets complicated fast. Medical data in the UK follows NHS requirements. Financial records face different rules in different countries. Most organisations need legal advice here, not technical expertise.

## Control Problem

But the second meaning, who controls your data, hits closer to home for most web professionals.

When you store content in someone else's platform, you accept their terms. They can change pricing. They can modify features. They can shut down entirely. Your data exists at their discretion.

Getting data out can be deliberately difficult. Many platforms make it easy to import content but provide minimal export functionality. Some use proprietary formats that lock you in. Others limit what you can extract through their APIs.

This creates real business risk. What happens when your CMS vendor doubles their prices? What if they drop a feature your site depends on? What if they go bankrupt?

The answer should be: you move to another platform. But if your data is trapped in proprietary formats or scattered across multiple systems with no clean export path, you're stuck.

## Self-Hosting Response

This has driven renewed interest in self-hosting and open source. Run your own servers, control your own data, answer to nobody but yourself.

It works. You own the infrastructure. You set the backup schedule. You choose when to upgrade. Nobody can change the rules on you.

But it requires resources. Someone needs to manage those servers, handle security updates, ensure backups run properly, deal with hardware failures. For many organisations, the overhead isn't worth it.

The middle ground is choosing platforms that respect data portability. Look for:

- Standard export formats
- Well-documented APIs
- Clear data ownership terms
- No vendor lock-in through proprietary formats
- Ability to run backups independently

GDPR actually mandates this for EU citizens. The right to data portability means platforms must provide your data in a structured, machine-readable format that works with other services.

## What This Means for Machine Experience

Here's where this connects to how we build websites.

Machine Experience, designing for AI agents as well as humans, has implications for data sovereignty. When you structure content properly, when you use semantic markup, when you make data machine-readable, you're making it portable.

An AI agent that can parse your content structure can also help you migrate that content. A well-structured website using standard HTML, proper schema markup, and clear data relationships is far easier to move than a proprietary system with custom formats.

If Claude or ChatGPT can understand your site structure well enough to answer questions about it, that same structure makes data extraction straightforward. Good MX is good data portability.

The docs/for-ai approach I've been developing works both ways. Documentation that helps AI assistants understand your system also helps humans migrate away from it if needed. Clear structure, explicit relationships, semantic markup, these serve both purposes.

## AI Sovereignty Question

### Who Controls AI Processing

There's a third aspect emerging: who controls the AI models that process your data?

When you send content to ChatGPT or Claude, where does that data go? Who has access? What happens to it? These are sovereignty questions too.

Some organisations now require AI processing to happen locally or within specific jurisdictions. They want models running on their infrastructure, not external services. This is digital sovereignty extended to AI.

The recent launches from companies like IBM Sovereign Core and similar initiatives show this isn't theoretical. Organisations want AI capabilities without losing control over where processing happens or who can access the data.

This jurisdictional complexity extends to training data itself. When an LLM trains on content from China, Russia, or EU jurisdictions with GDPR constraints, does that training data carry jurisdictional restrictions forward? If an LLM ingested content subject to "right to be forgotten" requests in Germany, can it use that information when operating in the US?

To address this, MX: The Protocols (publishing January 2027) proposes a new metadata pattern: the `ai-jurisdiction-restriction` meta tag. This experimental pattern would let content creators signal when their content originates from or is subject to jurisdictional constraints-whether that's GDPR in the EU, content controls in China or Russia, or other regional restrictions. Of course, you could use robots.txt directives or the noindex meta tag to prevent AI ingestion entirely, but that excludes your content from everywhere-search engines, AI agents, and all automated discovery. The `ai-jurisdiction-restriction` approach offers nuance: content remains discoverable whilst signaling jurisdictional constraints. It's a proposed standard, not yet adopted, but follows the same forward-compatible pattern as other AI metadata tags. The goal is giving agents explicit signals about jurisdictional origin and potential legal constraints, rather than forcing them to guess.

For web developers and content managers, this means considering:

- Where AI-enhanced features send data
- Whether you can run equivalent processing locally
- What data you're sharing with third-party AI services
- Who has access to the results
- Whether content should carry jurisdictional markers for training data transparency

## Practical Steps

If data sovereignty matters to your organization, and increasingly, it does, here's where to start:

Know where your data lives. Not just which provider, but which physical region. This determines legal jurisdiction.

Understand your export options before you need them. Can you get a complete backup in usable formats? Test the process.

Read the contracts. Who owns the data? What rights does the platform claim? What happens when you leave?

Choose platforms that support standard formats. Proprietary systems create lock-in whether intentional or not.

Build with portability in mind. Even if you're not planning to move platforms, structure content and data so that migration would be possible.

For AI features, understand the data flow. Where does processing happen? Can you run it locally if needed? What data leaves your control?

## Connection to MX

I'm finishing two books on Machine Experience that launch in April. One of the patterns I keep seeing: websites built for machine comprehension are also built for data sovereignty.

When you make structure explicit, when you use standard semantic markup, when you document relationships clearly, you're not just helping AI agents understand your content. You're making your data portable, accessible, and yours.

Good MX means Claude or ChatGPT can help users find information on your site. It also means you can extract, migrate, and control that information when you need to.

Data sovereignty and Machine Experience aren't separate concerns. They're two aspects of building systems that work well in a world where both humans and AI agents interact with your content.

The websites that handle this well will have clean structure, semantic markup, clear documentation, and straightforward data models. They'll work for screen readers, search engines, AI agents, and migration tools, all for the same reason.

Structure is freedom. Make it machine-readable and you make it portable.
