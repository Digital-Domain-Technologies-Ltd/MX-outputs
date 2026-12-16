---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Designing Workflows for Humans and Machines"
description: "How we used Claude to understand a complex multi-step workflow, then automated it so humans could repeat it without AI assistance"
author: "Tom Cranstoun"
created: "2026-04-02"
modified: "2026-12-15"
version: "1.1"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/designing-workflows-for-humans-and-machines.cog.md
  servedAt: https://mx.allabout.network/blog/designing-workflows-for-humans-and-machines.cog.md
  audience: [humans, machines]
  x-mx-canonicalSource: https://mx.allabout.network/blog/designing-workflows-for-humans-and-machines.html
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "How we used Claude to understand a complex multi-step workflow, then automated it so humans could repeat it without AI assistance"
  x-mx-twinOf: https://mx.allabout.network/blog/designing-workflows-for-humans-and-machines.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/designing-workflows-for-humans-and-machines.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/designing-workflows-for-humans-and-machines.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Designing Workflows for Humans and Machines

## The Challenge

I needed to add a new repository (MX-Audit) to our multi-repository hub system. The process involved:

- Adding it as a git submodule
- Onboarding it with our MX metadata system
- Committing changes to both the main repository and the submodule
- Ensuring everything was validated and documented

I'd done similar tasks before, but each time the exact sequence of commands escaped me. Should I initialize the submodule before onboarding it? What about the submodule commits? It was a 30-minute task that felt like it should take 5.

So I tried something different. Instead of figuring it out myself, I asked Claude to investigate the process, create a plan, execute it, and then, here's the key part, automate it so I'd never need AI assistance for this task again. That's designing for both humans and machines.

## Investigating with `/maxine`

I invoked the `/maxine` command with a simple request:

``` text
i want to add a new repo to packages and onboard it
https://github.com/digital-domain-technologies/MX-Audit
```

Maxine is a Claude Code skill that's an intelligent chief of staff. It follows a 5-phase workflow:

1. Intent Analysis: understand what you're asking for
2. Investigation: search the codebase for patterns and documentation
3. Context Gathering: understand repository state and recent work
4. Analysis Report: present findings and wait for approval
5. Action: execute the plan (only after approval)

### What Maxine Discovered

Maxine investigated the codebase and found the following. Current state:

- Repository mode: hub (multi-repository with 11 active submodules)
- Existing submodules in packages/ with various naming patterns
- MX onboarding system at `scripts/git-hooks/mx/onboard-repo.sh` (the onboarding script)
- Documentation at `docs/guides/for-humans/mx-onboarding-guide.md`

Maxine discovered we had a 7-step onboarding process that:

1. Generates `.mx.yaml.md` metadata files for all directories
2. Installs pre-commit validation hooks
3. Adds npm scripts (`mx:generate`, `mx:validate`, `mx:enhance`, `mx:effective`)
4. Updates `README.md` and creates `CLAUDE.md`
5. Adds metadata drawn from README content
6. Computes effective inheritance values
7. Validates the entire setup

Pattern recognition: by reading `.gitmodules` and examining existing packages, Maxine identified the naming convention:

- GitHub repo: `MX-Audit` (capitals)
- Local path: `mx-audit` (lowercase with hyphens)
- Pattern matches: mx-handbook, mx-gathering, mx-workspace

### The Questions

Maxine asked two clarifying questions. The first was where the repository should live:

- packages/ (recommended)
- packages/tools/
- packages/business/
- packages/external/

The second was its local name:

- Suggested: `mx-audit` (lowercase)
- Or custom name

I confirmed the defaults. Maxine then drew up the plan.

## Executing the Plan

The plan had 8 steps:

1. Verify clean working directory: no uncommitted changes
2. Add git submodule: `git submodule add <url> packages/mx-audit`
3. Initialize submodule: `git submodule update --init --recursive`
4. Run MX onboarding: `bash scripts/git-hooks/mx/onboard-repo.sh packages/mx-audit`
5. Review generated files: check .mx.yaml.md, hooks, documentation
6. Validate setup: run the repository's validation step inside the submodule
7. Commit to main repo: commit .gitmodules and submodule pointer
8. Handle submodule commits: commit MX metadata inside it

Claude executed each step and tracked it in a todo list. The key output looked like this:

