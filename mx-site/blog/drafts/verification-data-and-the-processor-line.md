---
"@context": https://mx.allabout.network/canon/context.json
title: "Verification Data and the Processor Line"
description: "Anthropic's updated consumer privacy policy adds a Verification Data category: a government ID, a face scan, a facial geometry template, collected by a vendor called Persona acting as a processor rather than a controller. That processor line is a governance claim you currently have to take on trust by reading a policy page. The durable fix is a record a machine can check."
author: "Tom Cranstoun"
created: "2026-06-25"
modified: "2026-11-23"
category: "mx-content"
type: "blog-post"
tags: ["privacy", "biometrics", "provenance", "attestation", "governance"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/verification-data-and-the-processor-line.md
  servedAt: https://mx.allabout.network/blog/drafts/verification-data-and-the-processor-line.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  contextProvides:
    - "Reads Anthropic's new Verification Data privacy category and its use of Persona as a processor through the MX + REGINALD lens: the processor-not-controller relationship, the purpose limitation, and the retention are governance claims a reader has to trust on a policy page, and the durable fix is a machine-checkable record of who held what, on whose behalf, and for what."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/verification-data-and-the-processor-line.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/verification-data-and-the-processor-line.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Verification Data and the Processor Line

Anthropic updated its consumer privacy policy, and the change worth reading twice is a new category of data it calls Verification Data. The contents are blunt: an image of your government ID, the information printed on it, a photo or video of your face, and a facial geometry template. It applies to Claude Free, Pro, and Max. It doesn't touch the API. A vendor named Persona collects the documents and the selfies, and the company says only a flagged subset of users will ever see the prompt.

The detail I keep circling isn't the face scan itself but one line about who holds it. Persona processes the documents on Anthropic's behalf as a service provider, not as an independent controller. That sentence is doing an enormous amount of work, and it's exactly what MX has been arguing about for a while.

## What the processor line is actually claiming

> **Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

"Processor, not controller" isn't a description. It's a claim with legal weight. Under regimes like the GDPR, a controller decides why and how data is used and bears the accountability; a processor acts only on the controller's documented instructions. The distinction decides who answers to a regulator, what a vendor is allowed to do with what it holds, and how long it may keep it. When what's collected is a facial geometry template, the stakes climb again. That template is a biometric identifier, the sort of thing statutes like Illinois's Biometric Information Privacy Act treat as a category of its own, because you can't reissue your face the way you would reset a password.

So the policy is making several claims at once. Persona holds your ID and your face but doesn't own the decision. The data is used only to verify you, not to train anything or to enrich a profile. It's bounded in time. Each of those is a governance fact, and each one matters to you specifically.

This part should bother a careful reader. You verify every one of those claims the same way: by reading a policy page. A page that can be revised without anyone telling you, that links to a second vendor's policy you also have to read, and that no machine on your side ever checks. You hand over a face template against words on a policy page, and prose is the weakest carrier a promise can travel in.

## A claim a machine can check beats a claim you read

This is the whole reason MX exists, and it's why we pair it with REGINALD. MX makes a thing machine-readable: it carries metadata describing what it is, where it came from, who's accountable for it, and how it may be used, and it travels with the thing rather than living on a page someone has to be trusted to keep accurate. REGINALD makes it machine-trustworthy: a signed, tamper-evident attestation of who published a claim and when, verifiable by anyone with standard libraries, no trust in the registry required.

Apply that to a verification event. Done properly, "Persona is a processor acting on our behalf" isn't a sentence on a policy page. It's a record attached to the event:

- the controller named;
- the processor named;
- the purpose stated as a value a machine can read rather than infer;
- the retention window stated as a date instead of a paragraph;
- the accountable human identified, so a regulator walking the chain lands on a person in one step, not on a support inbox.

Signed, so it can't be quietly rewritten after the fact. That record is the difference between trust me and check for yourself.

We build exactly this inside our own repository, which is why the gap is so visible to me. Every artefact the MX-hub repository produces ships with a provenance record and a responsible-person block, precisely so an auditor can walk from a finding to the accountable human without anyone curating the answer for them. The Anthropic and Persona arrangement is the same problem at consumer scale, where the person being asked to trust the claim is the one with the least ability to check it.

## What MX does not claim

To be straight about scope, because the distinction is the entire point of the practice. MX doesn't make a face scan safe, nor a verification programme lawful. Attestation proves who made a claim and that it hasn't been tampered with since. It doesn't prove the claim is wise, and attesting an over-collection of biometric data leaves it just as large. Compliance stays a legal duty of the company, not something a metadata record grants.

What the record removes is the specific doubt you're currently asked to swallow: that the processor line, the purpose limitation, and the retention promise are current and unchanged since you read them. Without such a record, you resolve that doubt by trusting a page. With a machine-checkable record you resolve it by checking. The verification still happens; it just stops having to happen on faith.

The pattern is bigger than one company asking for one ID. Every service that collects sensitive data through a third party makes the same processor-not-controller claim, and almost all of them make it in prose. Anthropic is the example in front of us here because it's the platform many of us use to read policies like this one. The lesson travels. When the thing being collected is your face, the promise about who holds it and why should be something a machine can verify, not something you have to take on trust.
