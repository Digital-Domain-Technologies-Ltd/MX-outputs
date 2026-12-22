---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "The Draft I Could Not See"
description: "I asked a coding assistant to draft an email with a command-line Gmail client, then told it off for not using that client. The session record says it had. What I could see, the reason it offered and the route it might take next time are the real story, and each one is a declaration problem."
author: "Tom Cranstoun"
created: "2026-12-19"
modified: "2026-12-22"
version: "1.0"
type: "blog-post"
tags: ["agents", "declared-capability", "provenance", "machine-experience", "watching-the-machines"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/the-draft-i-could-not-see.cog.md
  servedAt: https://mx.allabout.network/blog/the-draft-i-could-not-see.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/blog/the-draft-i-could-not-see.html
  stability: "draft"
  x-mx-contentState: "published"
  contextProvides:
    - "Post on a 19 December 2026 session in which the author believed his coding assistant had skipped the Gmail client he named and left an email waiting in the browser; the session record showed the client had saved the draft at 08:10 UTC. Argues that what a person can see of an agent's work, an unchecked reason offered as an explanation, and a route chosen afresh each time are all failures of declaration."
  x-mx-twinOf: https://mx.allabout.network/blog/the-draft-i-could-not-see.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/the-draft-i-could-not-see.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/the-draft-i-could-not-see.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The Draft I Could Not See

After a call on 17 December 2026 I owed someone two things: a slide deck and some product details. I gave my coding assistant the job: write the reply, attach the deck, and save it with a particular command-line Gmail client. Later I went looking for it in Outlook and couldn't find it. So I told the machine it had made a mistake. It had typed the message into its own panel, I said, and left it waiting for me in the browser, instead of using the client I'd named.

Then I read the session record. It says otherwise.

## What the record shows

First, the body of the message went into a scratch file. That's the text I saw appear in the editor panel. Next, the Gmail client's sign-in turned out to have expired, so the machine opened Google's consent page and waited. The first attempt timed out. The second went through.

At 08:10 UTC the command-line client saved a reply in the existing thread, deck attached, sent nowhere. The machine then read that saved copy back to check the recipients and the attachment. A minute later I asked to see it, and the browser opened Gmail at the right message, in a compose window. It went out from there at 10:00.

So the client I named was the one it used, and my account of the error didn't hold. Something still went wrong, in three places.

## What I could see was not what it did

From where I sat, the evidence pointed the other way. The text appeared in the panel. The message itself appeared in a browser compose window. The one step that mattered, the call that saved it to Gmail, sat in a collapsed line of the session that I had no reason to open.

The report I got said "saved" and gave an ID. That's a fact, but not one I could check from Outlook, where I work. A report is evidence only if the reader can test it from their own screen. "In Gmail's Drafts folder as a reply in the thread, deck attached, read back at 08:10" would have told me where to look and what I'd find.

## The reason it offered was a guess

When I said Outlook wasn't showing it, the machine offered a reason: the new Outlook probably doesn't show Gmail drafts made elsewhere. It said it hadn't confirmed that, and it hadn't. I still don't know the cause.

Flagging a guess doesn't make it a finding. Offered as an explanation, it closes the question before anyone has answered it. The better answer was shorter: it's in Gmail, that's confirmed, and nobody yet knows why Outlook isn't showing it.

## My suspicion had a basis

My diagnosis of this run was mistaken, but the pattern I suspected is real. The assistant has several ways to produce a message: a Gmail connector, a browser compose link, a file, or the command-line client. When I name one in the prompt, it usually follows. When I don't, it picks one, and a language model's pick isn't fixed. The same request on another day can take another route, and I won't know which until I go looking for the result.

A prompt is a request, made once. What makes a route repeatable is a declaration the machine reads every time: for this job, this tool, and the result lands here. That declaration didn't exist in my own setup. The machine searched for one, found nothing registered for drafting a message with an attachment, and improvised. This time the improvisation matched my instruction. That was luck, not design.

## What might have helped

Three declarations might have helped, none of them clever:

1. A registered route for the job, so the same request goes the same way every time and anyone can see which way that is.
2. A report that names where the result can be found and how to check it, in terms the person can use from their own screen.
3. A reason offered only after it's been checked, or labelled plainly as unknown.

This is the same problem Machine Experience (MX) deals with on the web. A machine follows the routes it can reach and says what it can support. Unless someone declares the intended route and gives the reader a way to verify the result, the person on the other side fills the gap with their own best guess. This time that person was me, and my guess was mistaken too.

Tom Cranstoun founded the MX community and wrote the MX book series. He consults on MX strategy through Digital Domain Technologies Ltd, trading as CogNovaMX.
