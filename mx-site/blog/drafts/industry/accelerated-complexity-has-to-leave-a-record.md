---
"@context": https://mx.allabout.network/canon/context.json
title: "Accelerated Complexity Has to Leave a Record"
description: "On 8 December 2026 Edwin Walter wrote that faster doesn't mean easier or better, and that AI is bringing an era of accelerated complexity. He's right. I agree with his three points, set out in general terms how MX answers them, and admit that running a fleet of agents is complex in itself. The diagram is an idealised picture of the layers and the paths between them, not a map of any real setup."
author: "Tom Cranstoun"
created: "2026-12-08"
modified: "2026-12-08"
category: "mx-content"
type: "blog-post"
tags: ["accelerated-complexity", "structured-content", "agents", "governance", "cog-bots", "provenance", "machine-experience"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/industry/accelerated-complexity-has-to-leave-a-record.md
  servedAt: https://mx.allabout.network/blog/drafts/industry/accelerated-complexity-has-to-leave-a-record.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "On 8 December 2026 Edwin Walter wrote on LinkedIn that faster doesn't mean easier or better. His points: a person still has to check what AI produces, each new integration risks shifting or duplicating the source of truth, and when something breaks someone senior will demand to know how it happened. He calls the result an era of accelerated complexity."
    - "Michael Iantosca replied that owning both the content and the semantic layer AI applications depend on means owning the governance of that layer."
    - "MX answers in general terms with agents in clear, separate roles, one owner and one source of truth for each piece of content, a human who makes the final call, an independent reviewer who agrees to an exact version before anything lands, published roles, rules and decision records, superseded notes marked as superseded, checks that aren't skipped for speed, and limits on how far a single change can spread."
    - "A cog bot is an agent whose role, rules and decision record are published as cogs, so other machines can read what it does, check it and trace why."
    - "Running a fleet of agents is itself complex. The claim is that the complexity is bounded and visible, and that every step leaves a record."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/industry/accelerated-complexity-has-to-leave-a-record.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/industry/accelerated-complexity-has-to-leave-a-record.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Accelerated Complexity Has to Leave a Record

On 8 December 2026 Edwin Walter published a LinkedIn post called "AI and Structured Content: Faster Doesn't Mean Easier (or Better)". It's one of the clearest short accounts I've read of what goes wrong when AI is added to content work, and it comes from someone who says "I'm a big fan of AI". I agree with it. This post is my answer, with a diagram of the pattern I'd use.

## What Edwin Walter Said

He makes three points. The first is that people still have to check the work: "I've yet to come across an AI project where a person did not have to check the outcome and make tweaks or bugfixes to get it right."

The second is that every new connection between systems has a cost. "Each new integration risks shifting or duplicating the Source of Truth, muddying who owns the data and where updates really happen." When several tools claim authority, he says, "inconsistencies creep in and troubleshooting turns into a guessing game."

The third is that somebody will ask. "Eventually, something will break. And when it does, someone high up in the company will demand to know how it happened. You'd better have a clear answer." He calls it "accelerated complexity", and I haven't seen a better name for it.

## A Fair Comment From Michael Iantosca

Michael Iantosca replied with a point about ownership. "By owning both the content and the semantic layer AI applications depend on, we own governance of that layer entirely (including maintenance and debt)." I think that's right in principle. Whoever owns the content, and the layer that explains it, is the one who has to answer when someone asks what happened.

## The Question Behind All Three

Edwin's three points share one question. When an AI-assisted change lands, can someone who wasn't there see who did what, who checked it and who decided? Speed doesn't answer that. Roles, owners and records do.

## How MX Answers It

MX is the practice of making content readable and checkable for machines as well as for people. We run our own work the same way. Here's the pattern, in general terms. I'm describing its shape, not how it's built.

1. **Agents with clear, separate roles.** Each agent has one job: writing, reviewing, editing for voice, keeping the books. An agent that only reviews can't quietly rewrite what it's reviewing. Separate roles make it possible to say afterwards who did what.
2. **One owner and one source of truth for each piece of content.** Every piece of content has a single owner and a single home. Other tools and agents read it from there. They don't keep their own copies and call them true. That's the answer to Edwin's worry about integrations that shift or duplicate the Source of Truth.
3. **A human who makes the final call.** Agents propose. A person decides what goes out. The decision doesn't pass to a machine because the machine is quick.
4. **An independent reviewer who agrees to an exact version.** Before a change lands, a reviewer who didn't write it reads it and agrees to one exact version. If the text changes afterwards, the agreement no longer applies and the review starts again.
5. **Each agent's role, rules and decision record, published.** A cog bot is an agent whose role, rules and decision record are published as cogs, so other machines can read what it does, check it and trace why. That gives the person who asks how it happened a clear answer: the rules were public before the event, and the record of the decision is there to read.
6. **Superseded notes, marked.** When a note is replaced, the old one is marked as superseded and points to what replaced it. A machine skimming old headlines can then see they're stale, instead of reporting them as current.
7. **Checks that aren't skipped for speed.** The checks run every time. Nobody turns one off to save a minute, and if one fails, the work waits. It costs time, and I'd rather pay it.
8. **A limit on how far one change can spread.** A change is kept small and its reach is bounded. If something goes wrong, the damage is contained and the cause is easier to find. Bigger work is split into smaller changes, each checked on its own.

## The Idealised Picture

The diagram shows the pattern as an ideal. It isn't a map of our setup, and it leaves out detail on purpose.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800" role="img" aria-labelledby="ac-title ac-desc" font-family="sans-serif"><title id="ac-title">An idealised fleet of agents in four layers, with a human approval point and a reviewer gate</title><desc id="ac-desc">An idealised diagram, not a map of any real setup. Four layers run from top to bottom: the human, a coordinating agent, specialty agents (a writer, a reviewer, a voice editor and a bookkeeper), and a shared record that is the single source of truth. Between the human and the coordinating agent sits the human approval point, where the final call is a person's. Between the specialty agents and the shared record sits the reviewer gate, where an independent reviewer agrees to the exact version before anything lands. The coordinating agent assigns work by role. Specialty agents propose changes through the reviewer gate. Only agreed changes reach the shared record, and agents read current content back from it. Every step at every layer leaves a record.</desc><defs><marker id="ac-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#14213d"/></marker></defs><rect x="0" y="0" width="1000" height="800" fill="#f5f8fc"/><text x="500" y="34" font-size="22" font-weight="bold" text-anchor="middle" fill="#14213d">An idealised fleet: layers and communication paths</text><text x="500" y="58" font-size="15" text-anchor="middle" fill="#14213d">An illustration of the pattern, not a map of any real setup</text><g fill="#14213d" font-size="14"><text x="20" y="96" font-weight="bold">LAYER 1</text><text x="20" y="116">The human</text><text x="20" y="284" font-weight="bold">LAYER 2</text><text x="20" y="304">Coordinating</text><text x="20" y="322">agent</text><text x="20" y="410" font-weight="bold">LAYER 3</text><text x="20" y="430">Specialty agents</text><text x="20" y="632" font-weight="bold">LAYER 4</text><text x="20" y="652">Shared record</text></g><line x1="450" y1="130" x2="450" y2="256" stroke="#14213d" stroke-width="2.5" marker-end="url(#ac-arrow)"/><line x1="510" y1="258" x2="510" y2="132" stroke="#14213d" stroke-width="2.5" marker-end="url(#ac-arrow)"/><text x="440" y="240" font-size="14" text-anchor="end" fill="#14213d">decisions and goals</text><text x="520" y="240" font-size="14" fill="#14213d">work put up for the final call</text><rect x="330" y="70" width="300" height="60" rx="8" fill="#e3ecf7" stroke="#14213d" stroke-width="2"/><text x="480" y="95" font-size="17" font-weight="bold" text-anchor="middle" fill="#14213d">The human</text><text x="480" y="116" font-size="14" text-anchor="middle" fill="#14213d">sets the goals, makes the final call</text><rect x="250" y="172" width="460" height="38" rx="6" fill="#fff1c9" stroke="#7a4a00" stroke-width="3" stroke-dasharray="9 5"/><text x="480" y="196" font-size="15" font-weight="bold" text-anchor="middle" fill="#4d2e00">HUMAN APPROVAL POINT: the final call is a person's</text><rect x="330" y="258" width="300" height="60" rx="8" fill="#e3ecf7" stroke="#14213d" stroke-width="2"/><text x="480" y="283" font-size="17" font-weight="bold" text-anchor="middle" fill="#14213d">Coordinating agent</text><text x="480" y="304" font-size="14" text-anchor="middle" fill="#14213d">hands out work, one role at a time</text><line x1="480" y1="318" x2="480" y2="346" stroke="#14213d" stroke-width="2.5"/><line x1="275" y1="346" x2="845" y2="346" stroke="#14213d" stroke-width="2.5"/><line x1="275" y1="346" x2="275" y2="374" stroke="#14213d" stroke-width="2.5" marker-end="url(#ac-arrow)"/><line x1="465" y1="346" x2="465" y2="374" stroke="#14213d" stroke-width="2.5" marker-end="url(#ac-arrow)"/><line x1="655" y1="346" x2="655" y2="374" stroke="#14213d" stroke-width="2.5" marker-end="url(#ac-arrow)"/><line x1="845" y1="346" x2="845" y2="374" stroke="#14213d" stroke-width="2.5" marker-end="url(#ac-arrow)"/><text x="494" y="338" font-size="14" fill="#14213d">work assigned by role</text><g fill="#ffffff" stroke="#14213d" stroke-width="2"><rect x="190" y="376" width="170" height="80" rx="8"/><rect x="380" y="376" width="170" height="80" rx="8" stroke="#0b5d4b" stroke-width="4"/><rect x="570" y="376" width="170" height="80" rx="8"/><rect x="760" y="376" width="170" height="80" rx="8"/></g><g font-size="14" text-anchor="middle" fill="#14213d"><text x="275" y="406" font-size="17" font-weight="bold">Writer</text><text x="275" y="428">drafts the text</text><text x="465" y="406" font-size="17" font-weight="bold">Reviewer</text><text x="465" y="428">independent: checks,</text><text x="465" y="445">never writes</text><text x="655" y="406" font-size="17" font-weight="bold">Voice editor</text><text x="655" y="428">keeps tone and style</text><text x="845" y="406" font-size="17" font-weight="bold">Bookkeeper</text><text x="845" y="428">keeps the records tidy</text></g><g stroke="#14213d" stroke-width="2.5"><line x1="275" y1="456" x2="275" y2="504" marker-end="url(#ac-arrow)"/><line x1="465" y1="456" x2="465" y2="504" marker-end="url(#ac-arrow)"/><line x1="655" y1="456" x2="655" y2="504" marker-end="url(#ac-arrow)"/><line x1="845" y1="456" x2="845" y2="504" marker-end="url(#ac-arrow)"/></g><g font-size="14" fill="#14213d"><text x="285" y="486">proposes</text><text x="475" y="486">verdict</text><text x="665" y="486">proposes</text><text x="855" y="486">proposes</text></g><rect x="190" y="506" width="740" height="38" rx="6" fill="#d6f1ea" stroke="#0b5d4b" stroke-width="3" stroke-dasharray="9 5"/><text x="560" y="530" font-size="15" font-weight="bold" text-anchor="middle" fill="#063d32">REVIEWER GATE: the exact version is agreed before anything lands</text><line x1="560" y1="544" x2="560" y2="590" stroke="#14213d" stroke-width="2.5" marker-end="url(#ac-arrow)"/><text x="572" y="572" font-size="14" fill="#14213d">only agreed changes land</text><rect x="190" y="592" width="740" height="104" rx="8" fill="#e3ecf7" stroke="#14213d" stroke-width="2"/><text x="560" y="616" font-size="17" font-weight="bold" text-anchor="middle" fill="#14213d">Shared record: the single source of truth</text><g fill="#ffffff" stroke="#14213d" stroke-width="1.5"><rect x="205" y="630" width="225" height="54" rx="6"/><rect x="450" y="630" width="225" height="54" rx="6"/><rect x="695" y="630" width="225" height="54" rx="6"/></g><g font-size="14" text-anchor="middle" fill="#14213d"><text x="317" y="653">One owner for</text><text x="317" y="671">each piece of content</text><text x="562" y="653">Each agent's role, rules</text><text x="562" y="671">and decisions, published</text><text x="807" y="653">Superseded notes</text><text x="807" y="671">marked as superseded</text></g><path d="M930 644 L956 644 L956 416 L932 416" fill="none" stroke="#14213d" stroke-width="2.5" stroke-dasharray="3 6" marker-end="url(#ac-arrow)"/><text x="980" y="530" font-size="14" text-anchor="middle" fill="#14213d" transform="rotate(-90 980 530)">agents read current content</text><rect x="10" y="720" width="980" height="44" rx="8" fill="#14213d"/><text x="500" y="748" font-size="17" font-weight="bold" text-anchor="middle" fill="#ffffff">Every step, at every layer, leaves a record</text><text x="500" y="788" font-size="14" text-anchor="middle" fill="#14213d">Solid arrows: instructions and proposals. Dotted arrow: reading back. Dashed bars: the two checkpoints.</text></svg>

*An idealised fleet of agents in four layers: the human, a coordinating agent, specialty agents and a shared record. The human approval point and the reviewer gate are marked. It illustrates the pattern and isn't a map of any real setup.*

Read it from the top. A person sits at the top and makes the final call at the approval point. A coordinating agent below hands out work to specialty agents, each with one role. Their proposed changes pass the reviewer gate before they reach the shared record, which is the single source of truth. Agents read current content from that record, and every step at every layer leaves a record of its own.

## The Weak Spot

Here's the honest part. Running a fleet is complex in itself. More roles, more handovers and more records mean more to look after, and a fleet can fail in ways a single tool can't. I don't claim the complexity goes away. Edwin's phrase, "accelerated complexity", describes it well.

What I do claim is that it's bounded and visible. Each role is limited, each change is small and each step leaves a record. When something breaks, "how did this happen?" has an answer you can read, not a story you have to piece together afterwards. That's the only kind of answer I'd want to give someone senior.

## Where This Leaves Edwin's Argument

Edwin says "Less is often still more." I agree: don't connect things because it's easy. Connect them when ownership, review and records are in place. Thanks to him for putting the problem so plainly, and to Michael Iantosca for the point about who owns the layer.

MX is developed in the open at The Gathering, a community of people working on how machines and content meet. If you live with this problem every day, I'd like to hear where the pattern falls short.

## A Declared Interest

I wrote the MX books and consult on MX through CogNovaMX. I stand to gain if readers care about roles, ownership and records in AI-assisted work. I've quoted Edwin Walter and Michael Iantosca from their own posts. Neither has endorsed MX or seen this post. This post is commentary on a pattern. It isn't a description of any product, and it isn't legal advice.

## Method

- **The post and the comment.** I read Edwin Walter's post and the comments under it from [its page](https://www.linkedin.com/posts/edwin-walter-3460264_ai-and-structured-content-faster-doesnt-activity-7536072190220414978-Xl9l) on 8 December 2026. The page's markup gives datePublished as 2026-12-08T14:20Z, so I've dated the post 8 December 2026. LinkedIn prints curly apostrophes, and I show them as straight ones.
- **The diagram.** It is an idealised illustration of a pattern. It doesn't show how any real setup is built, named or run.

- [Join The Gathering](https://tg.community)

## Sources

- Walter, E. (2026, December 8). [AI and Structured Content: Faster Doesn't Mean Easier (or Better)](https://www.linkedin.com/posts/edwin-walter-3460264_ai-and-structured-content-faster-doesnt-activity-7536072190220414978-Xl9l). LinkedIn.
- Iantosca, M. (2026, December 8). Comment on Edwin Walter's post. LinkedIn. Read at the same page.
