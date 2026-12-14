---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Audit Examples | What a Machine Misreads, and the Fix"
description: "Four common page patterns a machine misreads, shown before and after the fix an AX Audit recommends: a product card, a contact form, a navigation menu and a loading state."
author: "Tom Cranstoun"
created: "2026-05-31"
modified: "2026-10-30"
type: "article"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/services/examples.cog.md
  servedAt: https://mx.allabout.network/services/examples.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  x-mx-tityraMentioned: true
  contextProvides:
    - "Worked before-and-after examples of the fixes an AX Audit recommends for four common patterns (product card, contact form, navigation menu, loading state), each built on existing standards: Schema.org, semantic HTML and ARIA. MX adds what those standards leave out: provenance, currency and intended use. Next step: the Free AX Audit of 10 pages at https://tityra.com."
  x-mx-twinOf: https://mx.allabout.network/services/examples.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/services/examples.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/services/examples.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Audit <span class="accent">Examples.</span>

<div class="section section section-deep" agent-visible="true">

<div class="section-inner blog-page" role="presentation">

**A page can look right in a browser and still leave a machine guessing. Here are four common patterns, each showing what a machine gets before the fix and the change an AX Audit recommends.**

Every fix here uses standards that already exist: semantic HTML, Schema.org and ARIA. Standards come first, and MX fills the gaps above them.

## E-commerce product card

### Before

``` html
<div class="product">
  <img src="headphones.jpg" alt="Illustration" />
  <div class="name">Pro Headphones</div>
  <div class="price">$299</div>
  <div class="rating">★★★★★ 4.8/5</div>
  <button class="buy">Buy Now</button>
</div>
```

**What a machine gets:**

- No structured data, so an agent guesses at the product name and price
- Alt text that describes nothing, for screen readers and agents alike
- No declared currency or availability
- A button with no accessible label

### After

``` html
<article itemscope itemtype="https://schema.org/Product">
  <img src="headphones.jpg" itemprop="image"
       alt="Professional over-ear headphones with active noise cancellation">

  <h2 itemprop="name">Pro Headphones</h2>

  <div itemprop="offers" itemscope itemtype="https://schema.org/Offer">
    <data itemprop="price" value="299.00">$299</data>
    <meta itemprop="priceCurrency" content="USD">
    <link itemprop="availability" href="https://schema.org/InStock">
  </div>

  <div itemprop="aggregateRating" itemscope itemtype="https://schema.org/AggregateRating">
    <span class="stars" aria-label="4.8 out of 5 stars">★★★★★</span>
    <data itemprop="ratingValue">4.8</data>/<data itemprop="bestRating">5</data>
  </div>

  <button type="button" aria-label="Add Pro Headphones to cart">
    Buy Now
  </button>
</article>
```

**What changed:**

- [Schema.org](https://schema.org) Product and Offer markup
- Descriptive alt text
- Explicit price, currency and availability
- A semantic article element
- An accessible button label and a rating a screen reader can announce

## Contact form

### Before

``` html
<form>
  <div>
    Name <span class="req">*</span>
    <input type="text" name="name">
  </div>
  <div>
    Email <span class="req">*</span>
    <input type="text" name="email">
  </div>
  <div>
    <input type="submit" value="Send">
  </div>
</form>
```

**What a machine gets:**

- Labels that are not tied to their fields
- Required fields marked only visually
- No place for an error to be announced
- Generic input types

### After

``` html
<form aria-label="Contact form">
  <div>
    <label for="name">Name <abbr title="required">*</abbr></label>
    <input type="text" id="name" name="name"
           required aria-required="true"
           aria-invalid="false"
           aria-describedby="name-error">
    <span id="name-error" role="alert" aria-live="polite"></span>
  </div>

  <div>
    <label for="email">Email <abbr title="required">*</abbr></label>
    <input type="email" id="email" name="email"
           required aria-required="true"
           aria-invalid="false"
           aria-describedby="email-error"
           autocomplete="email">
    <span id="email-error" role="alert" aria-live="polite"></span>
  </div>

  <div>
    <button type="submit">Send Message</button>
  </div>
</form>
```

**What changed:**

- Each label tied to its field (for and id)
- Required fields declared in the markup
- Error containers that announce through ARIA live regions
- A semantic email input type, with an autocomplete hint
- The form's purpose declared

## Navigation menu

### Before

``` html
<div class="nav">
  <a href="/" class="current">Home</a>
  <a href="/products">Products</a>
  <a href="/about">About</a>
</div>
```

### After

``` html
<nav aria-label="Main navigation">
  <ul>
    <li><a href="/" aria-current="page">Home</a></li>
    <li><a href="/products">Products</a></li>
    <li><a href="/about">About Us</a></li>
  </ul>
</nav>
```

**What changed:**

- A semantic nav element with a labelled purpose
- A list structure that screen readers can step through
- The current page marked in the markup, not only by a CSS class

## Loading state

### Before

``` html
<div class="spinner"></div>
```

### After

``` html
<div role="status" aria-live="polite" aria-busy="true">
  <div class="spinner" aria-hidden="true"></div>
  <span class="sr-only">Loading content, please wait...</span>
</div>
```

**What changed:**

- The role declares that this is status information
- aria-live announces the change to screen readers
- aria-busy marks the state as temporary
- Screen reader text says what is happening, and the visual spinner is hidden from assistive technology

<div class="section" aria-label="Before and after comparison">

## Before and after at a glance

| Example | Before | After |
|----|----|----|
| Product card | Unlabelled div, no structured data, no currency | Schema.org Product and Offer with explicit price, currency and availability |
| Contact form | No label association, generic input types, no error handling | Explicit labels, semantic input types, ARIA live error regions, autocomplete hints |
| Navigation menu | Div of links, CSS-class current indicator | nav element, list structure, aria-current on the active page |
| Loading state | Silent spinner div | role="status", aria-live, aria-busy, screen reader message |

Fixes across the four example patterns {.before-after}

</div>

## The common pattern

Each fix does three things: it adds structured data where it applies, it uses semantic and accessible HTML, and it declares state, requirements and purpose in the markup. The same page then serves people, screen readers and agents.

These fixes are standards work, and an AX Audit checks them first. MX adds what the standards leave out: metadata that travels with your content and tells any machine where it came from, when it was last checked, and how it may be used.

Further reading: [Common mistakes to avoid](/learn/common-mistakes.html), [The benefits](/learn/benefits.html), and [implementation help from an accredited operator](/training/accredited-operator.html).

## Related

<div class="cross-links-grid">

[AX Audit](https://tityra.com) [All services](/services/) [How we work](/about/how-we-work.html) [What is MX?](/learn/what-is-mx.html)

</div>

</div>

</div>

<div class="section section section-cta" aria-label="Get started">

<div class="section-inner" role="presentation">

Find the same gaps on your own site. The Free AX Audit reads your first 10 pages and shows what an agent can and can't find, read and act on on each.

<a href="https://tityra.com" class="btn btn-free">Check 10 pages free</a>

</div>

</div>
