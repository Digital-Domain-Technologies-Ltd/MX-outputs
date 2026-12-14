---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "Whose Standard Is It Anyway?"
description: "Records provenance is too important to belong to vendors whose products generate the records. Why independent governance of standards matters, and the test buyers should apply."
author: "Tom Cranstoun"
created: "2026-05-20"
modified: "2026-11-10"
type: "blog-post"
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/governance/whose-standard-is-it-anyway.cog.md
  servedAt: https://mx.allabout.network/blog/governance/whose-standard-is-it-anyway.cog.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "published"
  contextProvides:
    - "Records provenance is too important to belong to vendors whose products generate the records. Why independent governance of standards matters, and the test buyers should apply."
  x-mx-twinOf: https://mx.allabout.network/blog/governance/whose-standard-is-it-anyway.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/governance/whose-standard-is-it-anyway.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/governance/whose-standard-is-it-anyway.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Whose standard is it anyway?

Most conversations about standards focus on the technical specification. Which fields. Which signatures. Which file format. Almost nobody asks the question that determines whether a standard will still mean what it says in five years.

Who owns it?

A specification is a static document. Governance is the live process that decides what the specification means tomorrow and who's allowed to implement it. It also decides what happens when the sponsor's commercial interests diverge from the community's, and who can be cut off from the registry on a Monday morning. The technical detail can be excellent and the governance can still be broken. When that happens, the people who built on the standard discover, often too late, that they were building on someone else's business model.

Records provenance, the layer MX addresses, is too important to belong to vendors whose products generate the records. This post is the argument for why.

## The principle

A standard that determines whose content is trusted shouldn't be controlled by anyone who profits from generating it. The conflict of interest is structural, not personal. Decent sponsors don't change the equation, and neither does an open specification. If the body that ratifies the standard is also a market participant in the layer above or below the standard, the standard will eventually bend toward the sponsor's interests. Sometimes slowly. Sometimes in a single keynote.

A case from the last eighteen months shows the problem plainly.

## The case: WordPress and the kill switch

WordPress powers somewhere around 43% of the web. The plugin directory at WordPress.org is the supply chain that keeps those sites secure and functional. WordPress is open source. The WordPress trademark is owned by the WordPress Foundation. The WordPress.org domain, the actual distribution infrastructure, is owned personally by Matt Mullenweg, co-founder of WordPress and CEO of Automattic.

In September 2024 Mullenweg used a keynote at WordCamp US to complain that competitor WP Engine wasn't contributing enough to WordPress. Within weeks, WP Engine's access to WordPress.org was blocked. The Advanced Custom Fields plugin, owned by WP Engine and used by hundreds of thousands of sites, had its slug taken over by an Automattic-controlled fork. A US court granted WP Engine a preliminary injunction in December 2024 forcing the restoration of access and ownership.

A group of WordPress contributors then asked Mullenweg to propose community-minded governance reforms. Mullenweg responded by deactivating their WordPress.org accounts.

The technical specification of WordPress didn't change during any of this. The governance did, in public, in real time. Enterprise legal teams started phoning agency CEOs to ask whether WordPress was still a defensible platform choice. Karim Marucchi, CEO of Crowd Favorite, later said the question they put to him was direct. Why should we trust WordPress if one person can unilaterally make changes that put our supply chain at risk, with no apparent checks and balances?

There was no answer.

## The structural failure modes

The WordPress story is one form of governance failure, but not the only one. Patterns recur across the standards bodies in this space, and they're worth naming directly so buyers can spot them.

**Capture by infrastructure ownership.** The specification is open, but the domain, the registry, the certificate authority, or the directory service is owned by a single party. The WordPress.org pattern. It looks fine until the owner decides it isn't.

**Capture by sponsor concentration.** The specification is governed by a coalition dominated by vendors with commercial interests in adjacent products. It works while the sponsors agree, and produces stalemates or unilateral extensions when they don't.

**Capture by founder dependency.** The specification is excellent, but the project depends on a small group of founders who can be politically exhausted, commercially co-opted, or simply move on. Independent foundation governance helps, but it isn't a guarantee.

A buyer evaluating a standard should ask, in order: who owns the infrastructure the standard runs on, who funds the governance body, and what happens to the standard if the founders leave. If the answers are uncomfortable, the standard isn't as independent as the marketing claims.

## How MX is governed

MX is structured to fail differently.

The standard, COG (the Community Owned Governance Standard), is open. The format is Markdown, YAML, and HTML. No proprietary container. No required toolchain. A publisher with a text editor and a static host can produce a compliant record.

The registry protocol is published, and anyone can run their own implementation of it. REGINALD is CogNovaMX's own implementation and stays proprietary; its service is the public registry for hosted COGs. Enterprises run private registries behind their own firewalls. Closed-network and air-gapped deployments are explicitly supported at Level 5 of the MX market chain, because regulated industries can't send signed records to a public service.

The standards body, The Gathering Administration Ltd, is an independent UK company through which MX's future governance is proposed. The Gathering doesn't sell consultancy, doesn't sell tooling, doesn't sell hosting, and doesn't certify implementations it has commercial stakes in. Implementation work happens elsewhere, including in my own firm; the boundary between standards body and market participant is structural, not aspirational.

The signing primitive, Ed25519 over canonical bytes, is the same cryptography modern signing standards use generally. Standards differ from each other in their governance, not in their mathematics.

The identity layer, did:web by default, distributes trust rather than concentrating it. Each publisher hosts their own DID document on their own domain; resolution uses DNS and HTTPS that already run everywhere. A publisher with sloppy ops is genuinely less trustworthy than they would be under a shared directory, and that cost has to be named. Failure modes are local rather than global, and the dependencies are public, checkable with any standard library, and documented by IETF and the CA/Browser Forum. When a deployment needs a stronger binding between a DID and a legal entity, W3C Verifiable Credentials add it on top of the base protocol.

None of this makes MX immune to the failure modes above. A standards body can still be captured. Infrastructure can still concentrate. Founders can still leave. What it does mean is that the design choices have been made with the failure modes in mind, rather than discovered after the dispute starts.

## The test

The useful question for anyone evaluating an open standard isn't "is the specification good?" The specification is almost always good. The useful questions are these.

- If the sponsor went bankrupt tomorrow, would the standard survive?
- If the sponsor's commercial interests shifted, would the standard bend?
- If the registry operator decided to block a participant, would they have recourse?

If the answers aren't clearly yes, yes, and yes, the standard is something other than what its marketing says it is. Use it anyway if it earns its keep, but understand what you're buying and price the governance risk into the decision.

The CMS industry is currently learning this lesson the expensive way. The institutions that learn it first will be the ones whose content infrastructure is still working when the next dispute starts.

The commitments that answer these questions for MX are public rather than promised: [Not the Main Sponsor](https://mx.allabout.network/blog/governance/not-the-main-sponsor.html) sets out the funding cap, the founder's lack of a veto, and the conditions for the donation, and the standard itself is written in the open at [The Gathering](https://tg.community).
