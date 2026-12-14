---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "What Is Machine Experience?"
description: "Machine Experience (MX) gives any machine the explicit context it needs, no guessing, no inference. Learn why this new discipline matters for business."
author: "Tom Cranstoun"
created: "2026-04-02"
modified: "2026-11-10"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/what-is-machine-experience.cog.md
  servedAt: https://mx.allabout.network/blog/what-is-machine-experience.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "Machine Experience (MX) gives any machine the explicit context it needs, no guessing, no inference. Learn why this new discipline matters for business."
  x-mx-twinOf: https://mx.allabout.network/blog/what-is-machine-experience.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/what-is-machine-experience.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/what-is-machine-experience.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# What Is Machine Experience?

Machine Experience (MX) is the practice of transferring complete context about your website to AI machines so they don't have to guess, infer, or hallucinate what your content means.

It's not about making your site look good. It's about making your site understood.

## Why Context Transfer Matters

When a human visits your website, they see visual cues: colors, layouts, buttons, hover states, error messages. They can read between the lines. They tolerate ambiguity. They persist when things break.

AI agents visiting your website see none of that. They parse HTML structure. They read metadata. They look for explicit signals about what's important, what's clickable, what's out of stock, what requires authentication.

If your HTML doesn't explicitly say "this button completes the purchase" or "this field is required" or "this product is unavailable," the agent has two choices: guess what it means, or fail silently and move on.

Both outcomes cost you conversions you'll never see in your analytics.

## The Business Problem

Right now, companies optimise websites for three audiences:

1. UX (User Experience), make it intuitive for humans
2. SEO (Search Engine Optimisation), make it discoverable by Google
3. Accessibility, make it usable for people with disabilities

But there's a fourth visitor type that most businesses are completely blind to: **AI agents acting on behalf of humans**.

These agents are already visiting your site. ChatGPT, Microsoft Copilot, Google's shopping agents, Amazon's Alexa+ system, Perplexity, Claude, they're all trying to help users find products, compare prices, book services, and complete purchases.

We call them the **invisible users**, and they're invisible for two distinct reasons. First, they're invisible to you: they blend into your analytics, arrive once, assess your site's structure, and either succeed or disappear without trace. Second, your interface is invisible to them: they cannot see animations, colour coding, toast notifications, loading spinners, or any of the visual signals your site uses to communicate. They parse HTML structure. They read metadata. Visual design means nothing to them.

Most of these agent visits are invisible to your analytics. They don't show up in Google Analytics. They don't trigger conversion tracking. When they fail to complete a purchase, you never know they tried.

January 2026 data from Adobe shows AI referrals up 700% in retail and 500% in travel compared to the previous year. Conversion rates for AI-referred users lead traditional web traffic by 30%. The agent economy isn't coming, it's here.

## What Machine Experience Actually Means

MX is the discipline of adding metadata, semantic structure, and explicit state information to your website so AI agents receive the same complete context that human visitors get from visual design.

It means:

