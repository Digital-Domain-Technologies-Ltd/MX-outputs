---
"@context": https://mx.allabout.network/canon/context.json
title: "Common MX Mistakes - Anti-Patterns to Avoid"
description: "Learn the most common Machine Experience mistakes and anti-patterns. Avoid these pitfalls when implementing MX methodology."
author: "Tom Cranstoun"
created: "2026-06-13"
modified: "2026-11-10"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/foundations/common-mistakes.md
  servedAt: https://mx.allabout.network/blog/drafts/foundations/common-mistakes.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "draft"
  contextProvides:
    - "Blog post draft: Common MX Mistakes - Anti-Patterns to Avoid"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/foundations/common-mistakes.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/foundations/common-mistakes.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Common MX Mistakes - Anti-Patterns to Avoid

          1 February 2026
          ·
          4 min read

Even well-intentioned implementations can fail if you don't know the pitfalls.

Here are the most common mistakes we see when organizations adopt Machine Experience.

## 1. Adding Structure Without Validation

Mistake: Implementing Schema.org markup but never validating it.

Why it fails: Syntax errors, wrong types, or missing required properties make structured data useless. Agents ignore invalid markup.

Fix: Validate every page with:

- Google Rich Results Test
- Schema.org Validator
- Browser extensions

Test with actual agents - Ask ChatGPT questions about your page.

## 2. Hidden Structured Data

Mistake: Marking up content that isn't visible to users.

Example:

&lt;!-- BAD: Price not shown on page --&gt;
&lt;div itemscope itemtype=&quot;https://schema.org/Product&quot;&gt;
  &lt;meta itemprop=&quot;price&quot; content=&quot;99.99&quot;&gt;
&lt;/div&gt;

Why it fails: Search engines and agents penalize hidden content. It's considered deceptive.

Fix: Only markup content that's visible to users. If humans can't see it, don't mark it up.

## 3. Using Generic Schema Types

Mistake: Using Thing or CreativeWork when specific types exist.

Example:

{
  &quot;@type&quot;: &quot;Thing&quot;,  // Too generic
  &quot;name&quot;: &quot;Widget&quot;
}

Why it fails: Agents can't take specific actions on generic types. Thing tells them nothing useful.

Fix: Use the most specific type available:

- Product not Thing
- Article not CreativeWork
- LocalBusiness not Organization

## 4. Stale Data

Mistake: Structured data that's out of sync with page content.

Examples:

- Prices that changed
- Products marked InStock but sold out
- Old phone numbers or addresses
- Outdated business hours

Why it fails: Agents confidently share wrong information. Users lose trust.

Fix: Update structured data whenever content changes. Automate from database where possible.

## 5. Performative Accessibility

Mistake: Adding ARIA attributes without understanding them.

Example:

&lt;!-- BAD: Contradictory attributes --&gt;
&lt;button disabled aria-disabled=&quot;false&quot;&gt;Submit&lt;/button&gt;

Why it fails: Conflicting signals confuse assistive tech and agents.

Fix: Use ARIA correctly or don't use it. Native HTML is often better:

- &lt;button disabled&gt; beats &lt;div role=&quot;button&quot; aria-disabled=&quot;true&quot;&gt;
- &lt;nav&gt; beats &lt;div role=&quot;navigation&quot;&gt;

## 6. Over-Reliance on Visual Cues

Mistake: Assuming color, position, or icons communicate meaning.

Example:

&lt;!-- BAD: Only visual indication --&gt;
&lt;input type=&quot;text&quot; class=&quot;required-field&quot; style=&quot;border: red&quot;&gt;

Why it fails: Agents don't see visual styling. They need explicit markup.

Fix: Declare in markup:

&lt;input type=&quot;text&quot; required aria-required=&quot;true&quot;&gt;

## 7. Broken Heading Hierarchy

Mistake: Skipping heading levels or using headings for styling.

Example:

&lt;h1&gt;Page Title&lt;/h1&gt;
&lt;h4&gt;Section&lt;/h4&gt;  &lt;!-- Skipped h2 and h3 --&gt;
&lt;h2&gt;Subsection&lt;/h2&gt;  &lt;!-- Out of order --&gt;