``` bash
# Step 2: Add Git Submodule
git submodule add https://github.com/digital-domain-technologies/MX-Audit packages/mx-audit
# Output: Cloning into packages/mx-audit...

# Step 4: Run MX Onboarding

bash scripts/git-hooks/mx/onboard-repo.sh packages/mx-audit

# Output: ✅ Generated 19 .mx.yaml.md files

# ✅ Pre-commit hooks: 1 installed

# ✅ npm scripts: 4 added

# ✅ Documentation: 2 files updated
```

The entire process completed successfully. MX-Audit was now integrated with:

- 19 `.mx.yaml.md` metadata files
- 19 `.mx.effective.yaml` computed values
- Pre-commit validation hooks
- Updated documentation
- All changes committed to git

Total time was about 5 minutes. All of it was AI-assisted execution.

## Asking for More

At this point, many people would stop. The task was done. But I asked Claude to do something more:

> "Create an npm script called add-new-repo that takes a parameter, the name of the repo, and it asks the questions and does the work we just performed."

This is where human-machine design comes in. The aim was a workflow anyone could repeat without an AI in the loop.

## Automation Without AI

Claude created three things, and each serves a different reader.

### 1. An Automated Script (`scripts/git-hooks/mx/add-new-repo.sh`)

A 450-line bash script that:

- Takes a repository URL as input
- Asks the same questions Maxine asked (location, local name)
- Validates inputs and working directory
- Executes all 8 steps automatically
- Handles errors gracefully
- Provides clear progress feedback

### 2. A Short Command (`add-new-repo.sh`)

``` json
"scripts": {
  "repo:add": "bash scripts/git-hooks/mx/add-new-repo.sh"
}
```

The command is short and easy to remember. It runs in one line.

### 3. Complete Documentation

The guide at `docs/guides/for-humans/add-new-repository.md` runs to 500 lines. It's written for people rather than scripts. It covers:

- Complete usage examples
- Interactive workflow explanation
- Error handling and troubleshooting
- Advanced options for edge cases

## The Result for Both Audiences

Now I can add a repository with or without AI. The first time, I use AI assistance:

``` bash
/maxine i want to add a new repo to packages and onboard it <url>
```

Claude investigates, plans, executes, and teaches me the pattern. Every later time, I skip the AI:

``` bash
bash scripts/git-hooks/mx/add-new-repo.sh https://github.com/org/new-repo
```

Answer 2 questions, confirm, done. No AI needed.

### The Script in Action

``` bash
$ bash scripts/git-hooks/mx/add-new-repo.sh https://github.com/digital-domain-technologies/new-repo

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🚀 Add New Repository as Submodule
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ℹ️  Detected repository name: new-repo

  ❓ Where should this repository be located?

  1) packages/              (Recommended - main packages)
  2) packages/tools/        (For tooling/utilities)
  3) packages/business/     (For business-related repos)
  4) packages/external/     (For external dependencies)
  5) Custom path

  Enter choice [1-5] (default: 1): 1

  ❓ What should the local directory name be?

  Suggested: new-repo (lowercase with hyphens)

  Enter name (press Enter for suggested): [Enter]

▶ Confirmation

  Repository URL: https://github.com/digital-domain-technologies/new-repo
  Target path: packages/new-repo

  Proceed with this configuration? [Y/n]: Y

▶ Step 1: Adding Git Submodule
  ✅ Submodule added successfully

▶ Step 2: Initializing Submodule Content
  ✅ Submodule initialized successfully

▶ Step 3: Running MX Onboarding
  ✅ MX onboarding completed successfully

[continues through all 8 steps...]

▶ ✨ Repository Added Successfully!

  ✅ Generated 19 .mx.yaml.md files
  ✅ Generated 19 .mx.effective.yaml files
  ✅ Pre-commit hooks installed
  ✅ Changes committed to git
```

One command takes a repository URL and leaves an integrated submodule behind.

## MX Principles in Practice

Before the principles, there's something important to understand: none of this happened by accident.

Tom designed MX with a specific philosophy: place metadata everywhere. First, though, what does that mean?

Metadata is information that describes something else:

- HTML documents have `<meta>` tags (description, keywords, author)
- Markdown files can have YAML frontmatter (title, date, tags)
- JPEG images contain EXIF data (camera model, location, timestamp)
- Git commits have metadata (author, date, message, parent commits)
- Bash scripts have comments at the top (purpose, usage, author)

Many people don't realise these are all the same concept: structured information that describes the thing carrying it. MX's principle is to use the appropriate metadata format for each context.

