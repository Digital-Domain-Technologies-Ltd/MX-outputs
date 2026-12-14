---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Standards governance, Machine Experience"
description: "Who owns the standards that decide whose content is trusted: failure modes, live cases and a buyer's test for any standard that claims to be open. Read on."
author: "Tom Cranstoun"
created: "2026-05-31"
modified: "2026-10-30"
type: "index-page"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/governance/index.cog.md
  servedAt: https://mx.allabout.network/blog/governance/index.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "Doctrine posts on who owns the standards that decide whose content is trusted. Failure modes, live cases, and the test buyers should apply to any standard that claims to be open."
  x-mx-twinOf: https://mx.allabout.network/blog/governance/index.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/governance/index.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/governance/index.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Standards governance

> Doctrine posts on who owns the standards that decide whose content is trusted. The technical detail can be excellent and the governance can still be broken.

<div class="section section" aria-label="Introduction">

<div class="section-inner" role="presentation">

Most conversations about standards focus on the technical specification. Which fields, which signatures, which file format. Almost nobody asks the question that determines whether a standard will still mean what it says in five years: who owns it. This set examines the structural failure modes and states how MX is governed differently.

The CMS industry is currently learning this lesson the expensive way. These posts are written for buyers, agency leaders, and platform strategists who have to price the governance risk into their decisions before the next dispute starts.

</div>

</div>

<div class="section section section-deep" agent-visible="true" aria-label="Doctrine posts">

<div class="section-inner" role="presentation">

## Doctrine posts

Each post argues a principle first, then tests it against live cases, then names what the failure looks like in practice. Read in order as posts are added.

<div class="proposition-grid">

<a href="whose-standard-is-it-anyway.html" class="proposition-card"></a>

## 1. Whose Standard Is It Anyway?

Records provenance is too important to belong to vendors whose products generate the records. The WordPress kill-switch story, the three structural failure modes it reveals, and the test buyers should apply to any standard that claims to be open.

20 May 2026 <a href="not-the-main-sponsor.html" class="proposition-card"></a>

## 2. Not the Main Sponsor

A founder's commitment, with the trigger condition stated. Why DDT Ltd caps at the same 25% as every other Founding Partner, and what changes the day The Gathering is fully funded by sponsorship.

21 May 2026 <a href="a-rule-you-sell-is-not-a-standard.html" class="proposition-card"></a>

## 3. A Rule You Sell Is Not a Standard

When the company that profits from the verdict also writes the rule, the rule bends toward the product. AMP and OOXML as worked failure modes, the IETF as the working alternative, and why the MX standard sits with The Gathering, not the vendor that sells the audit.

3 June 2026 <a href="the-spec-was-never-the-fragile-part.html" class="proposition-card"></a>

## 4. The Spec Was Never the Fragile Part

JPEG was threatened twice in thirty years while the specification never changed: once by a patent beneath it, once by a browser that switched off its successor. The fragile parts of a standard are the patents below it and the distribution above it.

3 June 2026 <a href="neither-code-nor-content.html" class="proposition-card"></a>

## 5. Neither Code nor Content

FAIR governs code, MX governs content, and a trained model's weights are neither. The signature for a weights file is arriving from the code side; the readable, attested provenance record is the gap MX fits.

3 June 2026 <a href="the-badge-and-the-body.html" class="proposition-card"></a>

## 6. The Badge and the Body

The moment someone says compliant, two powers are in play: the definition of passing, and the business of selling the pass. Keep them in the same hands and the badge stops meaning anything. Why MX keeps the scoring definition with The Gathering and the audit with REGINALD.

3 June 2026 <a href="capture-happens-at-version-two.html" class="proposition-card"></a>

## 7. Capture Happens at Version Two

A standard is rarely taken at version one, when everyone is watching. It is taken at the next version, by whoever controls what the standard becomes and who is allowed to extend it. Why MX keeps change control with The Gathering.

3 June 2026 <a href="two-implementations-or-it-isnt-a-standard.html" class="proposition-card"></a>

## 8. Two Implementations or It Isn't a Standard

