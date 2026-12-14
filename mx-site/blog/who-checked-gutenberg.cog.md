---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Nobody Asked Gutenberg for His Sources"
description: "Nobody asked Gutenberg who wrote it, who checked it, or who was liable. AI brought the questions back. A playful take on EU rules versus free-speech absolutism."
author: "Tom Cranstoun"
created: "2026-05-25"
modified: "2026-11-23"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/who-checked-gutenberg.cog.md
  servedAt: https://mx.allabout.network/blog/who-checked-gutenberg.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "Nobody asked Gutenberg who wrote it, who checked it, or who was liable. AI brought the questions back. A playful take on EU rules versus free-speech absolutism."
  x-mx-twinOf: https://mx.allabout.network/blog/who-checked-gutenberg.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/who-checked-gutenberg.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/who-checked-gutenberg.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Nobody Asked Gutenberg for His Sources

**Tom Cranstoun** · The Machine Experience Authority · CogNovaMX Ltd

------------------------------------------------------------------------

Picture Mainz, around 1440. Johannes Gutenberg leans on his press, the screw bites, and out comes a page of text faster than any monk could copy it in a week. It's an astonishing moment. In that moment, nobody - not a soul - leans over his shoulder and says: "Lovely, Johannes. Quick question. Where did you get that paragraph? Who checked it? And if it turns out to be wrong, who exactly is getting sued?"

Nobody asked. There was no one to ask, and no vocabulary to ask it in. The press just printed. It had no byline, no masthead, no editor, no fact-check, and no liability. It was the original ungoverned content-generation engine, and we plugged it in and walked away whistling.

What happened next wasn't calm. The press poured out text at a speed institutions couldn't absorb: pamphlets, forged indulgences, anonymous broadsides, propaganda by the cartload. It helped light the Reformation. It got people imprisoned and worse over words nobody could prove they had written. Then, slowly, over about two centuries, Europe built the thing it had skipped: the accountability layer. The byline, so you knew who wrote it. The masthead and the printer's mark - "printed by so-and-so, at such a place, in this year" - so you knew who set the type. Libel law, so there was a name to blame. The Statute of Anne in 1710, so authorship meant something you could hold. None of it shipped with the press. All of it got bolted on afterwards by people mopping up.

Gutenberg, in modern terms, was a startup founder who pushed to production and skipped the compliance review. Move fast and print things.

## Here we are again

Generative AI is the press, take two. Infinite text, near-zero marginal cost, no native byline, and the very same three medieval questions standing in the doorway with their arms folded. Who wrote it. Who checked it. Who's responsible for the output. We have better fonts and worse excuses.

This time, helpfully, two camps have formed to argue about the answer, and they're so neatly opposed that you could stage them as a pantomime.

**Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

In one corner: the European Union, hauling a stack of Acts thick enough to stop a crossbow bolt. The AI Act, the European Accessibility Act, the Digital Services Act. Their position, stripped of the recitals, is roughly: "Marvellous press, Johannes. Now label it, log it, and give us the name of a human being who answers for it." It's earnest, it's heavy, and on a bad day it threatens to bury the printer under enough paperwork that he gives up and goes back to copying by hand.

In the other corner: the free-speech absolutist, who tends to own a rocket company and a social network. He holds that any label is censorship, that the marketplace of ideas cleans itself, and that the correct response to bad text is simply more of it. Let the press run. Let the crowd sort it out. Tags are for the timid.

Here is the inconvenient part for both of them. The absolutist is proposing the exact experiment we already ran, and we have the receipts: two centuries of chaos before the accountability layer caught up. The marketplace of ideas did eventually sort it out, but only after it invented the tools for the job: bylines and libel law. The EU, swinging the other way, risks drowning a printer in forms to make him prove what the document could simply state about itself.

## So what would Gutenberg have used?

Gutenberg didn't need the EU or the absolutist to invent provenance for him, which should annoy both corners of the stage. The print trade made its own, without banning a single word.

Reach into the early printer's toolkit and you find a working set:

