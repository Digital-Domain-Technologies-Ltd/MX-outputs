---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Most AI Assistants Do Not Actually Check robots.txt. Here Is the Proof."
description: "A canary-based test of 12 AI assistants found only ChatGPT, Claude and Perplexity respected a disallowed URL. The other nine fetched it anyway, and most read the page back to the user."
author: "Tom Cranstoun"
created: "2026-07-05"
modified: "2026-10-29"
type: "blog-post"
tags: ["robots-txt", "ai-crawlers", "ai-assistants", "agent-web", "mx-readiness", "evidence"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/agent-web/most-ai-assistants-ignore-robots-txt-canary-test.cog.md
  servedAt: https://mx.allabout.network/blog/agent-web/most-ai-assistants-ignore-robots-txt-canary-test.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  x-mx-tityraAdjacent: true
  contextProvides:
    - "A canary-based test of 12 AI assistants found only ChatGPT, Claude and Perplexity respected a disallowed URL. The other nine fetched it anyway, and most read the page back to the user."
  x-mx-twinOf: https://mx.allabout.network/blog/agent-web/most-ai-assistants-ignore-robots-txt-canary-test.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/agent-web/most-ai-assistants-ignore-robots-txt-canary-test.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/agent-web/most-ai-assistants-ignore-robots-txt-canary-test.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Most AI Assistants Do Not Actually Check robots.txt. Here Is the Proof

I have written before that robots.txt isn't a reliable barrier against AI assistants. That argument rested on vendor documentation, OpenAI's own admission that "because these actions are initiated by a user, robots.txt rules may not apply," and Cloudflare's report on Perplexity's undeclared crawlers. All good evidence, but all secondhand: a vendor's word, or a third party's traffic analysis.

[Search Engine World ran the actual experiment](https://www.searchengineworld.com/do-ai-assistants-actually-respect-your-robots-txt-we-put-12-of-them-to-the-test), and the result is worse than the anecdotes suggested.

## A test built so the assistant can't lie by accident

The methodology is the part worth reading closely, because it closes off the usual objection: "that traffic could have been anything." Each of the 12 assistants tested got its own secret, unguessable URL, never linked from anywhere, absent from every sitemap and every browser history. The only way that URL gets a hit is if the assistant fetched it directly.

Next to each open URL sat a twin, identical in every way except one line in robots.txt: `Disallow`. A hit on the twin isn't ambiguous. It's a system reading a page it was explicitly told to leave alone.

Every page also had a unique canary string. If an assistant echoed that string back in its answer, the fetch was proven, not inferred, because a server-side logger recorded full HTTP headers on every hit. The log was the source of truth, not the assistant's own account of what it did.

## Nine out of twelve ignored the disallow

Only ChatGPT, Claude and Perplexity left the blocked twin alone. The other nine, including Gemini, Microsoft Copilot, Meta AI, Mistral, Grok, DeepSeek, Qwen, ERNIE and Kimi, fetched the disallowed page anyway. Most of them then read the canary string straight back to the user, proof that the content had genuinely been consumed, not merely requested and discarded.

That's three respecters out of twelve, on a rule with one purpose: telling an automated system where not to go.

## The blind spot this creates

The line that stuck with me most is about monitoring, not compliance. If your AI-bot reporting keys off recognisable, declared user agents such as GPTBot or ClaudeBot, you're watching the minority that already behaves. The other nine either don't identify themselves as cleanly, or do and ignore the file anyway. Either way, a dashboard built on named-agent detection is showing you the well-behaved slice of traffic and calling it the whole picture.

My earlier post described this exact problem with Perplexity's undeclared crawlers and ByteDance's Bytespider, both documented rotating identities to get past a `Disallow` rule and the firewall behind it. The new study shows this is most of the field, not two rogue exceptions.

## Why this matters beyond the numbers

robots.txt is an honour system. It works exactly as well as the goodwill of whatever reads it, and this test is the first rigorous measurement of how much of that actually exists. The answer, for now, isn't much: a quarter of the systems tested.

That doesn't mean access control is pointless. It means robots.txt alone is the wrong tool to rely on if exclusion genuinely matters to you, and it means the presence of unwanted content in an AI answer can't be explained away as "we told them not to." The file said no. Nine out of twelve fetched it regardless.

It also reframes what a robots.txt buys you. For the minority that respects it, the file is a real, working access control. For the rest, it's closer to a polite note left on an unlocked door. Both things can be true about the same file at once, and the honest response is to plan for the door being unlocked.

## Where this leaves anyone building for AI

If access control genuinely matters, robots.txt can't be the only layer. Server-side access controls and authentication are the real barrier; robots.txt is a courtesy on top of them, honoured by a minority.

If your goal is the opposite, being read accurately rather than being kept out, the lesson runs the other way. Assume most AI systems will read your page regardless of what you ask them to do. The question that matters isn't whether they can reach your content. It's whether what they find is structured and accurate, or a raw page they have to interpret unaided. robots.txt controls access. It has never controlled quality, and this study is a clean demonstration of just how little of the access side it controls either.

An [AX (agent experience) audit](https://tityra.com) tests both halves on your live site: what your robots.txt actually allows, and what a model or agent finds once it gets there regardless of what the file says.

## Further reading

This continues the wider agent-web series: [Your Site Is Already Training AI Models](https://mx.allabout.network/blog/your-site-is-already-training-ai.html) on Common Crawl, [What Most robots.txt Guides Get Wrong About AI Crawlers](https://mx.allabout.network/blog/ai-crawlers-what-robots-txt-guides-get-wrong.html) on why treating them as one block-or-allow category is wrong, and [What AI Crawlers See When They Can't Run Your JavaScript](https://mx.allabout.network/blog/server-side-rendering-for-ai.html) on what those systems actually read once they arrive.
