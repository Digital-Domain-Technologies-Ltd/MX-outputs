---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "From Utrecht to CloudFest Hackathon 2027"
description: "How a conversation at Open Source CMS in Utrecht became an agent comprehension project for the CloudFest Hackathon 2027, starting with WordPress and built for any CMS."
author: "Tom Cranstoun"
created: "2026-12-03"
modified: "2026-12-05"
category: "mx-content"
type: "blog-post"
tags: ["cloudfest", "cloudfest-hackathon-2027", "agent-comprehension", "wordpress", "cms", "open-source", "hackathon"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/from-utrecht-to-cloudfest-hackathon-2027.cog.md
  servedAt: https://mx.allabout.network/blog/from-utrecht-to-cloudfest-hackathon-2027.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  x-mx-tityraMentioned: true
  contextProvides:
    - "The origin and shape of CogNovaMX's CloudFest Hackathon 2027 agent comprehension project: page selection by the owner, local processing for unpublished content, WordPress first with CMS-neutral building blocks, and how a sponsor can take part."
  x-mx-twinOf: https://mx.allabout.network/blog/from-utrecht-to-cloudfest-hackathon-2027.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/from-utrecht-to-cloudfest-hackathon-2027.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/from-utrecht-to-cloudfest-hackathon-2027.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# From Utrecht to CloudFest Hackathon 2027

CogNovaMX is bringing a project to the CloudFest Hackathon 2027, an open-source hackathon held at Europa-Park in Rust, Germany, from 12 to 14 March 2027. The project measures how well an AI agent understands the pages of a website, starting with WordPress. This post covers where the idea came from, what the team will build, and how a sponsor can take part.

The idea began at Boye & Co's open-source CMS conference in Utrecht, where conversations with CloudFest sparked a plan for the 2027 hackathon. The original concept was a WordPress tool comparing how people see a page with how an AI agent reads it.

In follow-up discussions, CloudFest mentor Alain Schlesser helped shape the idea into a project focused on agent comprehension: how well it understands a page, and how site owners can improve that understanding.

At its heart, this is a live check of how well an AI agent understands the pages a site owner selects. It's intentionally a simpler check than the agent experience (AX) audit at [Tityra.com](https://tityra.com/), which looks at a website as a whole.

Utrecht, where attendees agreed the [Utrecht Statement](https://www.boye-co.com/open-source/utrecht-2026-statement/), also led to a unified CMS model: a shared language for describing CMS data across systems. The aim is to bring TYPO3, Adobe Experience Manager (AEM), Edge Delivery Services (EDS), Intent CMS (CogNovaMX's content model) and brXM into agreement to work towards it. The hackathon project starts with WordPress. Its building blocks (the intent profile, the question sets, the measuring service and the scoring) don't depend on any one CMS, so those platforms can add their own integrations after the hackathon. That's how we "grow the pie": making the work useful across every CMS rather than limiting it to one platform.

Site owners will choose which pages to check. Local processing will be available for checks involving unpublished content, alongside foundation models, and nothing unpublished leaves the site without consent. The team will focus on the human work: writing fair questions and deciding what the scores mean.

A sponsor could send people to build with the team, lead or co-lead the project, or give support without sending anyone. [CloudFest](https://hackathon.cloudfest.com/) is happy to discuss sponsorship options.
