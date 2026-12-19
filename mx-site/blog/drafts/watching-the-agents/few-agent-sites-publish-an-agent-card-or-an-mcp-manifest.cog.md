---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Few Agent Sites Publish an Agent Card or an MCP Manifest"
description: "BOTERNITY measured 11,684 reachable sites in an agent-focused ecosystem on 10 December 2026. Only 10.61% had an A2A agent card and 6.16% had an MCP manifest, and the snapshot found 138 MCP servers outside the official registry. Even among sites close to the agent world, the files that tell an agent what a site offers are still uncommon."
author: "Tom Cranstoun"
created: "2026-12-19"
modified: "2026-12-19"
version: "0.1"
category: "mx-content"
type: "blog-post"
tags: ["watching-the-agents", "agent-readiness", "boternity", "a2a", "mcp", "machine-experience"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/watching-the-agents/few-agent-sites-publish-an-agent-card-or-an-mcp-manifest.cog.md
  servedAt: https://mx.allabout.network/blog/drafts/watching-the-agents/few-agent-sites-publish-an-agent-card-or-an-mcp-manifest.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/blog/drafts/watching-the-agents/few-agent-sites-publish-an-agent-card-or-an-mcp-manifest.html
  stability: "stable"
  x-mx-contentState: "draft"
  partOf: https://mx.allabout.network/blog/drafts/watching-the-agents/
  refersTo:
    - https://mx.allabout.network/blog/drafts/watching-the-agents/
  contextProvides:
    - "BOTERNITY's study 'The agent web at scale: what sites offer to AI agents' says that on 10 December 2026 it measured 11,684 reachable sites in an ecosystem focused on agents."
    - "Of those sites, 10.61% had an A2A agent card and 6.16% had an MCP manifest, and the same snapshot found 138 MCP servers outside the official registry."
    - "The study says its sample leans towards the AI-agent ecosystem, not the whole web, and that a file served as an HTML page is counted as absent."
  x-mx-twinOf: https://mx.allabout.network/blog/drafts/watching-the-agents/few-agent-sites-publish-an-agent-card-or-an-mcp-manifest.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/drafts/watching-the-agents/few-agent-sites-publish-an-agent-card-or-an-mcp-manifest.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/drafts/watching-the-agents/few-agent-sites-publish-an-agent-card-or-an-mcp-manifest.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Few Agent Sites Publish an Agent Card or an MCP Manifest

Part of **[Watching the Agents](index.html)**, a record of how ready sites and businesses are for the agents that visit them.

This post looks at a December 2026 study by BOTERNITY Research, which counted how many sites in an agent-focused part of the web publish files meant for visiting software agents. Two of those files come up often below. An A2A agent card (A2A stands for agent-to-agent) lists the capabilities a site declares. An MCP manifest (MCP is short for Model Context Protocol) describes a server that accepts connections from agents.

When a study says most sites aren't ready for agents, the sample is usually the web at large. BOTERNITY's December 2026 study looks somewhere narrower: sites in a part of the web focused on agents. You might expect those sites to be well ahead. The figures say they're ahead of nothing very much.

## What BOTERNITY Measured

BOTERNITY Research published "The agent web at scale: what sites offer to AI agents", covering 10 to 19 December 2026. For the first snapshot it says: "On 2026-12-10, BOTERNITY measured 11,684 reachable sites in an ecosystem focused on agents."

Of those sites:

- **10.61%** had an A2A agent card, the file that lists the capabilities a site declares.
- **6.16%** had an MCP manifest, which describes a server that accepts connections from agents.
- The same snapshot found **138 MCP servers** outside the official registry.

So roughly one site in ten published an agent card, and about one in sixteen published an MCP manifest. BOTERNITY's own reading is that agent-facing publishing "is real but uneven".

## Read the Sample First

The study is careful about its limits: "The sample leans towards the AI-agent ecosystem, not the whole web." It also notes that "A file served as an HTML page is counted as absent." That makes the figures more striking, not less. If sites close to the agent world rarely publish these files, a general business site is unlikely to be doing better, although this study doesn't measure that.

The same page was updated on 19 December 2026 with a later, larger crawl. Its key figures put agent cards at 8.69% of reachable sites and MCP manifests at 6.67%. Those figures come from a different, wider crawl, so I wouldn't read the change from the 10 December percentages as a trend.

## What It Means for a Site Owner

An agent card or an MCP manifest is a small file, but it answers a question that would otherwise be left to guesswork: what can this site do, and how do I ask? A site without one isn't broken. It just leaves the agent to work things out from pages written for people.

Machine Experience (MX) is a practice of making content and actions readable and checkable by machines. From that point of view, the useful first step is modest: know what your site currently tells an agent, and decide on purpose what it should tell one.

## What I'd Check

If you run a site, here's a calm place to start. None of this needs a rebuild.

- Check if your site publishes an agent card or an MCP manifest, and whether either is served as the right kind of file rather than a web page.
- Read what those files say. Do they describe what your site offers now?
- Ask whether an agent that finds your site could tell what it may do there.

## Where Does Your Site Stand?

If you're curious what your own site tells the agents that visit it, we're happy to talk it through. No pressure, and no rush.

## Sources

BOTERNITY Research. (2026, December 19). *The agent web at scale: what sites offer to AI agents*. https://www.boternity.com/research/agent-web-at-scale
