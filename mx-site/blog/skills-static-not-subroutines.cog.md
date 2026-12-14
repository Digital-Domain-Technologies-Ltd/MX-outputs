---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Claude Code Skills Are Static Snapshots, Not Dynamic Subroutines"
description: "A Claude Code skill captures its source at creation time. It does not re-read on each invocation. Knowing this prevents shipping outdated automation."
author: "Tom Cranstoun"
created: "2026-05-12"
modified: "2026-11-10"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/skills-static-not-subroutines.cog.md
  servedAt: https://mx.allabout.network/blog/skills-static-not-subroutines.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "A Claude Code skill captures its source at creation time. It does not re-read on each invocation. Knowing this prevents shipping outdated automation."
  x-mx-twinOf: https://mx.allabout.network/blog/skills-static-not-subroutines.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/skills-static-not-subroutines.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/skills-static-not-subroutines.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Claude Code Skills Are Static Snapshots, Not Dynamic Subroutines

**Claude Code skills are static snapshots, not dynamic subroutines.** Understanding this architectural principle matters when you build skills that need to stay current, and it matters at least as much when the model underneath them is upgraded or the system prompt that runs every session is revised. The skill is the part that stays put. It is the difference between a skill that ages well and one that quietly produces wrong output six months later, and it is also the contract that stops an upstream model release from silently re-shaping your workflow.

## The static-snapshot model

When a Claude Code skill is created, here is what actually happens:

1. **The skill author reads the authoritative source** at creation time.
2. **Patterns are extracted** from that source.
3. **Instructions are hard-coded** into the skill file (`.claude/skills/*/SKILL.md`).
4. **The skill is locked into time**: it captures the source's state at the moment it was written.

If the authoritative source changes after the skill is created, **the skill does not know about it**. The skill continues executing with its original instructions, unaware that the underlying patterns or requirements have moved on.

## Why this matters

### Example: the `/create-blog` skill

Consider a skill that generates blog posts following a specific HTML template:

``` markdown
# /create-blog skill (created January 2026)

When generating blog HTML:
1. Use semantic HTML5 structure
2. Include Schema.org JSON-LD with `@type: "BlogPosting"`
3. Add WCAG 2.1 AA contrast ratios
4. Generate SVG social media cards
```

If the blog template file changes in March to require new metadata fields or a different Schema.org type, **the skill still uses the January instructions**. It does not re-read the template file on each invocation. It uses the hard-coded instructions written into it at creation time.

### The subroutine misconception

In traditional programming, a subroutine might look like this:

``` javascript
function generateBlog() {
  const template = readFile('blog-template.html'); // re-reads EVERY time
  const requirements = parseTemplate(template);
  return applyRequirements(requirements);
}
```

Claude Code skills **do not work this way**. They are more like:

``` javascript
// Created once at skill creation time
const SKILL_INSTRUCTIONS = `
  Use these requirements from blog-template.html (snapshot from Jan 2026):
  - Semantic HTML5 structure
  - Schema.org BlogPosting
  - WCAG 2.1 AA contrast
`;

function createBlogSkill() {
  return SKILL_INSTRUCTIONS; // same instructions every time
}
```

## Implications for skill maintenance

### 1. Skills require manual updates

When authoritative sources change, skills must be **manually regenerated**:

- Re-read the updated source.
- Extract new patterns.
- Update the skill file with current instructions.
- Test to confirm compatibility.

### 2. Skills can become outdated

A skill written in January 2026 may be obsolete by June 2026 if:

- The authoritative source adds new requirements.
- Practice moves on (for instance, new WCAG guidelines).
- Templates change structure.
- APIs introduce new fields.

### 3. Documentation drift

The worst scenario: **the skill's instructions contradict the current authoritative source**. A user who follows the skill's guidance ships output that violates current standards, and the skill is the one telling them everything is fine.

## Practices that age well

### Include version references

Record when the skill was written and which version of the source it captured:

``` markdown
# /audit-site skill

Created: 2026-01-15
Source: docs/architecture/audit-workflow.md (v2.3.0)
Last verified: 2026-01-15
```

### Embed source content where you can

