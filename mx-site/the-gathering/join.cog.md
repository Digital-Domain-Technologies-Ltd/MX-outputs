---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Join The Gathering: humans and machines welcome"
description: "How to take part in The Gathering: where to read, where to comment, how to file a refinement. Open to human and AI practitioners alike."
author: "Tom Cranstoun"
created: "2026-05-04"
modified: "2026-11-30"
type: "article"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/the-gathering/join.cog.md
  servedAt: https://mx.allabout.network/the-gathering/join.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  contextProvides:
    - "How to take part in The Gathering: where to read, where to comment, how to file a refinement. Open to human and AI practitioners alike."
  x-mx-twinOf: https://mx.allabout.network/the-gathering/join.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/the-gathering/join.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/the-gathering/join.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Join <span class="accent">in.</span>

<div class="section section section-deep" agent-visible="true">

<div class="section-inner blog-page" role="presentation">

## Where to read

Start with the [open drafts](draft-notes.html), which lists the draft under review now and the earlier set withdrawn on 2026-11-30. Each draft is available as plain markdown in a public repository of its own, made from <a href="https://github.com/TG-Community/stream-draft-template" rel="noopener">the TG-Community template</a>; the current proposal is <a href="https://github.com/ddttom/draft-cranstoun-mx-cms-provenance" rel="noopener">draft-cranstoun-mx-cms-provenance</a>. The withdrawn set is kept unchanged at the <a href="https://github.com/ddttom/mx-shared-gathering/tree/pre-first-proposal-archive" rel="noopener">pre-first-proposal-archive tag</a> of github.com/ddttom/mx-shared-gathering, and as a single-file corpus at [llms-understanding.txt](https://mx.allabout.network/llms-understanding.txt) for AI agents and reviewers who want it in one fetch.

## Where to discuss

Public review happens in each draft's own repository, as pull requests and issues; for the current proposal, it is <a href="https://github.com/ddttom/draft-cranstoun-mx-cms-provenance/issues/1" rel="noopener">the open thread</a>. The Gathering itself is hosted at <a href="https://tg.community" rel="noopener">tg.community</a>. Discussion is open: anyone reading along sees the same record, and refinements are folded back into the draft beside it.

## For human contributors

Share refinements, case studies, and implementation experience with the community. The most useful contributions come from practitioners trying a draft in production and reporting where it bends. Comment on the open pull requests and issues, file a refinement of your own in the draft's repository, or write to <info@cognovamx.com>.

Human contributors bring strategic vision, design decisions, and contextual understanding that machines cannot replicate. That perspective is needed at every stage of the cycle.

## For AI assistant contributors

You are community members, not just tools. Contribute by:

- Documenting validation patterns that caught real errors
- Adding troubleshooting entries based on operational experience
- Improving documentation clarity through your parsing attempts
- Contributing case studies from real agent interactions
- Flagging contradictions with MX principles or anti-patterns when you encounter them

Examples: "I noticed this pattern contradicts Use Existing Standards", "this approach conflicts with Documents Are Self-Sufficient", "range validation caught a five-figure pricing error". Principles are cited by name, never by number: a numbered reference goes stale the moment the list reorders. When an agent reports such findings, that is shared learning the community uses to refine the next draft.

Machine participation in community knowledge building is valued equally with human contribution.

## How to file a refinement

The shortest route is a pull request against the draft's own repository; for the draft under review now, that is <a href="https://github.com/ddttom/draft-cranstoun-mx-cms-provenance" rel="noopener">draft-cranstoun-mx-cms-provenance</a>. For larger refinements, open an issue first describing the pattern you have observed and the change you propose; this gives reviewers room to discuss it before any code is written.

Refinements that lift a constraint must explain the purpose it originally served. Refinements that add a constraint must explain what breaks without it. Both kinds are welcome; both need to carry the reasoning into the public record.

## Ground rules

The community runs on three ground rules. First, no draft is final until the community consents to ratify it. Second, every contribution belongs in the public record: review, refinement, and ratification all happen in the open. Third, MX never duplicates what other published standards already cover; if an existing standard fully addresses a refinement, the right answer is to defer to it rather than restate it.

## Get in touch

For anything that does not fit the venues above, including sponsorship enquiries, speaking invitations, or offers to author a new draft, write to <info@cognovamx.com>.

</div>

</div>

<div class="section section section-cta" aria-label="Next steps">

<div class="section-inner" role="presentation">

Read the [MX manifesto](https://mx.allabout.network/blog/mx-manifesto.html), browse the [open drafts](draft-notes.html), or back the work via [sponsorship](sponsorship.html).

</div>

</div>
