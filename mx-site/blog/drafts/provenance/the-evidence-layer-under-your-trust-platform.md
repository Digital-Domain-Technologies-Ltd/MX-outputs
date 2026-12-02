---
"@context": https://mx.allabout.network/canon/context.json
title: "The Evidence Layer Under Your Trust Platform"
description: "If your platform decides who is real and what is safe, the question is no longer whether the model is accurate. It is whether you can show your work. An evidence layer turns that demand into a moat."
author: "Tom Cranstoun"
created: "2026-06-10"
modified: "2026-11-23"
type: "blog-post"
tags: ["machine-experience", "reginald", "identity", "trust", "fraud-detection", "provenance", "accountability", "ai-governance"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/provenance/the-evidence-layer-under-your-trust-platform.md
  servedAt: https://mx.allabout.network/blog/drafts/provenance/the-evidence-layer-under-your-trust-platform.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  partOf: https://mx.allabout.network/blog/
  contextProvides:
    - "The case for a verifiable evidence record under each automated trust decision, framed for founders: machine-readable is not machine-trustworthy, and the proof a regulator expects is also a moat."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/provenance/the-evidence-layer-under-your-trust-platform.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/provenance/the-evidence-layer-under-your-trust-platform.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The Evidence Layer Under Your Trust Platform

If you build identity, authentication, fraud detection, or any platform that decides who's real and what's safe, you make the same call hundreds of times a second. Is this user genuine. Is this content authentic. Is this transaction safe. For a long time the only thing that mattered was whether the model got the call right. That has changed. The question now is whether you can show your work when someone asks how you decided.

## "The System Flagged It" Is Not an Answer

Most platforms can't show their work. There's a risk score and a model that produced it, with no record behind either. That holds up until the moment it matters. A genuine user gets blocked and escalates. An enterprise buyer runs due diligence before they sign. A regulator opens an inquiry. In each case "the system flagged it" is where the conversation starts to go wrong, because it describes an outcome and hides the reasoning.

The gap isn't model quality. Your model can be accurate and you can still be unable to explain a single decision after the fact. What's missing is a record: the signals that went in, how they were weighted, the policy in force at that moment, and the human who owns the outcome.

That last item does real work. Beyond logging what the machine did, the record names the human who reviewed the outcome and carries it. The machine acts and attaches the evidence; a person checks it and stands behind it. A record that showed a model's decision with no human accountable for it is the "the system flagged it" answer again, one level down. So the human is enforced, not hoped for: a fixed rule refuses any decision trail that records a machine step with no person beside it.

## Machine-Readable Is Not Machine-Trustworthy

These are two different properties, and platforms tend to have the first without the second.

Machine-readable means another system can parse your decision without guessing. That's what MX does. MX is an open standard, publicly governed, that gives a file or a decision structured metadata describing what it is, where it came from, and how it may be used. Any agent, validator, or downstream service can read it directly.

Machine-trustworthy means the decision is provable rather than asserted. That's what REGINALD does. REGINALD is our implementation that runs on the open MX standard and records each decision as tamper-evident, verifiable evidence. MX makes the decision readable. REGINALD makes it provable. You need both, and most teams have stopped at the first.

Provable is worth unpacking, because it isn't one check but several, and each answers a question someone will eventually ask. Who produced this, and when? Is this the current version, or has a newer one replaced it? Is whoever produced it still standing behind it, or have they gone quiet and left it to drift? And does an authoritative outside source independently say the same thing, or is it only the publisher's own word? Attestation, currency, freshness, corroboration. A machine reading the record can check each one on its own and see exactly which is missing, instead of being handed a single "trust me" it has no way to test.

The evidence record is a by-product of the decision, captured as it happens. It isn't reconstructed later under audit pressure, which is the version that never quite holds together. You build it once, into the path every decision already travels, and from then on it is there when you need it.

## What That Buys You on a Bad Day

Picture the fraud review that goes wrong. A legitimate customer is blocked, escalates, and your support team has a risk score and not much else. With an evidence layer underneath, the same dispute resolves on one screen: the signals, their weights, the policy version in force at the time, and the person accountable for the rule. The complaint becomes a record to read, not a crisis to manage. The same screen answers the enterprise buyer's due-diligence question and the regulator's inquiry, because all three are asking the same thing in different words. Show me how you decided.

## The Demand Is Global

The pressure to answer that question is arriving everywhere, and it's worth being precise about where, because it isn't one region's project. The European Union has been the strongest early advocate, with the AI Act, and it's far from alone. In the United States the direction is set by the NIST AI Risk Management Framework and state laws such as Colorado's. In the United Kingdom it's ICO guidance. Comparable rules are arriving across Asia, the Gulf, and other regions. The local statute has a different name in each place; the underlying demand is the same one: explainability and auditability.

> **Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

Be clear about the limits of an evidence layer here. It doesn't grant compliance, which stays your legal duty. What it produces is the structured, tamper-evident, verifiable record every one of those regimes expects you to be able to show on request. That distinction matters. Sold for what it is, evidence that can be queried and verified, it's what regulators and customers want. Sold as compliance in a box, it falls apart on the first hard question.

## The Record Is the Moat

Founders should give this part some thought. The evidence record reads like a cost until you see what it does to your position. When you can prove how you decided and your competitor can only point at a score, you're the platform an enterprise can defend to its own board and its own regulator. That gives an enterprise a reason to choose you, and one that's hard to replace.

If you're designing the decision path now, this is the cheapest moment it'll ever be to make it provable. Build the record in while the path is still under construction. The platforms that can show their work will be selling to the ones that still can't.
