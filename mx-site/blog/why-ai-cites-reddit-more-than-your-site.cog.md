---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Why AI cites Reddit more than your site"
description: "Across multiple large studies, Reddit is the single most-cited source in AI answers. Not because it is authoritative, but because it is structured, parseable, and abundant. That distinction is the whole opportunity, and the whole warning."
author: "Tom Cranstoun"
created: "2026-06-25"
modified: "2026-11-10"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/why-ai-cites-reddit-more-than-your-site.cog.md
  servedAt: https://mx.allabout.network/blog/why-ai-cites-reddit-more-than-your-site.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  x-mx-tityraMentioned: true
  contextProvides:
    - "Reddit is the most-cited source in AI answers across multiple large studies, because it is structured and parseable at scale rather than authoritative. Why citation volume is not authority, and how MX makes content citable on purpose while corroboration and attestation close the trust gap."
  x-mx-twinOf: https://mx.allabout.network/blog/why-ai-cites-reddit-more-than-your-site.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/why-ai-cites-reddit-more-than-your-site.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/why-ai-cites-reddit-more-than-your-site.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Why AI cites Reddit more than your site

A figure's been doing the rounds: someone analysed millions of AI citations across the major answer engines, and Reddit came out on top by a wide margin. It's the kind of stat people share with a shrug, because everyone already half knew it. ChatGPT cites Reddit more than it cites anyone else.

Pause on it anyway, because most people draw the wrong conclusion from it.

## The finding is real, and it is everywhere

The exact number depends on whose study you read, and they don't agree on the decimal. A [Semrush analysis](https://www.semrush.com/blog/ai-mode-comparison-study/) of 150,000 citations across four engines (ChatGPT, Perplexity, Google's AI Mode and AI Overviews) gave Reddit a citation frequency of around 40%, ahead of Wikipedia and YouTube. The [5WPR AI Platform Citation Source Index](https://www.prnewswire.com/news-releases/wikipedia-and-reddit-now-drive-over-25-of-chatgpt-citations-in-the-us-new-5w-research-finds--wsj-nyt-and-bloomberg-do-not-appear-in-the-top-20-302768339.html) found Wikipedia and Reddit together driving over a quarter of ChatGPT citations in the US, with the Wall Street Journal, the New York Times and Bloomberg absent from the top twenty entirely. [Search Engine Land](https://searchengineland.com/ai-search-engines-cite-reddit-youtube-and-linkedin-most-study-473138) reported the same ordering from its own dataset: Reddit, YouTube and LinkedIn at the top.

The studies disagree on the precise share, and no two ran on the same sample or in the same month. What they agree on is the direction, and it's unambiguous. Reddit is the most-cited source on the agent web, and the masthead journalism brands aren't.

When several independent studies point the same way, the direction is the finding. The decimal is noise.

## Why it happens, and why it is not a compliment

The instinct is to read "most-cited" as "trusted". It isn't. Answer engines don't cite Reddit for its authority. They cite it because, at scale, nothing on the internet is more *legible*.

Think about what a Reddit thread is from a machine's point of view. A clear question at the top, stated in plain language. A set of replies underneath, ranked by other humans who voted them up or down. Each reply attributed to an author, stamped with a date, wrapped in consistent markup that looks identical across millions of pages. A vote score a machine can read as confidence. No overlay, no hero carousel, no menu that never reaches the accessibility tree. The machine fetches the page and the structure hands it the answer.

Now think about a typical brand site answering the same question. The answer's there, but it's buried three scrolls down a marketing page, phrased as a benefit rather than a fact, with no date, no named author, and nothing that says "this paragraph answers that question". The machine fetches the page and has to guess. Offered a guess on your page or a clean parse of a Reddit thread, it takes Reddit.

Reddit didn't win on authority. It won on structure, the one thing on that list you can build.

## Citation volume is not authority, and that is the second half of the story

Here's the part the celebratory headlines skip. The property that makes Reddit so citable, an enormous volume of structured, dated, attributed human text, says nothing about whether any given thread is *correct*. A confidently upvoted wrong answer parses exactly as well as a right one. Structure alone can't tell them apart, so a high citation count measures legibility, not truth.

That's the risk under the stat. As answer engines lean harder on the sources that are easiest to read, they inherit those sources' errors and launder them through the authority of a clean citation. The reader sees "according to a discussion on Reddit" and reads it as settled, when all it proves is that the thread is well-formed.

There are two problems on the table, then, and each has a separate fix:

- **Being read at all.** If machines can't parse your page, you aren't in the running. Reddit is winning this by accident; you can win it on purpose.
- **Being worth citing.** Legibility gets you quoted. It doesn't make the quote true, and it doesn't prove you're the one who said it. That's a different signal, and a machine has to be able to check it separately.

## Making your content citable on purpose

MX was built for the first problem. [Machine Experience](https://mx.allabout.network/learn/mx.html) is the practice of making a page legible to a machine the way UX makes it usable for a human. Where Reddit gets structure for free from its template, MX lets any publisher declare the same things explicitly: this is the question, this is the answer, this is who wrote it, this is when, this is the authority behind it, this is what a machine is allowed to do with it.

What it declares is the page's own meaning, in a form a machine can verify rather than infer, and not surface markup pasted over a thin body. A page that carries it stops being a guess. The answer engine reads who wrote it, when, on what basis, and whether the publisher stands behind the claim inside, without scraping prose and hoping.

That's how you compete with a Reddit thread: not by being louder, but by being at least as legible, on a page you control, with your name attached.

## Closing the trust gap Reddit cannot

The second problem, citation volume isn't authority, is where the trust layer comes in, and it's the part Reddit structurally can't solve for you.

Two signals do the work, each settling a separate question. **Attestation** covers "who published this, and when", with a signature a machine can verify rather than take on faith. It doesn't prove anyone authoritative agrees with you; it proves *you* said it, on the record, on a date. **Corroboration** covers the rest: each claim your argument depends on points to an authoritative external source that independently says the same thing, so a machine can check it against something other than your own word.

Put those together and you get what a Reddit citation can never be: content that's readable, attributable, and corroborated. An answer engine can quote it *and* show its work. That combination turns a citation from "well-formed" into "worth trusting", and it's exactly the gap the most-cited-source stat leaves wide open.

## What I would take from the stat

Reddit topping the citation counts tells you less about Reddit than about machines. Across millions of citations, they reward structure, attribution, dates, and a clean parse, available in volume. Reddit stumbled into all four. Posting your answers on Reddit misses the point: what Reddit gets for free, you can give your own pages on purpose, and legibility alone is only half the job.

Get read by being legible. Get trusted by being attributable and corroborated. The publishers who do both will be the ones cited in the answers that hold up, and the page those answers point to will be theirs.

If you want to know what an answer engine sees when it reads your site, that's what [an AX (agent experience) audit](https://tityra.com) shows.
