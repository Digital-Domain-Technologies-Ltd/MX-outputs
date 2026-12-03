---
"@context": https://mx.allabout.network/canon/context.json
title: "Google Just Added an Agentic Browsing Score to PageSpeed Insights"
description: "PageSpeed Insights now scores a site's Agentic Browsing alongside Performance and Accessibility, checking whether AI agents can browse it and whether its WebMCP integration is correct. What that means for anyone building machine-readable pages."
author: "Tom Cranstoun"
created: "2026-07-02"
modified: "2026-11-28"
type: "blog-post"
tags: ["agentic-browsing", "webmcp", "pagespeed-insights", "agent-web", "mx-readiness"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/agent-web/google-scores-agentic-browsing-in-pagespeed-insights.md
  servedAt: https://mx.allabout.network/blog/drafts/agent-web/google-scores-agentic-browsing-in-pagespeed-insights.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  x-mx-tityraMentioned: true
  contextProvides:
    - "PageSpeed Insights now scores a site's Agentic Browsing alongside Performance and Accessibility, checking whether AI agents can browse it and whether its WebMCP integration is correct. What that means for anyone building machine-readable pages."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/agent-web/google-scores-agentic-browsing-in-pagespeed-insights.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/agent-web/google-scores-agentic-browsing-in-pagespeed-insights.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Google Just Added an Agentic Browsing Score to PageSpeed Insights

I saw this in a screenshot doing the rounds on LinkedIn in July 2026, so I went and checked it myself. Open PageSpeed Insights on a live URL and, alongside the familiar Performance, Accessibility, Best Practices and SEO scores, there's now a fifth: **Agentic Browsing**.

The description Google ships with it is blunt about where it stands: "These checks ensure high-quality, browsable websites for AI agents and validate the correctness of WebMCP integrations. This category is still under development and subject to change." The screenshot I saw showed a site scoring 2 out of 3 on it.

That's a small line of text doing a lot of work.

## Why this is not just another score

Performance told you whether a page loads fast for a human. Accessibility told you whether a screen reader can use it. Agentic Browsing asks a new question of that same page: can an AI agent browse it, understand it, and act on it? Google has built that question into its own flagship audit tool rather than leave it to third-party checkers. It's the clearest signal yet that "readable by an agent" is becoming a first-class property of a well-built page, on the same footing as "fast" and "accessible".

That's exactly the question MX exists to answer. MX is to machines what UX is to users: MX asks whether a machine can understand and act on a page, the way UX asks the same of a human. Seeing that question turn up inside PageSpeed Insights, unprompted, from Google, is the kind of external corroboration that's worth more than any amount of us saying it ourselves.

## What WebMCP actually is

The other half of the description names WebMCP, so it helps to be precise about what that is. WebMCP is a proposal incubated at W3C, with Microsoft's Edge team leading it. It lets a web page run its own MCP server and expose tools an agent can call in place, under the user's existing signed-in session and the browser's existing security model. It's the missing piece in a story I've told before on this blog. An assistant can read your prescription renewal form perfectly and still can't submit it, because the session belongs to the browser and nobody gave the agent a way to press the button.

WebMCP is the action layer. It answers "what can an agent *do* here, and how does it ask permission." MX sits one layer over from that. MX answers "what *is* this, where did it come from, and how should it be interpreted." A page can have a flawless WebMCP integration and still be unreadable if its content carries no provenance, no context, and no signal of who stands behind it. The two are complementary, not competing: WebMCP without MX gives an agent a lever to pull with no idea what it's attached to; MX without WebMCP gives it a trustworthy description of a page whose controls it still can't reach.

## Early, unstable, and worth tracking anyway

I want to be straight about the caveat in Google's own text: this category is still under development and subject to change. A 2 out of 3 score tells you almost nothing about what a 3 out of 3 will require in six months. Whatever checks survive to general availability will most likely become the de facto benchmark for agent-readiness, the same way Core Web Vitals quietly became one for performance. Nobody voted for that outcome either time. It just happened because the tool was already sitting on every developer's desk.

That's worth building towards now, not after the rubric settles. If your site isn't yet thinking about what an agent sees when it browses your pages, this is as good a prompt as you'll get to start.

## Further reading

This adds to the wider story in the agent-web series. [The Agent Web Looks a Lot Like 1995](https://mx.allabout.network/blog/the-agent-web-looks-like-1995.html) covers the standards gap across MCP, A2A, UCP, and WebMCP. [What AI Crawlers See When They Can't Run Your JavaScript](https://mx.allabout.network/blog/server-side-rendering-for-ai.html) covers the precondition that has to hold before any of this works at all. If you want to see where your own site currently stands, [Tityra](https://tityra.com) runs a free AX (Agent Experience) Audit of up to 10 pages.
