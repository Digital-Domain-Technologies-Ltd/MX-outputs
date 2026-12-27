---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "MX: A New Role for Content in the Age of AI"
description: "Machine Experience (MX) is the missing discipline in web development-ensuring AI agents get complete context from HTML structure, not just visual interfaces."
author: "Tom Cranstoun"
created: "2026-04-02"
modified: 2026-12-25
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/mx-a-new-role.cog.md
  servedAt: https://mx.allabout.network/blog/mx-a-new-role.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "Machine Experience (MX) is the missing discipline in web development-ensuring AI agents get complete context from HTML structure, not just visual interfaces."
  x-mx-twinOf: https://mx.allabout.network/blog/mx-a-new-role.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/mx-a-new-role.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/mx-a-new-role.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# MX: A New Role

## The Missing Discipline in Web Development

We've spent decades building disciplines for the web. User Experience (UX) optimises for humans. Search Engine Optimisation (SEO) optimises for crawlers. Accessibility (a11y) optimises for users with disabilities. These three disciplines have shaped modern web development, created professional roles, and established best practices.

But there's a fourth visitor type we haven't optimised for: AI agents acting on behalf of humans.

These agents are visiting your site right now. People ask ChatGPT about your products, use Copilot to compare your services, and run Perplexity to check your availability. They're not science fiction or distant future speculation, they're active traffic, making decisions about whether to recommend you or skip you entirely.

The problem? These visitors are invisible.

### The Invisible Visitor Problem

Unlike human users who show up in analytics, persist through poor UX, and give feedback, AI agents arrive once, assess your site's structure, and either succeed or fail silently. When they succeed, they build computational trust in your site and return for future queries. When they fail, they disappear from recommendations permanently, without an analytics warning or an email explaining what went wrong.

The business impact is immediate. Adobe's Holiday 2025 data shows AI referrals surged dramatically, up 700% in retail, 500% in travel. Conversion rates from AI-referred users now lead human traffic by 30%. In a single quarter, agent-mediated commerce stopped being an experiment and became a revenue driver. If agents can't extract your pricing, understand your offering, or complete your checkout flow, they recommend competitors who've implemented the explicit structure they require.

