---
"@context": https://mx.allabout.network/canon/context.json
title: "Developer notes, Machine Experience"
description: "Posts aimed at developers building on or with MX: how Claude Code skills work, how session memory travels with a repo, how parallel agents use worktrees, what mistake mining looks like through a COG, and the infrastructure patterns every new component must follow."
author: "Tom Cranstoun"
created: "2026-06-15"
modified: "2026-10-31"
type: "index-page"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/dev/index.md
  servedAt: https://mx.allabout.network/blog/drafts/dev/index.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "Developer-focused posts on building with MX: Claude Code skills, repo memory, parallel agents, worktrees, COG-driven tooling, and the metadata infrastructure patterns every new repo component must follow."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/dev/index.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/dev/index.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Developer notes

<div class="section section" aria-label="Introduction">

<div class="section-inner" role="presentation">

These posts are for developers building on MX or with Claude Code who want the mechanics. They cover why skills are static snapshots rather than subroutines, how memory travels with a repository between sessions, how parallel agents use git worktrees to avoid collisions, and how to mine mistakes with a COG.

They cover practice, not theory.

</div>

</div>

<div class="section section" aria-label="Build infrastructure patterns">

<div class="section-inner" role="presentation">

## Before you ship anything new

The whole build follows one principle: one module owns a rule, and everything else imports it. Two components that each keep a copy of a field name or a list of valid values will drift apart. With a single contract there's nowhere else to put a copy.

A second principle follows from it. Any rule that can be checked mechanically is checked by a script, when a file is written and again before a change is shared. Nobody has to remember it.

</div>

</div>

<div class="section section section-deep" agent-visible="true" aria-label="Draft posts">

<div class="section-inner" role="presentation">

## Draft posts

<div class="proposition-grid">

<a href="https://mx.allabout.network/blog/drafts/dev/skills-static-not-subroutines.html" class="proposition-card"></a>

## Claude Code Skills Are Static Snapshots, Not Dynamic Subroutines

12 May 2026

<a href="https://mx.allabout.network/blog/drafts/dev/memory-that-travels-with-the-repo.html" class="proposition-card"></a>

## Memory That Travels With the Repo

12 June 2026

<a href="https://mx.allabout.network/blog/drafts/dev/session-worktrees-parallel-agents.html" class="proposition-card"></a>

## The Repo Now Knows Who Is in the Room

15 June 2026

<a href="https://mx.allabout.network/blog/drafts/dev/dream-cog-driven-mistake-mining.html" class="proposition-card"></a>

## Dream: COG-Driven Mistake Mining for Claude Code

14 June 2026

</div>

</div>

</div>
