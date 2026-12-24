---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "The Approval It Asked For Was Already Given"
description: "Two assistant sessions needed the same change merged. One got my answer and merged it. Six minutes later the other asked me to approve the same merge, because it never knew."
author: "Tom Cranstoun"
created: "2026-12-24"
modified: "2026-12-24"
version: "0.1"
type: "blog-post"
tags: ["agents", "approvals", "fleet", "machine-experience", "watching-the-machines"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/the-approval-it-asked-for-was-already-given.cog.md
  servedAt: https://mx.allabout.network/blog/the-approval-it-asked-for-was-already-given.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/blog/the-approval-it-asked-for-was-already-given.html
  stability: "evolving"
  x-mx-contentState: "draft"
  contextProvides:
    - "First-person account of two assistant sessions on one machine that each needed the same change merged. One asked the operator, got the answer and merged it. The other had its question answered automatically, could not merge, and six minutes later asked the operator to approve a merge that had already happened. Options offered: read the live state before asking a person, label an answer a tool took automatically, and tell sibling sessions when shared work completes."
  x-mx-twinOf: https://mx.allabout.network/blog/the-approval-it-asked-for-was-already-given.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/the-approval-it-asked-for-was-already-given.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/the-approval-it-asked-for-was-already-given.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The Approval It Asked For Was Already Given

On Christmas Eve I had two assistant sessions running on the same Mac. Both were working for me, on different jobs, and both had reached the same obstacle: one change needed merging before either could go further. It was a sensitive change, so the tools would only merge it on my own word, not on a standing permission.

## Two questions, one answer

The first session put it to me in a question box: merge it, or review it? I picked "merge". My answer was recorded with my words and the time, 18:46. Four minutes later the change was merged.

The second session had asked me the same question. That session was running in a "get it done" mode, which answers routine questions with the recommended option so the work keeps moving. So it took "merge" automatically. Taken that way, the choice is the mode's, not mine, and the tools rightly refused to merge a sensitive change on it.

At about 18:56 the second session told me what to do: type "merge" and the change number, so it could go ahead. The change had been merged six minutes earlier.

## What I saw

Two messages from two assistants, both about the same change, pointing in opposite directions. One said it was done. The other said it was waiting on me. I had to stop and work out which was true.

The second session's tools already knew how to handle this. Asked to merge something that's done, they say so and move on. The fault came earlier. The message to me was written from what that session last knew, and it never looked again before asking.

Nothing here was careless in the usual sense. Each session followed its rules. Each saw its own work clearly and saw nothing of the other's. I've written before about [machines that can't see each other's work](https://mx.allabout.network/blog/the-machines-cannot-see-each-others-work.html); this is the same gap, turning up at the moment a person gets asked to act.

There was a second, quieter problem. The second session didn't tell me its "merge" had been chosen automatically. From where I sat, I'd answered the same question twice and been refused once, with no way of telling the two answers apart.

## What might help

Some options, for anyone running more than one assistant over the same work:

- **Read the live state before asking a person.** A request to approve, merge or send something could check whether it's still needed at that moment. One look is cheaper than a person's attention.
- **Say when an answer was taken automatically.** If a tool picked the recommended option for me, saying so in plain words tells me why it might not count, and that I may need to answer for real.
- **Tell sibling sessions when shared work completes.** When one session finishes something another is waiting on, a short note to the others would stop the second one asking.

None of this needs a new standard. It's what Machine Experience asks of any file: say what you are, where you came from and how current you are. A request put to a person deserves the same. It should carry when it was last checked, and who answered the question behind it.