A specification with one implementation is not a standard; it is that program's documentation, and whoever owns the program owns the rule. The COG specification has a JavaScript reference and a Rust implementation that genuinely interoperate, and both were built in-house, so MX clears the interoperability bar and does not yet clear the independence one.

3 June 2026 <a href="exit-is-the-only-real-vote.html" class="proposition-card"></a>

## 9. Exit Is the Only Real Vote

The ultimate check on whoever holds a standard is the community's ability to leave and have the fork survive. Terraform to OpenTofu, Redis to Valkey. MX is forkable by design, with no owner positioned to betray.

3 June 2026 <a href="when-the-law-points-at-your-standard.html" class="proposition-card"></a>

## 10. When the Law Points at Your Standard

The moment a regulator names a standard as the route to compliance, the body that holds it begins to write the law. Harmonised standards under Europe's AI rules show the power and the hazard. For MX, being pointed at by law would be a responsibility, not a prize.

3 June 2026 <a href="the-machine-that-dreams-but-never-acts.html" class="proposition-card"></a>

## 11. The Machine That Dreams But Never Acts

A self-improving system sounds like the thing everyone fears. Ours improves by mining its own work logs for mistakes, and the safety is structural: it can propose, but it cannot change a single rule. A human reads the findings and decides what becomes permanent.

23 June 2026 <a href="trustworthy-is-not-one-thing.html" class="proposition-card"></a>

## 12. Trustworthy Is Not One Thing

A machine cannot act on an adjective. Machine-trustworthy decomposes into separate questions asked one at a time: who published this and when, is it the current version, is the publisher still standing behind it. Sell the signals, not the word.

18 July 2026 <a href="capture-happens-at-the-verification-layer.html" class="proposition-card"></a>

## 13. Capture Happens at the Verification Layer

Open weights already broke the monopoly at the model layer, so capture moves one level down. Whoever defines what counts as verified, compliant, or safe evidence holds the real gate. Good regulation mandates records anyone can check without trusting whoever issued them.

18 July 2026 <a href="agent-approval-is-not-an-audit-trail.html" class="proposition-card"></a>

## 14. Agent Approval Is Not an Audit Trail

Logging 'approved under policy v12' records that a decision happened. Six months later it says nothing about why. Replayable policy evaluation is a different problem, and the difference shows up exactly when someone disputes the decision.

19 July 2026 <a href="what-a-policy-fingerprint-needs-to-contain.html" class="proposition-card"></a>

## 15. What a Policy Fingerprint Needs to Contain

When an agent acts on your behalf, 'approved under policy v12' is not enough. This is what a replayable policy evaluation record looks like, field by field, and why each one earns its place.

19 July 2026 <a href="a-regulatory-market-needs-a-product.html" class="proposition-card"></a>

## 16. A Regulatory Market Needs a Product

Hadfield and Clark diagnose the technical deficit correctly and answer it with a market of licensed private regulators. But the good that market would trade in, a method for observing what a deployed system actually did, has not been built. A bipartisan American draft bill now writes the same gap into legislative text.

31 August 2026 <a href="a-past-yes-reads-like-a-present-one.html" class="proposition-card"></a>

## 17. A Past Yes Reads Like a Present One

An agent gets approval, the conditions move, and the agent acts anyway. The approval record is intact, correctly attributed, and scoped to exactly the act that ran, which is why nothing flags it.

31 August 2026 <a href="we-can-answer-three-of-the-five.html" class="proposition-card"></a>

## 18. We Can Answer Three of the Five

A checklist going round asks what you can reconstruct about any consequential agent action. Scored against machinery rather than intention, three answers come back solid, one is specified and unbuilt, and one is out of reach. The sixth question, whether the content the agent read was genuine, isn't on the list at all.

7 September 2026 <a href="the-recorder-must-not-learn.html" class="proposition-card"></a>

## 19. The Recorder Must Not Learn

Everyone selling an audit trail offers immutability, which stops somebody editing an entry and does nothing about a record that quietly improves on its own. Backfilled gaps, pointers that resolve to today, and an authority check answered by the current directory each corrupt the reconstruction without disturbing a single signature.

26 September 2026

</div>

</div>

</div>
