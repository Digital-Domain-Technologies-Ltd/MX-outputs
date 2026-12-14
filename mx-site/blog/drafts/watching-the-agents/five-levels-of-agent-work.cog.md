---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Five Levels of Agent Work, Seen from the Agent's Side of the Staircase"
description: "A post shared with me turns the heyyyy story into five levels of agent work, from one-off questions to an AI-native company. Read from the agent's side, each step up depends on what the agents are given to read: written specs, memory that keeps itself current, a metric and records a machine can check."
author: "Tom Cranstoun"
created: "2026-12-13"
modified: "2026-12-13"
version: "0.1"
category: "mx-content"
type: "blog-post"
tags: ["watching-the-agents", "agent-readiness", "agent-maturity", "agent-memory", "machine-experience"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/watching-the-agents/five-levels-of-agent-work.cog.md
  servedAt: https://mx.allabout.network/blog/drafts/watching-the-agents/five-levels-of-agent-work.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  partOf: https://mx.allabout.network/blog/drafts/watching-the-agents/
  refersTo:
    - https://mx.allabout.network/blog/drafts/watching-the-agents/
    - https://mx.allabout.network/blog/only-7-percent-of-sites-were-ai-ready.html
  contextProvides:
    - "Kenshi Arasaki, co-founder of the Vancouver app heyyyy, said on 4 December 2026 that the company crossed an $80M run rate seven months after launch, is profitable, and runs with three people, no contractors and a fleet of agent departments."
    - "ProductFire reported that the December bar on Arasaki's own chart is labelled projected, and The Independent AI rated the claim partly fact on 12 December 2026."
    - "A post shared on 13 December 2026 turns Arasaki's model into five levels of agent work and describes a Claude skill that reads AI tool logs to place a team on a level; it refers to Kenshi's 12 questions, which were not found."
    - "Read from the agent's side, each level up depends on what agents are given to read and act on: written skills and memory, a spec, a metric, and shared records that say which source is authoritative."
  x-mx-twinOf: https://mx.allabout.network/blog/drafts/watching-the-agents/five-levels-of-agent-work.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/drafts/watching-the-agents/five-levels-of-agent-work.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/drafts/watching-the-agents/five-levels-of-agent-work.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Five Levels of Agent Work, Seen from the Agent's Side of the Staircase

Part of **[Watching the Agents](index.html)**, a record of how ready sites and businesses are for the agents that visit them.

A post shared with me starts with a striking number. heyyyy, the Vancouver app, has three people and no contractors, and says it reached an $80M annualised run rate seven months after launch. The post's author turns the way heyyyy works into five levels, and offers a Claude skill that reads your AI tool logs and tells you which level you're on.

It's a useful ladder. Most of the talk about it is about the people climbing it: what they schedule, what they approve, what they hand over. I'd like to look at it from the other side, the agent's. Every step up asks more of the things an agent reads and acts on.

## What heyyyy Says, and What Others Checked

The number comes from Kenshi Arasaki, one of heyyyy's co-founders. In a LinkedIn post on 4 December 2026 he wrote: "We just crossed an $80M run rate and we're profitable." He describes three founders who built an agent for anything they'd normally hire for: "There are no contractors." The departments he lists are marketing, ad creative, customer support, SEO, QA, product analysis and engineering. Later write-ups of his interview name nine agent departments: New Agent, customer support, product performance, creative ops, chat QA, marketing ops, UGC (user-generated content) ops, SEO ops and LLM ops. He adds that "Each has its own Slack channel and its own memory and they work around the clock."

That's the company's own claim, and it hasn't been audited. ProductFire looked at his chart and reported that it "labels the $80 million+ December bar 'projected.'" On 12 December 2026, The Independent AI rated the claim "Partly fact": the app and the small team are real, but the run rate comes from the founder, and app-store estimates for October were lower than the chart implies. Sulat, writing on 6 December 2026, found the same gap, and noted that "the run rate rests on his post alone: heyyyyAI hasn't published accounts", though trackers can't see web-shop sales. So I'd quote $80M as heyyyy's figure, not as a measured result.

The running cost comes from a later interview with Greg Isenberg, published on 9 December 2026. Citation Bureau reports that the company "spends about $1,700 a day to run its AI agents", and that "by the founders' own estimate, those agents do the work of almost 60 full-time employees." Again, that's the founders' own figure. The Independent AI says it could not verify the $1,700 a day independently.

## The Five Levels

The post's author sets out the levels like this:

1. **One-off questions.** You ask an assistant one thing at a time and explain the context again.
2. **Shared skills and memory.** Recurring work is written down as skills, and agents read a memory that keeps itself up to date.
3. **Scheduled agents.** An agent does recurring work on a schedule, and you approve what goes out.
4. **Departments with autonomous agents.** Each department has an agent with a written spec and a metric, and where its quality is proven, nobody approves its work.
5. **AI-native company.** Departments share one memory, work in parallel and their cost is compared with the salaries they replace.

The post also says the skill goes through "Kenshi's 12 questions". I couldn't find those 12 questions published anywhere I looked, so I won't guess what they are.

## The Other Side of the Staircase

Look at what changes between the levels, and a pattern appears. The model isn't the main thing that changes. What changes is what the agent has to work from.

At level 1, the person carries the context. They explain it again each time, so nothing needs to be written down for a machine.

At level 2, the context moves into writing: skills for recurring work, and a memory the agent can read. The AI Spotlight's write-up of the interview describes each heyyyy department's memory as thousands of Markdown files in Git, in three kinds: facts loaded on every run, a logbook of past work and lessons from feedback. Whether or not you copy that design, the point holds. An agent that can't find what it learned last time starts from nothing every day.

At level 3, the agent works without anyone starting it. Now the written record has to say when it runs, what it may do and what waits for approval.

At level 4, each agent has a spec and a metric. Write-ups of the interview say the agent that builds new departments writes a spec covering things like mission, tasks, data sources, tools, guardrails, schedules and success metrics. And autonomy is earned. The AI Spotlight says "the founders' job becomes something like creative directors for agent departments", and reports: "The firm rule today: departments are largely automated except when they publish outside the company or spend money." Dropping an approval step only makes sense if there's a record showing the quality was proven, and a clear line around what still needs a person.

At level 5, departments share one memory. The AI Spotlight describes departments sometimes arguing, "usually because they are reading different sources of information", with the humans deciding which source is authoritative. A shared memory is only as good as its record of which source wins.

There's a second kind of record too: the outside world the agents deal with. A support agent reads tickets and policies. An SEO agent reads websites. If those are vague, stale or locked in images and scripts, the agent guesses, however good its own memory is. My earlier post, **[Only 7% of Sites Were AI-Ready](only-7-percent-of-sites-were-ai-ready.html)**, looks at that from the site owner's side.

## Which Level Are You On?

These are my own questions, not the post author's and not Kenshi's.

- When you ask an assistant for help with recurring work, do you still explain the background each time?
- Is that recurring work written down somewhere an agent can read, along with what it learned last time?
- Does any agent start work on a schedule without you, and do you see what it wants to send before it goes?
- Does each agent have a written job and a measure of success, and is there a record showing where it's good enough to act without approval?
- Do your agents share one memory, and does it say which source wins when two of them disagree?
- Can you tell what your agents cost, and what that compares with?

## A Word About Measuring It from Logs

The skill in the post reads logs from Claude Code, Codex, Cursor and Antigravity. Any tool like that sees only the tools it knows how to read. Work done in other assistants, in chat apps or by hand won't show, so the level it reports covers the logs it found, not the whole business.

Logs can also hold client material, private messages and credentials. Before letting any tool scan them, it's worth knowing where the scan runs, what it keeps and who else could see it.

## Where Does Your Work Sit?

If you'd like to think through where your own work sits on that staircase, and what your agents would need to read to take the next step, we're happy to talk it through. No pressure, and no rush.

## Sources

Arasaki, K. (2026, December 4). *$0 to $80M run rate in 7 months, profitable, with 3 people and a fleet of AI agents* [Post]. LinkedIn. https://www.linkedin.com/posts/kenshiarasaki_0-to-80m-run-rate-in-7-months-profitable-activity-7534747491242704896-fHze

Citation Bureau. (2026, December). *How much does Kenshi Arasaki spend to run his AI agents?* https://citationbureau.com/pieces/how-much-does-kenshi-arasaki-spend-to-run-his-ai-agents

ProductFire. (2026, December 5; updated December 7). *heyyyy's $80M Run Rate With 3 People: What the Data Shows*. https://www.productfire.store/entrepreneurship/heyyyy-ai-80-million-run-rate

João Queirós. (2026, December 10). *How Heyyyy Runs Nine AI Agent Departments With Three Founders*. https://www.ai.joaoqueiros.com/blog/kenshi-arasaki-heyyyy-ai-agent-departments

The AI Spotlight. (2026, December 10). *heyyyy's AI Agent Departments: How 3 Founders Run a Company on Agents*. https://theaispotlight.com/a/three-founders-nine-ai-departments-heyyyy-agent-factory/

Sulat. (2026, December 6). *How heyyyy's three-person team runs on AI agents*. https://news.sulat.com/2026/12/06/heyyyy-agent-fleet/

The Independent AI. (2026, December 12). *heyyyy: '$0 to an $80M run rate in 7 months, profitable, with 3 people' and a fleet of AI agents*. https://theindependentai.com/hype-or-fact/heyyyy-80m-run-rate-three-people-claim

The five levels and the reference to "Kenshi's 12 questions" come from a post shared on 13 December 2026, whose author and link weren't given.
