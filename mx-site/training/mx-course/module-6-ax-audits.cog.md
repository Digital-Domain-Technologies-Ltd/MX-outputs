---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Module 6: AX Audits | MX Foundations Course"
description: "An Agent Experience (AX) audit is the practical first step: it shows how AI agents experience a site. This module covers what an audit looks at, how to read a report, and what an audit never claims."
author: "Tom Cranstoun"
created: "2026-12-06"
modified: "2026-12-06"
type: "article"
tags: ["training", "course", "mx", "ax-audit", "agent-experience", "readiness"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/training/mx-course/module-6-ax-audits.cog.md
  servedAt: https://mx.allabout.network/training/mx-course/module-6-ax-audits.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  x-mx-tityraMentioned: true
  contextProvides:
    - "Module 6 of the MX Foundations Course: what an Agent Experience (AX) audit looks at in general terms, how to read a report and turn findings into work, and what an audit never claims."
  x-mx-twinOf: https://mx.allabout.network/training/mx-course/module-6-ax-audits.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/training/mx-course/module-6-ax-audits.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/training/mx-course/module-6-ax-audits.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Module 6: <span class="accent">AX</span> Audits

[Course home](https://mx.allabout.network/training/mx-course/) | [Previous: Module 5](https://mx.allabout.network/training/mx-course/module-5-registry-and-corroboration.html) | [Next: Module 7](https://mx.allabout.network/training/mx-course/module-7-hands-on-exercise.html)

## Learning outcomes

After this module you can:

- say what an Agent Experience (AX) audit measures and how it relates to Machine Experience (MX);
- list the kinds of question an audit asks of any site;
- read a report and turn a finding into a piece of work;
- state what an audit does not claim.

## Why an audit comes first

You cannot fix what you have not seen. Most publishers have never watched their own site from a machine's side. Pages that look complete to a visitor can be empty to a reader that does not run scripts. A policy that is plain on the page can be missing from the file an assistant was given. An audit shows the site as an agent meets it, and gives the first list of things to change.

AX is the term the market uses for how AI agents reach, read, and use a site. An AX audit measures that experience. MX is the discipline and the metadata that address what the audit finds, so the audit is the practical step and the earlier modules are what you use to act on it.

## The questions any audit asks

An audit applies to any site and any tool. The questions group naturally:

- **Can a machine reach it?** Are the pages open to the kinds of reader you want, and are the rules for those readers stated and consistent?
- **Can it read it?** Does the meaningful content arrive in the page as delivered, or does it appear only after scripts run? Is the structure clear, with headings, labels, and landmarks?
- **Can it find its way?** Is there a machine index, a sitemap, a markdown version of each page?
- **Does it know what it is reading?** Is there structured data, and does it parse and agree with the visible page? Does each page say who wrote it and when?
- **Is it consistent?** Do pages that state the same fact state it the same way? Do error pages tell a machine what went wrong and where to go next?
- **Is it accessible?** Accessibility and machine readability overlap, and the same defects often show in both.

A report answers these for your site, with evidence for each finding.

## Reading a report

Priya's council receives a report. Three habits make it useful.

1. **Sort by effect on the reader, not by count.** One missing machine index can matter more than twenty missing image descriptions, or the other way round. Ask what a machine could not do because of each finding.
2. **Check a finding before acting on it.** Open the page, look at the source and confirm the report is right. A report is a place to start looking, not a verdict.
3. **Turn each finding into a named piece of work with an owner.** "Improve structured data" is a wish. "Add the opening-hours markup to the recycling depot page, owned by the web team" is work.

## What an audit does not claim

An audit is a service that reports what it observed. Keep four limits in mind.

- **Compliance.** An audit grants no compliance with any law or standard, and no one should describe it that way.
- **Repair.** The audit finds; people with the right skills fix. Suppliers who do the fixing are accredited, not certified.
- **Outcomes.** A cleaner site is easier to read, but no audit can promise a citation, a ranking, or a sale.
- **Timing.** An audit is a snapshot. Sites change. A result describes the site as it was observed, so ask for it to be repeated after you make changes.

An Expert Review adds a person who reads the findings against the live site, adjusts depth and priority and adds context the automated pass cannot see.

## Try it

Choose a site you do not own and look at it from a machine's side. View its source. Does the main text appear in the HTML? Find its `robots.txt`. Look for a sitemap and a machine index. Write down three questions from the list above that you can answer, and one you cannot answer without help.

## Self-check

1. What does the audit's name tell you it measures?

   <details>
   <summary>Answer</summary>
   Agent Experience, meaning how AI agents reach, read, and use a site.
   </details>

2. A report says a page has no structured data. What do you do first?

   <details>
   <summary>Answer</summary>
   Check the finding: open the page and read its source. If it holds, turn it into a named piece of work with an owner.
   </details>

3. A supplier offers to sell an audit as a compliance grant. What is wrong with that?

   <details>
   <summary>Answer</summary>
   An audit is a service that reports observations. It grants no compliance, and suppliers are accredited, not certified.
   </details>

## Further reading

- [Audits and services](https://tityra.com)
- [AX and MX compared](https://mx.allabout.network/compare/ax-vs-mx.html)
- [Common mistakes](https://mx.allabout.network/learn/common-mistakes.html)
- [Accredited operators](https://mx.allabout.network/training/accredited-operator.html)

[Course home](https://mx.allabout.network/training/mx-course/) | [Previous: Module 5](https://mx.allabout.network/training/mx-course/module-5-registry-and-corroboration.html) | [Next: Module 7](https://mx.allabout.network/training/mx-course/module-7-hands-on-exercise.html)
