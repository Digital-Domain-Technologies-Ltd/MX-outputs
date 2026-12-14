---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "MX Principles | The Rules We Build By"
description: "The MX Principles, the rules that govern how Machine Experience builds things, for humans and machines alike. Every principle, explained."
author: "Tom Cranstoun"
created: "2026-03-28"
modified: "2026-12-02"
type: "reference"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/learn/mx-principles.cog.md
  servedAt: https://mx.allabout.network/learn/mx-principles.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  contextProvides:
    - "The MX Principles, the rules that govern how Machine Experience builds things, for humans and machines alike. Every principle, explained."
  x-mx-twinOf: https://mx.allabout.network/learn/mx-principles.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/learn/mx-principles.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/learn/mx-principles.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

<div class="blog-page" aria-label="overview">

# MX Principles

**Content Ops is the discipline of creating, managing, improving, publishing, distributing, archiving, and retiring content across every digital channel. Machine Experience (MX) is the layer that keeps Content Ops work usable when an AI agent, or any other system, encounters the file outside the environment that produced it.**

MX is the practice of making the web, and everything you publish beyond it, work for everyone and everything that uses it. Humans and machines, reading the same content, understanding it equally. These principles define how we get there.

They apply to every cog, every file, every script, every piece of work published under the MX name.

<div id="design-for-both" class="section principle" aria-labelledby="heading-1">

## 1. Design for Both

Every design decision should work for humans AND machines. Not one at the expense of the other.

This is the founding principle. When we put YAML frontmatter on a markdown file, the YAML serves machines and the prose body serves humans. Same file. Both audiences served. When we hide configuration files with a dot prefix, humans get a clean workspace and machines get discoverable metadata. Both win.

The test is simple: does this decision help one audience while hurting the other? If yes, find a better decision.

</div>

<div id="metadata-driven-architecture" class="section principle" aria-labelledby="heading-2">

## 2. Metadata-Driven Architecture

Every piece of content should carry structured metadata that tells machines what it is, who it is for, and how it relates to everything else.

### The Four Metadata Layers

MX uses four layers: repository level (root files), directory level (per-package metadata), file level (YAML frontmatter), and code level (annotations). Each layer adds context. Together they create a self-describing system where an AI agent can navigate as intelligently as a human.

The minimum: every file should declare its purpose, audience, and stability. Everything else builds from there.

</div>

<div id="context-declaration" class="section principle" aria-labelledby="heading-3">

## 3. Context Declaration

Files should say what context they provide and what they need.

An AI agent encounters a file. Without context declaration, it has to guess what to read first. With explicit context fields, the agent knows exactly what this file offers and what it needs to read before it can start.

This creates a self-documenting dependency graph. The connections are in the metadata.

</div>

<div id="universal-accessibility" class="section principle" aria-labelledby="heading-4">

## 4. Universal Accessibility

Content must work for every type of AI agent, CLI tools that cannot run JavaScript, browser agents, server-based processors, IDE integrations with limited context windows.

The implication: plain text over proprietary formats. Markdown over Word. YAML over binary config. Semantic HTML with Schema.org structured data. Explicit relationships over implicit ones.

If it requires a specific rendering engine to understand, it fails this test.

</div>

<div id="context-preserving-references" class="section principle" aria-labelledby="heading-5">

## 5. Context-Preserving References

Links must still make sense when a document leaves its repository.

Files get extracted. They become PDFs, blog posts, email attachments, AI context windows. A relative path is meaningless outside the repo. The human cannot mentally reconstruct the folder tree. The machine cannot resolve the path.

Underneath sits a deeper claim: **MX is the DNA a file carries when it leaves any pool**. The originating system, your repo, your wiki, your knowledge base, your training corpus, has structure that is in the pool. Once extracted, a file loses that structure unless it holds a copy itself. Cross-document references that survive extraction are part of that DNA.

The fix: every cross-document reference includes the document title and an absolute URL alongside the relative path. It works in the repo, in a PDF, in a chat window, everywhere.

</div>

<div id="size-neutral-documentation" class="section principle" aria-labelledby="heading-6">

## 6. Size-Neutral Documentation

Never hardcode counts in prose. They go stale instantly.

Write "the principles" not "twelve principles." Write "the cog collection" not "thirty-five cogs." Add one cog and every document quoting that number is wrong. Nobody updates them. The documentation lies.

Use specific numbers only when the number IS the information: WCAG requires 4.5:1 contrast. Node.js 20.x. Version 2.0. Everything else uses descriptive language that stays true regardless of what gets added or removed.

</div>

<div id="executable-documentation" class="section principle" aria-labelledby="heading-7">

## 7. Executable Documentation

Documents should contain their own generation instructions.

The problem is documentation drift. One place holds the build instructions. Another holds the output paths. Someone's head holds the quality criteria. When these separate, they diverge.

