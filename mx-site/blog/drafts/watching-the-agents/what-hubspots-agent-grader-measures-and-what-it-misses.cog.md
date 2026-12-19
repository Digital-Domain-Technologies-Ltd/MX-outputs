---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "What HubSpot's Agent Grader Measures, and What It Misses"
description: "HubSpot's free Agent Grader sends a browsing agent through a site like a buyer and scores it out of 100. We ran mx.allabout.network through it on 18 December 2026 and scored 78, with two useful catches. The 25 leaderboard sites score 91 to 97, and 45 of the 100 points go to chat, forms and booking, which says more about a sales funnel than about what a machine can read, trust and check."
author: "Tom Cranstoun"
created: "2026-12-19"
modified: "2026-12-19"
version: "0.1"
category: "mx-content"
type: "blog-post"
tags: ["watching-the-agents", "agent-readiness", "agent-grader", "hubspot", "leaderboard", "machine-experience"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/watching-the-agents/what-hubspots-agent-grader-measures-and-what-it-misses.cog.md
  servedAt: https://mx.allabout.network/blog/drafts/watching-the-agents/what-hubspots-agent-grader-measures-and-what-it-misses.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/blog/drafts/watching-the-agents/what-hubspots-agent-grader-measures-and-what-it-misses.html
  stability: "stable"
  x-mx-contentState: "draft"
  partOf: https://mx.allabout.network/blog/drafts/watching-the-agents/
  refersTo:
    - https://mx.allabout.network/blog/drafts/watching-the-agents/
  contextProvides:
    - "HubSpot's Agent Grader graded mx.allabout.network 78/100 on 18 December 2026: Findability 14/25, Legibility 28/30, Chatability 4/10, Convertability 32/35, ranked #1087 globally."
    - "The report said /llms.txt on mx.allabout.network returned a web page rather than a text file; at 00:04 UTC on 19 December 2026 it served plain text."
    - "Asked by name, Gemini described CogNovaMX as a Matrix homeserver, reasoning from the mx. subdomain."
    - "The Agent Grader leaderboard on 19 December 2026 listed 25 sites from 24 companies scoring 91 to 97."
    - "Agent Grader gives 10 points to Chatability and 35 to Convertability, 45 of 100 in total."
  x-mx-twinOf: https://mx.allabout.network/blog/drafts/watching-the-agents/what-hubspots-agent-grader-measures-and-what-it-misses.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/drafts/watching-the-agents/what-hubspots-agent-grader-measures-and-what-it-misses.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/drafts/watching-the-agents/what-hubspots-agent-grader-measures-and-what-it-misses.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# What HubSpot's Agent Grader Measures, and What It Misses

Part of **[Watching the Agents](index.html)**, a record of how ready sites and businesses are for the agents that visit them.

HubSpot has put out a free public tool called Agent Grader. You give it a domain, and a few minutes later it returns a score out of 100 and a list of fixes. That alone is worth noticing. When a large marketing company builds a grader for how agents use websites, mainstream marketing teams have started to treat machines as visitors to their sites, not just people.

We ran our own site, mx.allabout.network, through it on 18 December 2026. Then we read its leaderboard.

## How It Scores

Agent Grader plays a buyer's agent. It asks ChatGPT and Gemini five buyer searches each, without naming the business, and counts how often they name it. Then it sends a browsing agent through the site to answer buyer questions, try any chat, and fill in an enquiry or booking form. It stops before pressing send.

The 100 points are split four ways:

- **Findability (25):** does the business show up in machine assistants, and can an agent find the booking page?
- **Legibility (30):** can an agent answer five common buyer questions and cite a source?
- **Chatability (10):** "Can an agent talk to your website's chatbot or agent endpoint?"
- **Convertability (35):** "Can an agent fill out a form and pick a time to meet?"

## Our Own Result: 78 out of 100

mx.allabout.network scored **78**, ranked #1087 globally.

| Category | Score |
|---|---|
| Findability | 14/25 |
| Legibility | 28/30 |
| Chatability | 4/10 |
| Convertability | 32/35 |

Some of that is fair and useful. Legibility was strong: the agent answered all five buyer questions with a source. Convertability was strong too: the agent found the enquiry form, chose the right service and filled every required field, with no CAPTCHA in the way.

Chatability was 4 out of 10, even though the site publishes an agent card at `/.well-known/agent-card.json`. The card earned the 4 points. The other 6 were lost because there is no chat widget. Findability was 14 out of 25, mostly because neither assistant named us in its buyer searches.

It also caught two things worth knowing:

- **`/llms.txt` returning a web page.** The report said "/llms.txt answers with a web page (an app shell or a not-found page), not a text file." When we checked again shortly after midnight on 19 December 2026, `/llms.txt` served plain text as it should. Whether the grader saw a short fault or misread the response, it is the kind of small, concrete check that is easy to miss.
- **Gemini mistaking us for something else.** Asked by name what CogNovaMX is, ChatGPT answered accurately. Gemini said: "Based on the URL structure and naming conventions, CogNovaMX (mx.allabout.network) is a Matrix homeserver." It guessed from the `mx.` subdomain. That answer wasn't counted in the score, but it shows how a machine assistant can fill a gap with a confident guess when it hasn't read the site.

## What the Leaderboard Shows

The leaderboard lists "The 25 highest-scoring sites graded so far, by each site's latest grade." On 19 December 2026 those 25 sites, from 24 companies, scored between 91 and 97. The top five rows were neuronic.com (97), qase.io and airbyte.io (95), and airbyte.com and checklyhq.com (94).

Reading across the rows:

- Every leaderboard site scored 28 or 30 out of 30 on Legibility, and 32 or 35 out of 35 on Convertability.
- 12 of the 25 rows scored 4 out of 10 on Chatability, the same as us, and still reached 91 to 93.
- Only one site, bryantworks.com, scored full marks on Chatability, and it had the lowest Findability on the board, 17 out of 25.

So a chat widget is not what puts a site at the top. What the top sites share is pages an agent can answer buyer questions from, and a form or booking route it can complete.

## What It Rewards, and What It Leaves Out

Even so, 45 of the 100 points, Chatability and Convertability together, go to talking to a chat widget, filling in a lead form and picking a time to meet. That is a sales funnel. It is a reasonable thing for a marketing company to measure, and a buyer whose agent wants to book a demo will care about it.

But it is only part of what it means for a site to be ready for machines. The score does not tell you:

- whether the page structure says what each part of the page is, beyond basic organisation data;
- whether the site is accessible, which helps machines as well as people;
- whether a machine can tell who published something, when, and whether it has been checked or changed;
- whether the site declares its terms, its actions and what an agent may do.

A site can score in the nineties on a buyer journey and still leave a machine guessing about those things. A site without a chat widget can lose points while serving machines well through declared, readable pages. Machine Experience (MX) is a practice of making content and actions readable and checkable by machines, and from that point of view the missing half matters as much as the measured half.

The grader's results also come from machine assistants and a browsing agent, so answers can vary from one run to the next. The report itself says: "Answers vary over time and from one person to the next."

## What Comes Next

We plan to run a repeatable audit, using the same checks every time, across the 24 companies on the leaderboard, and compare those results with their Agent Grader scores. The question is simple: are the sites that score highest on a buyer journey also the ones a machine can read, trust and check? We'll share what we find here.

## How Does Your Site Read to a Machine?

If you're curious how your own site reads to the machines that visit it, beyond whether an agent can fill in a form, you're welcome to try it and see. No pressure, and no rush.

## Sources

HubSpot Agent Grader (2026, December 18). *Agent Grader: mx.allabout.network · 78/100*. https://agentgrader.org/agentgrader/r/TvCw3aWE

HubSpot Agent Grader (2026, December 19). *Leaderboard: the sites most ready for AI agents*. https://agentgrader.org/leaderboard

HubSpot Agent Grader (2026). *Agent Grader by HubSpot: Is your website ready for AI agents?* https://agentgrader.org/
