---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "FAQ | MX: The Protocols"
description: "Frequently asked questions about MX: The Protocols book, AI agents, web design, implementation guidance, and identity delegation"
author: "Tom Cranstoun"
created: "2026-01-11"
modified: "2026-01-12"
type: "document"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/books/faq.cog.md
  servedAt: https://mx.allabout.network/books/faq.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  contextProvides:
    - "Frequently asked questions about MX: The Protocols book, AI agents, web design, implementation guidance, and identity delegation"
  x-mx-twinOf: https://mx.allabout.network/books/faq.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/books/faq.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/books/faq.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Frequently Asked Questions

<div class="section faq-section" section-type="about-book">

## About the Book

### What is MX: The Protocols about?

<div>

**MX: The Protocols: Designing the Web for AI Agents and Everyone Else** examines how modern web design optimized for human users fails for AI agents, and how fixing this benefits everyone. The book provides practical guidance for making websites accessible to both humans and AI agents through semantic HTML, explicit state management, and structured data.

**Want a preview?** View the [full chapter outline on the book homepage](https://mx.allabout.network/books/index.html).

</div>

### Who should read this book?

<div>

The book targets four primary audiences:

- **Web Professionals** - developers, designers, accessibility specialists looking to make their websites machine-readable
- **Agent System Developers** - engineers building AI agents that need to browse websites reliably
- **Business Leaders** - CTOs and product owners making strategic decisions about agent-mediated commerce
- **Partners & Investors** - evaluating opportunities in the emerging agent economy

</div>

### What format is the book available in?

<div>

The book is published in Kindle format (6"×9" paperback dimensions) with a planned publication in Q1 2026. All appendices are freely available online at [the appendices index](https://mx.allabout.network/books/appendices/).

</div>

</div>

<div class="section faq-section" section-type="technical">

## Technical Concepts

### What are AI agents in the context of this book?

<div>

AI agents are autonomous software systems that browse websites on behalf of users. The book addresses a diverse ecosystem:

- **CLI agents** - Command-line tools running locally (e.g., Claude Code, Cline)
- **Browser automation agents** - Using tools like Playwright or Selenium
- **Server-based agents** - Cloud-hosted agents accessing websites remotely
- **Browser extension assistants** - In-browser AI tools
- **IDE-integrated browser controls** - Development environments with browser integration

</div>

### How is this different from accessibility?

<div>

Whilst there's significant overlap with accessibility best practices (semantic HTML, clear structure, explicit feedback), AI agent compatibility has distinct requirements:

- Agents need explicit state attributes (data-state, data-validation-state)
- Structured data for machine reading (Schema.org JSON-LD)
- Clear feedback that persists in the DOM (not transient animations)
- Form field naming conventions (email, firstName, lastName vs custom names)

The book demonstrates how these patterns benefit both agents and humans, creating a universally accessible web.

</div>

### Are the patterns in this book standardized?

<div>

The book carefully distinguishes between different maturity levels:

- **Established Standards** - Schema.org, semantic HTML, ARIA (use with confidence)
- **Emerging Conventions** - llms.txt from [llmstxt.org](https://llmstxt.org) (early adoption phase)
- **Proposed Patterns** - ai-\* meta tags, data-agent-visible (not yet standardized)

All proposed patterns are forward-compatible and won't break if agents don't recognize them.

</div>

</div>

<div class="section faq-section" section-type="implementation">

## Implementation and Resources

### Where can I find the appendices?

<div>

All appendices are available online at [the appendices index](https://mx.allabout.network/books/appendices/). They include:

- **Appendix A** - Implementation Cookbook (quick-reference recipes)
- **Appendix B** - Proven Lessons (production learnings)
- **Appendix C** - Web Audit Suite (CogNovaMX measurement service)
- **Appendix D** - AI-Friendly HTML Guide (complete patterns)
- **Appendix E** - AI Patterns Quick Reference
- **Appendix F** - Implementation Roadmap
- **Appendix G** - Resource Directory (150+ curated resources)
- **Appendix H** - Example llms.txt File
- **Appendix I** - Pipeline Failure Case Study
- **Appendix J** - Industry Developments

</div>

### How do I get started with implementation?

<div>

Start with [Appendix F (Implementation Roadmap)](https://mx.allabout.network/books/appendices/appendix-f.html) which provides priority-based guidance:

- **Priority 1: Critical Quick Wins** - Semantic HTML, form field naming, Schema.org structured data
- **Priority 2: Essential Improvements** - Error handling, state attributes, llms.txt file
- **Priority 3: Core Infrastructure** - Platform-wide patterns and consistency
- **Priority 4: Advanced Features** - Complete long-term enhancements

[Appendix A (Implementation Cookbook)](https://mx.allabout.network/books/appendices/appendix-a.html) provides code examples for common patterns.

</div>

### What is the Web Audit Suite?

<div>

The Web Audit Suite is a complete Node.js tool that analyzes websites for:

- AI agent compatibility (LLM suitability metrics)
- SEO performance
- Accessibility compliance (WCAG 2.1)
- Performance metrics
- Security headers

The tool implements the patterns described in the book and generates detailed reports. It's available as a separate purchase or professional audit service. See [Appendix C](https://mx.allabout.network/books/appendices/appendix-c.html) for complete documentation.

</div>

### Where can I find code examples?

<div>

Code examples are available in multiple locations:

- **Implementation Cookbook** ([Appendix A](https://mx.allabout.network/books/appendices/appendix-a.html)) - Quick-reference code snippets
- **AI-Friendly HTML Guide** ([Appendix D](https://mx.allabout.network/books/appendices/appendix-d.html)) - Complete patterns with examples
- **This Website** - View the source of any page to see the patterns in action

</div>

</div>

<div class="section faq-section" section-type="getting-started">

## Getting Started

### How much does the Web Audit Suite cost?

<div>

The Web Audit Suite is available as a separate purchase or professional audit service. Pricing varies based on your needs and the size of your website. Contact <info@cognovamx.com> for detailed pricing information tailored to your specific requirements.

</div>

### What programming languages are the examples in?

<div>

The book uses simple JavaScript for code examples with minimal dependencies, ensuring they're accessible to developers across all frameworks. Examples focus on fundamental patterns that work with any technology stack, from vanilla JavaScript to React, Vue, Angular, and server-rendered HTML.

</div>

### Does this work for my CMS/framework?

<div>

Yes. The patterns in this book are framework-agnostic and work with any CMS or framework including WordPress, Drupal, React, Vue, Angular, Next.js, and more. The book focuses on HTML output and browser behavior, not specific implementation technologies. If your system generates HTML, these patterns apply.

</div>

### How long does implementation take?

<div>

Implementation is priority-based rather than time-based. Priority 1 quick wins (semantic HTML, form field naming, Schema.org) can be implemented immediately. Priority 2-4 improvements build systematically on foundations. [Appendix F (Implementation Roadmap)](https://mx.allabout.network/books/appendices/appendix-f.html) provides detailed priority-based guidance for phased rollout.

</div>

### What's the difference between served and rendered HTML?

<div>

Served HTML is the static HTML sent from the server before JavaScript execution, what CLI agents and server-based agents see. Rendered HTML is the dynamic state after JavaScript runs, what browser-based agents see. Different agents operate in different modes, so the book addresses both states for universal compatibility.

</div>

### Do I need to know JavaScript?

<div>

Basic web development knowledge is helpful but not required. Many patterns involve HTML attributes and structured data that don't require JavaScript. The book explains concepts clearly with practical examples, making implementation accessible to web professionals of all backgrounds, from designers to backend developers.

</div>

### Can I use these patterns with React/Vue/Angular?

<div>

Absolutely. Modern frameworks like React, Vue, and Angular all generate HTML as final output. The patterns apply to that HTML regardless of how it's generated. The book shows framework-agnostic patterns that work universally, add data attributes to JSX components, include Schema.org in your head section, use semantic HTML in your templates.

</div>

### How do I validate my implementation?

<div>

Use the Web Audit Suite to analyze your implementation and generate detailed reports. use Google's Structured Data Testing Tool for Schema.org validation, browser DevTools to inspect HTML attributes, and Pa11y for accessibility compliance. The book provides validation guidance in [Appendix C](https://mx.allabout.network/books/appendices/appendix-c.html) and Chapter 10.

</div>

### What's the ROI of implementing these patterns?

<div>

The field is too new for validated ROI data, but benefits include improved accessibility for all users, better SEO performance, reduced support costs through clearer error messages, and competitive advantage in agent-mediated commerce. Many patterns overlap with accessibility best practices, providing immediate user experience improvements whilst positioning for agent-mediated traffic.

</div>

### How do I test for AI agent compatibility?

<div>

The Web Audit Suite provides complete AI agent compatibility testing through LLM suitability metrics. Test both served HTML (view page source) and rendered HTML (browser DevTools). Check for semantic structure, explicit state attributes, Schema.org data, and clear feedback. [Appendix C](https://mx.allabout.network/books/appendices/appendix-c.html) provides detailed testing procedures and validation criteria.

</div>

</div>

<div class="cta-box" role="complementary">

### Have More Questions?

Can't find what you're looking for? Get in touch with the author.

<a href="mailto:info@cognovamx.com?subject=Question%20about%20MX:%20The%20Protocols" class="btn">Contact Tom Cranstoun</a> <a href="https://allabout.network/mx-handbook" class="btn">Visit Book Website</a>

</div>

<div class="section" aria-labelledby="related-pages">

## Related Pages

- [Book Homepage](https://mx.allabout.network/books/index.html)
- [All Appendices](https://mx.allabout.network/books/appendices/)

</div>