- Semantic HTML that clearly identifies what each element does (`<button>`, `<nav>`, `<main>`, `<article>`)
- Structured data that machines can parse without ambiguity ([Schema.org](https://schema.org), JSON-LD)
- Explicit state attributes that declare when fields are required, invalid, disabled, or loading (`aria-invalid`, `aria-required`, `data-state`)
- Machine-readable instructions for AI agents discovering your site (llms.txt files)
- Validation feedback that agents can read and act upon (error messages marked with `role="alert"`)

MX isn't SEO. It isn't accessibility. It isn't performance optimisation. But implementing MX patterns improves all three as beneficial side effects.

## The Transfer, Not Transformation

MX doesn't ask you to rebuild your website from scratch. It asks you to transfer the context that already exists in your visual design into your HTML structure.

If a button is disabled in your UI, make that explicit in the HTML (`disabled` attribute or `aria-disabled="true"`).

If a product is out of stock, don't just gray out the buy button, add structured data declaring inventory status (`"availability": "OutOfStock"`).

If a field is required, don't just add a red asterisk, use the `required` attribute or `aria-required="true"`.

If your checkout flow has three steps, don't just number them visually, use `aria-current="step"` to tell agents where they are in the process.

The information is already in your design. MX is about making it machine-readable.

The portability principle that follows from this: **MX is the DNA a file carries when it leaves any pool**. Once the context is in the HTML rather than the design, the file is interpretable in isolation, in a training corpus, a RAG retrieval, a knowledge base extracted from your site, an agent's context window. The originating system's structure no longer has to be reachable for the file to be understood. A memory-pool architecture (an LLM-wiki, an Obsidian vault, a vector store) and MX are orthogonal layers, both useful, neither a substitute for the other.

## Why This Matters Now

The timeline for agent-mediated commerce has compressed dramatically. What industry analysts predicted would take 24 months happened in less than 9 months.

In January 2026, three major platforms launched agent commerce systems within seven days:

- 5 January 2026: Amazon Alexa+ with autonomous purchasing
- 8 January 2026: Microsoft Copilot Checkout integration
- 11 January 2026: Google Universal Commerce Protocol (UCP)

This convergence moved agent commerce from experimental to infrastructure overnight. Companies that optimised for Machine Experience early are now trusted sources for agent recommendations. Those that didn't are being bypassed for competitors with clearer context.

First-mover advantage in the agent economy isn't about being first to market. It's about being first to be understood.

## The Two States That Matter

AI agents interact with your website in two fundamentally different ways, and most businesses only test one of them:

**Served HTML** is what your server returns before JavaScript executes. CLI-based agents, server-side agents, and some browser extensions parse this state. If your semantic structure and metadata only appear after JavaScript runs, these agents never see them.

**Rendered HTML** is what appears after JavaScript frameworks (React, Vue, Angular) finish manipulating the DOM. Browser-based agents see this state, but they need explicit signals that content has finished loading and is ready for interaction.

Both states need MX patterns. Testing only the rendered state (which is what most QA teams do) misses half your agent audience.

## The MX Community

Machine Experience is not a proprietary framework. It's a set of universal patterns built on web standards that have existed for years: semantic HTML5, ARIA attributes, [Schema.org](https://schema.org) structured data, and emerging standards like llms.txt.

To accelerate adoption, we're building an **MX Community** where businesses, developers, designers, and consultancies can:

- Access open-source guidance on implementing MX patterns
- Learn from real-world case studies and audit findings
- Share implementation challenges and solutions
- Contribute to evolving MX standards and best practices

The guidance is open. The patterns are universal. The community is collaborative.

What remains proprietary are the tools that automate MX implementation and validation, those enable businesses to move faster, but they're not required to adopt the principles.

## Where MX Fits in Your Organisation

If you have a website, you need Machine Experience. It doesn't matter if you're ecommerce, SaaS, content publishing, B2B services, or government.

Any website that serves a goal, purchase, contact form, information delivery, trust building, needs to give AI agents the explicit context to understand and complete that goal.

MX sits alongside your existing web disciplines:

- Your UX team designs for human comprehension
- Your SEO team optimises for search discovery
- Your accessibility team ensures usability for people with disabilities
- Your MX practice gives AI agents explicit, complete context

These aren't competing priorities. They're complementary. Patterns that help agents also help accessibility users. Semantic HTML that agents parse is the same semantic HTML that improves SEO.

The difference is tolerance. Humans persist through broken experiences. Accessibility users work around missing structure. AI agents fail silently and move to your competitor.

## Getting Started

You don't need to rebuild your entire site to start implementing Machine Experience. Begin with your highest-value conversion paths:

### Practical First Steps

1. **Audit your checkout flow** - Can an agent understand each step, identify required fields, detect validation errors, and confirm order completion?

2. **Check your product pages** - Do they include structured data for price, availability, product specifications, and shipping options?

3. **Review your navigation** - Is it semantic (`<nav>`, `<main>`, `<header>`, `<footer>`) or just styled divs?

4. **Test both HTML states** - Does your semantic structure exist in served HTML, or only after JavaScript loads?

5. **Add explicit state** - Mark loading states, error conditions, disabled fields, and required inputs with attributes agents can read.

6. **Create llms.txt** - Give AI agents a machine-readable guide to discovering your site's structure and purpose.

MX: The Protocols (publishing January 2027) provides complete patterns, a 14-appendix implementation cookbook, and real-world case studies. The appendices are freely available online at allabout.network.

## What's Next

Machine Experience is entering its critical adoption phase. Early movers are establishing themselves as trusted sources in agent recommendation systems. Late adopters will find themselves excluded from agent-mediated commerce entirely.

The question isn't whether AI agents will become a primary traffic source. Adobe's data confirms they already are. The question is whether your website can transfer enough context for agents to understand what you offer and complete their goals.

That's what Machine Experience solves.

To stay updated on MX developments, patterns, and community resources, visit [allabout.network](https://allabout.network).

To connect with the author about Machine Experience implementation and strategy, visit [Tom Cranstoun on LinkedIn](https://www.linkedin.com/in/tom-cranstoun/).

------------------------------------------------------------------------

A final note: I practise what I preach. Feel free to view the page source, if you're human, that is.
