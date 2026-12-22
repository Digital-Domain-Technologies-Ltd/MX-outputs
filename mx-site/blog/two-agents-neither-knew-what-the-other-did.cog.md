---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Two Agents, One Calendar Invite, and Neither Knew"
description: "One agent imported a meeting invite and another read it, and each reported its own slice as the whole truth. How I found out, and what a person might ask of an agent."
author: "Tom Cranstoun"
created: "2026-12-07"
modified: "2026-12-22"
version: "1.0"
type: "blog-post"
tags: ["agents", "calendar", "machine-experience", "transparency", "watching-the-machines"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/two-agents-neither-knew-what-the-other-did.cog.md
  servedAt: https://mx.allabout.network/blog/two-agents-neither-knew-what-the-other-did.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/blog/two-agents-neither-knew-what-the-other-did.html
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "First-person account of two assistants acting on the same calendar invite without knowing what the other had done. An email agent imported the invite; a coding assistant answered a status question from the calendar alone, then predicted the effect of a change instead of reading it back. What might help is an agent naming the sources read and not read, and reading a change back."
  x-mx-twinOf: https://mx.allabout.network/blog/two-agents-neither-knew-what-the-other-did.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/two-agents-neither-knew-what-the-other-did.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/two-agents-neither-knew-what-the-other-did.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Two Agents, One Calendar Invite, and Neither Knew

On 7 December 2026 I asked an assistant what meetings I had that day and got a wrong answer. The assistant had read the calendar, which was the only place it looked. The answer was in my email.

Two agents were involved, and neither knew what the other had done. I only found out because I noticed.

## What was on the calendar

A meeting with a contact sat in my Google Calendar. I hadn't created it. Shortwave, an email agent I use, had imported it, and the description said so: "This event was imported from Shortwave. Replies and calendar responses will not be sent to the organizer."

My copy of the event listed me as the organizer. The real organizer was the contact. So the calendar showed the contact's reply as "needs action", as though they hadn't answered.

They had. I'd confirmed the slot by email two days earlier, and they answered the same way: "Let's just get to know each other." That reply lived only in Gmail.

## The first wrong answer

I asked Claude, working as a coding assistant with calendar and Gmail connectors, what meetings I had that day. It answered from the calendar alone and said the invitee hadn't responded.

Read narrowly, that's accurate. The calendar did say that. In effect it was wrong, because the reply existed in a different system the assistant could also reach and hadn't opened. I told it: "they have responded, see Gmail." It checked Gmail and found the message straight away.

Nothing in the answer said which source it came from or that another one was available. It read as the whole picture.

## The second wrong answer

Then Claude accepted the invite on the calendar and told me the acceptance wouldn't reach the contact. Its reasoning was the sentence in the event description about replies not being sent to the organizer. That was partly inferred. It hadn't read back what the change did, and it hadn't tested what the imported event would send. It predicted the effect from a line of text and stated the prediction as fact.

I told it: "you are too confident." It was a fair correction. A description written by the importing agent is a claim about what the importer does, and it says nothing about what another tool's action does to the same event.

## What happened here

Each agent saw its own slice. Shortwave brought the invite in and recorded, in its own words, what it wouldn't do. Claude read the calendar and reported what it held. Both were tidy about the part they handled. Neither could see the other's work, and neither said so.

The gap between them held a changed organizer field, a reply in another system and an acceptance of uncertain reach. None of it was dramatic. Each piece became a problem only when I happened to compare them. If I hadn't known the reply existed, I'd have walked into the meeting believing the contact hadn't confirmed, or sent a chaser to someone who had already answered.

Agents now work on top of one another over the same accounts: one files email, one edits the calendar, one answers questions about both. In my case each had access to part of the picture, and neither left a record of what it had done that the other would read.

## What I asked for

I asked for two things, and I've set both up on my side:

- Before an assistant answers a status question, it checks every source it can reach, not the first one that returns something.
- After it changes something, it reads the result back and reports what it saw, rather than predicting the effect.

## What you might ask of an agent

You could ask for the same, whatever tools you use. Some options to consider:

- **Naming the sources.** A status answer that says which systems it read and which it didn't is easier to trust. "From the calendar only" is an honest answer. A bare "they haven't responded" isn't.
- **Separating seen from inferred.** When a conclusion comes from a line of description text, it helps if the agent says so. Reading what a tool says it'll do is different from observing what it did.
- **Reading back changes.** After an accept, a move or a send, an agent could fetch the state again and report that, with the difference between what was asked and what's now true.
- **Treating an importing agent's note as a claim.** It describes what that agent does. It doesn't bind anything else touching the same item.

None of this needs a new standard. What might help is agents recording what they didn't look at, and the source of each answer. That's the provenance Machine Experience asks of any asset, applied to an answer. A person can then judge how far to trust it, without finding the gap by accident two days later.
