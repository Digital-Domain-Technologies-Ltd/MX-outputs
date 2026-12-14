---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "CMS Summit 26 Frankfurt, a Write-Up"
description: "A speaker's-eye write-up of CMS Summit 26 in Frankfurt: thanks to host Janus Boye, MC Matt Garrepy, and every speaker, with a self-contained note on MX versus GEO."
author: "Tom Cranstoun"
created: "2026-05-13"
modified: "2026-11-23"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/cms-summit-26-frankfurt-write-up.cog.md
  servedAt: https://mx.allabout.network/blog/cms-summit-26-frankfurt-write-up.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  x-mx-tityraMentioned: true
  contextProvides:
    - "A speaker's-eye write-up of CMS Summit 26 in Frankfurt: thanks to host Janus Boye, MC Matt Garrepy, and every speaker, with a self-contained note on MX versus GEO."
  x-mx-twinOf: https://mx.allabout.network/blog/cms-summit-26-frankfurt-write-up.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/cms-summit-26-frankfurt-write-up.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/cms-summit-26-frankfurt-write-up.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# CMS Summit 26 Frankfurt, a Write-Up

I have just returned from CMS Summit 26 in Frankfurt, held at the Museum für Kommunikation on 12 and 13 May. As is my habit after these events, I want to put down some thoughts while it's all still fresh.

It was a good conference. I was a speaker on the Tuesday morning, sharing the stage with people whose work I have followed for years, and with others I hadn't met before and will now follow closely. The programme leaned heavily into AI and LLMs, which is exactly where the CMS conversation needs to be in 2026, and Janus Boye, as ever, had curated it so the talks reinforced each other rather than overlapping.

## Thanks first

**Janus Boye** hosted. Anyone who has attended a Boye event knows the rhythm: short talks, real participation, roundtables that move, none of the dead air that turns most conferences into a slog. CMS Summit 26 was no exception. The two days felt full without feeling forced, which is the hardest balance to strike.

**Matt Garrepy** was MC. Matt opened both days, ran the European CMS Idol competition on Tuesday evening, and held the audience throughout with the kind of light-handed authority that lets a conference breathe. He also gave the Tuesday morning "what is now and what is next" analyst slot, which set up the rest of the programme cleanly. Having someone who can both moderate and contribute is rare; Matt does both well.

And **Dr. Corinna Engel** from the Museum für Kommunikation Frankfurt deserves a mention for welcoming us into a venue that fitted the theme. A communications museum hosting a conversation about machines learning to communicate, the symmetry wasn't lost on anyone.

## Tuesday, the day

After Matt's opener, **Kate Kenyon** (JPMorganChase) delivered what was, for me, one of the two standout talks of the conference: *The hidden work behind AI-ready content*. Kate's argument is that companies have invested heavily in editorial and UX writing while underinvesting in the architecture, models, and processes that make content usable by both humans and machines. The gap shows up sharply when AI enters the picture. She drew on operating one CMS for millions of customers at scale, with honest examples of what works, what doesn't, and what teams consistently underestimate. The candour landed. There was no vendor pitch, no slide of best practices that nobody will follow; just a working practitioner showing the problem in detail. I took more notes during Kate's session than any other.

**Florian Keitgen** (b13) followed with *The hidden scaling risk: why the human layer breaks your organisation*, using open-source communities as a lens on collaboration dynamics. His point, that informal authority, recognition, and communication patterns weaken company performance long before technology does, is one that anyone running a digital programme will know. It's also one most conferences avoid because it doesn't have a tool to sell. Florian's willingness to sit with the discomfort of the problem rather than rush to a solution made it stronger.

After coffee, **Stine Ferse** (DHL) gave the practitioner's view in *Running a global content platform: lessons from the real world*. Stine spoke about governance, cross-business-unit collaboration, and the unglamorous infrastructure of making a CMS work at global scale. The honesty about what proved harder than expected was the part that resonated; every large-scale CMS programme has these stories, and few speakers will tell them publicly.

My own slot followed: *The Web Has a New Audience*. I won't write up my own talk except to say that the questions afterwards were sharp and useful, and several conversations carried on into lunch in a way that suggests the framing landed.

**Liz Nelson** (Sitecore) closed the morning with *The Internet Talks Back*. The title alone gives you the spirit. Liz's vantage point as VP of Product and Technology at Sitecore is unusual; she sees what enterprise CMS customers ask for, and what they won't adopt, and her remarks reflected both.

