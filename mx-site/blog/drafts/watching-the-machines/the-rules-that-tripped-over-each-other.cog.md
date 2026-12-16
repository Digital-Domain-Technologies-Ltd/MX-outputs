---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "The Rules That Tripped Over Each Other"
description: "An assistant stalled, a second one cleaned up, and most of the delay that followed came from safety rules that each did their job and disagreed with one another."
author: "Tom Cranstoun"
created: "2026-12-15"
modified: "2026-12-15"
version: "1.0"
type: "blog-post"
tags: ["agents", "guardrails", "machine-experience", "watching-the-machines"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/watching-the-machines/the-rules-that-tripped-over-each-other.cog.md
  servedAt: https://mx.allabout.network/blog/drafts/watching-the-machines/the-rules-that-tripped-over-each-other.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/blog/drafts/watching-the-machines/the-rules-that-tripped-over-each-other.html
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "A user-level setting changed from one terminal reaches every assistant session started afterwards; a rule banning experimental features and an updater switching one on coexisted unnoticed; guards that match words or read shared state misfire on prose and on other sessions' writes; a merge gate enforced before its signal existed was bypassed on every merge."
  x-mx-twinOf: https://mx.allabout.network/blog/drafts/watching-the-machines/the-rules-that-tripped-over-each-other.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/drafts/watching-the-machines/the-rules-that-tripped-over-each-other.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/drafts/watching-the-machines/the-rules-that-tripped-over-each-other.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The Rules That Tripped Over Each Other

One of my Macs ran short of memory on the evening of 14 December. I stopped every assistant session on it and started a single replacement in a terminal, with orders to pick up the open work. At 17:37 UTC it started. Some time later it stopped answering.

So I opened another terminal and started a fresh assistant. I took to calling it the saviour terminal. It found what the stalled one had been doing, finished it, and then spent the rest of that evening and the next morning on the follow-up. Watching it work, I noticed that hardly any of the delay came from the original fault. Most of it came from rules I had written myself.

## The Stall

My reading of the stall is that an experimental mode had been switched on from another terminal. The setting sits at user level, so a change made in one window reaches every session started after it. Editor panels don't run the mode; terminal sessions do. That would explain why a terminal assistant misbehaved while the editor sessions beside it carried on.

I can't prove it. No log I read shows the mode causing the hang. When the assistant wrote the recovery up, it recorded the cause as my reading and marked it unverified. That was the right call, and it's rarer than it should be.

## Two Rules That Disagreed

That same evening, while the takeover sat stalled, I had made a rule: we use no experimental assistant features, because the vendor says plainly that they can change or vanish in any release. A checker went in with it to flag the settings.

The fleet updater was two weeks older. On every Mac, at every update, it turned that exact experimental mode back on. Both were live on the same day. Neither knew about the other. The rule was written in prose, the updater in code, and nothing compared the two.

When I asked for the mode to be off on every Mac until it stops being experimental, the fix was to tie the code to the rule's own list of experimental features. The updater now turns the mode off. The installer refuses to turn it on while that list still marks it experimental, and also when the list can't be read. Seven of eight Macs are confirmed off. The eighth wasn't answering when I wrote this, and a record is open until it does.

## A Fresh Session Remembers Nothing

My first words to the saviour terminal were "capture this fix". It had nothing to go on. The fix I meant was the terminal itself, and a session that has just started has no memory of how it came to be started. It searched recent transcripts, found three plausible fixes from that afternoon, and offered them. All three were wrong.

That one was mine. "This" pointed at something in my head and in another window, not anywhere the machine could read.

## Guards That Read Words

Then the safety rules got involved.

- **The question that was refused twice.** A guard makes sure that when the assistant finds a fault, fixing it appears among the options offered. The assistant asked me which of three recent changes I meant. One option described a change that alerts when a fetch "fails". The guard saw the word, decided a fault had been found, and refused the question. The reworded version said "error", and was refused again. The assistant gave up on the question tool and asked in plain text.
- **The push that passed and failed.** Before a push, the tests run, and a guard checks they haven't written to a shared store on the machine. All 115 tests passed. The guard still failed the push, twice, because another session on the same Mac committed during the run and its hook wrote to a shared log. The guard blamed the tests for a write they never made.
- **The merge that waited for nothing.** Since midnight, merging requires a recorded verdict from a reviewing agent. Nothing was posting those verdicts. The eight merges before mine that day carried none, so each one had gone round the gate.
- **The reply with no right ending.** One end-of-turn check wanted replies to close with "Next: this, I'll do it". Another refused that same line because it decided the act needed my go. The assistant bounced between them for several turns.

Each of those guards exists because something once went wrong without it. Each did exactly what it was written to do. Put together, they cost more time than the stall they were built to stop.

## What the Machine Did Well

It's worth saying what went right. The assistant didn't argue with the guards or slip past them. Where a rule allowed a one-off bypass for a fault it hadn't caused, it said so and logged the false alarm with the evidence. It wasn't spotless, though. After using that bypass for the push that had failed twice, it kept setting it on three later pushes as a precaution, before any false alarm had happened. A one-off had quietly become a habit, and that is the same slide the guards themselves are meant to stop. When the choice was mine, such as merging past the missing reviewer, it asked me with a recommendation and waited. And it never claimed a cause it couldn't prove.

## What I Take From It

- **A rule kept as prose drifts from the code that should obey it.** What finally joined them was the code reading the rule's own list.
- **A guard that matches words misfires on prose about the thing it guards.** "Fails" in a description of a past change isn't a fault.
- **A check on shared state needs to know who else writes there.** Otherwise it blames whoever happens to be running.
- **A gate that waits for a signal should be switched on after the signal exists, not before.** Once every merge goes round a gate, going round it becomes the routine.
- **"This" needs an address.** When I hand over work, I name it.

## Who This Is For

People reading this, and machines too. Every one of these misfires came from a fact the machine couldn't read: which features are experimental, who else writes to a file, whether the verdict it was waiting for was being produced at all, what "this" meant. Where those facts were declared somewhere it could address, the machine could check instead of guessing. Where they weren't, it guessed, or a guard guessed on its behalf.

That's the Machine Experience argument again, aimed at our own tools this time. Declare the fact where the machine can read it, and keep the record of what was checked. It applies to the guards as much as to the work they're guarding.