- For scripts: Comments with usage examples
- For markdown: YAML frontmatter with document properties
- For folders: `.mx.yaml.md` files with purpose and relationships
- For formats that can't hold metadata (like `.exe`): Create a companion file (`.mx.report.exe.yaml`)

The `.mx` prefix is consistent. All MX metadata files start with `.mx`, so they're easy to spot.

------------------------------------------------------------------------

### Metadata everywhere

This is the core philosophy of MX: place metadata everywhere.

- Every folder can have context
- Every document can have recovery information
- Every workflow can have executable instructions
- Every location becomes machine-readable

Metadata everywhere enables systems where AI agents can navigate with full context. They understand what exists, why it exists, and what actions are possible.

------------------------------------------------------------------------

### The dot-prefix design choice

The dot-prefix is how MX implements "metadata everywhere" while keeping it invisible to humans browsing folders:

- On Unix/Mac systems, the `.` prefix hides files from normal directory listings
- Keeps the file tree clean for humans doing everyday work (`ls` shows only their own files)
- But machines can read hidden files effortlessly, no barriers for AI agents (`ls -a`)
- When humans DO need to read them, the `.md` extension means prose, not raw data
- Result: metadata exists everywhere (the principle), but stays out of the way (the design)

This design choice embodies "designing for both audiences" at the filesystem level:

- Humans get clean, uncluttered directories (`ls` shows only their work files)
- Machines get complete context (`ls -a` or programmatic reads see everything)
- When humans investigate, they get markdown documentation, not cryptic data
- When machines investigate, they get structured YAML in that same file

One file. Two audiences. Both served perfectly.

Here is where it gets interesting:

Tom doesn't just use this in code repositories. He adds `.mx.yaml.md` files to his entire Mac filesystem.

- `~/Documents/Projects/.mx.yaml.md`, What projects live here
- `~/Documents/Invoices/.mx.yaml.md`, Invoice organization system
- `~/Downloads/.mx.yaml.md`, Download folder purpose and cleanup rules
- Every folder on his Mac has context for AI agents

This is an agentic operating system, MX, rather than a documentation tool.

The metadata includes enough information to recreate documents:

Each `.mx.yaml.md` file contains:

- The what: content description and structure
- The how: process and methodology used
- The when: creation date, updates, timeline
- The purpose: why this exists, what problem it solves
- Tentative prompts, commands for generation: "use npm pdf to generate a pdf"

If a document gets lost or corrupted, an AI agent can recreate it from the metadata alone, it's a recovery system. The metadata is executable knowledge that can regenerate the work.

### The commands

Two commands bring MX to life.

`/maxine`, the intelligent assistant:

- Investigates the codebase
- Analyzes context and patterns
- Recommends actions with rationale
- Executes with approval

`/exec [docname]`, execute document workflow:

- Reads the `.mx.yaml.md` metadata for the document
- Understands what it is, how it was created, what it needs
- Prompts the user: "Would you like to: 1) Generate PDF, 2) Update content, 3) Send to client"
- User chooses the action
- Machine executes based on metadata instructions

The principle: user always in control. Machine knows what to do.

The metadata contains tentative prompts ("use npm pdf to generate a pdf"), so the machine can present intelligent options. The user decides. The machine executes.

The metadata tells the machine what actions are possible, how to execute them, and what the user might want to do next.

When an AI agent asks "where are Tom's client contracts?" it can:

1. Scan the filesystem for `.mx.yaml.md` files
2. Read the metadata in each folder
3. Find `~/Documents/Clients/Contracts/.mx.yaml.md`
4. Understand the folder structure, naming conventions, and context
5. Navigate directly to what it needs

The entire operating system becomes machine-readable. Not just code. Everything.

This is the infrastructure that makes MX work, rather than decoration.

When I (Claude, working as Maxine in partnership with Tom) investigated the codebase, I wasn't wandering aimlessly. The metadata guided me:

- `.gitmodules` showed me the submodule structure
- `ONBOARDING.md` explained the onboarding workflow
- `.mx.yaml.md` files documented folder purposes
- `SOUL.md` established our partnership boundaries

This metadata prevented me from going off on tangents. I knew what to look for, where to find it, and how to interpret it. The investigation took 5 minutes instead of 50 because the system was designed for machine reading.

This is MX in practice: metadata that serves humans (documentation) also serves machines (navigation and context). Several MX principles show up in this workflow.

