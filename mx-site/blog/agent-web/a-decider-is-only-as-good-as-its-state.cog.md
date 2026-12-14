---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "A Decider Is Only as Good as Its State"
description: "TypeSafe's Jev, launched on 15 September 2026, is a model that never writes text and only answers typed questions about a state with a calibrated probability. It's a good idea. It also moves the whole burden onto the state, and the state is what MX declares."
author: "Tom Cranstoun"
created: "2026-09-19"
modified: "2026-11-30"
type: "blog-post"
tags: ["agents", "agentic-web", "decision-models", "typesafe", "jev", "calibration", "human-in-command", "provenance", "mx", "machine-experience"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/agent-web/a-decider-is-only-as-good-as-its-state.cog.md
  servedAt: https://mx.allabout.network/blog/agent-web/a-decider-is-only-as-good-as-its-state.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  x-mx-tityraMentioned: true
  contextProvides:
    - "Jev, TypeSafe's first System One model, answers typed questions (Choice, Score, Noul) about a supplied state with calibrated probabilities and never returns a value outside the schema."
    - "A calibrated probability is honest about the state it was given, not about whether that state is true, current, or complete; the burden moves to the state."
    - "Every MX field is a question a decider no longer has to ask a model: a declared fact is a decision at probability one with no inference cost."
    - "A threshold that routes to a human is governance only when the decision is recorded: state, questions, probabilities, threshold, and who confirmed."
    - "A decision model used as a router cuts cost per task, but cheaper decisions invite more of them (the Jevons paradox), so what grows is the volume of unrecorded routing choices; a router is a decider at volume and needs the same declared state and decision log."
  x-mx-twinOf: https://mx.allabout.network/blog/agent-web/a-decider-is-only-as-good-as-its-state.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/agent-web/a-decider-is-only-as-good-as-its-state.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/agent-web/a-decider-is-only-as-good-as-its-state.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# A Decider Is Only as Good as Its State

In the week Jev launched, my feed was full of a ten-step guide to something called Jev, from a company called TypeSafe AI. The guide was breathless, so I went to the source. TypeSafe's founder, Diogo Almeida, published the launch post on 15 September, and the docs are open. What follows comes from those, not from the feed.

## What Jev Is

Jev is what TypeSafe calls a System One model, after Kahneman's fast, intuitive mode of thinking. The company's own description is "a new class of frontier models built to make fast, structured decisions that software can use directly". It doesn't write. You hand it a state, which can be any text or JSON, plus a list of typed questions, and it answers each one.

A question takes one of a few shapes. A Choice picks one option from a list you supplied. A Score rates the state on an ordered scale you defined. A Noul returns the probability that a statement is true. Every answer arrives with a probability distribution and a single confidence number. TypeSafe's docs put the constraint plainly: "The model returns a probability distribution over your options or levels, never a value outside them." That's what the company means when it says Jev can't hallucinate: it can't invent an option, though it can still pick the wrong one.

The launch post claims the model reaches similar intelligence to leading LLMs on this class of task while running between forty and two hundred times faster, priced at $0.042 per million input tokens, in early access from day one. Those are TypeSafe's own numbers from launch week. The evaluation method, by the company's account, uses "the predictions of the largest, smartest, most expensive external models as reference probabilities", so "as good as a frontier model" means agreement with those models, not with the world.

## What's Right About It

Splitting the decision from the generation is the correct cut. An agent loop that asks a chat model to decide the next step gets a paragraph back, then has to parse a decision out of the prose. A model that only ever returns a typed value removes that whole class of failure.

Honest uncertainty is the second thing. TypeSafe's docs say: "If an intelligent system, whether human or machine, cannot express honest uncertainty, the system cannot be trusted." I have written a version of that sentence in this series more than once. A calibrated probability, where more confidence really does track more accuracy, is what a threshold needs to mean anything.

The third is how the docs tell you to use the threshold. "A confidence threshold is not one number." The bar for acting without confirmation "is higher for a destructive operation than for a read-only one", and below the bar the instruction is to "route to a human, request clarification, or fall back to a different system". That's Human-in-Command written as an inequality. The machine acts inside a declared boundary and hands the rest to a person. I'd rather see that in a vendor's docs than in a values statement.

## The Shape of the Thing

The breathless guide did get one thing right. Every Jev workflow runs through the same four steps: state, questions, action, verify. It's the first step that matters here, because you supply it. You hand Jev the state, and you write the questions. Calibration only covers what happens after that: how closely the model's probabilities match the true answers, for the input you gave it. It can't vouch for the input. Feed it a thin or mistaken state and you get a well-calibrated answer about the wrong thing.

Ask "is this offer still valid?" about a web page that never says when it was published, and Jev gives you an honest probability about a document that didn't say. The number is calibrated, but what it measures is a guess. The docs even anticipate the gap in their own way, advising you to add "an other or none of the above option when the list might not cover every input". That's sound practice. It also tells you the model is only as complete as the state and the options you gave it.

Jev sharpens a point I keep making in this series. A small model needs your metadata more than a big one does, because it can't read its way around a page that says nothing about itself. A decider that never reads around anything, that judges exactly what it's given and no more, needs the state to be true even more.

## Every MX Field Is a Question You Don't Have to Ask

MX, short for machine experience, is the practice of making a file explain itself to an agent that meets it in isolation, which is exactly how a decider works. The questions a decider asks about a document are mostly questions MX asks a publisher to answer up front. Who wrote this. When. Has it been changed since. Is it the current version. What may an agent do with it. Where does the evidence for its claims live. Each of those is a Noul, a yes-or-no with a probability attached, when a model has to work it out from the prose. Each is a plain comparison when the page declares the answer in a field a machine can read.

A signature with an expiry date answers "should I still trust this?" by comparing two dates. No model, no probability, no latency, and no bill. A declared content policy answers "may I quote this?" the same way. A declared fact is a decision at probability one, and it costs nothing to compute. The decider's job shrinks to the questions the page can't answer about itself, which is where a calibrated probability earns its keep.

The guide's closing rule was: code computes, LLMs create, Jev decides. Add a fourth: metadata declares. The fourth makes the other three safer and less expensive, and it shrinks the cheapest of them, the decision, further still. TypeSafe charges very little per token, and a question you never ask costs nothing at all.

## A Threshold Is Governance Only if It Leaves a Record

Routing a low-confidence decision to a human is the right move. It's governance only if the routing leaves evidence. The state it judged, by content hash. The questions you asked. The probabilities that came back. What bar applied, and why that one for that class of action. Who confirmed, and when. A Jev answer already contains most of that in a typed, machine-readable form. Logging it takes a line of code. Not logging it turns the threshold into a private conversation between a model and a script that nobody can audit afterwards.

That's the same record MX asks a publisher's document to carry, read from the other side. The document declares its provenance, and the decider records its decision, so neither the human asked to confirm it nor the auditor who arrives later has to guess. The verify beat at the end of the loop, fresh state proving the result, is the same discipline again: measure, then say.

A bar is worth recording only if it holds for the model it was set on, and that can be measured. On 2026-10-09 I put 354 hand-labelled cases, across 17 decision evals, to TypeSafe's hosted Jev (jev-1.13.0). It scored 95.8 percent, with a mean confidence of 0.910 when right and 0.500 when wrong. Of its 267 answers at 0.9 or above, 2 were wrong. My own rebuild on an open 8B model copies Jev's inference path, one token and probabilities over the declared labels, but not its calibration training. At the same bar it gave 248 answers and 42 of them were wrong. I read that gap as what the calibration training buys. A bar of 0.9 works for hosted Jev. It works for none of my local rebuilds. The 70B and 8B are wrong too often at it, and the 3B rarely reaches it. So the record has to name the decider too. The sets are small, so read the figures as indicative, not a benchmark.

On 2026-10-15 I repeated the hosted run under a registration written before any call, with the pass marks fixed in advance. Jev's confidence held: its calibration error was 0.027 against a ceiling of 0.10 I'd set. Then came the test that matters for a bar. I fitted one on thirty refund messages and got 0.9. Only then did Jev see a fresh set of thirty that no run had ever scored. It answered 21 of them at 0.9 and got none wrong; the other nine came back as "unsure", which is the job a bar does. Twenty-one is a small number, and it can't rule out a true miss rate of around one in seven, but the bar survived data it hadn't seen. Two days later I repeated the registered run on a second machine. Jev scored 96.3 percent against 95.7, with a calibration error of 0.035, still well inside the ceiling.

We keep that kind of record already, and you can open one. Every AI step in a file we produce gets written into an AI-provenance record that travels with it: which model or agent acted, what it did, who ran it, and the human check that signed the result off. In a PDF the record is embedded in the file's metadata, so it goes wherever the file goes.

We cover the decider too. Each decision goes into the same record as its own step: the state by hash, what was asked and the labels allowed, the probabilities, the bar and the kind of action it was set for, what happened next, and who confirmed it. The record also hashes the prompt and the label set, because adding one answer shifts every probability, and the thresholds you tuned on the old set stop meaning what they did. Nobody writes the verdict by hand. It's worked out from those facts, and our pre-push check recomputes it, so a record claiming a clean act over a below-bar call doesn't get through.

To see one, go to [mx.allabout.network/tell](https://mx.allabout.network/tell.html). It loads our MX Explained PDF into the MX Inspector, which reads the file in your browser and walks the chain step by step: the build environment, the accountable people, and every recorded action. Drop in one of your files and it never leaves your machine. The Inspector also reports each trust signal separately (who published it, how current it is, whether the publisher still stands behind it, and what corroborates it) instead of folding them into one score.

## When the Decider Becomes the Router

A second wave of posts about Jev followed the launch, and it moved on from describing the model to predicting what it does to the market. The argument I keep seeing runs like this. Most agent steps are decisions, not writing: which tool, is this done, is this safe, escalate or not, which bucket does this go in. Put a cheap, calibrated decider in front of every call and it becomes the router. It sends the easy work to a small model, strips stale context before anything reaches the expensive one, and escalates only when its own confidence says it should. Show the cost per task side by side and nobody keeps paying flagship prices for yes-or-no answers.

Most of that's right, and the waste is real. I've watched it in our own work: the strongest model gets used by default because switching is friction, not because the task needs it.

Where the argument overreaches is the conclusion that frontier spend shrinks. Cheaper decisions don't mean fewer of them. When something gets cheaper to use, people tend to use more of it. Economists call that the Jevons paradox, and it's hard to miss given the model's name. Cheaper routing makes agents cheaper to run, so more agents get built, they run longer, and the hard steps still go to the big model. The labs sell small models of their own and already route inside their products, so a lot of this moves money between one vendor's tiers rather than away from the vendor.

What does grow, and those posts skip it, is the number of automated choices nobody recorded. A router is a decider making thousands of quick calls per task: this one to the small model, that context dropped, this answer good enough not to escalate. Each is a decision about what a person eventually sees. When a routed answer turns out wrong, the questions are the same ones as before. What state did the router judge? What did it decide, and with what confidence? What bar applied, and who owns it? A router's calibration has the same limit as any decider's too. It's honest about the inputs it was trained on, and a router whose confidence drifts on unfamiliar traffic keeps routing with no alarm and a number that looks right.

The router is the decider problem at volume, and the same two answers apply. Declared metadata shrinks its work, because a page that states its date, its owner and the use it permits has already answered the questions the router would otherwise pay to ask. The log makes it accountable: which model each task went to, why, what it cost, and what the router saw at the time. Our provenance record takes a router's calls the same way it takes any decider's, and rolls them up into the figures the Jevons paradox makes you need: how many decisions, the spend by model, how often it escalated, and how many calls it acted on below the bar.

## What to Do

If you publish, declare. The author, the date, the currency, the permitted use, the evidence, in fields a machine reads without inference. Every one you declare is a question no decider has to ask a model about your page, which means one less guess.

If you build with a decision model, put the declared fields into the state before you ask the question, so it judges a document that says what it is. Set your thresholds by how reversible the action is, as TypeSafe's own docs tell you, and check on cases you've labelled that the bar holds for the model you run. Log the decision, every time, in a form a person can read back.

If you run a router, treat it as a decider too. Log where each task went and why, test its confidence on your own traffic before you trust it, and don't book the saving as a cut in total spend until you've measured the volume that follows.

I've since rebuilt a decider on a local model and [measured it](https://mx.allabout.network/blog/agent-web/i-built-a-decider-and-measured-it.html), with and without declared metadata. The numbers bear this out. Epoch AI has since measured how fast a given level of AI performance is getting cheaper, [about 13 times a year](https://epoch.ai/publications/the-plunging-price-of-thought), and I've [set that beside our decider](https://mx.allabout.network/blog/agent-web/thought-is-getting-cheaper-faster-than-transistors-did.html): the price heads to nothing while the volume heads the other way.

**A declared interest.** CogNovaMX sells the discipline this post recommends. The claims about Jev stand on TypeSafe's own published material, linked below, and on my own measurements of its hosted model. I have no relationship with the company beyond an API key.

## Sources

- TypeSafe AI, 15 September 2026: [Introducing System One Models and Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev), by Diogo Almeida.
- TypeSafe AI docs: [Confidence](https://docs.typesafe.ai/confidence), how confidence is derived and when to escalate.
- TypeSafe AI docs: [Primitives](https://docs.typesafe.ai/primitives), the question types Choice and Score, and Noul.
- The ten-step guide that prompted this post circulated on LinkedIn, summarising a longer working note titled "Jev Engineering". It was the prompt, not a source for any claim here.

## Related

- [I Built a Decider and Measured It](https://mx.allabout.network/blog/agent-web/i-built-a-decider-and-measured-it.html): the local rebuild, and what embedded MX metadata did to its accuracy.
- [Nobody Got Fired for Using GEO](https://mx.allabout.network/blog/industry/nobody-got-fired-for-using-geo.html): why cheap decisions multiply, and why MX is worth promoting before the market asks.
- [Reduce Inference, Save Energy](https://mx.allabout.network/blog/reduce-inference-save-energy.html): the Jevons paradox applied to the energy AI inference uses.
- [Thought Is Getting Cheaper Faster Than Transistors Did](https://mx.allabout.network/blog/agent-web/thought-is-getting-cheaper-faster-than-transistors-did.html): Epoch AI's price-of-thought figures set beside Moore's law and our own local decider.
- [Humans Take Journeys, Agents Take One Fetch](https://mx.allabout.network/blog/industry/humans-take-journeys-agents-take-one-fetch.html): why most agents read one file in isolation and decide, and why MX designs for both a drip feed and everything at once.
- [Why Use MX](https://mx.allabout.network/blog/why-use-mx.html): why a file needs metadata that travels with it, so the machine that meets it next doesn't have to guess.

## Where Your Own Content Stands

A decider judges the state it's given. Whether your pages give it an honest one is what an AX (agent experience) audit measures.

- [Get in touch about an AX audit](https://tityra.com)
- [The agent web series](https://mx.allabout.network/blog/agent-web/index.html)
- <a href="https://tg.community" rel="noopener">Join The Gathering</a>
