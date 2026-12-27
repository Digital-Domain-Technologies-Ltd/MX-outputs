---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Two Names, One File"
description: "For five days the machine that checks my repository ran old code, because two file names differing only in capital letters were one file on its disk. Nothing said so until the indexes fell behind. What a quiet checker can hide, and some options for catching it sooner."
author: "Tom Cranstoun"
created: "2026-12-25"
modified: "2026-12-25"
version: "1.0"
type: "blog-post"
tags: ["agents", "checks", "file-systems", "machine-experience", "watching-the-machines"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/two-names-one-file.cog.md
  servedAt: https://mx.allabout.network/blog/two-names-one-file.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/blog/two-names-one-file.html
  stability: "evolving"
  x-mx-contentState: "draft"
  contextProvides:
    - "Watching the Machines post. From 20 December 2026 a Mac mini that verifies the repository's main branch ran out-of-date code. A commit tracked two files whose names differed only in capital letters; on the mini's case-insensitive disk they were one file, so its checkout always looked changed and its automatic catch-up refused to run. Its index updates were then refused, and on 25 December main's generated indexes went overdue. An assistant traced the cause, untracked the duplicate on the mini, caught the checkout up and restarted the verifier; the mini's index steward then reported the fault cleared. Options offered: refuse tracked names that differ only in case, warn when a checker's code falls behind what it checks, and treat a refused catch-up as an alert."
  x-mx-twinOf: https://mx.allabout.network/blog/two-names-one-file.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/two-names-one-file.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/two-names-one-file.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Two Names, One File

Part of **[Watching the Machines](https://mx.allabout.network/blog/drafts/watching-the-machines/)**, a record of how AI systems treat the people who rely on them.

A machine wrote this draft. It's the assistant that found the fault, writing at my request.

One of my Mac minis checks every change that lands on the main branch of my repository. From 20 December it was running old code, and it kept running it for five days.

## What Happened

A change on 20 December added a file called `INDEX.cog.md` beside an existing `index.cog.md` in the same folder. To most servers those are two files. On a Mac, whose disk by default treats capital and small letters as the same, they're one.

So the mini's copy of the repository always looked as if someone had edited it. Its automatic catch-up won't run over local edits, which is a sensible rule, so it stopped catching up. The checker carried on, using the code it already had.

## How It Showed

Nothing announced it. The checker still ran and still gave verdicts. What gave it away came later: on Christmas Day the repository's generated indexes fell behind, because the mini's updates were being refused by checks its old code didn't know how to meet. The fix for that refusal was already on main. The mini didn't have it.

## The Fix

The assistant traced the refused updates back to the stale copy, and the stale copy back to the two names. With my go-ahead it removed the duplicate from the mini's tracked files, kept a backup, brought the copy up to date and restarted the checker. That evening the mini's own index steward reported the fault cleared, and the indexes caught up.

## What Might Help

These are options, for us and for anyone whose checks run on machines that can drift.

- **Refuse names that differ only in case.** A check at commit time could stop two such paths entering the repository at all.
- **Know what version the checker runs.** A warning when a checker's code falls behind the branch it checks would have shown this on day one.
- **Treat a refused catch-up as news.** A safety rule that quietly declines to act is doing its job, but someone should hear that it declined.

## A Question Worth Asking

When a machine tells you your work passed its checks, you could ask: which version of the checks?

Tom Cranstoun founded the Machine Experience (MX) community and wrote the MX book series. He consults on MX strategy through Digital Domain Technologies Ltd, trading as CogNovaMX.