- The **colophon** - the line at the end of the book naming the printer, the place, and the year. "Printed by Fust and Schöffer, at Mainz, 1457." Who made it, where, when. That's the cleanest answer to what Gutenberg's MX would be: a provenance block, set in the artefact, travelling with it.
- The **printer's device** - Fust and Schöffer's twin shields, later Aldus Manutius's dolphin and anchor. A mark that said *this shop stands behind this book*. An identity stamp you could spot across a crowded stall.
- The **watermark** - and this is the one I would press into his hand. It's in the paper itself, not in the text. Hold the leaf to the light and the mill names itself. It rides on every single sheet, it survives rebinding, and it's bound to the carrier rather than bolted onto the content. That's the entire MX instinct in a fifteenth-century object: the provenance travels in the paper, so it goes wherever the page goes.
- The **signature marks and catchwords** - the small letters at the foot of the page that told the binder which gathering came next. Dull, necessary, and precisely the "how to navigate this" layer.
- The **imprimatur** - a named authority printing *let it be printed*. A human, on the record, saying this was reviewed.

Lay those over a modern page and you have very nearly the whole of MX: a provenance block, an identity mark, carrier-bound metadata, navigation, and a reviewed-by stamp. Gutenberg had the concepts. He just had to cut them in wood and press them in lead.

## The thing he never got

Gutenberg's world invented MX and never invented REGINALD.

A colophon asserts. It doesn't prove. Venetian colophons were forged up and down Europe precisely because a reader holding the book had no way to check one: you trusted the name or you didn't, and the forgers knew it. The imprimatur was no better as evidence - it asked you to trust the authority that issued it, not to verify anything yourself. The watermark came closest, because you could at least hold it to the light, but a determined shop could copy a rival's mark too.

So the print era solved provenance through institutions and habit, the only way it could: guilds, the Stationers' register, reputations built over decades, libel law to punish the liars after the fact. It earned trust by *vouching*. What it never had was a way for the reader to *verify*, on their own side, without trusting the messenger.

That's the gap five hundred years finally closes. The modern watermark is one you can check rather than merely read: a signed claim, bound to a resolvable identity, that a reader or an agent tests for itself. Gutenberg gets to keep his colophon. We get to make it un-forgeable.

## The mill has started marking its paper

As if to prove the metaphor holds, Anthropic announced in August 2026 that Claude's output will carry an invisible watermark: machine-readable, embedded in the text itself, designed to travel when the words are copied and to survive some editing. It applies worldwide, and the stated reason is the transparency duty in Article 50 of the EU AI Act, live since 2 August 2026. The EU corner of the pantomime got its label.

Map it onto the printer's toolkit and it lands exactly where you would expect: it's the watermark, and nothing else in the kit. Hold the page to the light and the mill names itself - this text came off Anthropic's press. That's useful, and it answers the same question the mill-mark answered five centuries ago: which mill made the paper. It says nothing about who wrote the words, who checked them, or who answers for them. The mill-mark never did. Paper from a reputable mill carried forged indulgences all the same.

So the modern watermark is welcome, and it's one mark out of five. The colophon, the printer's device, the imprimatur - who wrote it, who stands behind it, who reviewed it - remain unprinted. A page that can say "a machine set this type" but not "and this named human read it and stood behind it" has answered the easiest of the three medieval questions and left the other two hanging.

## The bit the sixteenth century actually worked out

Both camps are arguing about a question the printing era already answered, and the answer wasn't censorship; it was the byline.

A masthead doesn't tell the printer what he may print. A byline doesn't gag the author. "Printed by, at, in the year of" removes not one word from the page. What it does is let readers decide who to trust: a service to them, not a muzzle on the writer. The accountability layer that calmed the print world down was simply a habit of saying who was behind the words.

That's the whole of the MX argument, and it's much less dramatic than either pantomime corner would like. Provenance isn't a content filter but a byline for the machine age. It doesn't tell the press what it may generate; it lets the page say who set the type, when, and on what authority, in a form a machine can read and check. The absolutist can keep his marketplace of ideas - even a free market likes a price tag on the goods. The EU can keep its paperwork - it weighs a great deal less when the document fills in its own provenance instead of making a human swear to it in triplicate.

And the modern byline names two hands, not one. When a machine sets the type now, the record says so, and it also says which human read the result and stood behind it. The AI attaches the provenance; a person checks it; both are named in the trail. A byline that named the machine and left the human out would be the forger's colophon again: an assertion with nobody accountable behind it. So the check isn't a courtesy. A trail that records a machine step and no human is treated as incomplete, and refused.

Nobody ever got to ask Gutenberg who was responsible for the output. There was no mechanism, so the question hung in the air for five hundred years while we improvised one. We finally have the technology to let the page answer the question itself - and we're spending the moment arguing about whether it's rude to ask.

It isn't rude; it's a byline. Print it, Johannes.

------------------------------------------------------------------------

*Tom Cranstoun is the Machine Experience Authority and founder of the MX community. He consults on MX strategy through CogNovaMX Ltd.*