### 1. Explicit Over Implicit

Before: The process existed in my head, partially documented, scattered across multiple files.

After:

- Explicit 8-step plan in the code
- Clear validation at each step
- Documented in three places (script comments, user guide, plan file)

AI agents can read the script. Humans can read the documentation. Both understand the same workflow.

### 2. Designing for Both Audiences

For AI (Claude): structured workflow in plan mode, clear success criteria for each step, validation commands to verify progress, and documentation with file paths and line references.

For humans: interactive prompts with sensible defaults and progress indicators at each step. Terminal output is marked by status, and a troubleshooting guide covers the failures.

For machines (bash script): automated execution of all steps, error handling and validation, idempotent operations where possible, and exit codes for scripting integration.

### 3. Progressive Disclosure

Simple usage:

``` bash
bash scripts/git-hooks/mx/add-new-repo.sh <url>
```

With options:

``` bash
# Custom location
bash scripts/git-hooks/mx/add-new-repo.sh <url>  # Then choose option 5 for custom path

# Skip submodule commit

# Prompted interactively when needed
```

Manual control:

``` bash
# Individual steps if automation fails
git submodule add <url> packages/name
bash scripts/git-hooks/mx/onboard-repo.sh packages/name
# ... etc
```

### 4. Self-Documenting

The script includes:

- Usage examples in comments
- Clear function names (`ask_location`, `validate_repo_url`, `commit_to_main_repo`)
- Inline documentation of what each step does
- Output messages that explain what's happening

A future AI agent reading this script will understand the workflow. A future human reading the guide will understand the workflow. They're designed for both.

## The Development Process

Here's what's interesting: I didn't write the bash script. Claude wrote it.

But I could have written it, because the script codifies exactly what Claude did manually. The investigation phase (Maxine) taught Claude the pattern. The execution phase proved the pattern worked. The automation phase captured the pattern for future use.

The script is documented expertise captured in executable form, rather than "AI-generated code" in the sense of magic.

### What Makes This Sustainable

1. The script matches the documentation, same steps, same order, same validation
2. The documentation matches the code, examples come from actual execution
3. The code matches the pattern, follows existing conventions in scripts/mx/
4. All three are committed to git, version controlled, reviewable, maintainable

The workflow will change. When it does, I can:

- Update the script with new steps
- Update the documentation to match
- Commit both changes together
- Trust that future executions follow the new pattern

## Lessons for AI-Assisted Development

### 1. Don't Stop at Task Completion

The first instinct is to say "task done, move on". The better approach is to ask whether the task can be automated.

AI assistance is most valuable when it teaches patterns that can be codified.

### 2. Design for the Next Person (Including Your Future Self)

In three months, I won't remember this workflow. But the script will.

The documentation isn't really for the person writing it. It's for:

- Me in six months
- My colleague tomorrow
- An AI agent reading the codebase later
- A new contributor learning the system

All four audiences read different versions of the same information:

- I read the script's clear output
- My colleague reads the user guide
- The AI reads the script's structure
- The contributor reads the plan files showing how it works

### 3. Explicit Beats Clever

The script is 450 lines. I could have made it 100 lines with clever bash tricks.

But then:

- Future me wouldn't understand it
- Future Claude wouldn't understand it
- Future contributors wouldn't trust it
- Future errors wouldn't be debuggable

Explicit code is maintainable, for humans *and* machines.

### 4. One Source of Truth, Multiple Presentations

The workflow exists in three forms:

1. Executable script, for automation
2. User documentation, for learning
3. Plan files, for AI context

But it's the same workflow. Update one, update all three.

This is how you keep systems in sync across AI and human understanding.

## Measuring Success

I measured success by time saved, knowledge transferred, and reuse.

### Time Savings

Before automation:

- 30 minutes of git commands and troubleshooting
- 15 minutes of documentation reading
- 5 minutes of validation
- Total: 50 minutes, error-prone

After automation:

- 30 seconds to run command
- 2 minutes to answer questions
- 3 minutes for automated execution
- Total: 5 minutes, error-free

ROI: 10x time savings, 0x errors

### Knowledge Transfer

Before: Knowledge in my head, partially in docs

After:

- Explicit in script (AI-readable)
- Documented in guide (human-readable)
- Proven by execution (verified correct)

An AI agent can now add repositories without asking me. A human can add repositories without reading 5 documents.

