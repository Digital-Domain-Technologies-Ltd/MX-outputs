---
"@context": https://mx.allabout.network/canon/context.json
title: "Standards Are Evidence, Not Compliance"
description: "A certificate proves you run a system. It does not make you compliant with the law. This is the gap across every AI rule now arriving, and what MX and REGINALD do about it."
author: "Tom Cranstoun"
created: "2026-06-05"
modified: "2026-11-28"
category: "mx-content"
type: "blog-post"
tags: ["eu-ai-act", "iso-42001", "conformity-assessment", "presumption-of-conformity", "harmonised-standards", "european-accessibility-act", "ai-governance", "provenance", "reginald", "evidence-vehicle"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/provenance/standards-are-evidence-not-compliance.md
  servedAt: https://mx.allabout.network/blog/drafts/provenance/standards-are-evidence-not-compliance.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "draft"
  contextProvides:
    - "Blog post draft: Standards Are Evidence, Not Compliance"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/provenance/standards-are-evidence-not-compliance.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/provenance/standards-are-evidence-not-compliance.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Standards Are Evidence, Not Compliance

**Tom Cranstoun** · The Machine Experience Authority · CogNovaMX Ltd

---

There's a certificate on the wall of a great many offices right now. It says the business has been assessed against an accepted standard, and it wasn't cheap or quick to earn. Near it, often on the same week's agenda, sits a letter or a board paper about a new regulation. The quiet assumption behind both is that the first document answers the second. Buy the certificate, frame it, and the legal question is closed.

It's a comfortable misreading, and it's wrong. The certificate proves you run a system. It doesn't prove you have met the law. Those are two claims, earned in different ways, and the distance between them is where the next two years of AI regulation will be fought.

This isn't a quirk of one standard or one statute. It recurs across every AI-governance regime now arriving, on both sides of the Atlantic. Once you see the pattern, the certificate stops looking like a shield and becomes what it always was: a piece of evidence.

## A Standard Is a Tool. A Regulation Is a Duty

Start with the distinction underneath everything else.

A regulation is the law. It states a duty: you must manage risk, you must keep records, you must be transparent with the people your system affects. It's enacted by a legislature or a commission, and it binds you whether or not you have ever heard of any standard.

A standard is a tool. It describes a disciplined way to meet a duty: here is how to run a management system, here is how to structure a risk assessment, here is what good record-keeping looks like. Standards are written by standards bodies, not lawmakers. Certifying against one proves you operate the system the standard describes. It says nothing, on its own, about whether a specific obligation in the law has been satisfied.

ISO/IEC 42001 is a clean example. It's the international standard for an artificial-intelligence management system: the governance scaffolding around how a business builds, buys, and runs AI. Earning the certificate is real work and worth doing. It's also a statement about your system, not about your conformity with any particular regulation. The wall and the board paper are answering different questions.

## Europe's Route Runs Through Presumption of Conformity

> **Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

Europe built a clever bridge between the tool and the duty, and understanding it shows precisely why a certificate isn't enough.

The EU AI Act, in Article 40, offers a mechanism called presumption of conformity. A high-risk system that conforms to a relevant harmonised standard is presumed to conform to the matching legal requirements. This is the real prize. Presumption flips the burden: instead of you proving from first principles that you met the law, the regulator must show you didn't. For anyone deploying high-risk AI, that's worth a great deal.

The framed-certificate reading misses the catch. Presumption attaches only to a harmonised European standard. That means a standard published and cited in the Official Journal of the European Union after a formal request from the Commission, with the annex that maps its clauses to the Act's requirements. That citation is the whole point. Without it, a standard is good practice, not a legal bridge.

ISO/IEC 42001 is an international standard with no such citation, so it carries no presumption of conformity under the Act. The first standard to cross that line is a different one. On 14 October 2026 the Commission published the reference of EN 18286:2026, Artificial intelligence - Quality management system for EU AI Act regulatory purposes, in the Official Journal (Commission Implementing Decision (EU) 2026/2274). A provider that applies it now benefits from a presumption of conformity, but only for the requirements its annex maps, and Article 40 ties it to the high-risk requirements of Articles 8 to 15.

That presumption is narrow, and the narrowness is the lesson. EN 18286 is a quality management standard: it shows how a provider runs compliance, including post-market monitoring, and says nothing of a given system's accuracy, robustness, or safety. A provider can apply EN 18286 in full and still have to show, system by system, that the risk management, the data governance, the logging, and the human oversight are real. Holding ISO/IEC 42001 remains evidence of a capable, accountable business that an assessor will read with interest. EN 18286 is the first true bridge, and it's a narrow one.

The European Accessibility Act works the same way, which is worth saying because the accessibility world has lived this pattern for years. The Act sets duties; conformity runs through the New Legislative Framework, CE marking, and harmonised standards. Meeting a harmonised standard buys presumption; a general claim of good accessibility practice doesn't. The machinery the AI Act is now standing up is what European product law has used for years.

## The American Route Takes a Different Road to the Same Place

The United States has no single AI statute and no presumption-of-conformity mechanism. It would be easy to conclude the gap doesn't apply there, but it applies just as firmly, by a different road.

The state regimes reach the duty through documentation and audit rather than through harmonised standards. Colorado's AI Act asks developers and deployers of high-risk systems to keep risk-management documentation and impact assessments. New York City's Local Law 144 requires a bias audit of an automated employment decision tool and the publication of its results. Texas and several California statutes layer on transparency, disclosure, and record-keeping duties of their own.

None of these hands you a certificate that ends the inquiry. Every one of them asks you to produce something: an assessment, an audit result, a disclosure, a record that an enforcer or a plaintiff can later demand to see. The European route promises a presumption if you follow the cited standard. The American route demands evidence if anyone asks. Different mechanisms, identical destination. Either way, you have to be able to show your work.

## What Every Regime Actually Wants

Stand back from the detail and the regimes rhyme. Strip away the jurisdictional specifics and each one asks for the same underlying thing: documentation that survives scrutiny.

Records of how the system was built and what data trained it. Logs of what it did and when. A risk assessment that was performed at the time, not back-dated. Evidence of human oversight where the law requires it. The ability, when a regulator or an auditor arrives, to trace a requirement to the specific decision or record that satisfies it, without assembling the answer by hand the night before.

A conformity assessment under the EU AI Act, in Article 43, is precisely this kind of exercise. The assessor walks the technical documentation, the logging, the risk management, the data governance, and checks that each requirement is met by something real. The certificate on the wall is one input to that walk. The evidence chain is the work. A bias-audit publication under Local Law 144 is the same instinct in a different costume: show the result and the method, and let both be checked.

This is the sentence to keep. Standards and certificates are evidence an assessor reads. They aren't the compliance itself. The honest pitch, queryable and verifiable evidence, is exactly what regulators, auditors, and the engineers building AI systems need. The dishonest one, compliance in a box, collapses on the first inquiry.

## Where MX and REGINALD Fit

If the universal demand is for documentation that survives scrutiny, then the useful question isn't "which certificate do I buy" but "how do I make my evidence readable and trustworthy to whoever asks." The machine asking is now part of the audience: the agent, the validator, the parser that reads a record to check a claim. This work exists for that audience.

Two jobs sit underneath that, and they're easy to blur. Making the documentation machine-readable is one job: structure, provenance, context, and intended use travelling with the file, so an assessor or an agent can read the evidence in a single fetch instead of reconstructing it. Making the documentation trustworthy is a different job: signed, tamper-evident, sequence-bound records that a reader can verify rather than take on faith.

MX does the first. It's the metadata that records a file's provenance, context, and intended use, and travels with the file wherever it goes. REGINALD does the second: it produces the tamper-evident provenance records and the registry attestations a client checks for itself, against open standards, without trusting a middleman. The two are deliberately separate layers on an open standard, so that readability belongs to everyone and verification belongs to no single vendor.

Together they produce the evidence pack an assessment consumes. The provenance records pair an account of every automated step with one for every rule-driven action. The regime registry behind them tracks, for each standard, whether it has been cited as harmonised in the Official Journal. When the first citation arrived in October 2026, it went on record with its narrow scope, so neither has to be guessed. That's the difference between owning a certificate and being able to answer, on demand, the question the regulation asks.

The human oversight those regimes ask for is written into the same records, not attested on a separate form. An automated step that carries no human check is treated as incomplete, so the evidence shows both what the machine did and the person who reviewed it and stands behind it. The AI attaches the trail; a person checks it; a deterministic gate refuses any record that names a machine step and no reviewer. Human oversight stops being a box an auditor hopes was ticked and becomes a fact in the record.

## The Honest Limits

I won't oversell this, because the failure mode of governance technology is to promise more than it can deliver.

MX and REGINALD don't grant compliance with any regulation, stand in for a notified body's assessment, or turn a false claim into a true one. What they do is make the documentation you already owe structured, tamper-evident, and verifiable on request. The legal duty stays exactly where the law puts it: with you.

Rather than a weakness to hide, that limit is the same line the certificate-sellers should be drawing and often aren't. Evidence makes your position legible and checkable. It doesn't make the position correct for you. Anyone who tells you a tool grants compliance is selling the framed-certificate misreading back to you at a markup.

## How to Start

You don't need the full apparatus to begin, and you shouldn't wait for every standard to be cited before you act.

Stop treating the certificate as the destination. Make the evidence behind it machine-readable now: who built the system, on what data, under what oversight, with what risk assessment, expressed so a machine can read it rather than buried in a PDF nobody can query. Sign the records that an assessment or an audit will demand, starting with the systems where a wrong answer is expensive: the ones that make decisions about people, money, health, or rights. And track which standards are cited in the Official Journal, and which requirement each one covers, so you know where presumption of conformity applies and where your own evidence still has to carry the whole weight.

The certificate on the wall was never the answer to the letter on the desk. It was always one piece of evidence among the many the law will eventually ask you to produce. The work now is to make that evidence readable, checkable, and ready, for the auditor, the regulator, and the machine alike. Build the evidence, and the certificate becomes what it should have been all along: a part of the story, not the whole of it.

---

*Tom Cranstoun is the Machine Experience Authority and founder of the MX community. He consults on MX strategy through CogNovaMX Ltd.*