This gap in web development practice has a name: **[Machine Experience (MX)](https://mx.allabout.network/blog/what-is-machine-experience.html)**.

## What Machine Experience Actually Means

Machine Experience (MX) is the practice of adding metadata and instructions to internet assets so AI agents don't have to think. When AI has to "think" (infer meaning from incomplete information), it must generate confident answers even when context is missing, leading to hallucination. MX makes all context explicitly present in your website's structure.

Let me be clear what MX isn't:

- Not SEO: search engine optimisation focuses on ranking signals, keyword targeting, and organic traffic. MX focuses on structural clarity for agent comprehension.
- Not GEO: Generative Engine Optimisation tunes content to win citations in AI-generated answers. GEO is a tactic; MX is the specification underneath it.
- Not accessibility: WCAG optimises for users with disabilities. MX optimises for machines that can't infer visual cues.
- Not performance: Core Web Vitals measure page speed. MX measures semantic structure.
- Not a memory-pool design: an LLM-wiki, a vector store, or an Obsidian-style knowledge base organises what it holds inside one system. MX is what a file carries when it leaves any system.

So what's MX? It's the master discipline that improves all of those as side effects. **MX is the DNA a file carries when it leaves any pool**, so the next reader can interpret it without inference, in a training corpus, a RAG retrieval, an agent's context window, an archive twenty years from now.

HTML informed by MX is the publication step that carries context built in Content Operations through to agents at the moment of delivery. When you implement MX patterns, semantic HTML, structured data, explicit state, you automatically improve SEO (crawlability), accessibility (screen reader compatibility), and performance (simpler DOM structures).

<figure>
<p>Diagram not available</p>
<figcaption>Mx Relationship Diagram</figcaption>
</figure>

MX improves all disciplines as side effects

One implementation serves multiple audiences. When you add semantic HTML for AI agents, screen readers benefit automatically. When you add [Schema.org](https://schema.org) for agent comparison, search engines surface rich results automatically. When you make state explicit for agent confidence, keyboard users gain clearer navigation automatically.

This isn't about creating separate experiences. It's about fixing the underlying structure so it works for everyone, machines and humans alike.

## MX: The Handbook

These AI agents are "invisible" for two distinct reasons:

First, agents are invisible to site owners. They blend into analytics logs, visit once, assess structure, and either succeed or disappear, no persistent patterns to track, no cookies, no user sessions to follow. If they fail, you never know why.

Second, the interface is invisible to them. They can't see animations, colour coding, toast notifications, or loading spinners. Visual hierarchy built with CSS? Invisible. Brand messaging conveyed through imagery? Invisible. Implicit state indicated by colour changes? Invisible.

Modern AI browsers (ChatGPT, BrowserOps, Comet, Strawberry, Neo, DIA) do identify themselves as bots in their User-Agent strings, but these strings can't be trusted, they're trivially spoofed by any developer. Some agents are browser extensions running alongside human users. Others are Playwright-driven automation frameworks controlled by AI scripts. Some are AI browsers accessing sites directly. Site owners can no longer reliably distinguish between human visitors and AI agents.

The traffic looks identical in analytics, but the visitor's capabilities and limitations differ in kind.

Consider the tolerance difference:

- Human users persist through poor UX. They click around, ask for help, come back later, and give feedback.
- AI agents fail silently. They move to competitors, never return, and generate no analytics signal.

This zero-tolerance characteristic makes MX more demanding than accessibility. Whilst accessibility users often persist through poor implementations (finding workarounds, asking for assistance), agents simply disappear. One failure, one missing semantic element, one ambiguous state indicator, and they're gone.

The agents visiting your site represent billions in potential revenue. Adobe's data shows they're primary traffic, well past the experimental stage. Conversion rates now favour AI-referred users by 30%. The question isn't whether to optimise for agents. The question is whether you can afford not to whilst competitors build agent-compatible structure.

## What Real Audit Data Reveals

I've audited dozens of professional websites over recent months using automated tools that check for agent compatibility patterns. The findings reveal consistent gaps across organisations that pride themselves on digital excellence.

Common patterns across professional sites:

<figure>
<p>Diagram not available</p>
<figcaption>The Gap Visualization</figcaption>
</figure>

Widespread MX gaps consistently found in audits

Semantic HTML is missing on most sites. Instead of `<main>`, `<nav>`, and `<article>` elements, sites use generic `<div>` containers with CSS classes. Agents parsing served HTML before JavaScript executes can't distinguish navigation from content from sidebars.

The llms.txt file, an emerging standard that provides AI agents with structured guidance about site organisation, hasn't been implemented on most professional sites. This forces agents to crawl entire site structures to understand organisation, though many of those same sites block agent crawlers entirely.

robots.txt blocking is widespread. Sites routinely block GPTBot, ClaudeBot, Amazonbot, and other AI crawlers. The result is stark: organisations want AI-mediated recommendations but actively prevent agents from accessing the content needed to make them.

[Schema.org](https://schema.org) gaps are inconsistent. Structured data exists on some pages but not others, product pages have pricing markup, but comparison tables lack it. Event pages have dates but not registration URLs. Inconsistent implementation forces agents to guess which pages contain authoritative data.

Explicit state is missing throughout. Form validation errors display as visual colour changes. Checkout progress shows via CSS-animated steppers. Button states indicate loading with spinners. None of this state appears in HTML attributes where agents can read it. State exists visually but not semantically.

These aren't edge cases or budget-constrained sites. These patterns appear across organisations with sophisticated digital teams, substantial web budgets, and publicly stated ambitions to excel online. The gap comes from awareness rather than resources.

The patterns that confuse agents also harm accessibility users. A missing `<main>` element forces screen reader users to navigate the entire page to find primary content. Missing alt text blocks both agents and blind users. Visual-only state indicators exclude both agents and keyboard users. The convergence between MX needs and accessibility needs isn't coincidental, both groups lack access to visual design cues.

## How AI Agents Actually Navigate Websites

When AI agents interact with your website, they attempt five tasks. Each task has specific technical requirements. Fail any task, and the agent cannot finish the job.

<figure>
<p>Diagram not available</p>
<figcaption>Five agent tasks</figcaption>
</figure>

Fail any task and the agent cannot finish the job

Task 1, Discovery: can agents find you? This requires crawlable structure (robots.txt compliance, sitemap.xml), semantic HTML markup, and server-side rendering for JavaScript-heavy content. Block GPTBot, ClaudeBot, or Amazonbot and agents never discover you exist.

Task 2, Extraction: can agents accurately extract your content? This requires fact-level clarity (each statistic, definition, concept needs to stand alone and make sense), structured data ([Schema.org](https://schema.org) JSON-LD), and explicit content architecture. If agents can't extract clear facts, they generate incorrect details or route to competitors with clearer structure.

Task 3, Compare: can agents understand your offering? This requires JSON-LD microdata at the pricing level, explicit comparison attributes (product features, specifications), and semantic HTML that agents can parse for feature extraction. When comparison data is visual-only, agents leave you off the lists they build.

Task 4, Pricing: can agents understand your costs? This requires [Schema.org](https://schema.org) types (Product, Offer, PriceSpecification), unambiguous pricing structure with currency specification (ISO 4217 codes), and validation to prevent decimal formatting errors. Without proper metadata, agents misunderstand costs by orders of magnitude, the Danube cruise error where £2,030 became £203,000 because European decimal formatting (€2.030,00) was misinterpreted.

Task 5, Confidence: can agents complete checkout? This requires no hidden state buried in JavaScript (it must be reflected in the DOM), explicit form semantics (`<button>` not `<div class="btn">`), persistent feedback (role="alert" for important messages), and data-state attributes for checkout progress tracking. Visual-only state means agents can't see what buttons do, can't track progress, and abandon carts.

The catastrophic failure principle applies: fail any task and the purchase never happens. Sites that successfully complete all five stages gain computational trust, agents return for more purchases through learned behaviour. Sites that fail at any stage disappear from the agent's map permanently.

Unlike humans who persist through bad UX and can be won back with improvements, agents provide no analytics visibility and offer no second chance. First-mover advantage exists. Sites that work early become trusted sources. Sites that fail early become invisible.

## Served HTML vs Rendered HTML

Most companies test their websites the way humans experience them: open a browser, wait for JavaScript to execute, interact with the visual interface. This tests the **rendered HTML** state, after JavaScript runs, after CSS applies, after dynamic updates complete.

But many AI agents don't see rendered HTML. They see **served HTML** - the static HTML sent from your server before JavaScript executes.

<figure>
<p>Diagram not available</p>
<figcaption>Served vs Rendered HTML</figcaption>
</figure>

Two states, two audiences

**Served HTML** is what server-side agents see:

- CLI agents like ChatGPT fetch your URL and process raw HTML
- Server-based agents parse text content and HTML structure
- They cannot execute JavaScript or render CSS
- They see semantic structure, metadata, and link relationships
- They miss JavaScript-rendered content, dynamic updates, and visual hierarchy

If your site requires JavaScript to display products, show prices, or render navigation, server-side agents see nothing. Your carefully crafted user experience is invisible to them.

**Rendered HTML** is what browser agents see:

- In-browser agents like Microsoft Copilot execute JavaScript
- Browser automation agents like Playwright control full browsers
- They can access the DOM after JavaScript runs
- They see dynamic content, interactive elements, and client-side state
- They miss visual hierarchy from CSS, animation timing, and colour-based meaning

Even browser agents need semantic structure. They can see everything humans see, but they parse structure like server-side agents. Visual design cues (colour, spacing, animation) don't help agents understand content purpose.

The practical implication: both states need MX patterns.

Serve semantic HTML so server-side agents can parse structure. Reflect state in DOM attributes so browser agents can track progress. Don't assume JavaScript execution. Don't rely on visual-only indicators. Design for the worst-case agent (served HTML, no JavaScript), and you automatically support all agents.

Most companies only test rendered state because that's what humans experience. But if you want agent compatibility, you must test both states. The Web Audit Suite (described below) analyses both served and rendered HTML, identifying patterns that work for all agent types.

## What the Web Audit Suite Actually Measures

The Web Audit Suite is a complete Node.js-based website analysis tool that audits entire sites across six dimensions simultaneously:

1\. SEO Optimisation

- Title and meta description optimisation
- Heading structure (H1-H6 hierarchy validation)
- Content quality and word count analysis
- Internal and external link analysis
- Structured data ([Schema.org](https://schema.org)) detection
- Social media meta tags (Open Graph, Twitter Card)
- Mobile-friendliness indicators

2\. Performance Metrics

- Core Web Vitals: LCP (Largest Contentful Paint), FCP (First Contentful Paint), CLS (Cumulative Layout Shift)
- Time to Interactive (TTI), Total Blocking Time (TBT)
- Page load time and First Paint
- Visual stability analysis
- Performance thresholds with good/excellent standards

3\. WCAG 2.1 Accessibility

- Pa11y integration for compliance checking
- Severity classification (Critical, Serious, Moderate, Minor)
- Compliance levels (A, AA, AAA)
- Detailed remediation guidance with issue-specific fixes
- Human-readable markdown reports for team review

4\. Security Headers

- HTTPS/TLS validation
- Security headers (HSTS, CSP, X-Frame-Options, X-Content-Type-Options)
- Referrer-Policy analysis

5\. Content Quality

- Word count and reading time analysis
- Content freshness scoring
- Media richness (images, videos, audio)
- Keyword extraction and content relevance

6\. LLM Suitability (the unique MX component)

This is where the tool differs from traditional SEO or accessibility audits. LLM Suitability measures how well your site works for AI agents.

Served HTML metrics (for all agents, including CLI and server-based):

- Semantic HTML structure detection (`<main>`, `<nav>`, `<article>`, `<section>`)
- Heading hierarchy validation (h1 → h2 → h3 with no skipped levels)
- Form field standardisation (email, firstName, phoneNumber patterns)
- Structured data completeness ([Schema.org](https://schema.org) JSON-LD validation)
- llms.txt file presence and structure validation
- Social and SEO metadata (Open Graph, Twitter Card, robots meta tags)
- Reading time metadata (timeRequired, educationalLevel attributes)

Rendered HTML metrics (for browser agents):

- Explicit state attributes (data-state, aria-invalid, role attributes)
- Persistent error messages (role="alert" detection)
- Validation state indicators (form field error patterns)
- Data visibility controls (data-agent-visible attribute)
- Dynamic content patterns:
  - Carousel detection (informational vs decorative classification)
  - Animation library identification
  - Autoplay media analysis
  - Animated GIF tracking

The tool categorises findings by implementation priority:

- Priority 1 (Critical Quick Wins): missing `<main>` element, pre-rendering detection, heading hierarchy violations, PDF accessibility gaps
- Priority 2 (Essential Improvements): DOM order mismatches, pricing tables without Schema, product variants lacking explicit attributes, AJAX navigation patterns
- Priority 3 (Core Infrastructure): definition lists, skeleton content loaders, progressive enhancement patterns
- Priority 4 (Advanced Features): multiple author attribution, content separation indicators, carousel accessibility

### Report Generation

The tool generates 19+ reports across multiple formats:

- CSV reports: per-page SEO metrics, performance analysis, accessibility data, content quality scores, security headers, LLM suitability metrics.
- Markdown reports: human-readable WCAG compliance summaries with remediation guidance.
- Executive summaries: high-level overview with key findings and actionable recommendations (JSON and markdown formats).
- Interactive dashboards: HTML dashboard with embedded charts, historical trend visualisation, comparison tables, pass/fail summaries.
- XML sitemaps: perfected sitemaps combining original and discovered URLs.

The tool operates through a four-phase architecture: Phase 0 (robots.txt compliance checking), Phase 1 (gathering URLs from the sitemap), Phase 2 (concurrent data collection with browser pooling), Phase 3 (report generation). `results.json` is the single source of truth. Every report is generated from it, so you can change thresholds and rebuild the output without re-analysing sites.

The LLM Suitability component is what makes this tool unique. Traditional SEO audits check for ranking signals. Accessibility audits check for WCAG compliance. This tool checks whether AI agents can actually extract information, understand context, and complete desired actions on your site.

The tool is available as a service launching soon after the MX: The Protocols book publication (expected in January 2027, as a PDF). Complete site analysis provides executive reports with actionable recommendations, priority-based implementation guidance, and ongoing monitoring to detect regressions over time.

## The Convergence Principle

Here's the key insight that makes MX commercially viable: patterns that help AI agents also benefit accessibility users.

Both groups need semantic HTML because both lack access to visual design cues. Both need explicit state attributes because both can't infer meaning from colour changes or animations. Both need structured data because both parse content programmatically rather than visually.

The convergence isn't coincidental. It's fundamental.

AI agents parse HTML structure, extract metadata, and process text content. They can't "see" visual hierarchy, colour coding, or spatial relationships. They need semantic elements (`<button>`, not `<div class="btn">`) because they parse structure, not appearance.

Screen reader users parse HTML through assistive technology, extract meaning from semantic markup, and navigate by landmarks. They can't see visual hierarchy, colour coding, or spatial relationships, the same reason they need semantic elements.

### Tolerance and the MX-First Principle

The tolerance differs fundamentally:

Accessibility users persist. They'll click around until they find the right button, use browser search to locate content, ask for help, and leave feedback explaining what went wrong. Their persistence creates opportunities to improve and win them back.

AI agents fail silently. One missing semantic element and they're gone. One ambiguous state indicator and they skip you. No error logs, no analytics signal, no second chance. Zero-tolerance parsing creates immediate commercial consequences.

This tolerance difference leads to the **MX-first principle**: Design for machines with zero-tolerance requirements, and you automatically create structure that benefits accessibility users as a side effect.

One implementation serves multiple audiences:

1. AI agents (primary focus), can't infer meaning, require explicit structure for any interaction
2. Screen reader users (side benefit), navigate more efficiently with semantic landmarks and clear hierarchy
3. Keyboard users (side benefit), tab through interactive elements with proper focus management
4. Search engines (side benefit), parse structured data for rich results
5. All users (side benefit), faster load times, clearer interfaces, better mobile experiences

The convergence principle makes MX a strategic multiplier rather than an additional cost centre. Implement semantic HTML for agents, and accessibility improves automatically. Add [Schema.org](https://schema.org) for agent comparison, and search engines surface rich results automatically. Make state explicit for agent confidence, and keyboard users gain clearer navigation automatically.

This isn't about creating separate experiences. It's about fixing the underlying structure so it works for everyone, machines and humans alike. The business case (agent commerce, conversions, revenue) drives the technical requirements. The accessibility benefits are welcome side effects, not the primary driver.

## Why This Matters Right Now

The timeline compressed dramatically between 2024 and 2026. What industry analysts predicted would take 12-24 months to reach mainstream adoption happened in 6-9 months or less.

January 2026 convergence: three major platforms launched agent commerce systems within a single week:

- **Amazon Alexa+** (5 January 2026) - Browser agent for product discovery and purchase
- **Microsoft Copilot Checkout** (8 January 2026) - Proprietary agent commerce integration
- **Google Universal Commerce Protocol** (11 January 2026) - Open standard for agent-mediated transactions

This convergence signals an industry inflection point. Agent-mediated commerce stopped being an experiment and became infrastructure. The technology isn't coming, it's here.

### The Data Confirms Commercial Reality

Adobe's Holiday 2025 data shows AI referrals surged dramatically:

- Retail: +700% year-over-year growth in AI-referred traffic
- Travel: +500% year-over-year growth in AI-referred traffic
- Conversion rates: +30%, AI-referred users now lead human traffic in conversion rates
- Engagement: AI-referred users are 33% less likely to bounce compared to other traffic

AI-referred users spend more time on sites, view more pages, and convert at higher rates than direct human traffic. The commercial imperative is clear: if agents can't extract your information, they recommend competitors who've implemented the explicit structure they require.

Sites that work early become trusted sources that agents return to repeatedly. This creates a computational trust feedback loop:

1. Agent recommends Entity A → successful transaction
2. Agent increases trust score for Entity A
3. Next similar query → higher probability of recommending Entity A again
4. Pattern compounds over time

Sites that fail early disappear from recommendations with no recovery opportunity. Unlike humans who persist through bad UX and can be won back with improvements, agents provide no analytics visibility and offer no second chance.

**MX: The Protocols** (expected in January 2027, as a PDF) documents this convergence, provides implementation patterns across 13 chapters and 14 appendices, and establishes MX as the strategic discipline for agent-compatible web development. The book isn't speculation about future possibilities, it's documentation of patterns needed right now for platforms launching this quarter.

The timeline is compressed. Within two years (by January 2028), human browsing will likely be the exception rather than the norm. Organisations that build agent-compatible structure now will dominate agent-mediated interactions. Those that remain dependent on visual-only interfaces will face insurmountable catch-up costs.

Can you afford to wait whilst competitors build computational trust?

## Getting Started with MX

MX applies to ANY web goal, not just ecommerce. Whether you're selling products, informing readers about product recalls, establishing credibility, collecting contact information, or enabling downloads, agents need explicit structure to complete those actions.

Goal completion varies by industry:

- Ecommerce: purchase product, add to cart, complete checkout
- Publishing: read article, share content, subscribe to newsletter
- B2B: complete contact form, download whitepaper, register for webinar
- Healthcare: book appointment, access patient portal, find provider information
- Education: enrol in course, access resources, submit assignments
- Government: find services, complete applications, access forms

Without MX, fewer AI agent activities complete those actions, regardless of what those actions are. Here is a practical checklist for getting started.

### 1. Start with semantic HTML

- Replace generic `<div>` containers with semantic elements
- Add `<main>` for primary content (every page needs exactly one)
- Add `<nav>` for navigation menus
- Add `<article>` for standalone content (blog posts, products, news items)
- Add `<section>` for thematic grouping
- Use `<button>` for clickable actions, not `<div class="btn">`
- Ensure heading hierarchy (h1 → h2 → h3 with no skipped levels)

### 2. Add structured data ([Schema.org](https://schema.org) JSON-LD)

- Product pages: Product, Offer, PriceSpecification types
- Articles: Article or BlogPosting with datePublished, author, headline
- Events: Event with startDate, location, organizer
- Organisations: `Organization` with address, contactPoint, logo
- Reviews: Review with reviewRating, author, itemReviewed
- FAQs: FAQPage with Question/Answer pairs

### 3. Make state explicit in the DOM

- Add data-state attributes for dynamic states (data-state="loading", data-state="error", data-state="success")
- Use aria-invalid="true" for form validation errors
- Add role="alert" for important messages that agents must see
- Reflect checkout progress in HTML attributes, not just visual indicators
- Add aria-label to ambiguous buttons ("Read more" about what?)
- Use aria-live for dynamic content updates

### 4. Create llms.txt file for agent discovery

- Place at domain root: `https://yoursite.com/llms.txt`
- Include YAML frontmatter with metadata (title, author, description, creation-date)
- Document site structure and content categories
- List key pages and their purpose
- Explain organisational context
- Provide contact information for agent queries
- Reference from robots.txt for discoverability

### 5. Test both served and rendered states

- View source (served HTML) - what do server-side agents see?
- Disable JavaScript, does core content still appear?
- Use curl or wget to fetch raw HTML, can agents parse it?
- Check that state appears in DOM attributes, not just JavaScript variables
- Validate that semantic structure exists before JavaScript executes

### 6. Run complete audits

- Use Web Audit Suite or similar tools to check agent compatibility
- Identify missing semantic elements
- Validate [Schema.org](https://schema.org) implementation
- Check for visual-only state indicators
- Track LLM suitability scores over time
- Monitor for regressions after deployments

These aren't hypothetical future requirements. These are patterns needed right now for platforms launching this quarter. The Web Audit Suite (launching soon after book publication, expected in January 2027 as a PDF) provides complete analysis across all six dimensions, priority-based recommendations, and ongoing monitoring to keep MX patterns intact through deployments and content updates.

## What's Next

The Web Audit Suite service follows the launch of MX: The Protocols, expected in January 2027, as a PDF. Each audit includes the analysis, reports and tracking below.

- **Complete site analysis** across six dimensions (SEO, performance, WCAG 2.1 accessibility, security headers, content quality, LLM suitability)
- **Executive reports** with high-level status, key findings, and actionable recommendations
- **Priority-based implementation guidance** (Critical/Important/Nice-to-Have/Edge Cases)
- **Historical tracking** to identify improvements and regressions over time
- **Interactive dashboards** with visual analytics and trend visualisation
- **Configurable thresholds** for pass/fail criteria customised to your requirements

Across 13 chapters, MX: The Protocols (expected in January 2027, as a PDF) provides complete MX patterns and implementation guidance. The chapters cover:

- What AI agents actually are (technical capabilities and limitations)
- The five agent tasks (Discovery, Citation, Compare, Pricing, Confidence)
- Served vs Rendered HTML (designing for both states)
- The convergence principle (how MX benefits multiple audiences)
- Entity Asset Layer (sovereign, portable asset ownership)
- Implementation patterns for semantic HTML, [Schema.org](https://schema.org), explicit state
- Testing strategies for agent compatibility
- Case studies from real-world implementations

14 appendices freely available online:

- Appendix A: Implementation cookbook with code examples
- Appendix D: AI-friendly HTML guide (~3,000 lines of practical patterns)
- Appendix H: Example llms.txt files from production sites
- Appendix L: Complete pattern library
- Additional appendices covering security, forms, tables, multimedia, and edge cases

The book isn't speculation about future possibilities. It's documentation of patterns needed right now for platforms launching this quarter. The timing is deliberate: January 2026 convergence (Amazon, Microsoft, Google agent commerce launches) compressed the timeline from 12-24 months to 6-9 months or less.

Follow MX developments:

- Website: [allabout.network](https://allabout.network)
- Author: Tom Cranstoun
- LinkedIn: [linkedin.com/in/tom-cranstoun](https://www.linkedin.com/in/tom-cranstoun/)

This is about collaboration, not criticism. When we provide well-structured inputs (semantic HTML, structured metadata, explicit state), AI agents perform optimally. Hallucinations decrease. Accuracy increases. Commerce transactions complete successfully. Better-structured inputs produce better outputs for everyone: users, agents, and businesses alike.

MX is the missing piece in web development. Not an optional extra. Not a future concern. A discipline needed right now for platforms launching this quarter.

The question isn't whether to optimise for agents. The question is whether you can afford not to whilst competitors build agent-compatible structure and gain computational trust.