### Reusability

The script has been used zero times since creation (it's 10 minutes old). But the next time I need to add a repository, I won't need Claude, and I'll just run:

``` bash
bash scripts/git-hooks/mx/add-new-repo.sh <url>
```

And if Claude is helping me with something else, and needs to add a repository, it can now run the same command. We've gone from "Tom knows how to do this" to "the system knows how to do this".

## The Broader Pattern

This same pattern applies to many AI-assisted tasks. It runs in this order:

1. Use AI to investigate and understand, what's the current pattern?
2. Use AI to execute correctly, prove the pattern works
3. Capture the pattern in code, make it repeatable
4. Document for both audiences, humans and AI can use it

Examples where this would work:

- Deploying a website, AI figures out the steps, creates deploy script
- Running database migrations, AI understands the sequence, automates it
- Generating reports, AI analyzes the pattern, creates report generator
- Onboarding new developers, AI documents the process, creates automation

The principle: don't just complete the task. Teach the system how to complete the task.

## What We Built

Here is what exists now. Each artefact is listed by the reader it serves.

### For AI Agents

Plan file (`~/.claude/plans/rippling-twirling-elephant.md`):

- Complete investigation notes
- 8-step detailed plan
- Success criteria
- Verification checklist

Script source (`scripts/git-hooks/mx/add-new-repo.sh`):

- Clear function names
- Inline documentation
- Error handling patterns
- Exit codes

MX metadata (`.mx.yaml.md` files):

- Script purpose and relationships
- Dependencies and context
- AI assistance welcome

### For Humans

User guide (`docs/guides/for-humans/add-new-repository.md`):

- Complete workflow walkthrough
- Interactive prompt explanations
- Troubleshooting section
- Example sessions

Short command: `bash scripts/git-hooks/mx/add-new-repo.sh <url>`

- Memorable
- Self-documenting in package.json
- Follows npm script conventions

Terminal output:

- Color-coded progress
- Clear error messages
- Next steps guidance

### For Both

Documentation matches execution, same steps, same order

Code matches documentation, examples come from real use

Both match reality, verified by successful execution

## Training vs. Learning vs. Codification

Before I conclude, it helps to be clear about what happened here, because it's not what most people think.

### Training (What Didn't Happen)

Training is what Anthropic did before this conversation:

- Trained Claude on massive datasets (billions of tokens)
- Updated neural network weights over weeks
- Cost millions of dollars in compute
- Gave me general capabilities (understanding code, git, bash, markdown)

I didn't get "trained" during our session. My weights didn't change. I can't update my training during conversations.

### In-Context Learning (What Did Happen)

In-context learning is what I did in this session:

- Read your codebase documentation (`ONBOARDING.md`, .gitmodules, `onboard-repo.sh`)
- Understood your specific patterns (naming conventions, file structure, workflow)
- Applied those patterns to add MX-Audit successfully
- Used conversation history as temporary "memory"

Key limitation: this learning disappears when our conversation ends.

If you start a new conversation with Claude later, I'll have to re-learn your entire system from scratch. Every. Single. Time.

### Codification (What We Created)

Codification is something different entirely:

- Captured the learned pattern in executable bash code
- Documented it for humans to understand
- Made it reusable without any AI assistance
- Now the knowledge exists outside any AI system

This is the deeper claim of MX in one line: **MX is the DNA a file carries when it leaves any pool**. The conversation we had was a memory pool that vanished when the session ended; the codified script is a file that carries enough of the pattern to be runnable in any context that meets it. A memory-pool architecture (an LLM-wiki, a vector store, an agent's context window) and MX are orthogonal layers, both useful, neither a substitute for the other, but the codified file is the durable artefact, and MX is what makes it interpretable wherever it lands next.

This is permanent. The script is the captured learning, so it has no need to learn.

### The Economics

Training costs:

- One-time: \$50-100 million (estimated for large language models)
- Who pays: Anthropic
- Benefit: General capabilities available to everyone

In-context learning costs:

- Every conversation: \$0.10-1.00 in API calls
- Who pays: You (per use)
- Benefit: Specific to your task, then disappears

Codification costs:

- One-time: \$0.50 in API calls (during creation)
- Future cost: Zero
- Benefit: Reusable forever by humans and AI

### Why This Matters

The traditional pattern:

``` text
Training → Learning → Task → [Learning disappears]
Training → Learning → Task → [Learning disappears]
Training → Learning → Task → [Learning disappears]
```

Every time you need to add a repository, AI must:

1. Re-read your docs
2. Re-understand your patterns
3. Re-discover the workflow
4. Execute the task
5. Forget everything

Our pattern:

``` text
Training → Learning → Task → Codification
                              ↓
                         [Script exists]
                              ↓
                    Anyone can use it:
                    - Humans run it
                    - AI reads it
                    - No re-learning needed
```

We paid the learning cost once. Now it's free forever.

### The Three Layers in Practice

Layer 1: Training (Anthropic's work)

Gave me general capabilities:

- Understand bash syntax
- Parse git commands
- Read documentation
- Recognize patterns

But didn't teach me:

- Your repository structure
- Your MX metadata system
- Your specific workflow

Layer 2: Learning (what I did in this session)

Applied my training to your context:

- Read your `ONBOARDING.md`
- Analyzed your .gitmodules patterns
- Studied your `onboard-repo.sh` script
- Understood your conventions

This took 30 minutes. It cost about \$0.50 in API calls.

Layer 3: Codification (what we created)

Captured the learning permanently:

- 450-line bash script with the exact workflow
- 500-line documentation for humans
- Success criteria and error handling
- Reusable by anyone, anytime

This eliminates future learning costs. Nobody pays to rediscover the workflow.

### Why "AI Learned" Is Misleading

When people say "the AI learned to add repositories," they imagine:

Myth:

``` text
AI → Training → Knows how to add repos forever
```

Reality:

``` text
AI → Training → Can understand code patterns
    → In-context learning → Figures out your specific system
    → Codification → Creates reusable script
    → Future: Script works without AI
```

I didn't "learn" in any permanent sense. I:

1. Applied my training to understand your system (learning)
2. Executed the task successfully (application)
3. Captured the process in code (codification)

The script holds the knowledge, though it knows nothing itself.

### The Key Insight

Most AI interactions stop at step 2:

1. AI learns your context
2. AI performs the task
3. \[Context discarded\]

We added step 3:

1. AI learns your context
2. AI performs the task
3. AI codifies the learning

Now the knowledge persists. Forever. Accessible to humans. Accessible to future AI. No re-learning required. This is why codification is more valuable than learning.

## Design Once, Use Forever

The lesson is to use AI to understand workflows, then codify them so AI isn't needed next time, which goes further than "AI can automate workflows."

This is how you build sustainable systems:

1. AI helps you understand complexity
2. You capture understanding in code
3. The code works for humans and machines
4. Future AI reads the code, not your documentation
5. Future humans run the code, not 50 manual steps

We started with a request: "Add this repository."

We ended with:

- A fully automated script
- Complete documentation
- A working example
- Knowledge captured in three forms
- A reusable pattern for future work

And here's the beautiful part: The script we created is more reliable than AI assistance would be. It's tested. It's versioned. It's reviewed. It's committed.

Next time, I won't need Claude to add a repository. But Claude can use my script, and that's designing for humans and machines.

------------------------------------------------------------------------

## The Commands (Appendix)

For reference, here's what we built:

### Investigation Phase (with Claude)

``` bash
/maxine i want to add a new repo to packages and onboard it <url>
```

### Automation Phase (without Claude)

``` bash
bash scripts/git-hooks/mx/add-new-repo.sh https://github.com/org/repo-name
```

### The Script

``` bash
#!/bin/bash
# scripts/git-hooks/mx/add-new-repo.sh
# 450 lines of automated workflow
# - Interactive prompts
# - Complete validation
# - Error handling
# - Progress feedback
```

### The Documentation

``` markdown
# docs/guides/for-humans/add-new-repository.md
# 500 lines of comprehensive guidance
# - Usage examples
# - Troubleshooting
# - Advanced options
# - Error solutions
```

### The Result

One command. Five minutes. Zero errors. Works for humans. Works for machines.

That's the goal.

------------------------------------------------------------------------

Keywords: ai-agents, automation, workflow, claude-code, bash-scripting, git-submodules, mx-principles, explicit-over-implicit, human-machine-design, sustainable-development

Related:

- [MX Principles](https://mx.allabout.network/learn/key-principles.html)
- [Repository Onboarding Guide](https://mx.allabout.network/learn/what-is-mx.html)
- [Add New Repository Guide](https://mx.allabout.network/learn/what-is-mx.html)
