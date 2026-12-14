---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Explicit Over Implicit"
description: "Machines don't do subtle. Learn how to declare state, intent, and meaning explicitly instead of relying on visual cues and human inference."
author: "Tom Cranstoun"
created: "2026-05-31"
modified: "2026-10-31"
type: "article"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/learn/explicit-over-implicit.cog.md
  servedAt: https://mx.allabout.network/learn/explicit-over-implicit.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  x-mx-tityraMentioned: true
  contextProvides:
    - "Machines don't do subtle. Learn how to declare state, intent, and meaning explicitly instead of relying on visual cues and human inference."
  x-mx-twinOf: https://mx.allabout.network/learn/explicit-over-implicit.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/learn/explicit-over-implicit.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/learn/explicit-over-implicit.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Explicit Over <span class="accent">Implicit.</span>

<div class="section section section-deep" agent-visible="true">

<div class="section-inner blog-page" role="presentation">

**Humans excel at inference. Machines do not.**

A greyed-out button signals "unavailable" to humans. An AI agent sees a fully clickable button unless you explicitly mark it `disabled`.

A red asterisk next to a form field means "required" to humans. An agent sees decoration unless you add the `required` attribute.

**MX principle: If something matters, declare it explicitly in markup.**

## State Must Be Declared

### Disabled Elements

``` html

<button class="btn-disabled" style="opacity: 0.5">Submit</button>

<button disabled aria-disabled="true">Submit</button>
```

### Loading States

``` html

<div class="spinner"></div>

<div role="status" aria-busy="true" aria-live="polite">
  <span aria-hidden="true" class="spinner"></span>
  <span class="sr-only">Loading, please wait</span>
</div>
```

### Current Page/Selection

``` html

<a href="/" class="active">Home</a>

<a href="/" aria-current="page">Home</a>
```

## Required vs Optional

### Form Fields

``` html

<label>Email <span class="red">*</span></label>
<input type="email" name="email">

<label for="email">Email <abbr title="required">*</abbr></label>
<input type="email" id="email" required aria-required="true">
```

### Optional Fields

``` html
<label for="phone">Phone <span class="optional">(optional)</span></label>
<input type="tel" id="phone" aria-required="false">
```

## Navigation Structure

### Clear Hierarchy

``` html

<div class="menu">
  <a href="/">Home</a>
  <a href="/about">About</a>
</div>

<nav aria-label="Main navigation">
  <ul>
    <li><a href="/" aria-current="page">Home</a></li>
    <li><a href="/about">About</a></li>
  </ul>
</nav>
```

## Error States

### Validation Feedback

``` html

<input type="email" class="error">
<span class="error-text">Invalid email</span>

<input type="email" aria-invalid="true" aria-describedby="email-error">
<span id="email-error" role="alert">Please enter a valid email address</span>
```

## Why This Matters for AI Agents

Understanding the five agent categories and their limitations

AI agents fall into five categories, each with different capabilities. Server-side agents like ChatGPT and Claude fetch raw HTML without executing JavaScript or rendering CSS. They see the DOM as plain text. Browser automation agents like Perplexity use headless Chrome but still rely on semantic attributes to determine state. Local agents running on device have limited context windows and need every byte to count.

When state is encoded visually, through colour, opacity, position, or animation, it is invisible to every agent that does not render the page. A greyed-out button looks disabled to a human eye. To an AI agent parsing served HTML, it is an active, clickable button unless the `disabled` attribute is present.

This is not a hypothetical risk. Agents that encounter ambiguous state make one of two choices: they guess (and are sometimes wrong, triggering unintended actions) or they skip the element entirely (and the user loses functionality). Neither outcome is acceptable for enterprise digital platforms.

The solution is always the same: declare state, intent, and meaning in the markup itself. Use the attributes that HTML and ARIA provide. They exist precisely for this purpose: making meaning machine-readable without relying on visual presentation.

Every pattern here follows the same principle: if you removed all CSS from the page, could a machine still understand what each element does? If the answer is yes, your markup is explicit. If the answer is no, you have an implicit dependency that will break for at least one agent type.

## The Pattern

**Ask:** "If I removed all CSS, would the state, intent, and meaning still be clear?"

If no, make it explicit through:

- Semantic HTML elements (`<nav>`, `<main>`, `<button>` rather than styled `<div>` elements)
- ARIA attributes (`aria-current`, `aria-invalid`, `aria-busy`, `aria-disabled`)
- Native HTML attributes (`required`, `disabled`, `hidden`)
- Proper form labels with `for`/`id` association
- Clear text descriptions visible to all consumers

**Humans infer from visual design. Machines cannot. Declare explicitly.**

→ [Implementation Examples](https://mx.allabout.network/services/examples.html) → [Get AX (Agent Experience) Audit](https://tityra.com)

## Related

<div class="cross-links-grid">

[What is MX?](https://mx.allabout.network/learn/what-is-mx.html) [Why MX Matters](https://mx.allabout.network/learn/why-mx-matters.html) [Key Principles](https://mx.allabout.network/learn/key-principles.html) [Benefits of MX](https://mx.allabout.network/learn/benefits.html) [Explicit Over Implicit](https://mx.allabout.network/learn/explicit-over-implicit.html) [Common Mistakes](https://mx.allabout.network/learn/common-mistakes.html) [Accessibility & AI](https://mx.allabout.network/learn/accessibility-ai-convergence.html)

</div>

</div>

</div>

<div class="section section section-cta" aria-label="Get in touch">

<div class="section-inner" role="presentation">

Want to learn more about Machine Experience? [Explore our books](https://mx.allabout.network/books/), [learn the fundamentals](https://mx.allabout.network/learn/), or [get in touch](https://mx.allabout.network/about/contact.html).

</div>

</div>