MX embeds two fields directly in document metadata: a runbook (context injected whenever a machine reads the file) and a deliverable (complete build instructions with output path). The document is self-executing. Everything needed to regenerate it is inside it.

</div>

<div id="wcag-informed-design" class="section principle" aria-labelledby="heading-8">

## 8. WCAG-Informed Design

Accessibility standards for disabled users provide proven patterns that also work for machines.

WCAG represents decades of research into making content accessible. Semantic HTML helps screen readers AND AI agents. Clear heading hierarchy helps keyboard navigation AND automated parsing. Proper contrast ratios help low-vision users.

The convergence is real: patterns built for disabled users consistently work for machine readability too. Whether a law requires WCAG of you depends on where and what you publish; take qualified advice.

</div>

<div id="name-consistency" class="section principle" aria-labelledby="heading-9">

## 9. Name Consistency for Related Files

Related files should share a base name. `blog-post.html`, `blog-post.css`, `blog-post-social.svg`. Not three different names that happen to be related.

Machines can inspect HTML to find linked stylesheets. Humans cannot. When a human sees three files with the same base name, the relationship is instant. When the names differ, the human has to open files and trace references.

The pattern: `{base-name}.{extension}` or `{base-name}-{descriptor}.{extension}`. Always.

</div>

<div id="metadata-everywhere" class="section principle" aria-labelledby="heading-10">

## 10. Metadata Everywhere

Every artefact must embed its own metadata, which must survive format transformations.

Content moves: markdown becomes SVG, SVG becomes PNG, PNG goes into a PDF. Each transformation risks stripping metadata. A PDF without provenance metadata is a dead artefact, a machine cannot determine where it came from, what it contains, or whether it is current.

The fix: re-embed metadata at every transformation step. YAML frontmatter in markdown. XML metadata in SVG. XMP in PDF. HTML meta tags on web pages. Minimum metadata at every stage: what it is, where it came from, who made it, when, and why.

</div>

<div id="consistent-attribute-placement" class="section principle" aria-labelledby="heading-11">

## 11. Consistent Attribute Placement

Every attribute has one canonical home. YAML frontmatter holds the version, not the filename. A metadata field holds the status, not a `-draft` suffix. Frontmatter and git history record the date, not the filename.

When attributes are scattered across filenames, titles, body text, and metadata, they inevitably drift out of sync. The filename says v1, the frontmatter says v2, nobody knows which is current.

One home per attribute eliminates this. Filenames describe what a document IS. Frontmatter describes everything about it. Git tracks its full history. Nothing is duplicated. Nothing can disagree.

</div>

<div id="folder-soul-convention" class="section principle" aria-labelledby="heading-12">

## 12. Folder SOUL.md Convention

Any folder representing a coherent body of work should have a SOUL.md, a control document that defines voice, constraints, and narrative.

Without it, folders drift. Twenty documents follow one tone. A twenty-first contradicts them all because the author did not know what the folder was trying to say.

The rule: on entering any folder, check for a SOUL.md. If present, read it before editing or creating any file. The SOUL defines the voice, the constraints, and the story. Everything in that folder must be consistent with it.

</div>

<div id="write-like-a-blog" class="section principle" aria-labelledby="heading-13">

## 13. Write Like a Blog

The human-readable section of every cog should read like a well-written blog post. Informative, not technical. Editorial and authoritative. Storytelling and honest.

A cog has two sections: YAML frontmatter for machines and markdown for humans. If the markdown reads like a specification, both audiences are consuming the same dry, structured content, and neither is well served. The machine gets better value from structured YAML. The human gets better value from narrative prose.

The test: could this section be published as a blog post that someone would actually want to read? If not, rewrite it.

</div>

<div id="any-document-can-be-a-cog" class="section principle" aria-labelledby="heading-14">

## 14. Any Document Can Be a Cog

Any document can become a cog. Add YAML frontmatter and it is machine-readable. That is the whole barrier to entry.

But there is a cost equation hiding in that simplicity. When the metadata is strong, rich description, clear tags, explicit relationships, an AI agent reads the frontmatter and knows what to do. When the metadata is weak, the agent has to read the entire document to understand what it is. That is compute spent because the metadata was not strong enough.

A cog with three fields works. A cog with rich metadata works better and costs less to use. Every field you add to the frontmatter is a question an AI agent does not have to answer by reading your prose.

</div>

<div id="use-existing-standards" class="section principle" aria-labelledby="heading-15">

## 15. Use Existing Standards

Never invent when you can adopt. Every new convention is cognitive overload for humans, and we design for both.

Everything that benefits SEO, GEO (Generative Engine Optimisation), accessibility, and usability also benefits MX. Established web standards, HTML semantics, WCAG, Schema.org, Open Graph, Dublin Core, `robots.txt`, `sitemap.xml`, come first. MX adds governance and lifecycle metadata where those standards leave gaps. MX never duplicates or replaces what existing standards already provide.