Why it fails: Agents use heading hierarchy to understand content structure. Broken hierarchy breaks understanding.

Fix: Maintain proper order: h1 → h2 → h3 → h4 → h5 → h6. Never skip levels.

## 8. Ambiguous Link Text

Mistake: Links that don't describe their destination.

Example:

&lt;a href=&quot;/products&quot;&gt;Click here&lt;/a&gt;
&lt;a href=&quot;/about&quot;&gt;Learn more&lt;/a&gt;
&lt;a href=&quot;/contact&quot;&gt;Read more&lt;/a&gt;

Why it fails: Screen reader users and agents can't distinguish between links without context.

Fix: Make links self-descriptive:

&lt;a href=&quot;/products&quot;&gt;Browse our product catalog&lt;/a&gt;
&lt;a href=&quot;/about&quot;&gt;Learn about our company&lt;/a&gt;
&lt;a href=&quot;/contact&quot;&gt;Contact our support team&lt;/a&gt;

## 9. Form Inputs Without Labels

Mistake: Placeholder text instead of labels, or no labels at all.

Example:

&lt;!-- BAD: No label --&gt;
&lt;input type=&quot;email&quot; placeholder=&quot;Enter email&quot;&gt;

Why it fails: Agents filling forms don't know which field is which.

Fix: Always use explicit labels:

&lt;label for=&quot;email&quot;&gt;Email Address&lt;/label&gt;
&lt;input type=&quot;email&quot; id=&quot;email&quot; placeholder=&quot;name@example.com&quot;&gt;

## 10. Testing Only With Humans

Mistake: Assuming if it works for humans, it works for agents.

Why it fails: Humans compensate for poor design. Agents don't.

Fix: Test with actual agents:

- Ask ChatGPT questions about your site
- Try voice assistants (Siri, Alexa, Google)
- Use AI shopping agents if applicable
- Run automated accessibility tools

## 11. An Offer Without Its Product's Name

Mistake: Putting the price on an `Offer` node whose `name` lives one level up, on the `Product`, and nowhere on the offer itself.

Why it fails: A machine that flattens the graph into a list of nodes reads an offer with a price and no subject. The nearest name it finds is the page title, so it asks "how much does MX Books | Machine Experience by Tom Cranstoun | CogNovaMX cost?" and attaches every price on the page to that one question. We found this in our own audit tooling: the question was ours, but the page gave it nothing better to use.

Fix: Name what each price is for on the node holding it, or keep the `Offer` nested under its named `Product` and never emit a bare offer at the top level. Where one product has several prices (PDF, paperback, bundle), say which is which on each offer, so a reader can answer "how much is the print edition?" and not only "how much is the book?".

## 12. Prices Written as HTML Entities

Mistake: Writing a currency symbol as a named entity in the page body: `&pound;99`, `&euro;120`.

Why it fails: Browsers decode entities; many machine readers do not. A crawler that extracts visible text, a search index built from a fetch, or a model handed the raw body sees the string `&pound;99`, which matches neither the price as a person writes it nor the number in your structured data. The page says the price and the machine cannot find it.

Fix: Write the character (`£`, `€`) in UTF-8, which every page already declares. Keep entities for the five characters HTML needs them for and nothing else. The same holds for dashes and ellipses: `&ndash;` and `&hellip;` are the typographic form of the same problem.

## The Recovery Checklist

If you've made these mistakes, here's how to fix them:

✓ Validate all Schema.org markup (Google Rich Results Test)
✓ Run accessibility audit (axe DevTools, WAVE)
✓ Check heading hierarchy on every page
✓ Verify form labels are explicit and connected
✓ Test with agents - ask questions, try tasks
✓ Review alt text on all images
✓ Check for visual-only cues (color, position, icons)
✓ Validate required fields are marked in markup
✓ Review link text for clarity
✓ Keep structured data current

Start with your highest-traffic pages and most important user journeys.

→ See Success Patterns
→ Understand the Benefits
→ Get Professional Audit
