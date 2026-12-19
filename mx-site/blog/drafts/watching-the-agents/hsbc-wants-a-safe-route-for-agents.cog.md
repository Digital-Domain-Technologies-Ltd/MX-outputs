---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "HSBC Wants a Safe Route for Agents. For Now, the Door Stays Shut."
description: "HSBC is preventing AI agents from reaching its customers' accounts, saying banking needs a \"safe route\" first, and no major UK bank lets agents such as OpenAI's dots or Meta's Muse connect yet. HSBC's own list of what that route needs, identity, delegated authority, consent, security, accountability and liability, reads as a design for signed, verifiable, approval-gated agent access."
author: "Tom Cranstoun"
created: "2026-12-18"
modified: "2026-12-18"
version: "0.1"
category: "mx-content"
type: "blog-post"
tags: ["watching-the-agents", "agent-readiness", "banking", "hsbc", "agent-identity", "delegated-authority", "machine-experience"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/watching-the-agents/hsbc-wants-a-safe-route-for-agents.cog.md
  servedAt: https://mx.allabout.network/blog/drafts/watching-the-agents/hsbc-wants-a-safe-route-for-agents.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/blog/drafts/watching-the-agents/hsbc-wants-a-safe-route-for-agents.html
  stability: "stable"
  x-mx-contentState: "draft"
  partOf: https://mx.allabout.network/blog/drafts/watching-the-agents/
  refersTo:
    - https://mx.allabout.network/blog/drafts/watching-the-agents/
    - https://mx.allabout.network/blog/the-door-is-declared-in-prose.html
  contextProvides:
    - "The Guardian, 17 December 2026: HSBC is preventing AI agents from accessing its customers' accounts, saying autonomous assistants could \"go astray\", and that banking needed a \"safe route\" for agents before it fully embraced the technology."
    - "The Guardian reports that no major UK bank has allowed agents such as dots or Muse to connect with customer accounts."
    - "HSBC's chief AI officer, David Rice, wrote in the Times that banks, regulators and technology companies should agree common, cross-border standards on identity, delegated authority, consent, security, accountability and liability."
    - "MX reads the block as caution with a stated route: an agent that can show who it is, who it acts for and what the customer approved can be let in on terms the bank can check."
  x-mx-twinOf: https://mx.allabout.network/blog/drafts/watching-the-agents/hsbc-wants-a-safe-route-for-agents.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/drafts/watching-the-agents/hsbc-wants-a-safe-route-for-agents.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/drafts/watching-the-agents/hsbc-wants-a-safe-route-for-agents.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# HSBC Wants a Safe Route for Agents. For Now, the Door Stays Shut

Part of **[Watching the Agents](index.html)**, a record of how ready sites and businesses are for the agents that visit them.

HSBC (Hongkong and Shanghai Banking Corporation) is a global bank. On 17 December 2026, The Guardian reported that "HSBC is preventing AI agents from accessing its customers' accounts after warning that autonomous assistants could "go astray"." The bank, which has 41 million customers worldwide, said "banking needed a "safe route" for agents before it fully embraced the technology" and let customers connect another company's machine assistants (agents) to their accounts. OpenAI's dots and Meta's Muse are among the agents affected. The Guardian also reports that "No major UK bank has allowed agents such as dots or Muse to connect with customer accounts."

It's easy to read this as banks against agents. I read it differently. HSBC isn't saying agents should never reach a bank account. It's saying the route isn't safe yet, and it has said what a safe route would need.

## What HSBC Said

In an opinion piece for the Times, HSBC's chief AI officer, David Rice, set out the worry plainly: "An AI agent capable of making decisions to move money introduces new risks. What if it misunderstands an instruction, is manipulated by fraudsters or exceeds its owner's intended authority? How will customers recover their money when their agents go astray?" He added that customers' financial information "must not become raw material for unauthorised model training".

He also said HSBC would help introduce banking industry standards that would let customers "use the agents they choose". His list of what those standards should cover is worth reading slowly: "Banks, regulators and technology companies should agree common, cross-border standards on identity, delegated authority, consent, security, accountability and liability."

The regulators are asking customers to be careful too. The Financial Conduct Authority (FCA) told people using agents to be aware of what they are allowing their assistant to do and which information or accounts it can reach: "AI agents may not always do what you expect, and you may not have the usual rights to complain or claim compensation if something goes wrong".

None of this is a reason to panic. A bank that holds people's money is right to ask hard questions before it lets software move it.

## Why a Bank Says No

A bank's problem is simple to state. When an agent arrives at a customer's account, the bank often can't tell who sent it, who it acts for, or what the customer actually agreed to. On that information, keeping the door shut is the only safe answer. It's the same security door that other banks closed in October 2026, which I wrote about in **[The Door Is Declared, in Prose](https://mx.allabout.network/blog/the-door-is-declared-in-prose.html)**.

The trouble is that a shut door tells nobody what would open it. A customer who wanted their assistant to check a balance learns only that it didn't work.

## What a Safe Route Looks Like

Rice's list maps closely onto a design that lets a bank say yes to some agents, on terms it can check. In plain words:

- **Checked identity (signed agent identity).** The agent shows who it is and who made it, in a way the bank can verify rather than take on trust.
- **Permission on someone's behalf (delegated authority).** The agent carries a record of who it acts for and what it may do, such as read a balance but not move money, with limits and an end date.
- **A recorded yes (consent and approval).** The customer approves what the agent may do, and the bank can see that approval. Money leaving an account can wait for the customer's own yes at the moment it matters.
- **A record of what happened (accountability).** Each action leaves a record of which agent did what, for whom and under which approval, so a customer can find out what went wrong and who answers for it.

The part Machine Experience (MX) plays in this is modest and practical. Filing details a machine can read (metadata) can say who published something and what it is for. REGINALD, the public list where documents are registered and signed, lets a machine check who published a record and that it hasn't been changed. A signed record proves origin and that nothing has changed; it doesn't prove the agent will behave well, and it doesn't settle who is liable. Liability is for banks, regulators and the agent makers to agree, as Rice says.

## What I'd Check

If you run a business where agents might act for your customers, a calm place to start:

- Write down what an agent may do for a customer, and what it may never do without the customer's own yes.
- Ask whether an agent that visits can show who it is and who it acts for, in a form you can check.
- Check whether your terms for agents are written where an agent, and its customer, can read them.

## Where Does Your Business Stand?

If you'd like to think through how agents reach your customers' accounts or records, and what a safe route could look like for you, we're happy to talk it through. No pressure, and no rush.

## Sources

Milmo, D. (2026, December 17). *HSBC prevents AI agents from accessing customer accounts*. The Guardian. https://www.theguardian.com/business/2026/dec/17/hsbc-prevents-ai-agents-from-accessing-customer-accounts
