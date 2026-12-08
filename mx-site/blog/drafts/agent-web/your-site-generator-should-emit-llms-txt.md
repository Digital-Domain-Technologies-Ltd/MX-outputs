---
"@context": https://mx.allabout.network/canon/context.json
title: "Your Site Generator Should Emit llms.txt Automatically"
description: "Every site generator automatically creates sitemap.xml, robots.txt, and feed.xml. llms.txt should be alongside them. Generated from your site structure, kept current, deployed without manual maintenance."
author: "Tom Cranstoun"
created: "2026-06-30"
modified: "2026-12-07"
type: "blog-post"
tags: ["llms-txt", "cms", "site-generators", "automation", "machine-experience", "content-ops"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/agent-web/your-site-generator-should-emit-llms-txt.md
  servedAt: https://mx.allabout.network/blog/drafts/agent-web/your-site-generator-should-emit-llms-txt.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "draft"
  contextProvides:
    - "Why an llms.txt file, if you publish one, should be generated with the site rather than hand-maintained."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/agent-web/your-site-generator-should-emit-llms-txt.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/agent-web/your-site-generator-should-emit-llms-txt.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Your Site Generator Should Emit llms.txt Automatically

Every modern site generator does the same three things automatically: it emits `sitemap.xml`, it emits `robots.txt`, and it emits `feed.xml` if you publish anything subscribable. These are standard. You don't hand-author them. The generator reads your site structure and produces them.

`llms.txt` should be on that same list. But it is not. Most teams either skip it or hand-author it once and then abandon it when the next product launch or service change lands.

Hand-authored `llms.txt` is an anti-pattern. It goes stale. It becomes a liability. And the fix is the same one that solved this problem for sitemaps: automate it.

## The Hand-Authored Problem

A team creates an `llms.txt` by hand. They describe their services. They list their key pages. They commit it. It sits on the server.

Three months later, a service changes. A new offering launches. The team updates the homepage, the services page, the pricing page. Nobody remembers to update `llms.txt`. It now describes an old version of the company. An LLM querying the site reads the outdated index and serves incorrect information.

Six months later, the team discovers the gap. They update `llms.txt` again. But because it is manual, it is not part of the deployment pipeline. It is easy to skip when things are busy. It gets lost in the backlog.

This is the same problem that plagued hand-authored sitemaps before generators took over. Humans forget. Generators don't.

## Why This Matters Now

The previous post in this series looked at where `llms.txt` stands:

- Google Search does not need it, and says so.
- Lighthouse, Google's own auditing tool, checks whether a site's `llms.txt` is well formed when one is published.
- For an agent or tool that reads it, it is a short, cheap way to get a current description of your site and its key pages.

(Read [Google Says Ignore llms.txt, Then Tests for It](https://mx.allabout.network/blog/google-says-ignore-it-then-tests-for-it.html) for the detail.)

But this value only materialises if the file is current. Stale `llms.txt` is worse than no `llms.txt` at all, because it is authoritative-looking while being wrong. An LLM will trust a structured description from your own domain more than it trusts general knowledge. If that description is outdated, you have poisoned the well.

The only way to keep `llms.txt` current is to stop thinking of it as a manual document and start treating it as a generated artefact, the way you treat sitemaps and robots.txt.

## What the Generator Should Do

A site generator that emits `llms.txt` should:

1. **Read your actual site structure.** Parse the navigation, the page hierarchy, the published content, the metadata tags. This is the ground truth. The generator already does this to build the site.

2. **Extract structured information.** From page titles, descriptions, categories, and tags, derive: what does this site do? What are the main sections? What actions can a visitor take? What is the business model?

3. **Emit a current `llms.txt`** at the root, describing the site in clear, structured terms. Include: the site's purpose, the key offerings or sections, links to the major entry points, contact information, and a note of when the file was generated (so an LLM can assess freshness).

4. **Emit it as Markdown text.** The file is served as it is, with `Content-Type: text/plain` or `text/markdown` and no HTML wrapper, so any agent or tool that fetches it gets the Markdown the convention defines. Lighthouse's `llms-txt` audit checks exactly this ([Lighthouse source](https://github.com/GoogleChrome/lighthouse/blob/main/core/audits/agentic/llms-txt.js)).

5. **List it in sitemap.xml.** The entry tells crawlers the file exists and encourages Common Crawl to include it, so the generator writes `/llms.txt` in as one of its URLs.

6. **Add a link tag to every page.** In the `<head>` template that runs on every page, add `<link rel="describedby" href="/llms.txt">`, the relation the convention uses, so any agent that lands on any page can find the index ([llms.txt proposal](https://llmstxt.org/)).

All of this runs during the build. Every time you deploy, `llms.txt` is regenerated from your site's current state. It never drifts. It is always authoritative.

## Why Generators Do Not Do This Yet

Three reasons:

1. **`llms.txt` is recent.** Most site generators were built before Jeremy Howard proposed it in September 2024. Migration takes time.

2. **The value was unclear.** Earlier guidance focused on training data, which `llms.txt` does not influence. Its use is at query time, when an agent or tool reads it to find its way round a site, and that is enough to make a current file worth generating.

3. **It requires metadata discipline.** The generator needs well-formed frontmatter or metadata on pages (title, description, category, purpose) to derive a meaningful index. Many sites do not have that. But many do, or should. And if a site wants an LLM to understand it, metadata discipline is non-negotiable anyway.

## The Transition Path

If you maintain a site generator:

1. **Add automatic `llms.txt` generation** to your build pipeline. Read the site structure, extract metadata, emit a plain-text index describing what the site does.

2. **Serve it as text.** Write it as a static `.txt` file so the server sends `text/plain`, and make sure no rewrite rule or router answers for it with an HTML page.

3. **List it in the sitemap** during generation.

4. **Inject the `describedby` link tag** into your page templates.

5. **Document the feature** and make it easy to switch on.

If you maintain a website:

1. **Audit your generator.** Does it emit `llms.txt`? If not, ask the maintainers to add it or switch to one that does.

2. **Ensure metadata is complete.** Every page should have a clear title, description, and category tag. This is what feeds the generator.

3. **Test it.** Ask an LLM to research your site, give it your `llms.txt` first, and confirm it works.

4. **Stop hand-editing it.** If the generator owns it, don't fork it to maintain it by hand. Any manual edit will be overwritten at the next build anyway.

## The Standard

This is becoming a content-operations baseline. Just as you expect any CMS to generate `robots.txt`, `sitemap.xml`, and `feed.xml` without asking, you will soon expect it to generate and maintain `llms.txt` as a standard part of the deployment.

The sites that have already done this will be the ones that serve LLMs accurately and efficiently. The ones that have not will be the ones that confuse or misdirect them.

Automate it. It is too important to hand-maintain.

---

### Related Reading

- [Google Says Ignore llms.txt, Then Tests for It](https://mx.allabout.network/blog/google-says-ignore-it-then-tests-for-it.html) - what Google's guidance and the Lighthouse audit actually say about llms.txt
- [Why llms.txt Isn't Working, and How to Fix It](https://mx.allabout.network/blog/llms-txt-guide.html) - serving the file as Markdown text, pointing to it from every page, and the checks that prove both
- [Your Site Is Already Training AI Models](https://mx.allabout.network/blog/your-site-is-already-training-ai.html) - the data flows that make current descriptions matter