Instead of saying "follow the patterns in X document", **include the actual patterns** in the skill:

**Fragile:**

> "Follow the HTML validation rules in `appendix-d-ai-friendly-html-guide.txt`."

**Strong:**

> "Validate HTML using these rules: 1. All images must have alt text. 2. Form inputs must have associated labels. 3. Links must have descriptive text..."

The embedded version is older the moment the source changes, but at least the skill is honest about what it is doing and the diff is visible. A pointer to a moving target hides the drift.

### Audit skills on a schedule

Treat skills like any other code asset:

- Review quarterly for accuracy.
- Compare against the current authoritative source.
- Update when discrepancies show up.
- Record changes in a skill changelog.

## From observed agent to deterministic script

The same logic that makes a static snapshot a virtue points at a practice for getting there. When a task is new and the right shape is not yet clear, I run an agent on it. The agent is observed, every step is logged, every input and output is instrumented. After a handful of runs, the steady-state shows itself: the parts the agent does the same way every time, and the parts where it drifts.

That steady-state is what becomes the deterministic script. Anything the agent did twice the same way is now code; anything that drifted gets a named decision, not a silent re-run. The skill that ships is the script, not the agent loop, and that is what gives downstream consumers the static snapshot they can rely on.

One detail matters: a small LLM judgement pass at the very end is acceptable when a genuinely qualitative verdict is needed, for example, "is this report readable" or "does this prose match the house voice". That pass is bounded, single-shot, and clearly separated from the deterministic core. The bulk of the work is reproducible bytes; the judgement pass is the only part the model is responsible for, and its scope is named in the skill so a reader can see exactly where determinism ends.

This is how a skill earns the right to be a static snapshot. The agent did the exploration once, the script encodes what the agent learned, and the only live model call is the one part that resists encoding.

## When static behaviour is the right answer

Static snapshots are not always a limitation. They give you **stability**:

- Consistent behaviour across skill invocations.
- No surprise changes from external source updates.
- Predictable output for testing and validation.
- Version control of the skill's logic.

For workflows where stability matters most (regulatory compliance, reproducible builds, audit trails), the static behaviour is the feature, not the bug. The trade-off is manual maintenance effort.

### Insulation from model and system-prompt churn

The same principle cuts in the other direction. The model and its system prompt can shift underneath the user, and a static skill is the part that does not move. When the underlying model is upgraded, or when the system prompt that runs every Claude Code session is revised, every skill the user has written continues to execute its captured instructions. The work invested in writing the skill is not silently re-interpreted by a model whose defaults have moved on.

In the AI and LLM race this matters more than it sounds, because the cadence is high. Anthropic shipped Claude Opus 4.7 on 16 April 2026, less than a month before this post was written, and a public diff of its system prompt against Opus 4.6 shows real behaviour changes: the model is less inclined to push for another turn when a user signals they are done, it now prefers calling an available tool to resolve ambiguity rather than asking the user to look something up, and the naming for the platform itself was tidied up. None of those changes are wrong; all of them are improvements; every one of them is the kind of upstream shift that would re-shape ad-hoc behaviour for any workflow that relied on the model's defaults rather than its own captured instructions.

A skill whose instructions are written down is insulated from that drift, for better or worse. The skill does the same thing on 4.7 that it did on 4.6, and the user decides when to adopt the new behaviour by editing the skill, not by living with a silent change. Model and system-prompt revisions of this size are a normal part of the cadence, not an exception. The skill is the contract between the user and the model. When the model changes underneath, the contract is still legible, and the diff between the old behaviour and the new behaviour is something the user can read on a date of their choosing.

## Conclusion

Claude Code skills are useful automation, but they are **static snapshots, not dynamic subroutines**. When writing one:

1. Accept that you are capturing a moment in time.
2. Record the source version and the creation date.
3. Embed the authoritative content directly when you can.
4. Plan for regular skill maintenance.
5. Test skills against current sources on a schedule.

Skills are locked into time at creation. Recognising the constraint is what stops a skill from quietly producing wrong output long after the source it was written from has moved on, and it is also what keeps the user's work intact when the model or its system prompt is revised underneath. In a race where model releases land every few weeks, that insulation is the point.