The rule: before creating anything new, ask whether a standard or convention already exists. If it does, use it. If it almost fits, extend it. Only if nothing exists do you invent, and then you document why.

</div>

<div id="cogs-all-the-way-down" class="section principle" aria-labelledby="heading-16">

## 16. Cogs All the Way Down

There is an old story about a scientist giving a lecture on cosmology. Afterwards, an elderly woman tells him he is wrong, a giant turtle holds up the world on its back. "And what holds up the turtle?" he asks. "It is turtles all the way down," she replies.

MX is cogs all the way down. The machine describes itself with a cog. The repository describes itself with cog-shaped metadata. The folder describes itself. The document describes itself. The script describes itself. Every level of the stack uses the same pattern: structured metadata for machines, readable prose for humans.

The point is consistency rather than cleverness. When every level speaks the same language, an AI agent can navigate from the machine to the metadata without learning a new format at each layer. One pattern, learned once, applied everywhere.

</div>

<div id="output-introduces-itself" class="section principle" aria-labelledby="heading-17">

## 17. Output Introduces Itself

Every piece of machine-readable output must be self-describing.

When a tool produces a snapshot, it does not output a bare array. It wraps the data in a metadata envelope: name, description, content type, source, version, timestamp, and a runbook explaining exactly how the snapshot was created. Any reader, human or AI, encountering this output for the first time knows what it is, where it came from, and how it was generated.

The rule: if a script or API produces structured output, wrap it in a metadata envelope. The output should never need a separate README to explain itself.

</div>

<div id="embrace-and-extend" class="section principle" aria-labelledby="heading-18">

## 18. Embrace and Extend

MX does not replace existing metadata conventions. It reads what is already there and adds an identity layer on top.

Every file type has its own conventions. JavaScript has JSDoc. HTML has meta tags. CSS has comments at the top. These conventions have been around for decades. They work. MX does not replace them.

What MX adds is governance: name, purpose, status, content type. The pattern is two steps: **embrace** what the file already says, then **extend** with MX governance fields. Never duplicate. The result: a file that works exactly as before for tools that do not understand MX, and is fully machine-readable for tools that do.

</div>

<div id="design-for-the-worst-agent" class="section principle" aria-labelledby="heading-19">

## 19. Design for the Worst Agent

You cannot detect which AI agent is visiting. User-Agent strings are spoofable. The agent might be a server-side model with no JavaScript execution. It might be a local model with fewer than 100 million parameters and a tiny context window. It might be a browser extension with full DOM access but no ability to follow links.

The principle: design for the agent with the least capability. If the worst agent can understand the page, so can every other. This means: critical information in the HTML, not locked behind JavaScript. Explicit structure, not inferred relationships. Redundancy across formats, the same fact in meta tags, Schema.org JSON-LD, and visible text, because agents vary in which parts of the page they read.

This is strategic redundancy for an audience you cannot predict, rather than over-engineering.

</div>

<div id="convergence" class="section principle" aria-labelledby="heading-20">

## 20. Convergence

Patterns that work for one audience consistently serve all.

Semantic HTML helps screen readers AND AI agents. Clear heading hierarchy helps keyboard navigation AND automated parsing. Schema.org structured data helps search engines AND language models. Accessible form labels help disabled users AND browser automation agents. Good SEO helps human searchers AND AI citation systems.

This convergence is not coincidental. It reflects a shared underlying truth: explicit, structured, unambiguous content is universally comprehensible. When you build for accessibility, you get machine readability as a side effect. When you build for MX, you get accessibility as a side effect.

The principle: never treat SEO, accessibility, usability, and MX as separate workstreams. They are the same workstream viewed from different angles.

</div>

------------------------------------------------------------------------

Bonus Principle: Timeless Prose

<div id="timeless-prose" class="section principle" aria-labelledby="heading-timeless">

## Timeless Prose

Documents should read as if they have always existed in their current form.

Phrases such as "this update includes", "previously, we used" and "migrated from" anchor content to a moment in time. When that moment passes, the document reads like a changelog instead of a reference.

The fix: state what IS, not what CHANGED. The reader does not need to know what came before. They need to know what to do now.

</div>

------------------------------------------------------------------------

<div class="section explore" aria-labelledby="explore-heading">

## Explore

- [The Books](https://mx.allabout.network/books/), MX: The Protocols and MX: The Handbook
- [Key Principles](https://mx.allabout.network/learn/key-principles.html), the standards MX defers to at the discovery layer and the governance envelope MX adds above them
- [How These Principles Changed How I Build](https://mx.allabout.network/blog/principles-changed-how-i-build.html)

</div>

</div>
