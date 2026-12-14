---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Contact Us | Start free on Tityra, or talk to us"
description: "Three ways to start with CogNovaMX: check 10 pages free on Tityra, talk to us about an expert-reviewed audit, training or a white-label partnership, or email info@cognovamx.com."
author: "Tom Cranstoun"
created: "2026-01-15"
modified: "2026-11-30"
type: "article"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/about/contact.cog.md
  servedAt: https://mx.allabout.network/about/contact.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  x-mx-tityraMentioned: true
  contextProvides:
    - "Three routes to CogNovaMX: start free on Tityra (https://tityra.com), the automated AX Audit with the first 10 pages free; use the enquiry form for an expert-reviewed audit, training or a white-label partnership; or email info@cognovamx.com."
  x-mx-twinOf: https://mx.allabout.network/about/contact.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/about/contact.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/about/contact.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Get in <span class="accent">Touch.</span>

<div class="section section section-deep" agent-visible="true">

<div class="section-inner blog-page" role="presentation">

**Start free on Tityra, talk to us, or email. Pick the route that fits where you are.**

<div class="proposition-grid">

<a href="https://tityra.com" class="proposition-card"></a>

### Start free on Tityra

Tityra is our automated AX Audit. Your first 10 pages are free. No call needed.

<a href="#contact-form" class="proposition-card"></a>

### Talk to us

About an expert-reviewed or quarterly audit, training for your team, or a white-label partnership for your agency. Use the form below.

<a href="mailto:info@cognovamx.com" class="proposition-card"></a>

### Email us

Write to <info@cognovamx.com> with your web address and what you want to achieve. Add your timescale if you have one.

</div>

<a href="https://tityra.com" class="btn btn-free">Check 10 pages free</a>

## Send an enquiry

Tell us about your goals and your site.

<form id="contact-form" class="mx-lead-form contact-form" data-mx-lead-form="general-enquiry" action="https://mx.allabout.network/api/v1/lead/general-enquiry" method="POST" novalidate>
  <div class="form-group">
    <label for="contact-name">Name <span class="required" aria-hidden="true">*</span></label>
    <input type="text" id="contact-name" name="name" required autocomplete="name" placeholder="Your full name" maxlength="120">
  </div>
  <div class="form-group">
    <label for="contact-email">Email <span class="required" aria-hidden="true">*</span></label>
    <input type="email" id="contact-email" name="email" required autocomplete="email" placeholder="you@example.com" aria-describedby="contact-email-hint">
    <small id="contact-email-hint">Format: name@example.com</small>
  </div>
  <div class="form-group">
    <label for="contact-phone">Phone <span class="optional">(optional)</span></label>
    <input type="tel" id="contact-phone" name="phone" autocomplete="tel" placeholder="+44 7700 900000" aria-describedby="contact-phone-hint">
    <small id="contact-phone-hint">Format: country code first, for example +44 7700 900000</small>
  </div>
  <div class="form-group">
    <label for="contact-company">Company <span class="required" aria-hidden="true">*</span></label>
    <input type="text" id="contact-company" name="company" required autocomplete="organization" placeholder="Company name" maxlength="160">
  </div>
  <div class="form-group">
    <label for="contact-website">Website <span class="optional">(optional)</span></label>
    <input type="url" id="contact-website" name="website" autocomplete="off" placeholder="https://yoursite.com" aria-describedby="contact-website-hint">
    <small id="contact-website-hint">Format: the full address, starting with https://</small>
  </div>
  <div class="form-group">
    <label for="contact-service">How can we help? <span class="required" aria-hidden="true">*</span></label>
    <select id="contact-service" name="service" required autocomplete="off">
      <option value="">Select a service</option>
      <option value="mx-printworks">MX Printworks: print and publish with attested provenance</option>
      <option value="mx-audit">AX Audit Suite: site and content estate audit</option>
      <option value="pdf-eaa">PDF accessibility remediation (EAA Directive 2019/882)</option>
      <option value="reginald">REGINALD Publisher Listing and attestation</option>
      <option value="certification">Agency or Accredited Operator accreditation</option>
      <option value="training">Team training or strategic advisory</option>
      <option value="other">Other / general enquiry</option>
    </select>
  </div>
  <div class="form-group">
    <label for="contact-message">Tell us about your needs <span class="required" aria-hidden="true">*</span></label>
    <textarea id="contact-message" name="message" required rows="6" autocomplete="off" placeholder="What are your goals? What challenges are you facing? What is your timeline?" maxlength="4000"></textarea>
  </div>
  <div class="form-group">
    <label for="contact-budget">Budget indication <span class="optional">(optional, everything is negotiable)</span></label>
    <select id="contact-budget" name="budget" autocomplete="off">
      <option value="">Prefer not to say</option>
      <option value="exploring">Exploring options</option>
      <option value="allocated">Have budget allocated</option>
      <option value="business-case">Need help building business case</option>
    </select>
  </div>
  <div class="form-actions">
    <button type="submit" class="btn-submit btn-primary">Send Enquiry</button>
  </div>
  <p class="form-status" data-mx-lead-status="general-enquiry" data-state="idle" role="status" aria-live="polite"></p>
  <p class="form-note">Your submission is sent securely to our team at <a href="mailto:info@cognovamx.com">info@cognovamx.com</a>. We do not pass it to third parties. A copy is emailed back to you for your records.</p>
</form>

**Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

## What happens next

1. **We read your enquiry.** We look at your website and documents to understand where you stand.
2. **We reply in person.** You get a response written for your situation, not a template.
3. **We talk.** A short call to understand your goals, your constraints, and whether we are the right fit.
4. **We propose.** A written proposal setting out the scope, the deliverables and the price.

Nothing is committed until you are ready.

## Questions

### Can we start small?

Yes. Run the Free AX Audit on Tityra first, or book a single workshop for your team. Either gives you a view of the gaps before you commit to more.

### Do you work with companies outside the UK?

Yes. We work with teams in other countries and time zones.

### What if we are not sure MX is right for us?

The first call settles that. We will tell you plainly whether MX fits your situation.

### Do you do the implementation?

We are not an agency. Accredited operators and partner agencies implement MX for clients, and we train and accredit them. For a larger estate, we will help you scope the work.

### Do you sign NDAs?

Yes. We are happy to work under a confidentiality agreement.

## Not ready to get in touch?

- [What is Machine Experience?](/learn/what-is-mx.html)
- [Why use MX](/learn/why-use-mx.html)
- [Everything we offer](/services/)
- [The AX Audit](https://tityra.com)
- [The free book](/books/introduction.html)

*CogNovaMX is the trading name of Digital Domain Technologies Ltd.*

## Related

<div class="cross-links-grid">

[About](/about/) [How we work](/about/how-we-work.html) [Services](/services/)

</div>

</div>

</div>