The afternoon roundtables were a highlight in their own right. Nicole Rogers ran AI agents, Kate Kenyon ran content design, and Antonia Fedder ran digital accessibility. Jeffrey McGuire ran digital sovereignty, and I ran a table on MX which generated more discussion than the time allowed. The Boye roundtable format, small tables, twenty-five minutes, switch, remains the most efficient way I know to exchange knowledge with peers.

After coffee, **Jeroen Fürst** (TrueLime) gave *The End of Platform Lock-In? Vibe Coding, MCP, and What Agencies Must Become*, a sharp piece on how Model Context Protocol and AI-generated implementation are eroding platform-specific expertise as a differentiator. Jeroen's point that "content models, governance, stakeholder alignment, and platform judgment now determine whether systems hold together or fall apart" is the right one. Agencies that build only on platform-specific expertise should listen to this talk on repeat.

**Chad Solomonson** (RDA) followed with *Build Smarter, Ship Faster: The AI-Composable Roadmap*. Chad's framing, AI embedded into composable architecture rather than bolted on, is the right one for enterprise teams currently trying to figure out where in their stack AI belongs. Practical, with concrete delivery patterns.

**Antonia Fedder** closed the Tuesday talks with *Where digital bias hides: configuration, content, and communication*. Antonia's session moved between three layers, configuration, content, and communication, showing how everyday decisions encode assumptions about who the user is, and who gets left out. Her framing of bias as something that "reaches every person who interacts with your product" rather than something abstract was the move that made the session land. I left with a set of questions I'll use on my next project.

**European CMS Idol 2026** followed, hosted by Matt, with CKEditor, Griddo, Neos, TYPO3, and Webiny each given six minutes to make their case. Markus Schork, Antonia Fedder, and Matt McQueeny judged. I won't spoil the result for anyone who hasn't seen the announcement, but the format, six minutes, no slides of cruft, expert panel commentary, is the right one for a vendor show, and I hope other conferences copy it.

The evening dinner at Apfelweinwirtschaft Frau Rauscher rounded out the day. Frankfurt apple wine, good conversation, and the kind of unstructured time that turns conference acquaintances into actual contacts.

And then, after the food, Matt Garrepy's Elvis impersonation came as a surprise. Well done, Matt. I don't know how you do it, but it ended the day on the right note.

## Wednesday, the day

**Nicole Rogers** (ai12z) opened the second day with *How AI is Reshaping Discovery, Websites, and Personalization*. Nicole's session named AEO, GEO, and AIO directly, and her vantage point as a co-founder building in this space gave the talk a sharpness it wouldn't otherwise have had. More on this in the side note below.

**Søren Schaffstein** (dkd) followed with *Precious Users, Turning Fewer Clicks into Higher Conversions*. The premise, that fewer clicks but higher intent is the new shape of web traffic, is correct, and Søren's practical framework for handling the shift was usable rather than aspirational. A talk for anyone whose dashboard is showing declining sessions and rising conversion rates at the same time.

**Jeffrey "jam" McGuire** (Open Strategy Partners) then gave the second standout of the conference for me: *Beyond Burnout and Buyouts: A Third Way for Open Source CMS*. jam's argument runs like this. The funding model that built open source is breaking. Contribution is at historic lows. The EU Cyber Resilience Act is about to make every implementer legally liable. And the headline "successful" exits of the last decade ended in private-equity extraction. His proposal of community-owned commercial stewardship as a third way between volunteerism and venture capital was the most substantive piece of new thinking I heard at the conference. It's the kind of talk that will be quoted and argued with long after the conference, which is the best thing one can say about a session.

After coffee, **Markus Schork** (Codal) gave *WYMIWYG: What You Model Is What You Get*, a clean dissection of why editing a website is still so hard decades into the CMS era. His point that frontend components shouldn't dictate content structures, and that many CMS fields are only ever changed once, is the kind of observation that comes only from working with real systems for years. The "flexibility trap" framing is one I'll be using.

**Ondrej Chrastina** (CKEditor) closed the morning with *The real story behind AI in content editing*, an honest look at where enterprise AI-in-content stood at the time of the summit. He drew on discovery work and customer conversations rather than vendor optimism. The candid pattern he described, fragmented "bring your own AI" workflows lacking context and governance, matches what I see in client work, and naming it publicly is useful.

