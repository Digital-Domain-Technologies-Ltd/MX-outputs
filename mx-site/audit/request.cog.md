---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Request an Audit | Ask for an AX Audit of your site"
description: "Send your web address and a contact, and we run the AX Audit on your site with a report a person checks first. Request yours here."
author: "Tom Cranstoun"
created: "2026-10-23"
modified: "2026-11-30"
type: "tool"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/audit/request.cog.md
  servedAt: https://mx.allabout.network/audit/request.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "The request form for the AX Audit: a web address, a contact, a plan (ten pages free, or a sampled or reviewed scope), and an optional list of the pages to audit; the request goes to the audit intake, a person checks the report before it is released."
    - "What the audit reads (machine readability, GEO, SEO and AI tells on the pages it fetches), what it never does (log in, fill forms, change the site), and what happens to the requester's details (kept with the request, never in the audit run, removed with the request)."
  x-mx-twinOf: https://mx.allabout.network/audit/request.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/audit/request.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/audit/request.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Ask for an audit of <span class="accent">your site.</span>

**Give us your web address and a way to reach you. We run the AX (Agent Experience) Audit on our own engine, a person reads the report before it goes anywhere, and you hear from us when it is ready.**

The audit reads your pages the way a machine does: a search engine, a model crawler, an agent acting for a customer. It measures how AI agents experience your site: what each one can read, where it has to guess, and what to change. The AX audit is built on MX, the discipline and metadata that fixes what it finds. One run covers machine readability, GEO, SEO and AI tells, because they are measured from the same pages.

## What to tell us

<form class="audit-request-form" data-audit-request-form="" data-endpoint="https://reginald.allabout.network/v1/audit/requests" data-turnstile-sitekey="0x4AAAAAAFjY0_iCc9tmQQlm">
<label for="audit-request-url">Your web address</label>
<input id="audit-request-url" name="websiteUrl" type="url" inputmode="url" placeholder="https://www.example.com/" aria-describedby="audit-request-url-hint" required="">
<span id="audit-request-url-hint">Format: the full address, starting with https://, for example https://www.example.com/</span>

<label for="audit-request-email">Email we reply to</label>
<input id="audit-request-email" name="email" type="email" inputmode="email" required="">

<label for="audit-request-name">Your name</label>
<input id="audit-request-name" name="name" type="text" autocomplete="name">

<label for="audit-request-organisation">Organisation</label>
<input id="audit-request-organisation" name="organisation" type="text" autocomplete="organization">

<fieldset>
<legend>How much to audit</legend>
<label><input type="radio" name="plan" value="free" checked=""> Ten pages, free</label>
<label><input type="radio" name="plan" value="automated"> A sampled run across the site</label>
<label><input type="radio" name="plan" value="human"> A sampled run with expert review</label>
</fieldset>

<label for="audit-request-pages">Pages to sample (sampled runs only)</label>
<input id="audit-request-pages" name="pageCount" type="number" inputmode="numeric" min="1" max="100" placeholder="50" aria-describedby="audit-request-pages-hint">
<span id="audit-request-pages-hint">Format: a whole number from 1 to 100, for example 50</span>

<label for="audit-request-scope">Or list the exact pages, one per line (same site, up to 100)</label>
<textarea id="audit-request-scope" name="scopeUrls" rows="4"></textarea>

<label class="audit-request-honeypot" aria-hidden="true"><input name="website" type="text" tabindex="-1" autocomplete="off"></label>

<label><input type="checkbox" name="consent" value="yes" required=""> You may contact me about this request</label>

<div class="cf-turnstile" data-audit-request-turnstile=""></div>

<button type="submit">Request the audit</button>
</form>

<div class="tool-results" data-audit-request-results="" hidden="" aria-live="polite">

</div>

## What happens next

1. Your request waits in our queue. Nothing runs until our engine picks it up, so a mistaken address costs nothing.
2. The engine fetches your pages and measures them. It does not log in, fill in forms, run your scripts beyond what a browser would, or change anything on your site.
3. A person reads the report. If a finding looks wrong, it is checked against the page before the report leaves us.
4. You hear from us at the address you gave, with the report and a plain account of what it covers.

A free ten-page run usually comes back within a few working days. A sampled run across a larger site takes longer, and we tell you when we pick it up.

## What we keep

Your name and email, plus the company you give, stay with your request so we can reply. They are never passed into the audit run, which sees only the address and the pages to read, and they go when the request does. The report is kept for thirty days on the free plan unless you ask for it sooner, and for the length of the engagement otherwise.

The audit measures. It is not a certificate, and it does not make your site compliant with anything. It tells you what a machine can read on the day it ran and what to change.

## Prefer to talk first?

[Tell us about your site](https://mx.allabout.network/about/contact.html) and we will scope the run with you.

<script src="../js/audit-request.js"></script>
