---
"@context": https://mx.allabout.network/canon/context.json
title: "Plain YAML First, Then One Line Makes It RDF"
description: "An MX block for an AI model, shown first as plain YAML with no JSON-LD, then with one @context line that turns the same block into linked data. What each step gives a machine, and what is still unmapped."
author: "Tom Cranstoun"
created: "2026-12-03"
modified: "2026-12-03"
category: "mx-content"
type: "blog-post"
tags: ["mx", "metadata", "yaml", "yaml-ld", "json-ld", "rdf", "model-cards"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/plain-yaml-first-then-one-line-makes-it-rdf.md
  servedAt: https://mx.allabout.network/blog/drafts/plain-yaml-first-then-one-line-makes-it-rdf.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "draft"
  contextProvides:
    - "A worked example of an MX block for an AI model, first as plain YAML with no JSON-LD and then with the @context line, with the triples a JSON-LD processor produces from it against the served MX context."
    - "Which fields map to Dublin Core, DCTERMS and schema.org today, and which model-card fields still fall back to the MX namespace."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/plain-yaml-first-then-one-line-makes-it-rdf.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/plain-yaml-first-then-one-line-makes-it-rdf.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Plain YAML First, Then One Line Makes It RDF

On 2 December 2026, in a discussion group on data quality, I posted a small piece of metadata for an AI model. Someone pointed out that YAML-LD would make it RDF. I replied that MX already works that way: add one line at the top and the whole thing becomes linked data. Then came the better question. Show me the example without JSON-LD first.

That's the right order, and this post follows it. First the metadata as plain YAML, as people will write it and as nearly every parser will read it. Then the single addition that turns it into RDF, and the triples that come out. Then what's still unfinished.

## The block without JSON-LD

Here is an MX block for a small classification model. It opens the model's README, between two rows of three dashes, the way a Hugging Face model card does.

```yaml
---
title: Ticket Classifier
description: Sorts customer support tickets into five categories.
author: Example Ltd
created: "2026-11-01"
license: Apache-2.0
type: ai-model
mx:
  intendedUse:
    permitted: [summarisation, retrieval]
    prohibited: [decisionSupport]
    notes: English only. Trained on 2024 tickets.
  dataSources:
    - https://example.com/dataset
---
```

No `@context`, no IRIs, no prefixes. It's ordinary YAML, and every YAML parser can read it.

That already does a lot. An agent that opens the file reads the metadata before the prose. Without guessing, it learns what the file describes, who built it, the creation date and the licence. It also learns what matters for an AI system: the permitted uses and the forbidden ones. `decisionSupport` is on the prohibited list. An agent deciding whether to feed this output into a decision has a stated answer to check. The notes give two facts a reader needs: the classifier handles English only, and its knowledge stops at 2024 tickets.

The prose below the metadata is still there for people and for machines. Evaluation results, worked examples and caveats that don't fit a field all go in the body, as they do in a model card. Anyone who has filled in a Hugging Face model card has already produced this kind of header.

What this version doesn't do on its own is say what its words mean outside this file. To a person, `author` names an author. To a machine, it's a string key that happens to be spelled `author`. Two publishers who both write `author` agree only by convention. That's fine inside one system. It's a problem as soon as you want to merge facts from many sources into one graph and be sure that `author` here means the same as `creator` there.

## The same block with one line added

```yaml
---
"@context": https://mx.allabout.network/canon/context.json
title: Ticket Classifier
description: Sorts customer support tickets into five categories.
author: Example Ltd
created: "2026-11-01"
license: Apache-2.0
type: ai-model
mx:
  intendedUse:
    permitted: [summarisation, retrieval]
    prohibited: [decisionSupport]
    notes: English only. Trained on 2024 tickets.
  dataSources:
    - https://example.com/dataset
---
```

Nothing else changes. A reader who ignores `@context` sees exactly the earlier example and loses nothing. A reader that understands JSON-LD now has a document that's valid YAML-LD, because YAML-LD is JSON-LD written in YAML.

The context file does three things.

- **It ties the fields to vocabularies that already exist.** `title`, `description`, and `author` go to Dublin Core. `created` and `modified` go to DCTERMS. `license` and `version` go to schema.org. Other fields map to W3C PROV for provenance and the W3C Data Privacy Vocabulary (DPV) for personal data. MX reuses an existing standard where one fits and adds a field only where there's a gap.
- **It sends every other field to the MX namespace.** The context declares `https://allabout.network/ns/mx/1.0/` as its default vocabulary, so a field without a dedicated mapping still becomes a proper IRI rather than being dropped.
- **It flattens the `mx:` block.** The nested `mx:` key is a container for authors, not a separate thing. The context marks it as a nest, so its fields describe the model directly.

## What comes out

I expanded the block above with a standard JSON-LD processor against the served context, with `https://example.com/models/ticket-classifier` as the subject. These are the triples it produced, in N-Quads:

```text
<https://example.com/models/ticket-classifier> <http://purl.org/dc/elements/1.1/creator> "Example Ltd" .
<https://example.com/models/ticket-classifier> <http://purl.org/dc/elements/1.1/description> "Sorts customer support tickets into five categories." .
<https://example.com/models/ticket-classifier> <http://purl.org/dc/elements/1.1/title> "Ticket Classifier" .
<https://example.com/models/ticket-classifier> <http://purl.org/dc/elements/1.1/type> "ai-model" .
<https://example.com/models/ticket-classifier> <http://purl.org/dc/terms/created> "2026-11-01" .
<https://example.com/models/ticket-classifier> <https://allabout.network/ns/mx/1.0/dataSources> "https://example.com/dataset" .
<https://example.com/models/ticket-classifier> <https://allabout.network/ns/mx/1.0/intendedUse> _:b0 .
<https://example.com/models/ticket-classifier> <https://schema.org/license> "Apache-2.0" .
_:b0 <https://allabout.network/ns/mx/1.0/notes> "English only. Trained on 2024 tickets." .
_:b0 <https://allabout.network/ns/mx/1.0/permitted> "retrieval" .
_:b0 <https://allabout.network/ns/mx/1.0/permitted> "summarisation" .
_:b0 <https://allabout.network/ns/mx/1.0/prohibited> "decisionSupport" .
```

Twelve triples from a block that a person wrote by hand. The identity fields land in Dublin Core, DCTERMS, and schema.org, where any RDF tool already knows what they mean. The `mx:` wrapper has gone, and its fields hang off the model itself. `intendedUse` becomes a small node holding the permitted uses, the prohibited ones, and the notes.

## What stays in the MX namespace, and why

The output above also shows where the shared vocabularies stop, and I would rather explain that than have someone find it.

**Most model-card fields stay in the MX namespace on purpose.** `intendedUse`, `permitted`, `prohibited`, `notes` and `dataSources` all come out as MX IRIs. That's valid RDF, and a consumer can rely on those IRIs staying stable. I checked each field against the vocabularies the context already uses and mapped only true matches. `derivedFrom`, the field a model card calls `base_model`, now maps to PROV's `wasDerivedFrom`. The rest have no honest match. DPV purposes describe why personal data is processed, not the uses an AI system is permitted. PROV's derivation terms fit a training set but not whatever a system retrieves at run time. A mapping that almost fits would claim a meaning the publisher never stated, so the canon records the reason beside each of these fields instead.

**`dataSources` comes out as text in this expansion, on purpose.** The served context keeps reference fields as text. In a repository, those values are often relative paths, and a JSON-LD processor would resolve a path against the document's folder and point at the wrong place. The MX exporter knows how to resolve them, and it now writes each `dataSources` value as an IRI for the dataset.

**The use values stay words.** `decisionSupport` is a fixed MX value from a short list, matched exactly. It stays a plain word rather than an IRI until a purpose vocabulary offers a term with the same meaning.

None of this changes the plain YAML. A publisher's metadata stays exactly as written when the mappings arrive. The context file is generated from the MX field canon. When a term gains a mapping, every file with the `@context` line yields the better triples, untouched. That's the point of keeping the mappings in one shared file rather than in each header.

## Why start without JSON-LD

The question I was asked is the right test for any metadata format. If metadata only makes sense to a JSON-LD processor, few of the people who need to write it will, and few of the machines that read it will get its value. Many agents read YAML frontmatter as a key-value list and nothing more.

So MX is built in layers. The plain YAML has to stand on its own, readable by a person and usable by any parser. The `@context` declaration is an upgrade for readers that want a graph, and it costs the author one line. Neither layer gets in the other's way.

The field names and their mappings are being agreed in the open at [tg.community](https://tg.community). If you build with model cards, linked data, or both, the gaps above are open, and your view on which vocabularies fit is welcome there.
