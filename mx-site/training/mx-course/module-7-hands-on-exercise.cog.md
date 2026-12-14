---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Module 7: Hands-On Exercise | MX Foundations Course"
description: "Make one small page ready for machines, start to finish: a metadata block, structured data, an index entry, a markdown twin and a corroborated claim, then check your own work against a list."
author: "Tom Cranstoun"
created: "2026-12-06"
modified: "2026-12-06"
type: "article"
tags: ["training", "course", "mx", "exercise", "hands-on", "metadata", "structured-data"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/training/mx-course/module-7-hands-on-exercise.cog.md
  servedAt: https://mx.allabout.network/training/mx-course/module-7-hands-on-exercise.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  contextProvides:
    - "Module 7 of the MX Foundations Course: a hands-on exercise that takes an invented bakery page through a metadata block, structured data, a machine index entry, a markdown twin and a corroborated claim, with a checklist for the learner's own work."
  x-mx-twinOf: https://mx.allabout.network/training/mx-course/module-7-hands-on-exercise.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/training/mx-course/module-7-hands-on-exercise.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/training/mx-course/module-7-hands-on-exercise.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Module 7: Hands-On <span class="accent">Exercise</span>

[Course home](https://mx.allabout.network/training/mx-course/) | [Previous: Module 6](https://mx.allabout.network/training/mx-course/module-6-ax-audits.html)

## Learning outcomes

After this exercise you can:

- write a Machine Experience (MX) metadata block for a real page and justify each field;
- add structured data that agrees with the page;
- write a useful entry for a machine index;
- ground one claim in an outside source and say what it does and does not prove;
- check your own work against a list.

## The scenario

Marcus builds sites for small shops. His client, the Hollin Lane Bakery, has a single page that reads as follows. The bakery, its address and its details are invented for this exercise.

> **Opening times.** We are open Tuesday to Saturday, 7:00 to 15:00. We close on Sunday and Monday. On bank holidays we open 8:00 to 12:00. Our sourdough contains wheat, rye, and sesame. Call 01632 960000 to order for a group of ten or more.

The page has a heading and this paragraph. It has no metadata, no structured data, no author, no date, and no entry in any index. A shopper's assistant was once asked when the bakery opens and gave a wrong answer taken from an old review. Your job is to make the page ready for machines.

## Tasks

Work in order. Use a text editor. You do not need a server.

### Task 1. Write the metadata block

Write the top section for the markdown source of this page. Include the identity fields, the top-level classification fields, and an `mx:` block with at least status, audience, stability, and purpose. Choose a `type` and some `tags`. Make the dates real: use today's date for `created` and `modified`.

Ask of every field: what would a machine do differently because of it?

### Task 2. Add structured data

Write a JSON-LD block using a Schema.org type that fits a bakery. Include its name and opening hours. Check that your hours say the same thing as the paragraph, including the closed days. If you cannot express the bank holiday hours in the block you chose, say so in a note and leave them out rather than guess.

### Task 3. Write an index entry

Write a two-line entry for the bakery's `llms.txt`: one line saying what the site is, one link with a description of the opening-times page. Write the description so that a machine that read only that line would know whether to open the page.

### Task 4. Describe the twin

The markdown twin of this page needs a metadata block and a first line that points back to the HTML page and the index. Write the first line. Then say in one sentence how you would keep the twin from drifting away from the page.

### Task 5. Corroborate one claim

The page says the sourdough contains wheat, rye, and sesame. A shopper with an allergy may act on that. Name the outside source that could independently state the ingredients, such as a supplier's declaration or the bakery's registered food information, and describe the exact statement you would point to. Then answer: if the bakery cannot supply one, what should the page say about the status of the claim?

### Task 6. State the limits

Write three sentences for the bakery owner explaining what you did and what it does not guarantee. Name the work as readiness for machines, and leave out any promise of a ranking, a citation or another result.

## Check your work

Go through the list. Each item is yes or no.

- Every top-level identity field is present, and the dates are written year, month, day.
- Every field name uses camelCase and none contains a hyphen.
- Each field in the `mx:` block has a reason you can state in one sentence.
- The JSON-LD parses, and every value in it matches the page.
- Nothing in the structured data is a guess.
- The index description tells a machine whether to open the page.
- The twin has one source, so the words cannot drift.
- The claim about allergens points to an outside statement, or the page says plainly that it is asserted only.
- The closing note makes no promise about results and does not use the word compliance for the work.

If you answered no to any item, fix it and check again. A model answer will be added to this module after review.

## Where next

You now have the working method: say what a file is, publish it so a machine can find it, ground its claims, and have the result looked at by someone who did not write it. For a full set of references and the standards behind each module, start with the specification index.

## Further reading

- [MX specifications](https://mx.allabout.network/specs/)
- [Learn MX, the self-guided lessons](https://mx.allabout.network/learn/)
- [Schema.org](https://schema.org/)
- [How to buy: the MX books](https://mx.allabout.network/books/)
- [How to consult](https://mx.allabout.network/about/contact.html)

[Course home](https://mx.allabout.network/training/mx-course/) | [Previous: Module 6](https://mx.allabout.network/training/mx-course/module-6-ax-audits.html)
