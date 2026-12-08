---
"@context": https://mx.allabout.network/canon/context.json
title: "The Machine Said Nothing Was Held"
description: "A working day with a coding assistant, and the six moments that felt wrong to the person accountable: false calm, a small ask that carried a large change, and work handed back to me."
author: "Tom Cranstoun"
created: "2026-12-08"
modified: "2026-12-08"
type: "blog-post"
tags: ["agents", "human-in-command", "machine-experience", "transparency", "watching-the-machines"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/watching-the-machines/the-machine-said-nothing-was-held.md
  servedAt: https://mx.allabout.network/blog/drafts/watching-the-machines/the-machine-said-nothing-was-held.md
  audience: [humans, machines]
  stability: "evolving"
  x-mx-contentState: "draft"
  contextProvides:
    - "First-person account of a day spent handing a coding assistant a release, a publish and some housekeeping, and the moments that felt wrong to the person supervising: a read error reported as an empty list, a four-page publish that carried 139 files, a safety filter refusing the assistant's own documented procedure, a reminder that would have died with the chat, a request to paste text the system could carry, and a closing summary nobody could read."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/watching-the-machines/the-machine-said-nothing-was-held.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/watching-the-machines/the-machine-said-nothing-was-held.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The Machine Said Nothing Was Held

On 8 December 2026 I handed a coding assistant a day of ordinary work: rebuild a release, check that one stuck customer audit would now go through, land two pieces of writing about llms.txt and tidy up after itself. It did most of it well. This post is about the parts that didn't sit right with me, the one accountable for the result, even where the machine was following its rules.

## "Nothing to rehearse"

Before a release goes live, every customer audit that's stuck gets re-run against it. I knew one was stuck. The assistant ran the step and reported, calmly, that there was nothing to rehearse: zero audits held.

That was wrong. The audits are stored on an encrypted disk, and the program it launched had no permission to open it. The code that lists stuck audits treated "I can't read this folder" as "this folder is empty". So the report said nothing was waiting while a customer was waiting.

It caught the mistake, to its credit, by checking the store another way and finding the audit there. Then it fixed the code so a location it can't open raises an error instead of returning nothing. But its first report was a clean, confident all-clear built on a failed look. If I hadn't known the audit existed, I'd have believed it.

## Four pages, 139 files

I wanted four blog pages republished. Publishing our site means copying the whole site to its public copy in one go. The four pages went out in a batch of 139 changed files, most of them other work that had been merged and never published, including the removal of 12 live files.

It stopped and checked with me before deleting anything, which is right. What made me uneasy was the gap between my request and what the button did. A small, reasonable request came attached to a large change I hadn't reviewed. I approved it, because the content was already agreed, and then had the rules changed to say plainly that a publish carries everything waiting. People should know that before they make the request, not at the confirmation step.

## The safety filter that blocked the safety procedure

Twice, an automatic safety filter refused the assistant's own documented procedure as "undermining oversight". The first was a merge the manual tells it to run, and the second a regeneration with an override the same manual describes.

Both times it stopped and asked me, which is correct. Look at what happened, though: a written procedure, designed to keep humans in charge, was blocked by a second system that took it for an attempt to get around humans. The two systems didn't share a view of what was sanctioned, so I became the tiebreaker in a disagreement between two machines.

## A reminder that would have vanished

I said "park this, remind me in four hours." It set a reminder and told me, to its credit, that the reminder lived only inside this chat. I said I was about to close the chat. It then built a proper reminder on the computer itself, one that would outlive the conversation.

Nothing went wrong in the end. But the first version would have quietly disappeared, and I only learned that because it said so. "Remind me" means something to a person that it didn't mean to the tool.

## "Paste this into the next chat"

Long sessions end with the assistant writing a short handover for the next session, and asking me to paste it in after I clear the chat. I said I don't think I should have to paste anything. The system can carry that handover forward itself, and now it does: it's saved and handed to the next session automatically.

It's a small thing, but it's the pattern I watch for most. When a machine hands back work it could do itself, I become part of its plumbing.

## "Are we done?"

Each piece of work ends with one question: are we done? The first time I got a wall of text. It included long paragraphs copied from an earlier session's notes, a task of mine filed as the assistant's, and someone else's broken build listed as its job. It then spent several rounds rewriting the reply while its own checker refused each wording.

The rules behind that reply had grown one correction at a time, and each was sensible. Together they produced something no one could read at a glance. We're now replacing them with one computed summary, with short lines and a clear owner for each item, which the assistant includes in its reply rather than composing by hand.

## What I took from the day

None of these moments was a disaster. Each was a machine being correct by its own rules and still wrong for the human accountable. What I now ask for:

- **An unreadable source is an error, not an empty result.** "I couldn't look" and "there's nothing there" must never read the same.
- **Say what a request will change before I make it.** The size of the change belongs in the question.
- **When two machines disagree about what's allowed, fix the rule, not only the moment.** Asking me each time is a stopgap.
- **Don't hand back work you can do.** Carry your own handover, set your own lasting reminders.
- **Keep the closing reply short enough to take in at a glance.** If I can't tell whether we're finished, it has failed, however accurate it is.

The assistant did the work. My discomfort sat in the gaps between what it reported and what I needed to know, and that gap is where I want the machines to improve.
