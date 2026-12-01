---
"@context": https://mx.allabout.network/canon/context.json
title: "Guardrails You Can Run: Deterministic Gates for Agent-Written Code"
description: "A public postmortem from mittwald shows how one unreviewed shell command became a breach. The fix that travels is a check a script runs every time, plus code that declares what it is for."
author: "Tom Cranstoun"
created: "2026-11-27"
modified: "2026-11-27"
category: "mx-content"
type: "blog-post"
tags: ["agents", "security", "static-analysis", "provenance", "machine-experience"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/guardrails-you-can-run.md
  servedAt: https://mx.allabout.network/blog/drafts/guardrails-you-can-run.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "Why a check a script can do should be run by a script wired into the test run and the push gate, and why code that declares its purpose and origin gives a machine something to check."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/guardrails-you-can-run.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/guardrails-you-can-run.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Guardrails You Can Run: Deterministic Gates for Agent-Written Code

On 25 November 2026 Martin Helmich at mittwald published [a postmortem of an attack on their systems](https://www.mittwald.de/blog/mittwald/postmortem-wie-ein-angreifer-ueber-unseren-mcp-server-und-neos-eindrang) (in German). They didn't have to. It names the faulty code, the missing controls and the time it took to notice, and it reads as an engineer's account rather than a press statement. I want to say thank you first, because that kind of openness is how the rest of us learn without paying for the same mistake ourselves.

## What happened

The server in question exposed an MCP tool that created SSH keys. To do it, the code built an ssh-keygen command as a string, dropping in the caller's comment and passphrase between double quotes, and ran it with execSync. Double quotes don't stop command substitution in a shell, so anyone who could call the tool could run commands on the server.

The code had no real purpose. It deleted the private key straight after creating it. Its prefix, mcp-eval-key-, suggests test code that slipped into production.

From there the picture is familiar. The session store, holding OAuth tokens for all users, was readable from the container. The filesystem was writable, outbound traffic was unrestricted, and the container wasn't in the SIEM. Several thousand tokens were taken, a few hundred of them still valid. Detection took eight days, and 56 projects were classed as compromised.

The server had been built largely with AI coding agents. Review concentrated on whether it worked, and no static analysis rule existed for execSync with interpolated variables.

A second phase followed. A zero-day in Neos, where uploads were handled before the authentication check, let an attacker execute PHP from the upload directory and compromise mittwald.de. The team reported it to Neos the same night, and Neos shipped a fix on 13 November. A self-hosted DeepSeek model located the vulnerable code in about ten minutes. That's a good use of one: finding, after the fact, something a person then confirms.

Their new MCP design is plain and sensible: a read-only filesystem, outbound traffic only to their own API, sessions kept apart from tools, tokens with a shorter life and a smaller scope, and central logging.

## Determinism over inference

Martin's takeaway on LinkedIn is the part worth repeating:

> "The solution doesn't always have to be an even mightier and smarter model, but can also involve old-school deterministic tooling: Use SAST tools like Opengrep, and set up your agent harness in a way that forces your agent to actually use them."

I hold the same view, and it's the rule I work to most: anything that can be verified mechanically belongs in a script. If you can state the mistake mechanically, such as "a shell command assembled from a variable", a scanner finds it the same way every time, costs almost nothing, and doesn't get tired on a Friday. A reviewer reading for function will miss it. A model asked to review may or may not flag it, and may judge it differently on another attempt.

The second half of Martin's sentence matters as much as the first. A scanner that's never run protects no one. The check has to run as part of the tests and the push gate, so that neither a person nor an agent can skip it by forgetting. If the only enforcement is a reminder, a checklist or a memory, that's the defect. Agents are quick and cheerful and will happily ship past a rule that exists only as advice.

## What we did with it

We applied the lesson to our own repository the same day. We added a gate that refuses new shell commands built from interpolated strings. Code that already did this wasn't rewritten in a rush. Each existing instance is recorded in a baseline that can only shrink: fix one and it comes off the list, add one and the push is refused. Nothing new can arrive while the old items are cleared at a sensible pace.

I won't claim this makes anything safe. It catches one class of mistake, reliably. Other classes need other rules, and the container controls mittwald describes are a different layer again.

## Code should say what it is for

The second lesson is quieter. Nobody could explain what the key-creation tool was for, because it wasn't for anything. A file that declares its purpose and where it came from gives a machine a stated claim it can test. A tool with no stated purpose, an "eval" prefix in a production path, code with no recorded origin: those are findings a script can raise before a human has to notice.

MX metadata exists for this. It records where a file came from and what it's meant to do, so any reader, human or machine, can check that claim. It doesn't make code correct and it isn't a security guarantee. It exposes a gap, and a gap you can see can be gated like any other.

## Two things to take

First, write the rule down as a check, put it where it runs without anyone choosing to run it, and let agents meet it as a refusal rather than a suggestion. Second, ask of each file what it is for and where it came from, and record the answer where a machine can read it.

Thank you again to mittwald, and to Martin, for putting the details in public.
