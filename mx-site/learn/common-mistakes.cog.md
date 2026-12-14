---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Common MX Mistakes | Anti-Patterns to Avoid"
description: "Learn the most common Machine Experience mistakes and anti-patterns. Avoid these pitfalls when implementing MX methodology."
author: "Tom Cranstoun"
created: "2026-05-31"
modified: "2026-11-02"
type: "article"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/learn/common-mistakes.cog.md
  servedAt: https://mx.allabout.network/learn/common-mistakes.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  x-mx-tityraMentioned: true
  contextProvides:
    - "Learn the most common Machine Experience mistakes and anti-patterns. Avoid these pitfalls when implementing MX methodology."
  x-mx-twinOf: https://mx.allabout.network/learn/common-mistakes.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/learn/common-mistakes.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/learn/common-mistakes.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Common <span class="accent">Mistakes.</span>

<div class="section section section-deep" agent-visible="true">

<div class="section-inner blog-page" role="presentation">

**Even well-intentioned implementations can fail if you don't know the pitfalls.**

Here are the most common mistakes we see when organisations adopt Machine Experience.

## 1. Adding Structure Without Validation

### Schema.org Validation Gaps

**Mistake:** Implementing [Schema.org](https://schema.org) markup but never validating it.

**Why it fails:** Syntax errors, wrong types, or missing required properties make structured data useless. Agents ignore invalid markup. **Fix:** Validate every page with:

- Google Rich Results Test
- [Schema.org](https://schema.org) Validator
- Browser extensions

**Test with actual agents** - Ask ChatGPT questions about your page.

## 2. Hidden Structured Data

**Mistake:** Marking up content that isn't visible to users.

**Example:**

``` html

<div itemscope itemtype="https://schema.org/Product">
  <meta itemprop="price" content="99.99">
</div>
```

**Why it fails:** Search engines and agents penalize hidden content. It's considered deceptive. **Fix:** Only markup content that's visible to users. If humans can't see it, don't mark it up.

## 3. Using Generic Schema Types

**Mistake:** Using `Thing` or `CreativeWork` when specific types exist.

**Example:**

``` json
{
  "@type": "Thing",  // Too generic
  "name": "Widget"
}
```

**Why it fails:** Agents can't take specific actions on generic types. `Thing` tells them nothing useful. **Fix:** Use the most specific type available:

- `Product` not `Thing`
- `Article` not `CreativeWork`
- `LocalBusiness` not `Organization`

## 4. Stale Data

**Mistake:** Structured data that's out of sync with page content.

**Examples:**

- Prices that changed
- Products marked InStock but sold out
- Old phone numbers or addresses
- Outdated business hours

**Why it fails:** Agents confidently share wrong information. Users lose trust. **Fix:** Update structured data whenever content changes. Automate from database where possible.

## 5. Performative Accessibility

**Mistake:** Adding ARIA attributes without understanding them.

**Example:**

``` html

<button disabled aria-disabled="false">Submit</button>
```

**Why it fails:** Conflicting signals confuse assistive tech and agents. **Fix:** Use ARIA correctly or don't use it. Native HTML is often better:

- `<button disabled>` beats `<div role="button" aria-disabled="true">`
- `<nav>` beats `<div role="navigation">`

## 6. Over-Reliance on Visual Cues

**Mistake:** Assuming colour, position, or icons communicate meaning.

**Example:**

``` html

<input type="text" class="required-field" style="border: red">
```

**Why it fails:** Agents don't see visual styling. They need explicit markup. **Fix:** Declare in markup:

``` html
<input type="text" required aria-required="true">
```

## 7. Broken Heading Hierarchy

**Mistake:** Skipping heading levels or using headings for styling.

**Example:**

``` html
<h1>Page Title</h1>
<h4>Section</h4>
<h2>Subsection</h2>
```

**Why it fails:** Agents use heading hierarchy to understand content structure. Broken hierarchy breaks understanding. **Fix:** Maintain proper order: h1 → h2 → h3 → h4 → h5 → h6. Never skip levels.

## 8. Ambiguous Link Text

**Mistake:** Links that don't describe their destination.

**Example:**

``` html
<a href="/products">Click here</a>
<a href="/about">Learn more</a>
<a href="/contact">Read more</a>
```

**Why it fails:** Screen reader users and agents can't distinguish between links without context. **Fix:** Make links self-descriptive.

``` html
<a href="/products">Browse our product catalog</a>
<a href="/about">Learn about our company</a>
<a href="/contact">Contact our support team</a>
```

## 9. Form Inputs Without Labels

**Mistake:** Placeholder text instead of labels, or no labels at all.

**Example:**

``` html

<input type="email" placeholder="Enter email">
```

**Why it fails:** Agents filling forms don't know which field is which. **Fix:** Always use explicit labels.

``` html
<label for="email">Email Address</label>
<input type="email" id="email" placeholder="name@example.com">
```

## 10. Testing Only With Humans

**Mistake:** Assuming if it works for humans, it works for agents.

**Why it fails:** Humans compensate for poor design. Agents don't. **Fix:** Test with actual agents:

- Ask ChatGPT questions about your site
- Try voice assistants (Siri, Alexa, Google)
- Use AI shopping agents if applicable
- Run automated accessibility tools

## 11. An Offer Without Its Product's Name

**Mistake:** Putting the price on an `Offer` node whose `name` lives one level up, on the `Product`, and nowhere on the offer itself.

**Example:**

``` json
{
  "@type": "ItemList",
  "itemListElement": [
    {
      "@type": "Product",
      "name": "MX: The Handbook",
      "offers": [
        { "@type": "Offer", "price": "25.00" },
        { "@type": "Offer", "price": "35.00" }
      ]
    }
  ]
}
```

**Why it fails:** A machine that flattens the graph into a list of nodes reads an offer with a price and no subject. The nearest name it can find is the page title, so it asks "how much does MX Books | Machine Experience by Tom Cranstoun | CogNovaMX cost?" and attaches every price on the page to that one question. We found this in our own audit tooling: the question was ours, but the page gave it nothing better to use. **Fix:** Name what each price is for on the node holding it, or keep the `Offer` nested under its named `Product` and never emit a bare offer at the top level. Where one product has several prices (PDF, paperback, bundle), say which is which on each offer (`name` or `description`), so a reader can answer "how much is the print edition?" and not only "how much is the book?".

## 12. Prices Written as HTML Entities

**Mistake:** Writing a currency symbol as a named entity in the page body: `&pound;99`, `&euro;120`.

**Example:**

``` html

<p>PDF &pound;99, print &pound;120</p>

<p>PDF £99, print £120</p>
```

**Why it fails:** Browsers decode entities; many machine readers do not. A crawler that extracts visible text, a search index built from a fetch, or a model handed the raw body sees the string `&pound;99`, which matches neither the price as a person writes it nor the number in your structured data. The page says the price and the machine cannot find it. **Fix:** Write the character (`£`, `€`) in UTF-8, which every page already declares. Keep entities for the five characters HTML needs them for (`&amp;`, `&lt;`, `&gt;`, `&quot;`, `&#39;`) and nothing else. The same holds for dashes and ellipses: `&ndash;` and `&hellip;` are the typographic form of the same problem.

## The Recovery Checklist

View the full recovery checklist

If you've made these mistakes, here's how to fix them:

✓ **Validate all [Schema.org](https://schema.org) markup** (Google Rich Results Test) ✓ **Run accessibility audit** (axe DevTools, WAVE) ✓ **Check heading hierarchy** on every page ✓ **Verify form labels** are explicit and connected ✓ **Test with agents** - ask questions, try tasks ✓ **Review alt text** on all images ✓ **Check for visual-only cues** (colour, position, icons) ✓ **Validate required fields** are marked in markup ✓ **Review link text** for clarity ✓ **Keep structured data current** ✓ **Name what each price is for** on the node that carries it ✓ **Write currency symbols as characters**, not entities

**Start with your highest-traffic pages and most important user journeys.**

→ [See Success Patterns](https://mx.allabout.network/services/examples.html) → [Understand the Benefits](https://mx.allabout.network/learn/benefits.html) → [Get Professional Audit](https://tityra.com)

## Related

<div class="cross-links-grid">

[What is MX?](https://mx.allabout.network/learn/what-is-mx.html) [Why MX Matters](https://mx.allabout.network/learn/why-mx-matters.html) [Key Principles](https://mx.allabout.network/learn/key-principles.html) [Benefits of MX](https://mx.allabout.network/learn/benefits.html) [Explicit Over Implicit](https://mx.allabout.network/learn/explicit-over-implicit.html) [Common Mistakes](https://mx.allabout.network/learn/common-mistakes.html) [Accessibility & AI](https://mx.allabout.network/learn/accessibility-ai-convergence.html)

</div>

</div>

</div>
