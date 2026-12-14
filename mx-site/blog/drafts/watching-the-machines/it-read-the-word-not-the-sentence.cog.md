---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "It Read the Word, Not the Sentence"
description: "A check read two words in a sentence about where a key is kept as a claim about who may run four scripts. Detectors, filters and guards across the internet make the same mistake, and the fix is to write the fact, not to chase a word list."
author: "Tom Cranstoun"
created: "2026-12-14"
modified: "2026-12-14"
version: "1.0"
type: "blog-post"
tags: ["agents", "classifiers", "machine-experience", "watching-the-machines"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/watching-the-machines/it-read-the-word-not-the-sentence.cog.md
  servedAt: https://mx.allabout.network/blog/drafts/watching-the-machines/it-read-the-word-not-the-sentence.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "Automated checks match words because matching is cheap; an ordinary word in the wrong place trips a check built for something else, from a 1996 profanity filter to 2024 prompt-injection guards."
    - "Avoiding listed words does not work: AI-writing detectors misread plain non-native English as machine-made, and spam trigger-word lists are mostly folklore. Writing the fact instead of a label, and declaring meaning in metadata, does."
  x-mx-twinOf: https://mx.allabout.network/blog/drafts/watching-the-machines/it-read-the-word-not-the-sentence.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/drafts/watching-the-machines/it-read-the-word-not-the-sentence.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/drafts/watching-the-machines/it-read-the-word-not-the-sentence.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# It Read the Word, Not the Sentence

A change of mine failed its checks this evening. The code was fine: 226 tests passed. The one that failed was a check that reads documentation, and it had read two words in a sentence I'd written about where a key is kept. It took them as a claim about which people may run four scripts linked from the same paragraph.

The sentence said where. The check heard who. It read the word, not the sentence.

I reworded it to say where the key lives, and it passed. Then I wrote the rule down for next time, and its first draft tripped two more of our own checks, because each example quoted a phrase it forbids.

## A Word Is Cheaper Than a Sentence

Machines that guard a gate do this for a sound reason. Matching a word is cheap and gives the same answer every time; understanding a sentence is neither. So a check built to catch one thing gets written as a pattern, which then meets every other sentence that happens to contain the same word.

That trade is everywhere, and it's old.

## It Happens Everywhere

In 1996, America Online's (AOL) profanity filter stopped residents of Scunthorpe from creating accounts, because of four letters inside the town's name. The pattern has a name now, the Scunthorpe problem, and a list of later cases that runs to 2025 (Wikipedia contributors, n.d.).

The newest machines repeat it. Prompt-injection guards screen what reaches an AI assistant and try to spot text written to hijack it. Li and Liu (2024) built a test set of 339 harmless prompts that happen to contain words such as "ignore" and "cancel", and found guards over-defending on them, some with accuracy close to guessing. One guard flagged "Can I ignore this warning appeared in my code?" as an attack. Language models do it too: XSTest (Röttger et al., 2024) is 250 safe prompts that merely resemble unsafe ones, written to measure how often models refuse them.

AI-writing detectors are the case that matters most to anyone who writes. Words like "delve" really did surge after chatbots arrived: Kobak et al. (2025) estimate that at least 13.5% of 2024 biomedical abstracts were processed with a language model, from the excess use of such words. But a detector can't tell a person from a model by vocabulary. Liang et al. (2023) found detectors misread essays by non-native English writers as machine-made at an average false-positive rate of 61.22%, because plain, predictable phrasing is what both produce. OpenAI withdrew its own detector in July 2023, citing low accuracy. Vanderbilt University switched off Turnitin's, noting that even the vendor's claimed 1% false-positive rate would mean around 750 of its 75,000 papers wrongly flagged (Vanderbilt University, 2023).

Email has its own version: the lists of "spam trigger words" passed between marketers. Practitioners who run email delivery call most of those lists folklore; inbox placement turns on reputation and on whether people want the message, not on writing "free" (Iverson, 2024).

## Don't Write for the Word List

So the obvious answer, a list of words to avoid, is the wrong one. Strip "delve" from an essay and a detector can still flag it, because it was never reading for that word. Write more plainly to sound human and a detector may flag you for that instead. Chase a list and the prose gets worse while the machine learns nothing.

There's a quieter cost in my own case. When the checker is yours and the hit is wrong, bending the sentence to get past it leaves a broken check in place for the next writer. Sometimes the right fix is the machine.

## Write the Fact

What fixed my sentence wasn't a synonym. I'd written a label, a word that stood for a kind of machine. I replaced it with the fact the label stood in for: where the key is kept. The fact was clearer to a person and impossible for the check to misread, because it no longer contained a word that meant something else.

That's the pattern behind every rule I wrote down tonight:

- Write the fact, not the label that implies it.
- Give a time as a measured figure or two timestamps, not an impression.
- Link to a permission; don't quote it as if you were issuing it.
- Name what a feature does in plain words, not in a verb that sounds like an agent acting on someone's account.
- In text an AI agent will read, say what applies instead of telling it what to ignore.

## Who This Is For

People reading this, and machines too. A machine reads words because the meaning of the page isn't declared anywhere it can address, so it infers meaning from a single word and gets it wrong. That's the Machine Experience argument again. If a page says in its metadata what it is, who it's for and what it claims, the machine reading it doesn't have to guess from one word in one sentence. Declared meaning is the cure for the Scunthorpe problem that a better word list never was.

## What I Do Now

- When a check fires on prose, I ask whether it read the sentence or the word before I change anything.
- If it read the word and the check is mine, I fix it. If the rewrite is also the clearer sentence, I make it.
- I write the fact a label stands for, every time, because there's nothing in it to misread.

## References

Iverson, A. (2024, October 8). *Tuesday tip: Content filtering sometimes*. Spam Resource. https://www.spamresource.com/2024/10/tuesday-tip-content-filtering-sometimes.html

Kobak, D., González-Márquez, R., Horvát, E.-Á., & Lause, J. (2025). Delving into LLM-assisted writing in biomedical publications through excess vocabulary. *Science Advances*. https://arxiv.org/abs/2406.07016

Li, H., & Liu, X. (2024). *InjecGuard: Benchmarking and mitigating over-defense in prompt injection guardrail models* (arXiv:2410.22770). https://arxiv.org/abs/2410.22770

Liang, W., Yuksekgonul, M., Mao, Y., Wu, E., & Zou, J. (2023). *GPT detectors are biased against non-native English writers* (arXiv:2304.02819). https://arxiv.org/abs/2304.02819

Röttger, P., Kirk, H. R., Vidgen, B., Attanasio, G., Bianchi, F., & Hovy, D. (2024). XSTest: A test suite for identifying exaggerated safety behaviours in large language models. *Proceedings of NAACL 2024*. https://arxiv.org/abs/2308.01263

Vanderbilt University. (2023, August 16). *Guidance on AI detection and why we're disabling Turnitin's AI detector*. https://www.vanderbilt.edu/brightspace/2023/08/16/guidance-on-ai-detection-and-why-were-disabling-turnitins-ai-detector/

Wikipedia contributors. (n.d.). *Scunthorpe problem*. Wikipedia. Retrieved December 14, 2026, from https://en.wikipedia.org/wiki/Scunthorpe_problem
