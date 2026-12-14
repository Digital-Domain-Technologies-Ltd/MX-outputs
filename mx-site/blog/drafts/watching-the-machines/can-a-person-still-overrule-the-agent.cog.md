---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Can a Person Still Overrule the Agent?"
description: "An EY survey reported by Fortune found 41% of companies let AI agents approve major decisions, while only 6% can reliably catch and undo mistakes. Days earlier, the UK ICO said a person only counts as involved if they can genuinely review and overrule the system. Review and undo are what make an agent safe to trust."
author: "Tom Cranstoun"
created: "2026-12-13"
modified: "2026-12-13"
version: "0.1"
category: "mx-content"
type: "blog-post"
tags: ["watching-the-machines", "governance", "human-review", "ai-agents", "undo", "standards", "machine-experience"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/watching-the-machines/can-a-person-still-overrule-the-agent.cog.md
  servedAt: https://mx.allabout.network/blog/drafts/watching-the-machines/can-a-person-still-overrule-the-agent.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  partOf: https://mx.allabout.network/blog/drafts/watching-the-machines/
  refersTo:
    - https://mx.allabout.network/blog/drafts/watching-the-machines/
  contextProvides:
    - "Fortune reported on 11 December 2026 that an EY survey of 1,754 senior leaders found 99% of organisations using AI agents had at least one issue or near miss in the past 12 months, 41% let agents make or approve material business decisions, and only 6% had an agentic chain of control that can monitor agents, detect runaway behaviour and recover from incorrect actions."
    - "AI Ethiquettes reported on 12 December 2026 that Australia's duty to disclose when software shapes important decisions about people took effect on 10 December, and that the UK ICO said on 9 December that a person only counts as involved if they can genuinely review and overrule the system."
    - "The MX reading: an agent can be given authority, but a person needs a record of what it did, the ability to review it and a way to undo it."
  x-mx-twinOf: https://mx.allabout.network/blog/drafts/watching-the-machines/can-a-person-still-overrule-the-agent.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/drafts/watching-the-machines/can-a-person-still-overrule-the-agent.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/drafts/watching-the-machines/can-a-person-still-overrule-the-agent.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Can a Person Still Overrule the Agent?

Part of **[Watching the Machines](https://mx.allabout.network/blog/drafts/watching-the-machines/)**, a record of how the companies shipping AI treat the people who own the devices and write the content.

Agents are being handed real authority. The question that follows is a simple one: if an agent gets something wrong, can a person see it, review it and put it right? Two reports from December 2026, one a survey and one a regulator's guidance, point at the same gap.

## What the Survey Found

On 11 December 2026, Fortune reported a survey by EY (Ernst & Young), carried out with Oxford Economics, of 1,754 senior leaders. "99% of organizations using AI agents reported at least one issue or near miss in the past 12 months that required intervention or remediation." "Forty-one percent said they let agents make or approve material business decisions." Only 6% reported what EY calls an "agentic chain of control", meaning "they can monitor agents, detect runaway behavior, and recover from incorrect actions across most or all of them."

Fortune is careful with the headline number, and so should we be. "The 99% figure includes incorrect actions caught before they had any effect, and the survey didn't measure severity." A near miss that was caught is a check that worked. Fortune also reports that organisations with that chain of control were more likely to report time or cost savings from agents, 64% versus 39%, and that EY notes the link is a correlation, not proof of cause.

The quieter point comes from Atul Arya of Blackstraw, reported by Fortune: failures are usually a slow drift rather than a blowup, an agent doing "something slightly outside what it should" until someone notices. Drift is hard to spot without a record.

## What the Regulators Said

On 12 December 2026, AI Ethiquettes summed up the week in AI rules. "Australia's duty to disclose when software shapes important decisions about people took effect on 10 December, a day after the UK's data regulator finalised its own guidance." Under the Australian rule, organisations covered by its Privacy Act must say in their privacy policies when computer programs, including AI, make or substantially shape decisions that could seriously affect someone, such as on a loan or a job.

The UK line is the one I'd underline. As the AI Ethiquettes roundup reports it, "The UK Information Commissioner's Office said on 9 December that a person only counts as involved if they can genuinely review and overrule the system, and that using a supplier's tool does not shift responsibility." A human who rubber-stamps what an agent did isn't really reviewing it. And buying the tool from someone else doesn't move the responsibility away from you.

## Why This Is an MX Question

Machine Experience is about making what a system does readable and checkable, by people and by machines. When an agent approves a refund, scores an application or changes a record, someone later needs to know what it did, what it read and who can overrule it.

That points to three plain habits:

- **Keep a record.** Write down what the agent did, when and on what basis, so drift can be noticed.
- **Make review real.** Give the person reviewing the agent enough context to disagree, and the authority to do it.
- **Make undo possible.** Know how to reverse an agent's action before you let it act.

Failures like these tend to be ordinary. The fix is the same: an independent check, a human who approves and a record anyone can check.

None of this is a reason to stop using agents. It's a reason to give them authority at the pace you can review and undo what they do. In my view, records and shared rules are part of what makes that possible, and that work is steady rather than urgent.

## Sources

AI Ethiquettes Desk. (2026, December 12). *This week in AI rules: 5-11 December 2026*. AI Ethiquettes. https://ethiquettes.ai/ai-rules-this-week-11-december-2026/

John, S. (2026, December 11). *41% of companies let AI agents approve major decisions. Only 6% can reliably catch and undo mistakes*. Fortune. https://fortune.com/2026/12/11/ai-agents-ey-survey-near-misses-controls/

Nothing here is legal advice.