**Matt McQueeny** (iMedia) gave the closing keynote, *From Backlog to Boardroom: Fewer Clicks, Higher Stakes*. Matt's thesis is that AI visibility has moved from a marketing or technical issue to a boardroom conversation, with direct implications for traffic, revenue, and competitive positioning. He's right, and his travels across Silicon Valley, Toronto, Las Vegas, and New York to test it gave the talk authority. His framing of GEO and AEO as "some of the most important new business conversations the industry has seen in years" closed the conference.

**Janus Boye** wrapped with the what-is-ahead session, which is always the best part of a Boye conference because it's interactive and the audience is by then comfortable enough to push back.

## A side note on why MX is not GEO

Several talks at this conference touched, directly or implicitly, on the question of how to be visible to AI. Nicole Rogers named GEO, AEO, and AIO. Matt McQueeny built his keynote around it. Søren spoke about the shift to fewer clicks but higher intent. Kate Kenyon framed it as the gap between content creation and the infrastructure beneath it. My own talk was about the new audience for the web.

These are all variants of the same conversation, and it's the right one to be having. But there's a distinction worth being precise about, because it materially affects what a company should invest in.

**GEO, Generative Engine Optimization**, is a marketing discipline. It asks one question: *how do I get an AI to cite my page?* It produces measurable outputs: citation rate dashboards, Share of Model metrics, content tactics aimed at one pathway. It's a tactic, not a foundation.

**MX, Machine Experience**, is a broader question. It asks: *can any machine, crawler, assistant, robot, autonomous system, find any document in a corpus, verify it's genuine, and know whether it's current?* GEO tunes one pathway. MX builds coverage across every pathway, because nobody can know in advance which one a given machine will use.

The two aren't in opposition. As I put it in *MX: The Protocols*: GEO improvement is an outcome of implementing MX. MX isn't a kind of GEO. The relationship is asymmetric. When you do the MX work, semantic HTML, machine-readable metadata, server-side rendering, structured pricing markup, cryptographic provenance through REGINALD, the GEO improvement happens automatically as a by-product at the Citation level. The reverse isn't true. A site that has done careful GEO work without addressing the underlying machine-readability still fails the moment the consuming agent changes. The new reader might be a vision-capable model reasoning from screenshots, an audio-LLM assistant like Alexa or Siri, an autonomous commerce agent using ACP or UCP, or an impatient crawler whose tight timeout aborts before the page finishes assembling.

**Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

There's also a regulatory dimension that GEO doesn't engage with and MX is built to support. The European Accessibility Act began enforcement in June 2025; live court cases are underway. The EU AI Act adds its own documentation, logging, transparency, and post-market monitoring obligations. Emerging digital-records legislation is converging on a similar shape. GEO produces no evidence relevant to any of this. A note worth making precisely, because it matters to compliance teams and auditors: MX and REGINALD don't satisfy any of these regulations for you; meeting them is each business's own legal duty. What they do is make the documentation that business must produce structured, machine-readable, tamper-evident, and verifiable on request. The same engineering work, semantic HTML, programmatic form labels, DOM-reflected state, signed documents, supports all three regulatory regimes simultaneously, which is the practical reason to do it once rather than three times.

For anyone at the conference whose team is currently weighing investment in GEO or AEO services, the honest framing is this: a GEO retainer buys tuning on one pathway, and it has to be renewed every time the platform changes. It isn't a substitute for the underlying infrastructure work, and it doesn't contribute to regulatory compliance. Start with the structure; an [AX (Agent Experience) Audit](https://tityra.com) shows where it's missing. MX is the framework that sets out that underlying work, grades it on a 0 to 5 Readiness scale, and extends it past Citation into the comparison, transaction, and provenance layers GEO doesn't reach.

I have written this up at more length in *MX: The Handbook* (out April 2026) and *MX: The Protocols* (January 2027). For anyone who wants the short version, the framing in one line: **GEO tunes a single pathway; MX builds coverage across all of them.**

## Final thanks

To **Janus** for the curation and the discipline of the format; neither has slipped over the years we have been doing this. To **Matt Garrepy** for the steady hand on both days. To **every speaker** for the work that went into the preparation, which is always more than the audience sees. To **Antonia, Markus, and Matt McQueeny** for judging CMS Idol with the seriousness it deserves and the lightness it requires. To **Dr. Engel** and the Museum für Kommunikation Frankfurt for the venue. And to everyone who came up afterwards to argue, agree, or simply continue the conversation; that's the reason these events exist.

See you at the next one.
