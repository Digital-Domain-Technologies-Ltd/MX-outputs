---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Smart Buildings Need MX Most"
description: "When AI guesses wrong about a web page, you get a bad answer. When it guesses wrong about a building, it can heat an empty floor."
author: "Tom Cranstoun"
created: "2026-12-15"
modified: "2026-12-15"
type: "blog-post"
tags: ["machine-experience", "smart-buildings", "energy", "building-data", "agents"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/industry/smart-buildings-need-mx-most.cog.md
  servedAt: https://mx.allabout.network/blog/drafts/industry/smart-buildings-need-mx-most.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/blog/drafts/industry/smart-buildings-need-mx-most.html
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "Why a wrong guess costs more in a building than on a website: the machine acts on it, the suppliers are many, and the building outlives the people who set it up"
    - "Where BDNS, Brick and Project Haystack stop, and what MX adds in the files around them"
    - "A first trial an owner can run on one building, with a before-and-after measure"
  x-mx-twinOf: https://mx.allabout.network/blog/drafts/industry/smart-buildings-need-mx-most.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/drafts/industry/smart-buildings-need-mx-most.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/drafts/industry/smart-buildings-need-mx-most.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Smart Buildings Need MX Most

A smart building is one where software watches the sensors and runs the heating, cooling, and lighting. More and more, people want AI to do some of that watching. Machine Experience (MX) is the practice of making files and data say what they are, so a machine can read them instead of guessing. Most of what I've written about it covers websites and documents. I think buildings need it more than any other user I can name.

## A Wrong Guess Moves Real Equipment

When an AI misreads a web page, you get a bad answer. You might spot it, and you can ask again.

A building's different, because the software may act on what it read. Suppose a sensor's labelled `AHU_01_TMP`. It's a temperature, and it's something to do with air handling unit 1. But is it the air going in, the air coming out, or the target somebody set? Pick the wrong one and you could heat an empty floor all weekend, or miss a fault that's been running for months.

The waste lands twice. The AI burns compute working out what the label means, and it does that again next time, because nobody wrote the answer down. Then the building burns energy on the wrong conclusion. I'd expect the second to be the bigger bill.

## Nobody Who Set It Up Is Still There

Websites get rebuilt every few years. Buildings stand for decades, and the systems inside them arrive in layers: one supplier for the heating, another for the lighting, a third for the meters, and a contractor who renamed half of it during a refit.

Each of them had a naming scheme that made sense at the time. Often the key to it was in somebody's head, and that person has changed jobs.

The researchers behind Brick, an open way of describing building equipment, found the same thing. Building data needs a lot of sorting out before software can use it, and [their 2018 paper](https://www.osti.gov/pages/servlets/purl/1537997) calls that work largely manual and cost-prohibitive. They blame the lack of a common way to describe it.

Owners know it too. The Better Buildings Partnership, a group of UK commercial property owners, [wrote up a 2022 session](https://www.betterbuildingspartnership.co.uk/what-are-opportunities-smart-enabled-buildings-building-owners-and-managers) on smart buildings where naming conventions kept coming up. The group agreed it wanted a consistent data dictionary.

## Use the Standards That Exist

I'm not proposing a new standard for sensors. There are good ones already:

- **[Building Device and Asset Naming Standards (BDNS)](https://theodi.github.io/BDNS/)** gives equipment consistent names.
- **[Brick](https://brickschema.org/)** describes the equipment, the data points and how they relate.
- **[Project Haystack](https://project-haystack.org/)** does a similar job with agreed tags.

If you own buildings and you don't use any of these, start there. MX puts published standards first and only fills the gaps they leave.

## The Gap Is the Folder Next to the Control System

Those standards tell a machine what the air handler is. They don't tell it which of the PDFs in the handover folder is the current manual for it.

That folder's where the meaning usually lives. It holds the operating manual, the commissioning record, the control sequence, the maintenance log and the certificate for the part that was swapped out. An AI assistant asked "why's the third floor cold?" will need to read them, and most of them don't say what they are. So it guesses from the filename.

MX puts the answer in the file. Here's an illustration for a control sequence document:

```yaml
title: "Control sequence, air handling unit 1"
description: "How AHU-1 starts, stops and holds temperature for floors 1 to 3."
modified: 2026-11-02
version: "3.0"
mx:
  status: active
  purpose: "Tell an operator or an AI agent how AHU-1 is meant to behave."
  replaces: [ahu-1-control-sequence-v2]
  refersTo: [ahu-1-commissioning-record, building-brick-model]
  runbook: "Check this before changing a setpoint. If the live readings disagree with it, ask the building manager."
```

A machine that opens that file knows it's the current version, what it replaced, which equipment it covers and where the Brick model is. It also knows when to stop and ask a person. And because the label's inside the file, it's still there when someone emails it to the next contractor.

## Measure It on One Building

I'm not going to quote you a saving. It depends on the building, the model and how bad the labels are to begin with, and I'd distrust anyone who gave you a number without looking.

You can find out, though. Pick one building and do this:

1. Choose 20 questions your operators really ask, and write down the right answers.
2. Ask an AI assistant all 20, using the files as they stand. Record how many it gets right and how many tokens it uses (a token is a small chunk of text, and AI work is counted in them).
3. Label the files that hold the answers.
4. Ask the same 20 again, with the same model.

If the answers get better and the token count drops, you've a case for the next building. If they don't, you've found that out cheaply. Energy in the building itself takes longer to show, so compare it over a full season before you claim anything.

The wider argument about AI's own power use is in [Reduce Inference, Save Energy](https://mx.allabout.network/blog/reduce-inference-save-energy.html). If you'd like to try this on a building you run, [get in touch](https://mx.allabout.network/about/contact.html).
