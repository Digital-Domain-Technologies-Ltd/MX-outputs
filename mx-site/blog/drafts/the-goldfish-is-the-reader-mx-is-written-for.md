---
"@context": https://mx.allabout.network/canon/context.json
title: "The Goldfish Is the Reader MX Is Written For"
description: "A reviewer with no memory of your project is the best test of whether a document stands on its own. That reader is the machine MX writes for. Read how the two fit."
author: "Tom Cranstoun"
created: "2026-11-30"
modified: "2026-11-30"
category: "mx-content"
type: "blog-post"
tags: ["machine-experience", "review", "agents", "metadata", "documentation"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/the-goldfish-is-the-reader-mx-is-written-for.md
  servedAt: https://mx.allabout.network/blog/drafts/the-goldfish-is-the-reader-mx-is-written-for.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "What the Elephant-Goldfish Model's goldfish reviewer is, why a reader with no memory of a project is the reader MX metadata is written for, and how a goldfish reading shows what a document's metadata adds."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/the-goldfish-is-the-reader-mx-is-written-for.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/the-goldfish-is-the-reader-mx-is-written-for.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The Goldfish Is the Reader MX Is Written For

Google released a review method in October called the Elephant-Goldfish Model ([Google, 2026](https://github.com/google/elephant-goldfish-model)). The idea is simple and a bit cheeky. The person who wrote a document is the elephant: they remember everything, every meeting, every decision that never made it onto the page. So they can't review their own work, because they read straight past the gaps. The fix is a goldfish, a reviewer who arrives with no memory of the project at all and reads only what's in front of them.

Reading it, I knew that reader straight away. It's the machine MX has been written for from the start.

## The Elephant Can't See the Gaps

Everyone who's written a plan knows the problem. A term got defined in a meeting, so it never made it onto the page. A decision was settled in an earlier review, so the document just assumes it. You know which file "the router" means, so you don't name it. It all reads fine to you, because you're filling every gap from memory without noticing.

A colleague helps, but only so much. They were in some of those meetings too. They share enough of your context to skate over the same holes. What you need is someone who shares none of it, and who'll say plainly where they got lost.

That's the goldfish. Give it the document and nothing else, ask it to say back what each section means, and see where the paraphrase goes wrong. A wrong paraphrase isn't the reader's fault. It's a sentence leaning on a fact the page never gave.

## The Machine Is Always a Goldfish

Now think about who reads what you publish. A search crawler, an AI assistant answering a question, an agent trying to book a table on your site. Every one of them turns up the way a goldfish does. It missed your planning meetings and has never heard your product names, your internal shorthand, or which page is the real one. All it has is the page and whatever metadata comes with it.

And it won't tell you where it got lost. A human goldfish reviewer writes down "I couldn't follow section three." A machine just carries on with whatever it guessed, and its guess turns up later in an answer someone else reads. A machine has no stake in its mistakes, so it never flags them.

That's the reason MX exists. The whole discipline is one rule: every file carries what a reader needs to check it, because the machine arrives with no context. Who wrote this, when, its purpose, its sources, and the uses it permits. Write those down where the machine can find them, and the goldfish has a chance.

## Same Reader, Same Test

So the goldfish is useful twice over. It's a good reviewer for your own documents, and it's a fair stand-in for the machines reading your public ones. The test is the same in both cases: give a reader with no context only what you've published, and have it say back what you meant.

We use it on our own plans now. Before a plan or a decision record is approved, a few fresh readers go through it, each with nothing but the document, and each asks a different question. Can I paraphrase this? Is this the simplest way to do it, or does something like it already exist? Could I build it without having to make a design decision myself? The first round on a long plan is humbling. The author's sure it's clear. The goldfish isn't.

What surprised me is how often the fix is metadata rather than prose. A goldfish gets lost because a document refers to something it never names, or depends on a decision that lives somewhere else. Declare what the document builds on and what it refers to, and a reader that's allowed to follow those links stops guessing. That's exactly what MX metadata does on a public page.

## What a Goldfish Shows on Your Pages

You can run the same experiment on your own site. Pick one that matters: a product listing, a policy, a support article. Give it to a fresh AI reader with no other context, and have it explain the page back section by section: what it says, rather than whether it's good.

Then hold the paraphrase up against what you meant. Where it drifts, a machine will drift too. Usually it's one of a short list:

- a product or plan name that's never explained on the page;
- a claim with no date, so the reader can't tell whether it's still true;
- a page that never says which version of itself is the current one;
- a reference to "our policy" or "the terms" with no link to either.

Fix those, add the metadata that says who wrote the page, when it was checked, and which sources back it, then run the goldfish again. The before and after are the reader's own words, which makes them more convincing than any score.

A word of caution, though. A goldfish is a model making a judgement. Fresh readers vary, so one reading proves little. Trust a gap when it shows up more than once, and treat the result as a reading of your page, not a measurement or a compliance finding.

## Who Got There First

It's only fair to name where this started. The MX principles, including the one that every file carries what its reader needs, were written down in February 2026. Google released the Elephant-Goldfish Model publicly on 21 October 2026, and its README says the method was in use internally before then. I can't see that internal history, so the only claim I'm making is over the public release. Both arrived at the same reader from different directions: Google from document review, MX from machines reading the web.

That's encouraging rather than awkward. Two groups reaching the same reader from opposite ends is a decent sign they've found the right one.

## Write for the Goldfish

Assume your next reader remembers nothing. It wasn't at your meetings, it doesn't know your shorthand, and it won't tell you when it's confused. Then write the page, and the metadata around it, so that reader can still follow. If a goldfish can, a machine can, and so can whoever joins your team after you.

## References

1. Google. (2026). *Elephant-Goldfish Model* [Computer software]. GitHub. <https://github.com/google/elephant-goldfish-model>
