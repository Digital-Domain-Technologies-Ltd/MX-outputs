---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "An Approved Definition Should Travel"
description: "Snowflake's Business Ontology gives every business term an owner, an approval status and a link to where it's calculated, so agents inside the platform stop guessing. The same discipline belongs on the pages a company publishes, and open formats such as Apache Ossie and RDF are how the meaning gets there."
author: "Tom Cranstoun"
created: "2026-11-06"
modified: "2026-12-01"
type: "blog-post"
tags: ["semantic-layer", "ontology", "business-context", "standards", "machine-experience", "publishing"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/an-approved-definition-should-travel.cog.md
  servedAt: https://mx.allabout.network/blog/an-approved-definition-should-travel.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  refersTo:
    - https://www.snowflake.com/en/blog/business-ontology-context/
  contextProvides:
    - "Snowflake Business Ontology (announced 3 November 2026) records each business term with an owner, a scope, an approval status and a link to the semantic view that calculates it, and serves only approved definitions to the agents it hosts. A company's public pages state the same metrics to machines it doesn't host, with nothing saying which definition is meant. Business Ontology exports to Apache Ossie and RDF, so a published page can point at the approved definition. MX carries that pointer, the owner, the status and the review date on the published file, and builds on the open standards rather than defining its own ontology."
  x-mx-twinOf: https://mx.allabout.network/blog/an-approved-definition-should-travel.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/an-approved-definition-should-travel.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/an-approved-definition-should-travel.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# An Approved Definition Should Travel

Snowflake announced [Business Ontology](https://www.snowflake.com/en/blog/business-ontology-context/) on 3 November 2026. I've read it twice, because it makes an argument I make most weeks, from a direction I rarely see it taken.

The problem it starts with is a familiar one. An agent asked about revenue needs to know how finance defines it and how that relates to orders and customers. Teams keep that knowledge in BI models, dbt projects and the heads of long-serving staff, and rebuild it for every new agent. When the agent misreads it, people make decisions on the wrong number and stop trusting the answers.

Snowflake's answer is one governed place for business meaning. A term like net revenue is defined once and scoped to finance. It gets a named owner and an approval, and it links to the semantic view that calculates it. Only approved definitions are served to the agents. Where something the system inferred conflicts with an approved definition, the approved one wins.

That's the right instinct. Meaning needs an owner, a status and a link to where it's worked out, or a machine guesses.

## Inside the Platform, the Agent Can Look It Up

Inside Snowflake, an agent answering a revenue question has somewhere to look. It runs on the platform that holds the approved definition, so it can ask which version of revenue the business stands behind and get one answer.

That covers the agents a company hosts. It doesn't cover the ones reading what the company publishes.

## Outside, Nobody Can Ask

Take the same company's investor page. It quotes a net revenue figure. A search assistant reads that page. So does a research agent working for an analyst, and a comparison tool lining the figure up against a rival's. None of them runs inside the company's warehouse. None of them can look up which definition the page means, who owns it, or whether it was approved.

The page states a number. It doesn't say which revenue.

A person reading the page might work it out from the footnotes. A machine takes the number as stated and compares it with another company's figure that was calculated a different way. The approved definition exists. It just stays where it was approved.

The same gap shows up from the governance side, where data registries record what a firm holds and nothing records what it publishes. Business Ontology shows it from the semantic side, and the pattern repeats: the discipline is in place inside, and the published content goes out without it.

## Two Teams, One File

The same gap shows up inside companies. Often the definitions sit with a data governance team and the AI work sits with another, and the two rarely talk. A person unsure what a report means asks which revenue it uses. An agent never asks. It picks one and carries on.

The usual remedy is to bring the two teams together. That helps the people, but an agent reads the report, the page or the file in front of it rather than the org chart. If who owns the definition, and who to contact when something goes wrong, are recorded only in the governance team's tools, the agent still has no way to check what it reads.

So governance has to reach the file as well as the team. Who owns the definition, the people who may change it, and the contact who answers when it's wrong should all be readable from the thing that states the number.

## Let the Definition Travel

Snowflake has already built the exit. Business Ontology imports and exports its definitions as RDF and as Apache Ossie, an open standard for semantic models that Snowflake helped found and that Microsoft, Salesforce, dbt Labs, Qlik and ThoughtSpot back. Open formats are what let meaning move between tools, and they're what let it reach the public web.

What a published page needs is small:

- **Which definition it uses.** A reference to the approved definition, by an identifier any machine can follow. The owner and the approval belong to that definition, so the page doesn't restate them.
- **Who answers for the page.** So a wrong reading has somewhere to go.
- **When it was last checked.** The date someone confirmed the page still matches the definition.

That's what we mean by Machine Experience: metadata on the published file that records where it came from and how it's meant to be used, so the next machine to read it can check it rather than guess. MX doesn't need an ontology of its own to do this, and shouldn't have one. For what a business term means, how it's identified and who approved it, we defer to Ossie. The page points at the Ossie definition and says when it was last checked against it.

## One Question to Try

If your company runs a governed semantic layer, try this. Pick the governed metric you quote most often in public. Find three published pages that state it. Does any of them say which definition it uses?
