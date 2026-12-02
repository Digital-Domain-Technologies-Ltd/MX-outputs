---
"@context": https://mx.allabout.network/canon/context.json
title: "From \"Don't Be Evil\" to \"Don't Ask\""
description: "Google's code of conduct opened with the words \"Don't be evil\" for eighteen years, then quietly deleted them in 2018. A company that would later make a habit of writing to your device without asking began by removing the promise not to. A moan, and the only fix that does not depend on anyone choosing to be good."
author: "Tom Cranstoun"
created: "2026-05-29"
modified: "2026-11-26"
category: "mx-content"
type: "blog-post"
tags: ["watching-the-machines", "the-silent-install", "opinion", "corporate-conduct", "attestation", "provenance", "ai-act", "eprivacy"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/watching-the-machines/google-nano-model/dont-be-evil-to-dont-ask.md
  servedAt: https://mx.allabout.network/blog/drafts/watching-the-machines/google-nano-model/dont-be-evil-to-dont-ask.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  partOf: https://mx.allabout.network/blog/drafts/watching-the-machines/google-nano-model/
  contextProvides:
    - "Google's code of conduct opened with the words \"Don't be evil\" for eighteen years, then quietly deleted them in 2018. A company that would later make a habit of writing to your device without asking began by removing the promise not to. A moan, and the only fix that does not depend on anyone choosing to be good."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/watching-the-machines/google-nano-model/dont-be-evil-to-dont-ask.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/watching-the-machines/google-nano-model/dont-be-evil-to-dont-ask.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# From "Don't Be Evil" to "Don't Ask"

Part of the series **[The Silent Install](https://mx.allabout.network/blog/drafts/watching-the-machines/google-nano-model/)**, on what a program may do to your device without asking. This post is the moan, and the fix.

**[Respect Runs Both Ways](https://mx.allabout.network/blog/drafts/watching-the-machines/google-nano-model/respect-runs-both-ways.html)** set out the principle. **[The Signature Covers Who Shipped It, Not What It Fetches](https://mx.allabout.network/blog/drafts/watching-the-machines/google-nano-model/the-signature-and-the-download.html)** set out the mechanism. This one is allowed to be a moan, because it's about a company whose code of conduct opened, for the better part of two decades, with the words "Don't be evil," and which then deleted them without telling anyone.

## The promise, and how it left

"Don't be evil" was in Google's <a href="https://en.wikipedia.org/wiki/Don%27t_be_evil" rel="noopener">code of conduct from 2000</a> and turned up in the 2004 prospectus when Google went public. It was never a binding rule, only an unofficial motto, but it did real work: it told users and engineers alike that Google held itself to a standard above the law's floor. When Alphabet was formed in 2015, the parent took the gentler "Do the right thing" while Google held on to the original. Then, sometime in late April or early May 2018, the phrase came out of the preface. One trailing mention survives at the very end, telling employees to speak up if they see something that isn't right.

How it left matters as much as the deletion itself. There was no announcement. A reporter noticed the change by checking archived copies of the page against each other. A few years later Google would make a habit of writing things to people's devices without telling them, and it began by deleting, without a word, the promise that it wouldn't. Nobody struck it down in public; it was edited out. That alone tells you how Google had come to treat the people it once made that promise.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 320"><title>Timeline: how "Don't be evil" left Google's code of conduct</title><desc>A horizontal timeline from 2000 to 2018 showing the motto's adoption, public listing, Alphabet split, and quiet removal.</desc><line x1="60" y1="160" x2="740" y2="160" stroke="#555" stroke-width="3"/><circle cx="100" cy="160" r="10" fill="#2b6cb0"/><text x="100" y="120" font-size="18" text-anchor="middle" fill="#1a202c">2000</text><text x="100" y="200" font-size="14" text-anchor="middle" fill="#1a202c">Added to code</text><text x="100" y="218" font-size="14" text-anchor="middle" fill="#1a202c">of conduct</text><circle cx="320" cy="160" r="10" fill="#2b6cb0"/><text x="320" y="120" font-size="18" text-anchor="middle" fill="#1a202c">2004</text><text x="320" y="200" font-size="14" text-anchor="middle" fill="#1a202c">Appears in the</text><text x="320" y="218" font-size="14" text-anchor="middle" fill="#1a202c">IPO prospectus</text><circle cx="540" cy="160" r="10" fill="#2b6cb0"/><text x="540" y="120" font-size="18" text-anchor="middle" fill="#1a202c">2015</text><text x="540" y="200" font-size="14" text-anchor="middle" fill="#1a202c">Alphabet formed;</text><text x="540" y="218" font-size="14" text-anchor="middle" fill="#1a202c">parent takes softer line</text><circle cx="720" cy="160" r="13" fill="#c0392b"/><text x="720" y="110" font-size="18" text-anchor="middle" fill="#1a202c">2018</text><text x="720" y="200" font-size="14" text-anchor="middle" fill="#1a202c">Quietly edited</text><text x="720" y="218" font-size="14" text-anchor="middle" fill="#1a202c">out, no announcement</text><text x="720" y="236" font-size="14" text-anchor="middle" fill="#1a202c">found by a reporter</text><text x="400" y="40" font-size="20" text-anchor="middle" fill="#1a202c">How the promise left</text><text x="400" y="280" font-size="14" text-anchor="middle" fill="#555">No public retraction at any point - only a silent edit, discovered after the fact</text></svg>

## What "evil" turned out to look like

If you were waiting for evil to arrive as something cinematic, you'll have missed it, because it arrived as a default. The companion post covers the mechanics. The short version: Chrome writes a multi-gigabyte on-device model to the user's disk with no prompt and gives the file a name that hides what it is. It profiles the machine's hardware to judge whether it's a worthwhile target, and it writes the model back if the user deletes it. None of that's the work of a villain. It's the work of a product team that treats the user's device as theirs to provision and reckons asking would only slow the rollout.

That's what the old motto existed to catch. Not grand wickedness, which large companies rarely commit, but the steady, banal kind that says we decided, you'll cope. Evil, in the sense a code of conduct can govern, is mostly a long series of small defaults set in the company's favour and against the person's, each one defensible on its own and indefensible in aggregate. "Don't be evil" was a promise to keep setting those defaults the other way. Deleting it didn't change what Google does; it just stopped pretending any of it was held to a line.

## The fair version, because the moan should earn it

A moan that won't concede anything is just noise, so here is the strongest case for Google. On-device processing can be the privacy-respecting choice, because a prompt answered on your machine need never travel to anyone's server. The model powers things real people find useful. A shared, efficient model that every page can call beats the alternative of each site shipping its own. And a browser that handles the model so the developer doesn't have to is, in pure engineering terms, the right division of labour. All of that's true, and none of it is the complaint.

The complaint is the missing sentence. Every point above survives the addition of a single dialogue box that says: Chrome would like to download a model to power these features; allow, or not. The good version of this costs almost nothing to build and would have cost the rollout a few percentage points of uptake. They chose not to show it. The AI's fine. The file size, the ambition, all fine. What gets me is that they decided you didn't need asking, and they decided it for billions of people who never got a say.

## Not a slip, a posture

Once is an incident. This is worth a post rather than a shrug because it isn't once. The same move, a trusted channel used to push something the user didn't choose, turned up in open source when [WordPress.org](http://WordPress.org) moved millions of sites from one plugin to a renamed replacement through the auto-update feed. The operator framed it as a security measure forced by a legal fight, the maintainers called it a takeover, and a court ordered the plugin returned. It turns up again in the layer of apps and extensions now built on the silently installed model, software that assumes it's there because Chrome put it there. When a pattern appears in a browser, a content platform, and a hackathon's worth of products at once, it isn't a slip. It's how the industry has quietly decided your device works.

Seen that way, the motto didn't fail. It was retired because it had become inconvenient to the business it was meant to govern. A promise that costs you nothing is just marketing. A promise that ties your hands is a cost. And the costly kind is the one that quietly gets deleted.

## The only fix that does not need anyone to be good

So I'm not going to ask Google to be good. Mottos are cheap, this one proved it, and a company's conduct shouldn't depend on whether it currently feels virtuous. The point of the other two posts is that there's a fix which doesn't depend on anyone's character.

> **Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

First, enforce the law we already have. As the earlier analysis set out, storing things on a person's device without consent engages the ePrivacy rules, and the fairness and transparency principles of data-protection law are in play too. The AI Act's transparency duties arrive this August. None of that's new legislation waiting to be written; it's on the books, waiting to be applied, and Alexander Hanff has done the forensic and legal work of showing where it bites. That's the regulatory half, and it's his lane more than mine.

Second, and this is the half MX owns, the durable answer is attestation and provenance. Make consent a record rather than a feeling: a declaration of what a program is permitted to fetch, travelling with it, and a log of what it did, written as it happens and impossible to revise after the fact. Then "don't be evil" stops being a slogan a company can delete in private and becomes a record an outsider can check. Virtue you can audit needs no motto. That's the whole of the case the set has been building: where you can't trust the actor, you rely on the evidence, and you make sure it exists.

## A diagnostic question

Here's the test of whether any of this matters. If a company's good conduct depends on its stated values, you have exactly as much protection as they command on the day someone finds them inconvenient, which 2018 showed can be none, removed without notice. If what it does depends instead on a record that anyone can check and that can't be rewritten in private, its values are decoration and you're covered either way. Which would you rather your browser ran on, the promise or the receipt?

## The bottom line

"Don't be evil" was the easy part: you could say it, print it in a prospectus, and delete it one quiet week when it started getting in the way. The hard part was always the unglamorous one: ask first, and keep a record. That's the only thing that was ever going to protect anyone, because it still works after the wish to be held to a higher line has gone.

Google removed the slogan quietly. The fix is to make the conduct loud and checkable, whether or not the company feels like being good that week. That isn't a motto. It's a signature, a declaration, and a log, and nobody can take it out of the preface when it becomes inconvenient.

## Part of The Silent Install series

The hub for the set is **[The Silent Install](https://mx.allabout.network/blog/drafts/watching-the-machines/google-nano-model/)**.

- [Respect Runs Both Ways](https://mx.allabout.network/blog/drafts/watching-the-machines/google-nano-model/respect-runs-both-ways.html), the principle
- [The Signature Covers Who Shipped It, Not What It Fetches](https://mx.allabout.network/blog/drafts/watching-the-machines/google-nano-model/the-signature-and-the-download.html), the mechanism
- **From "Don't Be Evil" to "Don't Ask"**, the moan, and the fix (this post)
