---
"@context": https://mx.allabout.network/canon/context.json
title: "Three Questions for the Agent We Build"
description: "Peter Borner set three audit-committee questions about AI agents. I put them to the agent we're building and wrote down what we changed, and what it still can't prove."
author: "Tom Cranstoun"
created: "2026-11-23"
modified: "2026-11-23"
type: "blog-post"
tags: ["agents", "accountability", "provenance", "audit", "agent-identity"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/three-questions-for-the-agent-we-build.md
  servedAt: https://mx.allabout.network/blog/drafts/three-questions-for-the-agent-we-build.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "Why an agent's permissions are policy and its record is evidence"
    - "A builder's answer to reconstructing an agent's action step by step"
    - "How an agent can say it's an agent without inviting a site to show it a different page"
    - "Who holds an agent's record, and what a record still can't prove"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/three-questions-for-the-agent-we-build.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/three-questions-for-the-agent-we-build.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Three Questions for the Agent We Build

Peter Borner published a short piece on 23 November 2026 called [The action the agent took](https://www.linkedin.com/pulse/action-agent-took-peter-borner-kg43e) (Borner, 2026). His line is simple. When an AI agent buys, books or sends something for someone, the policy says what it's allowed to do. The question that matters afterwards is what anyone can show about what it did.

He hangs that on a US court case. Amazon sued Perplexity over Comet, a browser with a built-in AI helper that can shop on Amazon for its user. On 4 August 2026 the Ninth Circuit vacated the injunction Amazon had won. It held that the user is the one who accesses Amazon's computers, and that the helper, "however advanced," is "a tool, not a person for statutory purposes" ([American Bar Association](https://www.americanbar.org/groups/litigation/resources/newsletters/privacy-data-security/ninth-circuit-holds-human-user-not-developer-ai-agent-responsible-websites-accessed/), 2026). As Borner reports it, the court also noted where the fight came from: Perplexity's decision not to use a user-agent string, the label that tells a website what software is calling. Amazon couldn't tell the agent's visits from the person's.

He then turns to the people now asking how agent actions are logged and traced. The UK Information Commissioner's Office opened a call for evidence on AI agents on 8 October 2026, with accountability among its themes ([ICO](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2026/10/ico-secures-changes-from-leading-ai-developers-as-scrutiny-extends-to-ai-agents/), 2026). In the same month NIST, the NSA and CISA asked developers of highly capable agents to keep tamper-resistant logs good enough to reconstruct what an agent did, and set no retention period ([ComplexDiscovery](https://complexdiscovery.com/nist-nsa-and-cisa-guidance-asks-ai-developers-to-preserve-agent-evidence-for-investigation-but-sets-no-retention-clock/), 2026). He ends with three questions for an audit committee.

> **Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

I build an agent. Pal works on websites for its owner, inside the owner's own signed-in browser tab. So I took his three questions and put them to Pal rather than to someone else's board. Here's what I found, what we changed the same day, and where the answer still runs out.

## Could We Rebuild the Action Step by Step?

Borner's first question takes an action an agent took weeks ago and asks whether you could reconstruct the instruction, each tool call, what was sent and who approved it. Or could you only describe what the agent was permitted to do?

Pal was in reasonable shape here, and the reason is a design choice rather than luck. Every action is held until the owner approves the exact call: the site, the tool and every value it'll send. The approval is sealed, so what runs is exactly what the owner saw, and anything changed afterwards doesn't run at all. Each decision lands in a record on the owner's own device: when, which site, what kind of step, a short summary, and who decided.

Two things were missing. First, the record didn't say how Pal presented itself to the site. The Comet case turned on exactly that point. Second, nothing showed whether a line had been changed or quietly removed afterwards. The US agencies asked for logs you can't tamper with and can use to rebuild what an agent did. A plain list of lines isn't that.

Both now exist. Each line of the record is now chained to the one before it, so an edit, a deletion or a change of order breaks the chain at that point. The owner can export the whole thing together with the result of that check.

## Does the Agent Say It's an Agent?

This was the question that made me stop. Pal didn't say it was an agent, and that was on purpose.

Pal sends the same identity as an ordinary Chrome browser. The reason is a real attack called cloaking. A site that can spot an agent can serve it one page and the person another: planted instructions for the machine, and a clean version for the human who checks. An agent that announces itself on every request hands the site the switch.

But "we didn't say, for a good reason" is still the Comet fact pattern. I've argued before that [the cheapest bot is an honest one](https://mx.allabout.network/blog/the-cheapest-bot-is-an-honest-one.html), and that [a wall only sorts the machines](https://mx.allabout.network/blog/block-the-machine-it-walks-around-you.html) rather than keeping them out. An agent I build has to meet the same bar. So I asked myself what an honest visitor looks like when honesty can be used against it. The answer we settled on has four parts:

- **It still looks like a normal browser.** Pal keeps the ordinary Chrome identity, so the owner's own browsing looks like anyone's.
- **It declares itself only while acting.** While Pal carries out one of the owner's steps, its requests to that site also say: an agent is acting here for the owner. Nobody else receives it, and it stops when the work stops.
- **The declaration is signed, so it can be proved later.** Pal can show afterwards that a declaration was its own, and a page can't fake one.
- **The record keeps the exact declaration sent.** So "could we prove what they presented if challenged?" has a yes behind it, for every run.

The trade-off is plain. During a step, a site can tell an agent is there and could treat it differently. We accept that for the length of a step. We don't accept it for everything the owner does in their browser.

## Who Holds the Record, and for How Long?

Borner's third question asks who holds the record of what an agent did for a customer, for how long, and whether that person could get a copy.

Pal keeps its record on the owner's own device, where only the owner can read it. That's a deliberate privacy line: nobody else holds a copy of what you asked your agent to do. The new export means the owner can take the record, with its check, and hand it to whoever asks.

What we haven't settled is how long it's kept. And there's a catch I didn't see until I built the chain. Deleting old lines to meet a retention period breaks the chain, just as tampering does. So retention needs its own design, not a cron job. I'd rather say that than set a number that quietly undoes the point.

## What This Still Doesn't Prove

I want to be careful here, because this is where a post like this usually oversells.

- **The signature proves things to the owner, not to the site.** A site can't check it without a key we don't publish. We left that out on purpose: a key that stayed the same for each owner would let sites follow that person across the web. If sites ever need to check it themselves, that's a different design, and its privacy cost would need a case of its own.
- **A cut at the end of the record only shows up against a copy kept earlier.** The chain catches changes in the middle. It can't see a missing ending without an earlier export to set beside it.
- **The record says what Pal did, not whether it was right.** It shows the call, the approval and what was presented. It doesn't judge whether the owner should have approved it.

I've met that gap before, in publishing: [a CMS can label AI content, but it can't prove the decision](https://mx.allabout.network/blog/a-cms-can-label-ai-content-it-cannot-prove-the-decision.html). It's also where Borner's field notes land. One of his examples is a company whose software recorded an intruder's activity, and nobody read the record for two months. In his words, a log nobody reads records the failure. It doesn't prevent it.

## Proof, Not Policy

His newsletter is called Proof, Not Policy, and that's the same line MX draws as corroboration over assertion. A permission list is an assertion about what an agent may do. A chained, exportable record of what it did, how it showed itself and who approved each step can be corroborated: someone other than the agent's maker can check it.

If you build agents, his three questions make a good test. Ask them about your own product, not someone else's. Ours turned up two gaps in one afternoon, and one of them was a choice we'd made on purpose for a good reason. Making a choice for a good reason doesn't remove the duty to be able to prove what happened.

## References

American Bar Association. (2026). *Ninth Circuit holds human user, not developer of AI agent, responsible for websites accessed.* <https://www.americanbar.org/groups/litigation/resources/newsletters/privacy-data-security/ninth-circuit-holds-human-user-not-developer-ai-agent-responsible-websites-accessed/>

Borner, P. (2026, November 23). *The action the agent took.* Proof, Not Policy. <https://www.linkedin.com/pulse/action-agent-took-peter-borner-kg43e>

ComplexDiscovery. (2026). *NIST, NSA and CISA guidance asks AI developers to preserve agent evidence for investigation but sets no retention clock.* <https://complexdiscovery.com/nist-nsa-and-cisa-guidance-asks-ai-developers-to-preserve-agent-evidence-for-investigation-but-sets-no-retention-clock/>

Information Commissioner's Office. (2026, October). *ICO secures changes from leading AI developers as scrutiny extends to AI agents.* <https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2026/10/ico-secures-changes-from-leading-ai-developers-as-scrutiny-extends-to-ai-agents/>
