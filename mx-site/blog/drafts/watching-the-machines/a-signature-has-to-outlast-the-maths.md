---
"@context": https://mx.allabout.network/canon/context.json
title: "A Signature Has to Outlast the Maths"
description: "Never panic. The post-quantum headlines of 30 November to 5 December 2026 are not a break of MX content, but signatures have to stay trustworthy for years. Official statements urge speed, and also say there is no immediate and widespread threat. What REGINALD signs with, what the code does when the algorithm changes, and the plan."
author: "Tom Cranstoun"
created: "2026-12-03"
modified: "2026-12-06"
category: "mx-content"
type: "blog-post"
tags: ["watching-the-machines", "post-quantum", "cryptography", "signatures", "provenance", "attestation", "reginald", "readiness", "machine-experience"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/watching-the-machines/a-signature-has-to-outlast-the-maths.md
  servedAt: https://mx.allabout.network/blog/drafts/watching-the-machines/a-signature-has-to-outlast-the-maths.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  x-mx-tityraMentioned: true
  partOf: https://mx.allabout.network/blog/drafts/watching-the-machines/
  refersTo:
    - https://mx.allabout.network/blog/drafts/watching-the-machines/
    - https://mx.allabout.network/blog/the-encryption-headlines-read-slowly.html
  contextProvides:
    - "A quantum computer large enough to run Shor's algorithm threatens the public-key signatures MX provenance and attestation rely on; it does not threaten a page's content or structure, and SHA-256 hashes are not the weak part."
    - "REGINALD signs with Ed25519, which a large quantum computer could break. A leading cryptographer, Filippo Valsorda, reads the NSA advisory of 2 December 2026 as implying that \"256-bit elliptic curves (P-256 and Curve25519/X25519/Ed25519) are likely broken or significantly weaker than we thought\". That is his inference; the NSA names no algorithm as broken, though its inventory step lists EdDSA. A signature made in 2026 could one day be forged. The plan is a hybrid signature, ML-DSA beside Ed25519, with the Ed25519 keys retired later. REGINALD is not post-quantum ready."
    - "A record that names its signing algorithm, and a verifier that refuses any algorithm it didn't expect, make a later switch an addition rather than a rewrite."
    - "After the 30 November lattice papers, a second signature from different mathematics is the point of a hybrid, not an extra."
    - "On 3 December 2026 Ollie Whitehouse of the NCSC said, as reported by The Record, that a newly confirmed discovery was \"related to other algorithms in use, currently in use,\" and \"not in the same ballpark\" as the research Anthropic published on 30 November 2026. He declined to identify the algorithms affected. The 2 December US statements concern some cryptography in use; they do not say they refer to ML-KEM or ML-DSA."
    - "On 3 December 2026 NIST wrote: \"NIST has assessed the recent research results reported by Anthropic and remains confident in the security of our post-quantum cryptography standards.\" It also wrote: \"NIST is assessing the adequacy of current quantum-vulnerable encryption standards and will soon release a revised and more aggressive deprecation timeline that emphasizes PQC deployment.\" The 2030 and 2035 dates in NIST IR 8547 may tighten. REGINALD is not post-quantum ready."
    - "On 4 December 2026 the Cyber Security Agency of Singapore, in advisory AD-2026-020, described Anthropic's lattice papers as \"a theoretical advancement\" that \"does not currently pose a practical threat to the existing PQC standards\". It also wrote: \"CSA's quantum-safe migration recommendations and timelines remain unchanged.\" None of that changes REGINALD's signing algorithm. REGINALD is not post-quantum ready."
    - "On 4 December 2026 an unverified rumour went round that OpenAI had proved P = BQP. On 5 December 2026, The Decoder and Yahoo Finance both reported it. On 4 December 2026 at 23:33:32 UK time, Dan Roberts, posting as @danintheory, wrote: \"Can confirm we do not have this result.\" On 4 December 2026 at 23:52:40 UK time, Martin Shkreli wrote the later two-story post quoted in the body. His first story is unsourced. It rests on an unnamed CEO, and he gives no evidence. The second is still unverified. Yahoo Finance wrote that newer encryption designed to withstand quantum computers should hold even if the rumour were true. The rumour does not change what REGINALD signs with. REGINALD is not post-quantum ready."
    - "On 1 December 2026 Neal Krawetz put it plainly in \"The Latest AI Bogeyman\" on The Hacker Factor Blog: \"The problem isn't AI. The problem comes from the existing vulnerabilities.\""
    - "On 3 December 2026 Damien Miller changed OpenSSH ssh-keygen's default key type from Ed25519 to ECDSA and the default ECDSA size from 256 bits to 384, in portable commit 5b63da24. The commit message reads \"upstream: switch default key type generated to ECDSA NISTP384; ok\" and, on the next line, \"markus@\". It gives no reason. As Linuxiac wrote on 6 December 2026, those default settings \"have not yet made their way into a stable OpenSSH release.\" A separate commit on the same day placed \"the hybrid ML-DSA-44/Ed25519 algorithm first\" in the signature preference order. \"ECDSA P-384 is not quantum-resistant.\" Initial support for composite ML-DSA-87/ECDSA P-384 signatures is present; \"Neither is enabled by default yet.\""
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/watching-the-machines/a-signature-has-to-outlast-the-maths.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/watching-the-machines/a-signature-has-to-outlast-the-maths.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# A Signature Has to Outlast the Maths

Part of **[Watching the Machines](https://mx.allabout.network/blog/drafts/watching-the-machines/)**, a record of how the companies shipping AI treat the people who own the devices and write the content.

The post-quantum headlines of 30 November to 5 December 2026 are about the encryption behind banking and messaging, and I've written that story for a general reader in **[The Encryption Headlines, Read Slowly](https://mx.allabout.network/blog/the-encryption-headlines-read-slowly.html)**. This one is for people who publish things machines read. For us the part that matters is signatures.

## What Happened

Never panic. Nothing in use has been broken, and a signature you rely on doesn't need to be ripped out in a hurry. The job is to keep systems updated and to plan the switch calmly.

On 30 November Anthropic published four theoretical papers on lattice cryptography. The BBC reported that an unreleased Claude model found theoretical weaknesses in the maths behind ML-KEM and ML-DSA. Anthropic shared the results with the US government, and said the work posed no practical threat for "today's security systems". It also said the results "lower our long-term confidence in structured lattices". Prof Chris Peikert, of the University of Michigan, told the BBC: "I think in the near term, no concern. The question longer term is what direction does this go?"

The people who checked the published papers, including the UK's NCSC and the Cryptography Incident Review Group, say the findings don't endanger the deployed standards. The NCSC said on 1 December that the work "does not represent a threat" to ML-KEM and ML-DSA and that its advice is unchanged.

The official statements of 2 December are more mixed, and they should be reported as they stand. In a [joint statement](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities), the Office of the National Cyber Director, the NSA and CISA, speaking of some cryptography currently in use, said of recent advances that they "do not present an immediate and widespread threat to that cryptography". In a separate press release the same day, the NSA said frontier companies had disclosed recent discoveries affecting some cryptography in use, and that this, "alongside the existing concerns about quantum computing, presents a significant threat to cryptographic systems protecting sensitive information." Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle issued a joint statement saying they "strongly support" US guidance to move to the NIST post-quantum standards "and to accelerate the migration as soon as possible." Reuters, in a dispatch by Raphael Satter dated 2 December, wrote that it was unable to reconcile the two official wordings, and that some cryptographers read the NSA press release as a sign of undisclosed discoveries beyond Anthropic's papers. I'm not going to guess at what hasn't been disclosed. Edoardo Persichetti told Newsweek that an NSA warning of this kind is "quite rare".

On 3 December 2026, as Alexander Martin reported in The Record, Ollie Whitehouse of the NCSC said the discovery was "related to other algorithms in use, currently in use," and was "not in the same ballpark" as the research Anthropic published on 30 November 2026. He declined to identify the algorithms affected. This post names no algorithm as confirmed affected, and REGINALD is not post-quantum ready. The fuller account is in [The Encryption Headlines, Read Slowly](https://mx.allabout.network/blog/the-encryption-headlines-read-slowly.html).

Both halves are true at once. There's no immediate threat to the records you already signed. The people who know more than they're saying are urging speed. That's the industry doing its job early, not a reason to panic.

On 4 December 2026 an unverified rumour went round that OpenAI had proved P = BQP and had told the US intelligence community. On 5 December 2026, [The Decoder](https://the-decoder.com/openai-denies-martin-shkrelis-unsupported-claim-of-a-pbqp-proof-that-could-threaten-rsa-and-bitcoin-encryption/) and [Yahoo Finance](https://finance.yahoo.com/technology/article/quantum-stocks-big-week-runs-into-an-openai-rumor--which-is-still-bad-for-bitcoin-224206123.html) both reported it.

On 4 December 2026 at 23:33:32 UK time, [Dan Roberts](https://x.com/danintheory/status/2128996152158904401) (@danintheory) wrote:

> Can confirm we do not have this result.

On 4 December 2026 at 23:52:40 UK time, [Martin Shkreli](https://x.com/MartinShkreli/status/2129000967035376095) wrote:

> there are 2 stories:
>
> 1) large tech ceo tells me ECs are breakable & on pathway to trivial breaks. this is the important one.
>
> 2) a proof that P=BQP (galatic) exists. person behind it is openai-affiliated mathematician, not openai employee. also believes will go non-galactic

His first story is unsourced. It rests on an unnamed CEO, and he gives no evidence. The second is still unverified. The fuller story is in [The Encryption Headlines, Read Slowly](https://mx.allabout.network/blog/the-encryption-headlines-read-slowly.html). Yahoo Finance wrote that newer encryption designed to withstand quantum computers should hold even if the rumour were true. So this doesn't change what REGINALD signs with, and it's no reason to rip a signature out in a hurry. REGINALD isn't post-quantum ready, and the plan is still the one set out below.

On 4 December 2026 the Cyber Security Agency of Singapore (CSA) published advisory [AD-2026-020](https://www.csa.gov.sg/alerts-and-advisories/advisories/ad-2026-020/). It called Anthropic's lattice papers "a theoretical advancement" that "does not currently pose a practical threat to the existing PQC standards". It also wrote: "CSA's quantum-safe migration recommendations and timelines remain unchanged." None of that changes REGINALD's signing algorithm.

## What a Quantum Computer Threatens

Post-quantum cryptography answers one specific machine. It means encryption and signatures that stay safe against a large quantum computer. The two families in wide use in 2026, RSA and elliptic curves, don't. Peter Shor showed in 1994 that a quantum computer could factor large numbers and find discrete logarithms in polynomial time. RSA leans on factoring, and elliptic curves on a discrete-logarithm problem. Signal's engineers put the link plainly when they explained their own upgrade: both are instances of what mathematicians call the hidden subgroup problem, and that's where quantum computers appear to have a significant advantage.

In August 2024 NIST published its first three finished standards. FIPS 203 is ML-KEM, for establishing keys. FIPS 204 is ML-DSA and FIPS 205 is SLH-DSA, both for digital signatures. NIST describes SLH-DSA as built on a different mathematical approach from ML-DSA and "intended as a backup method in case ML-DSA proves vulnerable". NIST wrote that sentence in 2024. It reads differently since 30 November.

Hashes are a different matter. A quantum computer can speed up brute-force search, which is what Grover's algorithm does. NIST's FAQ says it's quite likely that this will give little or no advantage against AES-128, which it expects to stay secure for decades. It adds that NIST will issue guidance on symmetric ciphers and hash functions when it foresees a transition need. SHA-256 isn't what keeps me up.

## What This Means for MX

Content and structure aren't affected. A heading is a heading, and semantic HTML doesn't care what a quantum computer can do. What's affected is the layer MX adds on top: provenance, signed metadata, and attestation. Those exist so that a machine can ask, long after publication, who stood behind this and whether anyone changed it. The answer is a signature, and it has to stay trustworthy for as long as someone might ask.

That's different from secrecy. "Harvest now, decrypt later" is the threat to encrypted traffic: someone records it now and reads it when the machine arrives. A signature carries no secret and has nothing to decrypt. The risk comes on the day its algorithm breaks, when anyone could produce a signature that looks just as good as the original. A record signed in 2026 might still be consulted in 2040. Plan for how long the record has to last, not for when a computer arrives.

An AX audit could note one thing here as a readiness signal: whether a site's HTTPS already negotiates a hybrid post-quantum key exchange. It's a thing to observe and report. It isn't a score anyone has to reach.

## What REGINALD Does Before Any Change

I read REGINALD's signing and verification code on 3 December 2026 before writing this section. It does the following.

- **It signs with Ed25519.** A large quantum computer could break that scheme. A leading cryptographer, Filippo Valsorda, also reads the NSA advisory of 2 December 2026 as implying that "256-bit elliptic curves (P-256 and Curve25519/X25519/Ed25519) are likely broken or significantly weaker than we thought". That's his inference; the NSA names no algorithm as broken, though its inventory step lists EdDSA ([What to Make of the NSA Advisory](https://words.filippo.io/nsa-advisory/)). A [joint statement](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) from CISA, the NSA and the Office of the National Cyber Director, dated 2 December 2026, speaking of some cryptography currently in use, says of recent advances that they "do not present an immediate and widespread threat to that cryptography". A signature made in 2026 could one day be forged.
- **Its hashes are SHA-256.** Those aren't the weak part, for the reason above.
- **Its key records name the algorithm and carry a `retiredAt` date.** Each entry records its algorithm, when it was created, and, once the day comes, when it was retired.
- **Its verifiers refuse an algorithm they weren't expecting.** Both verifiers, for content provenance and for the registry, check the signature block and reject one that names anything other than Ed25519. They don't guess and they don't fall back.

That last point is why I'm calm about a switch. A verifier that fails closed forces the change to be made on purpose, in one place, instead of letting a second algorithm creep in unnoticed.

One thing in that list is weaker than it sounds. The key records carry `retiredAt`, but neither verifier looks at it yet. The field records the date; nothing acts on it. Making a retired key stop verifying new signatures is part of the work.

## The Plan

The plan is a hybrid signature: ML-DSA beside Ed25519, on the same record, so that anyone forging it has to break both. Once tooling matures, and only then, the Ed25519 keys are retired, using the `retiredAt` field that's already there. For REGINALD it's a future item, with no date and no commitment. REGINALD isn't post-quantum ready. For a sense of when the surrounding world will have moved under NIST standards, NIST's transition report, IR 8547 (final, October 2026), lists EdDSA, the family Ed25519 belongs to, as deprecated after 2030 and disallowed after 2035. On 3 December 2026 NIST wrote: "NIST has assessed the recent research results reported by Anthropic and remains confident in the security of our post-quantum cryptography standards." It also wrote: "NIST is assessing the adequacy of current quantum-vulnerable encryption standards and will soon release a revised and more aggressive deprecation timeline that emphasizes PQC deployment." The 2030 and 2035 dates in that report may tighten. That calendar isn't the only reason to plan a switch. A change like this would also need a design for how two signatures share one record, and that hasn't been written.

The 30 November papers made me add one line: a hybrid helps only if the two halves depend on different maths. ML-DSA and ML-KEM are both built on structured lattices, and Anthropic says its results lower its long-term confidence in exactly that. The Cryptography Incident Review Group says: "We also encourage hybrids that combine schemes based on different mathematical foundations". The statements of 2 December concern some cryptography in use; they do not say they refer to ML-KEM or ML-DSA, and they are not a reason to treat those standards as the ones at risk. Attacks found by AI are part of the threat model. Reuters quoted Cloudflare's Matthew Prince calling the new standards "maybe more appropriately called post-AI". That's a further reason to keep locks we can change: a hybrid, and SLH-DSA kept open as the alternative second signature, since it doesn't depend on lattices. I haven't decided between them, and I've said so.

## A Declared Interest

I wrote the MX books and consult on MX through CogNovaMX; Tityra sells AX audits. REGINALD is part of CogNovaMX's work. I stand to gain if readers care about provenance. I checked the standards and the news against primary sources, listed below, and the statements about REGINALD against the code. I work with AI assistants, including Claude, and Anthropic is the company behind the 30 November research; I've reported what it and others said and haven't tested the maths myself.

## Method

- **The Cyber Security Agency of Singapore.** Its 4 December 2026 advisory comes from [its page](https://www.csa.gov.sg/alerts-and-advisories/advisories/ad-2026-020/) on 6 December 2026. The typographic apostrophe in `CSA’s` (U+2019) is as that page has it.

- **The Hacker Factor Blog.** I read Neal Krawetz's 1 December 2026 post, "The Latest AI Bogeyman", from [its page](https://hackerfactor.com/blog/index.php?/archives/1110-The-Latest-AI-Bogeyman.html) on 6 December 2026. The apostrophe in `isn't` is a straight apostrophe (U+0027), as that page printed it.

- **OpenSSH.** I read Damien Miller's portable commit [5b63da24](https://github.com/openssh/openssh-portable/commit/5b63da24d393ec5f08ec4371e09b692fc86587a8) and its diff on 6 December 2026. The author date is 3 December 2026. The change is to the Elliptic Curve Digital Signature Algorithm (ECDSA). The first line of the message is "upstream: switch default key type generated to ECDSA NISTP384; ok", and the next line is "markus@". The diff changes `DEFAULT_KEY_TYPE_NAME` from "ed25519" to "ecdsa" and `DEFAULT_BITS_ECDSA` from 256 to 384. The commit gives no reason. I also read Bobby Borisov's 6 December 2026 Linuxiac article ["OpenSSH Adopts New Cryptographic Defaults"](https://linuxiac.com/openssh-adopts-new-cryptographic-defaults/) the same day, and I have quoted it only as that page printed the words. Linuxiac does not date the composite ML-DSA-87/ECDSA P-384 support, so no date is given for that addition here.
- **Dates.** NIST IR 8547, read in its published PDF, for the 2030 and 2035 dates and the EdDSA entry. NIST's 3 December 2026 statement was read from the NIST page.
- **The standards.** NIST's announcement of 13 August 2024 and the CSRC pages for FIPS 203, 204 and 205, which all give 13 August 2024 as the publication date. The FIPS 203 and 204 pages each carry a planning note about minor errata to be corrected in a future revision.
- **The quantum threat.** Shor's paper, as published on arXiv, for factoring and discrete logarithms. Signal's explanation for the hidden subgroup problem and elliptic curves. NIST's PQC FAQ for Grover's algorithm and symmetric cryptography.
- **The news of 30 November to 3 December 2026.** Anthropic's four papers and the README beside them, the BBC's report, statements from the Cryptography Incident Review Group (30 November) and the NCSC, and Cloudflare's and IBM Research's posts of 1 December. Also the NSA press release and the joint statement from the Office of the National Cyber Director, the NSA and CISA, both dated 2 December. Filippo Valsorda's post of the same date reads the advisory as implying that "256-bit elliptic curves (P-256 and Curve25519/X25519/Ed25519) are likely broken or significantly weaker than we thought". I treat that as his inference. The NSA names no algorithm as broken, though its inventory step lists EdDSA. I also read the NSA advisory Immediate Actions to Push Toward Post-Quantum (PP-26-4956), and the joint statement from eight technology companies on both Anthropic's and OpenAI's pages. Reuters as carried on Investing.com, and Newsweek, show how the later statements were received. Matthew Prince's post on X is quoted as Reuters printed it. Anthropic's own wording is quoted as the BBC printed it. The joint statement doesn't say whether it refers to Anthropic's work, and I haven't assumed it does. On 3 December 2026 The Record reported Whitehouse saying the discovery was "not in the same ballpark" as the 30 November research. I also read the New Scientist article of the same day. I'm not naming any algorithm as confirmed affected.
- **The NSA advisory PDF.** Immediate Actions to Push Toward Post-Quantum, Cybersecurity Advisory PP-26-4956 (December 2026), at [the NSA's published PDF](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF). The inventory step, as quoted by Valsorda, lists EdDSA among algorithms to record. A later line tells readers to remove all weaker elliptic-curve options and names no curve. The advisory doesn't say those schemes are broken.
- **REGINALD.** I read the signing and key-entry code, and both verifiers, on 3 December 2026. I describe what they do and nothing about how they're built.
- **The Decoder and Yahoo Finance.** I read The Decoder's article of 5 December 2026, published at 10:50 UTC, and Yahoo Finance's article whose byline is 4 December 2026 at 8:46 PM EST, which is 5 December 2026 at 01:46 UK time, from those pages on 5 December 2026. Quotations are as those articles printed them. The draft does not use wording those two articles do not print. Shkreli's later two-story post is taken from the live post, recorded in the next Method bullet.

- **Dan Roberts's and Martin Shkreli's later posts.** Dan Roberts's X post of 4 December 2026 at 23:33:32 UK time, and Martin Shkreli's X post of 4 December 2026 at 23:52:40 UK time, were read in full from the posts themselves on 5 December 2026. The wording quoted is as those posts print it, including Shkreli's "galatic" and the ampersand in "ECs are breakable & on pathway to trivial breaks." Each live text also ends with a short URL that X appends for a quoted post (`https://t.co/TfW8eKMfde` on Roberts's post and `https://t.co/RspyP8IJ3v` on Shkreli's); those URLs are not treated as part of the wording quoted here.

## What to Do About It

Never panic. Keep your signing tools and the records around them updated, and plan the switch calmly.

Neal Krawetz put it plainly in ["The Latest AI Bogeyman"](https://hackerfactor.com/blog/index.php?/archives/1110-The-Latest-AI-Bogeyman.html) on The Hacker Factor Blog on 1 December 2026: "The problem isn't AI. The problem comes from the existing vulnerabilities."

On 3 December 2026 Damien Miller changed the default key type in OpenSSH's `ssh-keygen` from Ed25519 to the Elliptic Curve Digital Signature Algorithm (ECDSA), and the default ECDSA size from 256 bits to 384. The portable commit is [5b63da24](https://github.com/openssh/openssh-portable/commit/5b63da24d393ec5f08ec4371e09b692fc86587a8). Its message reads "upstream: switch default key type generated to ECDSA NISTP384; ok", with "markus@" on the next line. It doesn't give a reason. Bobby Borisov wrote for Linuxiac on 6 December 2026, in ["OpenSSH Adopts New Cryptographic Defaults"](https://linuxiac.com/openssh-adopts-new-cryptographic-defaults/), that those default settings "have not yet made their way into a stable OpenSSH release." He also wrote that a separate commit the same day put "the hybrid ML-DSA-44/Ed25519 algorithm first" in the signature preference order. He notes that "ECDSA P-384 is not quantum-resistant", and that initial support for composite ML-DSA-87/ECDSA P-384 signatures is there too. Then he adds: "Neither is enabled by default yet." So OpenSSH is moving a step at a time, and there's nothing here to panic about. None of that changes REGINALD's signing algorithm. If you generate keys from a script, name the type with `-t`. That's my own advice. Neither source says it.

If you sign records that machines will rely on, ask four things of your own system. Which algorithm signs, and is that written in the record or only assumed? What does the verifier do when it meets a different one? Can a key be retired, and does anything check? And who would notice if a second signature were added?

If the answers are "Ed25519, written in the record, it refuses, yes and a date, and we would", you're where REGINALD is, with the same gap in the retirement check. If you can't answer them, finding out is the readiness work, and none of it needs a quantum computer.

- [Join The Gathering](https://tg.community)

## Sources

- NIST. (2024, August 13). [NIST releases first 3 finalized post-quantum encryption standards](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards).
- NIST. (2024, August 13). [FIPS 203, Module-lattice-based key-encapsulation mechanism standard](https://csrc.nist.gov/pubs/fips/203/final); [FIPS 204, Module-lattice-based digital signature standard](https://csrc.nist.gov/pubs/fips/204/final); [FIPS 205, Stateless hash-based digital signature standard](https://csrc.nist.gov/pubs/fips/205/final).
- NIST. [Post-quantum cryptography: Frequently asked questions](https://csrc.nist.gov/projects/post-quantum-cryptography/faqs).
- Shor, P. W. [Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer](https://arxiv.org/abs/quant-ph/9508027).
- Signal. (2023, September 19). [Quantum resistance and the Signal Protocol](https://signal.org/blog/pqxdh/).
- Anthropic. (2026, November 30). [Four papers on lattices, with a Lean 4 formalization](https://github.com/anthropics/formal-math/tree/main/lattices), and its [post on X](https://x.com/AnthropicAI/status/2127538548119339339).
- Cryptography Incident Review Group. (2026, November 30). [Initial assessment of Anthropic's findings on lattice cryptography](https://cirg.org/statements/1/).
- National Cyber Security Centre. (2026, December 1). [NCSC statement on recent post-quantum cryptography research](https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research).
- Cloudflare. (2026, December 1). [Post-quantum cryptography is still safe](https://blog.cloudflare.com/pq-is-still-safe).
- IBM Research. (2026, December 1). [What Anthropic's new research means for the security of post-quantum cryptography](https://research.ibm.com/blog/anthropic-pqc-security).
- National Security Agency. (2026, December 2). [NSA advises immediate transition to post-quantum cryptography to protect national security systems](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/).
- National Security Agency. (2026, December). [Immediate Actions to Push Toward Post-Quantum (Cybersecurity Advisory PP-26-4956)](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF).
- Office of the National Cyber Director, National Security Agency, & Cybersecurity and Infrastructure Security Agency. (2026, December 2). [Joint statement on recent advances in cryptographic and cybersecurity capabilities](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities).
- Valsorda, F. (2026, December 2). [What to Make of the NSA Advisory](https://words.filippo.io/nsa-advisory/).
- Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, & Oracle. (2026, December 2). [Joint statement on transition to post-quantum cryptography](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography).
- Reuters. (2026, December 2). ['Don't ignore this' - US tech companies urge adoption of advanced encryption 'as soon as possible'](https://www.investing.com/news/stock-market-news/us-tech-companies-tell-organizations-to-migrate-to-advanced-encryption-as-soon-as-possible-5063298), Raphael Satter, as carried on Investing.com.
- Newsweek. (2026, December 3). [Tech Giants Unite Behind US Warning Over Quantum Encryption Threat](https://www.newsweek.com/tech-giants-unite-behind-us-warning-over-quantum-encryption-threat-12788672).
- Martin, A. (2026, December 3). [UK cyber agency confirms new encryption threat, separate from Anthropic research](https://therecord.media/uk-cryptography-cyber-encryption). The Record.
- Sparkes, M. (2026, December 3). [UK security agency confirms there is a real threat to encryption](https://www.newscientist.com/article/2602346-uk-security-agency-confirms-there-is-a-real-threat-to-encryption/). New Scientist.
- OpenAI. (2026, December 2). [Joint statement on transition to post-quantum cryptography](https://openai.com/index/joint-statement-post-quantum-cryptography/).
- Moody, D., Perlner, R., Regenscheid, A., Robinson, A., & Cooper, D. (2026, October). [Transition to post-quantum cryptography standards (NIST IR 8547)](https://csrc.nist.gov/pubs/ir/8547/final).
- National Institute of Standards and Technology. (2026, December 3). [NIST Statement on Implications of Recent Research on Cryptographic Security](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security).
- BBC News. (2026, December 1). [Anthropic says it has found theoretical weaknesses in encryption technology](https://www.bbc.com/news/articles/c6y80vl349zko).
- Bastian, M. (2026, December 5). [OpenAI denies Martin Shkreli's unsupported claim of a P=BQP proof that could threaten RSA and Bitcoin encryption](https://the-decoder.com/openai-denies-martin-shkrelis-unsupported-claim-of-a-pbqp-proof-that-could-threaten-rsa-and-bitcoin-encryption/). The Decoder.
- Blikre, J. (2026, December 5). [Yahoo Finance article on the P=BQP rumour and the move in quantum stocks](https://finance.yahoo.com/technology/article/quantum-stocks-big-week-runs-into-an-openai-rumor--which-is-still-bad-for-bitcoin-224206123.html). Yahoo Finance. The byline is 4 December 2026 at 8:46 PM EST, which is 5 December 2026 at 01:46 UK time.
- Roberts, D. (2026, December 4). [Post on X](https://x.com/danintheory/status/2128996152158904401). Posted at 23:33:32 UK time.
- Shkreli, M. (2026, December 4). [Post on X](https://x.com/MartinShkreli/status/2129000967035376095). Posted at 23:52:40 UK time.
- Cyber Security Agency of Singapore. (2026, December 4). [Advisory AD-2026-020](https://www.csa.gov.sg/alerts-and-advisories/advisories/ad-2026-020/).
- Krawetz, N. (2026, December 1). [The Latest AI Bogeyman](https://hackerfactor.com/blog/index.php?/archives/1110-The-Latest-AI-Bogeyman.html). The Hacker Factor Blog.
- Miller, D. (2026, December 3). [upstream: switch default key type generated to ECDSA NISTP384; ok](https://github.com/openssh/openssh-portable/commit/5b63da24d393ec5f08ec4371e09b692fc86587a8). openssh-portable, commit 5b63da24d393ec5f08ec4371e09b692fc86587a8. The next line of the message is "markus@".
- Borisov, B. (2026, December 6). [OpenSSH Adopts New Cryptographic Defaults](https://linuxiac.com/openssh-adopts-new-cryptographic-defaults/). Linuxiac.
