---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Reduce Inference, Save Energy"
description: "The AI-power debate is all about supply. The overlooked lever is demand: inference is most of AI's energy use, much of it redundant, and machine-readable content cuts the work per task."
author: "Tom Cranstoun"
created: "2026-07-18"
modified: "2026-11-10"
type: "blog-post"
tags: ["machine-experience", "energy", "sustainability", "inference", "agents"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/reduce-inference-save-energy.cog.md
  servedAt: https://mx.allabout.network/blog/reduce-inference-save-energy.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  x-mx-tityraMentioned: true
  contextProvides:
    - "The demand-side lever the AI-energy debate misses: inference is roughly 90% of AI energy use, much of it redundant, and machine-readable content reduces the work per task."
  x-mx-twinOf: https://mx.allabout.network/blog/reduce-inference-save-energy.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/reduce-inference-save-energy.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/reduce-inference-save-energy.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Reduce Inference, Save Energy

The debate about AI's energy appetite is almost entirely about supply. Build more generation. Cool the racks more cleverly. Ship a more efficient chip. Every one of those is a real lever, and every one treats the demand as fixed. It isn't fixed, and the cheapest watt is still the one you never spend.

The part that gets missed is that inference, not training, is roughly 90% of AI energy use ([aimultiple](https://aimultiple.com/ai-energy-consumption), [MIT News](https://news.mit.edu/2025/explained-generative-ai-environmental-impact-0117)). Training a model is a big one-off bill. Inference is the bill that arrives every time anyone asks the model anything, and it never stops. A large slice of that inference is redundant. Agents re-crawl pages they can't parse. They re-derive facts that were never written down in a form a machine can read. They hallucinate, then spend more compute correcting themselves.

I'll give you one case from our own work. An AI assistant insisted a fully documented command didn't exist. The troubleshooting cascade that followed burned about 40,000 tokens to recover an answer that needed roughly 200. A 200-to-1 waste ratio, on a single question. That waste is electricity and water, and almost nobody is measuring it.

## Efficiency Alone Won't Save You

The usual reassurance is that hardware keeps getting more efficient, so this sorts itself out. It doesn't, and the reason has a name: Jevons paradox. When something gets cheaper to do, we do more of it. Cheaper inference invites more of it. Google's own carbon footprint has risen 48% since 2019 despite years of per-query efficiency gains ([arXiv](https://arxiv.org/abs/2501.16548)). The per-query saving was real; the total went up anyway, because usage grew faster than the efficiency did. TypeSafe named its decision model, Jev, after Jevons and [bet its business on the same effect](https://mx.allabout.network/blog/industry/nobody-got-fired-for-using-geo.html): cheaper machine decisions mean more of them. That effect now has a measured rate: Epoch AI measures the cost of a given level of AI performance [falling about 13 times a year](https://epoch.ai/publications/the-plunging-price-of-thought) since 2023, several times faster than the price of compute ever fell. I've [set that beside Moore's law and our own decider](https://mx.allabout.network/blog/agent-web/thought-is-getting-cheaper-faster-than-transistors-did.html).

Cheap decisions will multiply whatever we do. The demand-side answer is that a question a document answers in a declared field needs no model at all. Checking whether an expiry date has passed is a line of code, not an inference.

The lever that scales is doing less inference per task rather than making each call cheaper, and that's a content problem, not a silicon one.

## The Scale Is Not Small

None of this is a rounding error. The IEA expects data-centre electricity to more than double to around 945 TWh by 2030, roughly Japan's entire annual demand ([MIT News](https://news.mit.edu/2025/explained-generative-ai-environmental-impact-0117)). The water side is just as physical: data-centre cooling drew more than 260 billion gallons in 2025, and a single large site can use 500,000 gallons a day ([HyScaler](https://hyscaler.com/insights/ai-water-consumption/)). In the United States, data centres go from about 1% of electricity in 2024 to nearly 5% by 2030 under moderate AI growth ([aimultiple](https://aimultiple.com/ai-energy-consumption)). When a town fights a new data centre over its water table, it has a point. The honest answer is two-sided: invest in the grid, and drive down the avoidable demand before pouring the concrete.

## Where the Demand-Side Lever Lives

Machine Experience works on that demand. MX is the practice of making content readable and verifiable by a machine, not only by a person: structured, attributed, and pointing at the authoritative source for the claims that matter. When an agent can read a claim and check it, it cites the fact instead of guessing at one. When it can't, it guesses, and guessing is the expensive part.

Structured content removes the work. A page that parses the first time doesn't get re-crawled, and an answer stated outright needs no round-trips to reconstruct. A verified fact to cite breaks the hallucinate-then-correct loop. It's a software lever on a hardware problem, and unlike a new substation it gets cheaper as adoption grows rather than being eaten by it, because it cuts the work per task instead of the price per token.

One of MX's founding principles puts it in a line: "Choose what is better for the planet. Reduce compute, reduce inference, reduce energy." A machine reading a clean, structured file instead of guessing at messy prose pays a smaller energy bill, and that cost, multiplied across every agent that touches your content, adds up.

## Be Honest About the Saving

Two caveats, because this argument is easy to oversell. First, the cost saving is real where you're billed per token, and invisible where you're billed per request: if your provider charges a flat rate per call, fewer wasted tokens won't reach your invoice, though the energy behind them is still saved at the infrastructure level. Second, the sharpest numbers here are other people's, sourced and linked above; the 200-to-1 case is our own observation, not a general statistic. The direction of travel isn't in doubt. The precise magnitude, for your estate, is something you measure rather than assume.

## Measurement Boundary

Better structured information can remove avoidable retrieval, retries and re-interpretation from a defined workflow. It doesn't establish a universal reduction in tokens, cost, energy use or emissions. Those outcomes depend on the baseline, task, model, retrieval route, hosting and energy-accounting method.

Any customer or product claim needs a named workload and baseline, model/configuration, token and cost capture, success and error criteria, limitations, reviewer and period. That's the minimum evidence I hold any claim of this kind to, including my own.

## The Unglamorous First Move

You can't improve what you don't measure. We learned to measure data-centre efficiency with PUE; the content equivalent is measuring how much inference an agent burns to get an answer out of your pages, and how much of that's avoidable. Treat machine-readable, verifiable content as efficiency infrastructure, because that's what it is.

If you want to see where your own content forces an agent to guess, that's exactly what [an AX (agent experience) audit](https://tityra.com) shows. The free check on Tityra covers up to 10 pages, with the first PDF it finds, and points at the places a machine is doing avoidable work. If you'd rather start with the idea, here is what MX is: <https://mx.allabout.network/learn/what-is-mx.html>

## Related

- [A Decider Is Only as Good as Its State](https://mx.allabout.network/blog/agent-web/a-decider-is-only-as-good-as-its-state.html): what a decision model is, and why its calibration stops at the state it's handed.
- [I Built a Decider and Measured It](https://mx.allabout.network/blog/agent-web/i-built-a-decider-and-measured-it.html): the local rebuild, and what embedded MX metadata did to its accuracy.
- [Nobody Got Fired for Using GEO](https://mx.allabout.network/blog/industry/nobody-got-fired-for-using-geo.html): why cheap decisions multiply, and why MX is worth promoting before the market asks.
- [Thought Is Getting Cheaper Faster Than Transistors Did](https://mx.allabout.network/blog/agent-web/thought-is-getting-cheaper-faster-than-transistors-did.html): Epoch AI's price-of-thought figures set beside Moore's law and our own local decider.
- [Humans Take Journeys, Agents Take One Fetch](https://mx.allabout.network/blog/industry/humans-take-journeys-agents-take-one-fetch.html): why most agents read one file in isolation and decide, and why MX designs for both a drip feed and everything at once.
- [Why Use MX](https://mx.allabout.network/blog/why-use-mx.html): why a file needs metadata that travels with it, so the machine that meets it next doesn't have to guess.
