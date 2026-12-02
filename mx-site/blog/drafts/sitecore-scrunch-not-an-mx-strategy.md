---
"@context": https://mx.allabout.network/canon/context.json
title: "The AI Brand Report Is Free, and Your Pages Still Need Fixing"
description: "Salesforce gives away a ChatGPT visibility check through Palmata, and Sitecore owns Scrunch for the edge. Diagnosis got cheap; the fix is in your own files."
author: "Tom Cranstoun"
created: "2026-06-17"
modified: "2026-12-02"
type: "blog-post"
tags: ["palmata", "salesforce", "scrunch", "aeo", "ai-visibility", "mx-foundations", "provenance"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/sitecore-scrunch-not-an-mx-strategy.md
  servedAt: https://mx.allabout.network/blog/drafts/sitecore-scrunch-not-an-mx-strategy.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "Salesforce offers a no-cost, one-off Palmata check (450 ChatGPT prompts) after Benioff promoted it on 18 Nov 2026; Sitecore acquired Scrunch for about $225M in June 2026. Both diagnose how AI describes a brand; neither changes what the source file carries when it leaves the website."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/sitecore-scrunch-not-an-mx-strategy.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/sitecore-scrunch-not-an-mx-strategy.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The AI Brand Report Is Free, and Your Pages Still Need Fixing

If you want to know what ChatGPT tells buyers about your company, you can find out this afternoon for nothing. That's the useful part of the November 2026 news, and it moves the real question somewhere else: once you've seen the answer, what do you change, and where?

On 18 November 2026, Marc Benioff bid SEO goodbye and promoted Palmata, a Salesforce tool that checks how AI assistants describe a company. [State of Brand reported](https://www.thestateofbrand.com/news/salesforce-palmata-ai-search-visibility) that Salesforce will run 450 prompts on ChatGPT and hand back the results, recommended changes and a simulation of what those changes might do, one per brand, free, with no credit card. Contentful launched Palmata in June, in its own newsroom announcement, and Salesforce closed its Contentful deal in September.

So the diagnosis is now a commodity. A visibility report that a startup charged for in spring is a lead magnet from the biggest CRM vendor by autumn.

## What the report can and can't show you

The paid Palmata tier, according to the same State of Brand piece, lets a team inspect a particular answer, see which pages the assistant consulted and try out a proposed edit. That's handy. It tells you the old product page is the problem.

What it doesn't do is fix the old product page. Somebody on your team still has to own that page, correct it, date it and make sure the PDF version, the partner portal copy and the slide in the sales deck all match. The tool points at the file. The file is where the work is.

## Sitecore went to the edge instead

Sitecore took a different route. It [bought Scrunch in June](https://www.sitecore.com/company/newsroom/press-releases/2026/06/sitecore-acquires-scrunch-to-help-brands-influence-discovery--and-buying-decisions) for about $225 million, [according to Bloomberg](https://www.bloomberg.com/news/articles/2026-06-03/sitecore-said-to-acquire-scrunch-for-225-million). Scrunch's Agent Experience Platform serves pages tuned for machine visitors at the delivery layer, and State of Brand notes it can show which AI agents visited which pages and tell a retrieval request from a training crawl.

That's clever, and it's useful for the web team. But it works on the HTTP requests it can see. The whitepaper someone downloaded and dropped into their company's AI assistant, the spreadsheet shared on Drive, the deck emailed to a prospect: none of those pass through the edge. They reach the machine carrying whatever the file itself says, and usually that's very little. No owner, no date it was last checked, no statement of whether it's still current.

## Both deals buy the view, not the source

Put the two moves side by side. Salesforce bought Contentful and now gives away the report. Sitecore bought Scrunch and reshapes pages on the way out. Both are about seeing and steering what machines say about you. Neither changes what your documents carry when they leave your website.

I'm not knocking either tool. If your board asks how the brand looks in ChatGPT, run the free report and you'll have an answer by lunch. But a monthly dashboard of answers you didn't like is a symptom log. The cure sits upstream, in the content you publish.

## What to do with your free report

Here's a test you can run before your next board meeting. Get the Palmata report, or the visibility dashboard you already pay for, and pull out the pages it says the assistant consulted. Pick the three that came back with the worst answers. For each one, open the source file and check three things: does it name an owner, does it say when it was last reviewed, and does it say plainly what's current and what's been retired? Then find the PDF or deck that makes the same claim and check it too.

If those answers live only in someone's head or in the CMS admin screen, a machine reading the file can't see them. Fix that in the file itself, and the next report has something better to quote. If you want a format for carrying that metadata inside the document, the [MX protocols](https://mx.allabout.network/) are open and published under the MIT licence.

---

*MX is published under the MIT licence, so anyone may implement it. CogNovaMX stewards it and dogfoods it on the repository and site behind MX: The Protocols. Ownership and governance pass to the Gathering after donation. REGINALD is the proprietary CogNovaMX implementation that runs on it. Neither grants regulatory compliance. Both produce verifiable, queryable evidence - the documentation a team must keep anyway, now structured so a machine can check it.*
