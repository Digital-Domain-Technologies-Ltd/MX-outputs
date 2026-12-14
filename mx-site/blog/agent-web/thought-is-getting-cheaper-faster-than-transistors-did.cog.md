---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Thought Is Getting Cheaper Faster Than Transistors Did"
description: "Epoch AI measures the price of a given level of AI performance falling about 13 times a year, several times the pace of Moore's law. A small model on a laptop already makes a decision for nothing. The Jevons paradox says the reads multiply, and the document decides whether they multiply guesses or answers."
author: "Tom Cranstoun"
created: "2026-09-28"
modified: "2026-10-29"
type: "blog-post"
tags: ["agents", "agentic-web", "decision-models", "jev", "jevons-paradox", "inference", "economics", "mx"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/agent-web/thought-is-getting-cheaper-faster-than-transistors-did.cog.md
  servedAt: https://mx.allabout.network/blog/agent-web/thought-is-getting-cheaper-faster-than-transistors-did.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  x-mx-tityraMentioned: true
  contextProvides:
    - "Epoch AI (22 September 2026): the cost of a given level of AI performance fell about 47 percent per quarter, 13 times per year, across five benchmarks since 2023; 66 percent per quarter when a level first becomes state of the art, 32 percent two years later."
    - "Epoch's own comparison: the fall is about six times faster than compute's price fell over 1940 to 2001 (1.51 times per year), in log points; against Moore's two-year doubling it is about seven times."
    - "Measured locally: a Jev-style 3B decider made a decision in a median of 102 ms at no marginal cost, against about 5 seconds and $0.0027 a decision for a hosted model."
    - "Cheaper is not more accurate: 97 percent hosted, 87 percent on the 8B decider, 72 percent on the 3B decider; embedded MX metadata took the 3B decider from 20 to 100 percent on document currency and 10 to 100 percent on ownership."
    - "The Jevons argument: as the price of a decision falls towards nothing, the number of machine reads per document rises, and every read either reads what the document declares or guesses."
  x-mx-twinOf: https://mx.allabout.network/blog/agent-web/thought-is-getting-cheaper-faster-than-transistors-did.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/agent-web/thought-is-getting-cheaper-faster-than-transistors-did.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/agent-web/thought-is-getting-cheaper-faster-than-transistors-did.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Thought Is Getting Cheaper Faster Than Transistors Did

Epoch AI has now put figures on the trend behind several of my recent posts. In [The Plunging Price of Thought](https://epoch.ai/publications/the-plunging-price-of-thought), published on 22 September 2026, Luke Emberson and David Roodman measure how fast the cost of a given level of AI performance is falling. Their answer is about 47% a quarter, or 13 times a year, across five benchmarks since 2023.

That's fast enough to make Moore's law look slow. We also have our own numbers, from a decider we built that already makes decisions at no marginal cost, and they point at the document as the thing that decides what all this cheap thinking is worth.

## The Short Version

- **The price of thought falls about 13 times a year.** That halves the cost of a given result roughly every three months.
- **Moore's law is about 1.4 times a year.** In log terms the price of thought is falling six to seven times faster.
- **A small model on a laptop already decides for nothing.** It answers in 102 ms at no marginal cost. A hosted model takes about five seconds and $0.0027.
- **Cheaper isn't more accurate.** Accuracy fell with the price, from 97% hosted to 72% on the smallest local model. TypeSafe's hosted Jev, trained for the job, scored 95.8% on a larger set for $0.0070 across all 354 cases. MX goes further and puts the answer in the file: what it is, where it came from, who stands behind it, whether it's current, and how it may be used. On the two questions we measured, currency and ownership, the small model went from 20% and 10% to 100% once the file declared the answer.
- **Jevons multiplies the reads.** When decisions are free, each document is read far more often, and each time the machine either finds a declaration or guesses.

## Epoch's Numbers

Epoch took five benchmarks covering maths, hard sciences, and games of skill, and asked: what's the cheapest way, on each date, to reach a given score? OpenAI's o3 reached 75% on GPQA Diamond, a PhD-level science exam, for about 30 cents a question in January 2025. Just under 18 months later, GPT-5.6 Luna matched that score for $0.0004 a question. That's a 725-fold drop.

Averaged over the five benchmarks, the fall is 47% a quarter. It isn't even. A level of performance gets cheaper fastest right after it first appears, at 66% a quarter, and slows to 32% two years later. The authors suggest why: the maker of a new leading model can charge a premium for a while, until competitors catch up.

They list the limits themselves. The window is about three years. A benchmark score stands in for useful work, and a model can be trained towards a known test. The figure assumes a user who always switches to the cheapest capable model, which real users don't do. They call their own cross-technology comparisons "apples and oranges", because the thing being priced changes as it goes.

## Against Moore's Law

Gordon Moore's 1975 observation was that the number of transistors on a chip doubles about every two years. As an annual rate that's about 1.4 times. Epoch uses a price series for compute instead, which fell 1.51 times a year between 1940 and 2001.

| Trend | Per year | Cost of a given result halves every | Over three years |
|---|---|---|---|
| Moore's law, two-year doubling | about 1.4 times | 24 months | about 2.8 times |
| Price of compute, 1940 to 2001 (Epoch) | 1.51 times | about 20 months | about 3.4 times |
| Price of thought since 2023 (Epoch) | about 13 times | about 3 months | about 2,200 times |

Measured in log points, which is the fair way to compare growth rates, 13 times a year is about six times the compute rate and about seven times Moore's two-year doubling. Epoch puts it at four times DNA sequencing, 18 times lithium batteries and 54 times electricity.

The comparison has a catch. Moore's law describes hardware. The price of thought depends on that hardware and adds everything else: better algorithms, smaller models distilled from larger ones, choosing how hard a model thinks, and margins squeezed by competition. Most of the gap between the two rates comes from software and competition, with faster chips as only one part.

## Our Decider Is Already Below the Curve

Epoch measures what hosted models charge. We've [built a Jev-style decider](https://mx.allabout.network/blog/agent-web/i-built-a-decider-and-measured-it.html) on a laptop, modelled on TypeSafe's [Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev), and measured it across 100 hand-labelled decisions.

| Lane | Accuracy | Median time a decision | Cost a decision |
|---|---|---|---|
| Local decider, 3B model | 72% | 102 ms | nothing |
| Local decider, 8B model | 87% | 184 ms | nothing |
| Hosted model (Claude haiku) | 97% | about 5 seconds | about $0.0027 |

If the hosted price follows Epoch's average, that $0.0027 becomes about $0.0002 in a year. The local decider already costs nothing extra, on hardware we own, and about fifty times quicker. For small, bounded decisions (is this current, who owns it, may I quote it) the price of thought has already reached the floor.

The same table shows the part a price index can't. Epoch holds the score fixed and watches the price fall. We held the questions fixed, and accuracy dropped with the price: 97%, 87%, 72%.

That table sets my rebuild beside a general hosted model, not beside Jev itself. I ran TypeSafe's hosted Jev on 2026-10-09, over a larger set of 354 hand-labelled cases in 17 decision evals. It scored 95.8% at a median of 264 ms a decision, and the whole set cost $0.0070. On the same cases my 8B rebuild scored 74.6% and the 3B scored 52.5%, while the 70B one, on a machine with the memory for it, scored 87.9% at a median of about three seconds a decision. On a 20-case eval that checks another model's answers, Jev got all 20 right for $0.0005, where Claude Haiku scored 95% for $0.0951. My rebuild copies Jev's inference path, one token with probabilities over the declared labels, but not its calibration training, and I read the gap as what that training buys. These sets are small too, so the figures are indicative. A registered repeat on 2026-10-15 put the price where the first run did: 324 decisions for $0.0065, answered in 199 ms at the median from my desk in the UK. My tools pick hosted Jev when the machine may reach the internet and holds a key, and the local decider when it's air-gapped.

## The Jevons Bill

The Jevons paradox says that when a resource gets cheaper to use, total use tends to rise rather than fall. Moore's law is the best-known case in computing. Transistors fell in price for fifty years, and total spending on chips, and the power they draw, kept rising, because software used every gain. I've traced the [same effect in AI energy use](https://mx.allabout.network/blog/reduce-inference-save-energy.html): Google's carbon footprint rose 48% since 2019 despite years of per-query efficiency gains.

TypeSafe named Jev after Jevons, and [bet on the paradox](https://mx.allabout.network/blog/industry/nobody-got-fired-for-using-geo.html). If the price of thought falls seven times faster than transistors did, and a local decision costs nothing, the number of machine decisions made about each document will grow more quickly than for any technology before it. A page once opened by a crawler and an answer engine will also be opened by a router and by small models asking if it's current, who owns it, and whether it may be quoted, many times a day.

Here's the bill. On PDFs that declare nothing, our 3B decider judged whether a document was current correctly 20% of the time, and named an owner nine times out of ten for files that name nobody. On the same PDFs with an MX packet embedded, it scored 100% on both. Only the document changed.

Whether those extra reads come back right depends on the document. MX, short for machine experience, is the practice of making a file explain itself to an agent that meets it in isolation. Where a document declares nothing, each cheap read is a guess, made at a volume nobody can check by hand. Where it carries MX metadata, the same reads return the declared answer. A [decider is only as good as its state](https://mx.allabout.network/blog/agent-web/a-decider-is-only-as-good-as-its-state.html), and the document supplies it through what it declares.

There's a cheaper step still. Many of those questions need no model at all once the document declares the answer. Checking whether an expiry date has passed is a line of code, not an inference, so every fact a document declares is one decision nobody pays for, in money or in [energy](https://mx.allabout.network/blog/reduce-inference-save-energy.html).

## What I'm Not Claiming

Epoch measures price, not volume. That use will outgrow the fall in price is my inference from the Jevons pattern and the energy figures, not something their report measured. Our decider figures come from small, hand-labelled sets, so treat them as indicative; an independent re-run is still outstanding. Epoch's per-quarter rates and our per-decision costs measure different things, and I've set them side by side, not merged them.

Epoch will keep measuring the price. What you can change is what your pages declare when those decisions arrive: a date, a status, an owner, and what a machine may quote.

**A declared interest.** CogNovaMX sells the discipline this post recommends. The price figures are Epoch AI's, linked below, and I have no relationship with Epoch AI, or with TypeSafe beyond using its API.

## Sources

- Epoch AI, 22 September 2026: [The Plunging Price of Thought](https://epoch.ai/publications/the-plunging-price-of-thought), by Luke Emberson and David Roodman.
- TypeSafe AI, 15 September 2026: [Introducing System One Models and Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev), by Diogo Almeida.

## Related

- [I Built a Decider and Measured It](https://mx.allabout.network/blog/agent-web/i-built-a-decider-and-measured-it.html): the local rebuild, and what embedded MX metadata did to its accuracy.
- [A Decider Is Only as Good as Its State](https://mx.allabout.network/blog/agent-web/a-decider-is-only-as-good-as-its-state.html): what a decision model is, and why its calibration stops at the state it's handed.
- [Nobody Got Fired for Using GEO](https://mx.allabout.network/blog/industry/nobody-got-fired-for-using-geo.html): why cheap decisions multiply, and why MX is worth promoting before the market asks.
- [Reduce Inference, Save Energy](https://mx.allabout.network/blog/reduce-inference-save-energy.html): the Jevons paradox applied to the energy AI inference uses.
- [Humans Take Journeys, Agents Take One Fetch](https://mx.allabout.network/blog/industry/humans-take-journeys-agents-take-one-fetch.html): why most agents read one file in isolation and decide, and why MX designs for both a drip feed and everything at once.
- [Why Use MX](https://mx.allabout.network/blog/why-use-mx.html): why a file needs metadata that travels with it, so the machine that meets it next doesn't have to guess.

## Where Your Own Content Stands

Every machine that reads your pages will soon read them far more often. Whether they find a declaration or make a guess is what an AX (agent experience) audit measures.

- [Get in touch about an AX audit](https://tityra.com)
- [The agent web series](https://mx.allabout.network/blog/agent-web/index.html)
