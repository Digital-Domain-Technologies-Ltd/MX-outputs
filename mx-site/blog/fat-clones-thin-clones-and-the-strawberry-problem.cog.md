---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Full Copies, Partial Copies, and the Strawberry Problem"
description: "The same repository is met by different environments - a full local checkout, an ephemeral cloud one, and different AI models reading the same files - and they quietly diverge. MX keeps them consistent with shared cogs that travel with the repo, checks that know which environment they are in, and memory that carries what was learned into the next session on any machine."
author: "Tom Cranstoun"
created: "2026-06-19"
modified: "2026-11-28"
type: "blog-post"
tags: ["fat-clone", "thin-clone", "egress-clone", "agents", "determinism", "cogs", "portable-memory", "environments", "self-healing", "mx"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/fat-clones-thin-clones-and-the-strawberry-problem.cog.md
  servedAt: https://mx.allabout.network/blog/fat-clones-thin-clones-and-the-strawberry-problem.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "The two-environment problem for a repository: a fat clone (complete local checkout) versus a thin clone (ephemeral, partial, often without tooling), and a cloud AI model versus an on-device one reading the same files. The failure is not a crash but quiet, confident damage (rebuilding a whole-estate index from a partial checkout). MX's answer is shared cogs that travel with the repo and read the same to any agent, checks that detect their environment and refuse what they cannot honestly do, and portable memory that hydrates into the next session on any machine."
  x-mx-twinOf: https://mx.allabout.network/blog/fat-clones-thin-clones-and-the-strawberry-problem.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/fat-clones-thin-clones-and-the-strawberry-problem.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/fat-clones-thin-clones-and-the-strawberry-problem.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Full Copies, Partial Copies, and the Strawberry Problem

Ask a chatbot how many times the letter "r" appears in "strawberry" and you will, sooner or later, get a confident wrong answer. Ask the same model the same question on a different day, in a different window, behind a different bit of plumbing, and you can get a different answer again. The unsettling part isn't that it's wrong but that "the same AI" turns out to be a fiction. The model in your phone and the model in your browser and the model your colleague is using aren't one consistent thing. The environment makes the agent.

I have been living inside a small version of this problem lately, and it has nothing to do with chatbots and everything to do with where the work happens.

## Two environments, one repository

A repository - the folder of files a team and its agents work in - is met by more than one kind of environment.

One is the **fat clone**: a full local checkout, everything present, every dependency installed, every linked component pulled down. On a fat clone an agent can see the whole estate and run every tool it carries. It's the whole picture.

The other is the **thin clone**: a stripped-down checkout, often in the cloud, spun up to do one job and then thrown away. It deliberately leaves most of the estate on the shelf and often arrives before its tools are installed. It's a partial picture, and it knows almost nothing about the parts it didn't fetch.

Cutting across both is a third descriptor: the **egress clone**, the checkout that's allowed to reach the internet - to download a tool, fetch a live page, publish. Fat and thin describe what an environment can *see*; egress describes what it can *reach*, and the two don't imply each other. Most of the clones my work happens on are egress-less, on purpose: they assume no internet at all, run entirely from what's local, and anything that needs the outside world is written down and routed to the one clone that can cross.

Then there's the second axis, the one the strawberry test is really about: the *agent itself* changes. A cloud session running one model isn't the same brain as an on-device assistant running another. Same repository, a new reader, and the two read the same words and reach different conclusions, exactly like two windows giving two answers about a piece of fruit.

So you have a repository that holds still while everything meeting it shifts underneath: the completeness of the checkout, what it's allowed to reach, the tools available, and the model doing the reading.

## The problem is not a crash

You might expect the failure here to be loud: the agent reaches for something that isn't there and falls over. That does happen, and it's the easy case, because a crash tells you something is wrong.

The dangerous case is quiet. Picture an agent on a thin clone asked to rebuild a whole-repository index, a file meant to summarise every part of the estate. Most of the estate isn't present on a thin clone. So the agent rebuilds the index from the slice it can see, drops everything the absent sections would have contributed, and produces a file that looks freshly generated yet lacks every entry from the parts it couldn't see. Nothing reports an error, and the next reader inherits the damage as truth.

Now add the other axis: the agent is a different model than last time, and it reads the instructions slightly differently. You can't fix this by being careful, because there's no single "you" here at all. There's a rotating cast of environments and brains, and none of them can hold the others' context in its head.

## The fix is shared ground truth that travels

The answer isn't to make every environment identical. You can't, and you shouldn't try; the whole point of a thin cloud clone is that it's light. The answer is to make the *ground truth* identical, and to carry it in something every environment reads the same way.

That's the job MX gives to a **cog**: a plain file, readable by a person and a machine alike, that states what something is, how it relates to everything else, and what's safe to do with it. The instructions don't depend on one clever agent's head or one machine's setup. The repo holds them in a carrier that travels with it, and they read the same whether a cloud model or an on-device one opens them. Both environments read the same cogs. When the brain swaps, the ground truth doesn't.

Three things follow, and they're the heart of it.

**The instructions are read, not guessed.** A cog states the rule outright, so two different models don't each have to reason their way to it and risk reasoning differently. The famous strawberry failure is the model guessing at something it should be able to read. A cog removes the guess, and with it the divergence.

**The checks know which environment they're in.** The repository's own guardrails detect whether they're on a full checkout with the tools present or on a thin partial one. When the picture is whole, they do the work and enforce the rules. When it isn't, they refuse, loudly, naming the gap, rather than producing that quietly gutted index. The repository mends itself only when it can see its whole self, and it knows the difference. So the thin-clone agent is structurally stopped from the confident-damage move, not merely trusted to avoid it.

**What's learned travels too.** Knowledge an agent picks up in one session, a correction, a hard-won rule, a "do not regenerate that here", is written back into the repository as portable memory, so the next one on any machine inherits it. The on-device assistant and the cloud session don't start from scratch and drift apart; they hydrate from the same accumulated practice the moment they open the repository. Memory stops being something one brain holds and becomes something the repository carries to all of them.

## What travels, and what stays local

There's a second half to the trick, and it's the mirror image of the gutted-index warning: not everything should travel, and telling the two apart is the whole of it. What travels is the ground truth, the source files and the cogs that describe them. What doesn't travel is the derived view an environment builds for its own convenience: a search index, a cached map of the estate, a scratch artefact. Those are rebuilt wherever they're needed, from whatever happens to be present.

That sounds like a contradiction of the warning above, and it's really the resolution of it. The rule wasn't "never rebuild from a partial view". The rule is that a *shared* artefact, one every environment will read as the whole truth, must only be rebuilt where the entire estate is visible. A purely *local* view is held to the opposite standard: it's allowed to describe exactly the slice its environment can see, precisely because it makes no claim to speak for everyone and never travels to contradict anyone. A thin clone's local index of its own handful of files is honest. The same clone rewriting the estate's shared index would be the lie. Same operation, opposite verdict, and one question decides it: does this artefact travel and speak for everyone, or stay home and cover only here?

## Same repository, any brain

Put those together and the strawberry problem stops being frightening. You're never going to make two model instances answer in lockstep by force of will. What you can do is make the file they read explicit and identical for everyone, and keep the environment honest about what it is and what it's allowed to do there.

The file tells the agent what it is. The gate enforces what's safe in this environment. The memory carries what the last agent learned. None of it depends on which model turned up, or whether the checkout is fat or thin. That's the difference between hoping your agents agree and building a place where it doesn't matter that they don't: the repository holds the truth, and every environment that meets it reads the same thing.

That, in the end, is the purpose of MX. Not making the machines smarter. Making the ground they stand on the same.

------------------------------------------------------------------------

*Tom Cranstoun founded the MX community and wrote the MX book series. He consults on MX strategy through Digital Domain Technologies Ltd.*
