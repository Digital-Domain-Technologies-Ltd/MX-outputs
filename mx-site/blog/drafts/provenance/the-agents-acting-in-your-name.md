---
"@context": https://mx.allabout.network/canon/context.json
title: "The Agents Acting in Your Name"
description: "A McKinsey report lands on my feed with a blunt line for boards: the AI your governance framework was built to govern has already changed. The sharpest of its four questions is the one nobody's framework answers - do you have visibility into the agentic systems operating in your name? That is the evidence gap MX and REGINALD close."
author: "Tom Cranstoun"
created: "2026-07-01"
modified: "2026-11-28"
category: "provenance"
type: "blog-post"
tags: ["governance", "provenance", "ai-agents", "board-oversight", "mx", "reginald", "attestation"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/provenance/the-agents-acting-in-your-name.md
  servedAt: https://mx.allabout.network/blog/drafts/provenance/the-agents-acting-in-your-name.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "Uses a McKinsey Symbiotic Enterprise (June 2026) finding shared on LinkedIn - boards must govern agentic systems most frameworks weren't built for - to argue that 'visibility into agentic systems operating in our name' is the exact evidence gap the MX provenance sidecar and REGINALD attestation model close."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/provenance/the-agents-acting-in-your-name.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/provenance/the-agents-acting-in-your-name.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The Agents Acting in Your Name

Around 1 July 2026 a post landed on my feed from Birgul Cotelli, an AI governance strategist, quoting a McKinsey QuantumBlack report published in June 2026, *The Symbiotic Enterprise*. The headline number is the one everyone will repeat: close to 60% of work hours are now theoretically automatable, and most companies still report no meaningful profit-and-loss impact from AI. McKinsey's explanation is the interesting part. Companies are embedding AI into workflows built for a world before AI, and calling that transformation. Nothing about the operating model has changed.

I want to sit with one part of that post longer than the headline number deserves, because it names a gap I have been trying to describe for a while, and it names it better than I have.

## Two ways to fail, and a board caught between them

McKinsey frames two failure modes for leaders. Incrementalism: tune the pre-AI model until an AI-native competitor makes its economics look slow. Overreach: deploy autonomous systems faster than the business can absorb or govern. Both are governance failures, and most companies I talk to show both at once. The caution that avoids one failure walks you straight into the other.

The post then lists four questions boards should be asking. Three of them are strategic - augmenting or reinventing, AI-native capability or legacy wrapper, exposure to a single AI provider's product plans. Good questions, and outside my lane. The second one isn't strategic. It's operational, and it's the one I can help answer:

> Do we have visibility into agentic systems operating in our name?

## The question a governance framework can't answer from a policy document

Look at what that question demands. A board approves a governance framework: a document that states what agents may do, under what authority, with what oversight. Then agents act - drafting content, answering customers, making recommendations, executing multi-step tasks across systems the framework was written to constrain. The document describes intent. It says nothing about what the agents did. Unless something connects the policy to the action taken under it, "visibility into agentic systems operating in our name" isn't a capability you have. It's a sentence in a slide deck.

This is the exact shape of problem MX and REGINALD exist to close. Not by writing a better governance policy - that's a genuine strategic and legal task, and not one metadata can do for you. By making sure that when an agent acts, the action leaves a record: what it did, under which policy version, and when. A provenance sidecar travels next to the artefact an agent produced. An attestation record in a registry lets anyone (an auditor, a regulator, an acquirer, your own board) walk from a governance clause to every decision that cited it. Nobody has to ask the team that ran the system to curate the answer first.

## Readable, attributable, corroborated

MX is the metadata layer: it makes a piece of content or a system output legible to a machine, not just a human, so an agent's action can be inspected the same way a person's decision can be minuted. REGINALD is the registry that makes those records trustworthy: tamper-evident, sequence-numbered, gap-detectable, signed. Between them they answer the board's question with evidence instead of assurance: here is the log of every agent action, here is the policy version each one cites, here is the signature that proves the log wasn't edited after the fact.

None of this is a compliance grant. Frameworks like the EU AI Act, the UK ICO's AI guidance, the US NIST AI RMF, and the Colorado AI Act increasingly expect businesses to produce exactly this kind of record. Producing evidence and satisfying the law remain two different things. Only qualified legal counsel can tell you which obligations bind your business.

> **Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

## The question worth asking your own board

If McKinsey is right that most AI governance frameworks were built for an AI that has already changed, the fix isn't to rewrite the document again and hope it stays current. It's to stop relying on the document for something only a log can answer. Before your next board update: pick one agentic system already running in your name, and ask whether anyone could produce, on request, a dated, signed record of what it did a week ago and which policy it was acting under. If the answer is no, that's the gap - and it's a smaller, more tractable problem than rewriting the governance framework from scratch.

## Related reading

- [The Evidence Layer Under Your Trust Platform](https://mx.allabout.network/blog/provenance/the-evidence-layer-under-your-trust-platform.html) - why an evidence layer becomes a moat once a platform has to show its work
- [Who Answers When the Machine Decides?](https://mx.allabout.network/blog/provenance/who-answers-when-the-machine-decides.html) - accountable, attested signals versus hidden inference
- [When the Law Points at Your Standard](https://mx.allabout.network/blog/governance/when-the-law-points-at-your-standard.html) - what it means when a regulator names a standard as the route to compliance

------------------------------------------------------------------------

*Tom Cranstoun is an Agent Experience (AX) audit pioneer and the founder of Machine Experience (MX) and its community, and author of the MX book series. He consults on MX strategy through Digital Domain Technologies Ltd.*
