---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "The Security Scare I Checked Before I Repeated It"
description: "A viral post landed in my feed: a massive Adobe extension hole, three hundred million people at risk right now. Before I passed it on I did the boring thing and read the primary record. Most of it was true. The urgency was not. The gap between those two is the whole reason I do this work."
author: "Tom Cranstoun"
created: "2026-07-26"
modified: "2026-12-22"
version: "1.0"
type: "blog-post"
tags: ["watching-the-machines", "security", "provenance", "corroboration", "extensions", "verification", "machine-trust", "determinism"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/the-security-scare-i-checked.cog.md
  servedAt: https://mx.allabout.network/blog/the-security-scare-i-checked.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/blog/the-security-scare-i-checked.html
  stability: "stable"
  x-mx-contentState: "published"
  partOf: https://mx.allabout.network/blog/watching-the-machines/
  contextProvides:
    - "A worked example of verifying a viral security claim (the Adobe Acrobat Chrome extension HermeticReader flaw, CVE-2026-48294) against the primary record rather than the news rewrites. The core mechanics check out against Guardio's own writeup, the install base and single-visit attack are real, but the 'everyone at risk right now' urgency is inflated: the flaw was responsibly disclosed, patched over a weekend, auto-delivered, with no observed exploitation. The MX lesson: a claim travels faster than its evidence, and MX plus REGINALD make the evidence travel with the claim so a machine can check who said it, whether it is current, and whether the primary record corroborates it."
  x-mx-twinOf: https://mx.allabout.network/blog/the-security-scare-i-checked.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/the-security-scare-i-checked.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/the-security-scare-i-checked.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

In July 2026 a message landed in my feed, the kind built to be forwarded. A massive security hole in Adobe's Chrome extension. Three hundred million people at risk right now. A scary codename, HermeticReader, and a real-looking Common Vulnerabilities and Exposures (CVE) number to make it stick. Then the mechanics: visit one bad page, no download, no password, no stolen cookies, and the extension quietly hands your entire WhatsApp Web conversation to an attacker. It ended on the one line that always ends these: the good news is there's a patch, so update.

Someone asked me a simple question about it. Is this true?

The pull, when a thing like that lands, is to answer from how it feels. It sounds true. It has a codename and a number and a plausible villain, and forwarding it makes you look alert. That is exactly the moment I have trained myself not to trust, because how a claim sounds is not whether it holds, and I have watched confident nonsense travel further than careful fact more times than I can count. So I did the unglamorous thing. I went and read the record.

## What checked out

Most of it, as it turns out. This was not a hoax.

There is a real vulnerability. It is tracked as CVE-2026-48294, and the researchers who found it, at a firm called Guardio, really did name it HermeticReader. It affects the Adobe Acrobat Chrome extension. That extension is installed on somewhere around three hundred and twenty-nine million browsers, so the "three hundred million" in the post is rounding, not invention. The attack needed nothing more than luring you to a page the attacker controlled. No download, no password, no session-cookie theft. A single visit.

Even the clever, boring mechanics the post described held up, and this was the part I most expected to be embellished, because a rewrite that gets the vibe right usually mangles the detail. It did not. I fetched Guardio's own writeup, the primary one, not a news article about it, and read the exploit chain in their words. The page could quietly write into the extension's own storage to switch on a WhatsApp integration engine, predict the tab number Chrome would hand a freshly opened WhatsApp Web tab, and send commands straight into it. Then it planted a hidden form in the WhatsApp page and made WhatsApp submit it to a server the attacker owned.

And the two "HTML quirks" the viral post name-checked were exactly right. First, an option element with no value attribute submits its own text content when the form is sent. The text content of a node is everything rendered beneath it, so moving the live page body into that option turns the submitted value into the entire rendered conversation. Second, WhatsApp Web's content security policy shipped no form-action directive, and the specification says that absence lets a top-level form submission navigate to any origin at all. Put together, WhatsApp itself carried its own rendered chats out to the attacker's endpoint. The extension never had to read a thing. It asked WhatsApp to post itself to a stranger, and WhatsApp did.

So the alarming core of the message was accurate. A single visit to a bad page could pull your chat list, your contact names, your message previews, your profile name, and the visible text of whatever conversation you had open. One-time passcodes (OTP) delivered over WhatsApp travel in that same rendered stream. I could not fault the mechanics. I checked them and they were real.

## What did not

The urgency did not survive the same reading.

"Three hundred million people at risk right now" describes a live emergency. What the record describes is the opposite of live. Guardio reported the chain privately to Adobe. Adobe acknowledged it, triaged it, and shipped a patched version over the same weekend, then pushed it to users automatically. By the time the scary post was circulating, the fix had already gone out to the install base without anyone lifting a finger. Neither the researchers nor Adobe had seen any sign the flaw was ever used in the wild. The severity was rated moderate-to-high, not the world-ending figure the tone implied.

None of that takes anything away from the research. Finding a way to make WhatsApp exfiltrate itself through a PDF extension is a lovely, nasty piece of work, and Adobe patching it inside a weekend is the encouraging half of the story. But "at risk right now" is not what happened. The honest version is: a serious flaw was found responsibly, closed fast, and closed for you before you heard about it. That is a reassuring story wearing a frightening one's clothes.

So my answer to the question was: yes, mostly, and here is the part they left off. The frightening half of this travelled at the speed of a share. The reassuring half sat in a primary source that almost nobody who forwarded the warning had opened.

## The gap is the whole job

That split is not a quirk of this one story. It is how every claim moves now, and closing that gap is the work I spend my days doing.

A claim moves faster than its evidence. The assertion is a sentence you can repeat in a second; the corroboration is a report you have to go and read. So the assertion arrives first, gets believed, and gets forwarded, and by the time the evidence catches up the belief has already set. It does not even take a liar. A well-meaning rewrite that keeps the drama and drops the "already patched, never exploited" is enough to leave a whole feed frightened of a thing that was fixed on a Saturday.

The instinct is to say people should be more careful, read more, forward less. True, and useless, because it asks every reader to repeat the afternoon I just spent. One option that might scale is not more caution. It is making the evidence travel with the claim, in a form a machine can check without a human doing the reading each time.

I build toward that pairing. Making content machine-readable is one half: a page states plainly what it is, so an agent does not have to guess. Making it machine-trustworthy is the other half, and this story turns on that second one. A trustworthy record answers three questions a machine can ask on its own. Who published this, signed, so a rewrite cannot borrow the researcher's authority the way the viral post borrowed the CVE's. Is this the current version, so a patched-months-ago finding cannot masquerade as a live emergency. And does the primary record actually corroborate the claim, so "at risk right now" gets checked against a source that says "reported, patched, never exploited" before it spreads, not after.

That last question is what this whole exercise tested. A bare claim is only an assertion, and the share button carries assertions all day. Corroboration is the claim pointing at the authoritative source that independently states it, so anyone, human or machine, can walk from the scary sentence to the primary record in one step instead of an afternoon. The news rewrites were assertion. Guardio's writeup, the CVE entry, and Adobe's own bulletin were the corroborating chain. I had to assemble that chain by hand. The reader after me should not have to.

## The smaller lesson underneath it

There is a quieter point in Guardio's own conclusion, and it rhymes with something I wrote here not long ago about the [editor extensions I had installed and never read](https://mx.allabout.network/blog/the-extensions-i-didnt-read.html). Their finding was not one dramatic bug. It was a dozen mundane shortcuts in the plumbing, message passing, storage, feature flags, host matching, each defensible on its own, that composed into a full takeover. Composition is the threat. The boring parts nobody audits are where the building actually collapses, and the bigger the install base the longer it stands before anyone checks the joints.

That is the same argument from the other side. An extension sitting on hundreds of millions of machines could rely, for years, on nobody reading its plumbing closely. What broke that was somebody finally reading it quickly and then telling the truth about what they found. The defence and the story are the same act: read the primary thing, and make what you found checkable by the next reader instead of asking them to trust your summary of it.

So, was the scary post true? Mostly, yes, and I would rather people knew that than dismissed it. But what mattered was the part it left out, and I only have it because I read the record instead of the retelling. The verdict took me an afternoon and one raw fetch of one report. The whole point of the work is that the next person should not have to spend that afternoon. The record should answer for itself.

## The record I checked against

A post that tells you to point at your sources had better do the same. These are the primary ones, the writeup and the registry entry, not the news retellings of them. Everything I claim above was read out of these, and the OTP exposure, the install count, and the two HTML enablers are stated in the first one in the researchers' own words.

- Guardio Labs, the researchers who found and named it: [HermeticReader: The Vulnerability That Turned Adobe's 300M-Install Extension Into a Full WhatsApp Takeover](https://guard.io/labs/hermeticreader---the-vulnerability-that-turned-adobe-300m-install-extension-into-a-full-whatsapp-takeover)
- The vulnerability registry entry: [CVE-2026-48294, National Vulnerability Database](https://nvd.nist.gov/vuln/detail/CVE-2026-48294)
