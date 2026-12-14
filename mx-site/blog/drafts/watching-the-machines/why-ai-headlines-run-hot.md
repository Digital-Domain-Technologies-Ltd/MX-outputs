---
"@context": https://mx.allabout.network/canon/context.json
title: "Why AI Headlines Run Hot"
description: "Newspapers, radio and the rest of the day's news often make AI sound like an emergency. The post-quantum coverage of 30 November to 3 December 2026 is a worked example: rumours that RSA had been broken were false, headlines said encryption had been cracked, and the primary sources said there was no practical threat to systems already in use. A further unverified rumour arrived on 4 December 2026, and The Decoder and Yahoo Finance reported it on 5 December 2026. How to read the next story, and why the message is never panic."
author: "Tom Cranstoun"
created: "2026-12-03"
modified: "2026-12-13"
category: "mx-content"
type: "blog-post"
tags: ["watching-the-machines", "ai-news", "media", "post-quantum", "cryptography", "headlines", "readiness", "machine-experience"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/watching-the-machines/why-ai-headlines-run-hot.md
  servedAt: https://mx.allabout.network/blog/drafts/watching-the-machines/why-ai-headlines-run-hot.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  x-mx-tityraMentioned: true
  partOf: https://mx.allabout.network/blog/drafts/watching-the-machines/
  refersTo:
    - https://mx.allabout.network/blog/drafts/watching-the-machines/
    - https://mx.allabout.network/blog/the-encryption-headlines-read-slowly.html
  contextProvides:
    - "AI coverage in newspapers, on radio and in the rest of the day's news often sounds like an emergency because unusual stories travel and, once one lands, other outlets follow. That is an incentive problem, not a judgment on individual reporters."
    - "The post-quantum cycle of 30 November to 3 December 2026 is the worked example: social-media rumours that RSA had been broken were false; some headlines said encryption had been cracked; the papers, and the NCSC statement of 1 December, said there was no practical threat to the deployed lattice standards, while a joint CISA, NSA and ONCD statement of 2 December said recent advances do not present an immediate and widespread threat to cryptography currently in use, and a separate NSA press release spoke of a significant threat to cryptographic systems protecting sensitive information. Those 2 December statements did not say they referred to the 30 November papers. On 3 December the NCSC said the newly confirmed discovery was not in the same ballpark as that research. Eight companies urged moving as soon as possible."
    - "A short way to read the next AI story: find the primary source, look for 'in theory' versus a claim about systems already in use, and see who is quoted."
    - "On 4 December 2026 the Cyber Security Agency of Singapore, in advisory AD-2026-020, described Anthropic's lattice papers as \"a theoretical advancement\" that \"does not currently pose a practical threat to the existing PQC standards\". It also wrote: \"CSA's quantum-safe migration recommendations and timelines remain unchanged.\""
    - "The next one arrived on 4 December 2026, when Martin Shkreli posted an unverified claim that OpenAI had disclosed a proof of P = BQP to the US intelligence community. On 5 December 2026, The Decoder and Yahoo Finance both reported it, and Yahoo Finance wrote that no paper has been published. On 4 December 2026 at 23:33:32 UK time, Dan Roberts, posting as @danintheory, wrote: \"Can confirm we do not have this result.\" On 4 December 2026 at 23:52:40 UK time, Martin Shkreli wrote the later two-story post quoted in the body. His first story is unsourced. It rests on an unnamed CEO, and he gives no evidence. The second is still only his account. Yahoo Finance reported that IonQ, Rigetti Computing and D-Wave Quantum each fell more than 10% on Friday, after a run of about 40% earlier in the week."
    - "The message is never panic. Keep devices and apps updated, and plan any change calmly."
    - "On 1 December 2026 Neal Krawetz put it plainly in \"The Latest AI Bogeyman\" on The Hacker Factor Blog: \"The problem isn't AI. The problem comes from the existing vulnerabilities.\""
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/watching-the-machines/why-ai-headlines-run-hot.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/watching-the-machines/why-ai-headlines-run-hot.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Why AI Headlines Run Hot

Part of **[Watching the Machines](https://mx.allabout.network/blog/drafts/watching-the-machines/)**, a record of how the companies shipping AI treat the people who own the devices and write the content.

If you opened a newspaper between 30 November and 3 December 2026, or caught the radio on the way to work, you could be forgiven for thinking that encryption had been broken. It hasn't. I've set out what happened, and what an ordinary person should do, in **[The Encryption Headlines, Read Slowly](https://mx.allabout.network/blog/the-encryption-headlines-read-slowly.html)**. This post is about why the coverage sounded so urgent, and how to read the next AI story without panicking. I used the same checking habit on an earlier scare in **[The Security Scare I Checked Before I Repeated It](https://mx.allabout.network/blog/the-security-scare-i-checked.html)**.

The message is simple: never panic.

## Why the Unusual Version Travels

Newsrooms have an old rule of thumb. "Dog bites man" isn't news. "Man bites dog" is. The first is ordinary. The second is unusual, so it gets covered.

A lot of AI news works the same way. A model that writes a slightly better email isn't news. A model that appears to have cracked the locks on the internet is. The unusual version is easier to get into a paper, onto a radio bulletin and around a social feed, because it sounds like something that just happened to you. Outlets also compete for attention. That's their job, and attention is scarce.

There's a second pressure, which is easy to forget if you're in the field. Cryptography, model training and quantum computing are hard subjects, and many reporters have had to pick them up quickly. Under a deadline, a story that sounds like a break is faster to write than one that turns on a qualifier such as "in theory" or "not at the sizes anyone uses". That isn't a slight on any reporter, just what the incentives produce.

Then comes the pile-on. Once the public has read one alarming account, other desks have to cover it, because the question is now out and silence looks like a miss. One loud story becomes a cycle. Newspapers, radio and the rest of the day's news start to sound as if they're reporting the same emergency, even when the research itself says no such thing.

## The Coverage of 30 November to 3 December, as a Worked Example

The post-quantum news of 30 November to 3 December 2026 is a clear case.

For about two weeks before any paper appeared, rumours built. The Record, a cybersecurity news site, reported "false claims on social media that RSA encryption had been broken". RSA is the older public-key method that still protects many websites and banks. Nature described rumours that artificial intelligence had "cracked" a widely used form of encryption "rooted in the mathematics of prime numbers", the family to which RSA belongs. NPR wrote of "days of speculation that AI companies may be sitting on a massive new finding that could render modern cryptography useless".

The papers, when they arrived on 30 November, weren't about RSA. NPR said so in terms: "Those fears proved unfounded," and "The new results only affect lattice-based encryption, not more popular methods such as RSA encryption, which is used across the Internet." The Guardian, in the same piece that led with a break, noted later that "a more commonly used form of encryption, RSA, is untouched." Nature quoted Toby Cubitt, a mathematical physicist at University College London: "the rumours have been far more scary than the reality."

The headlines still ran hot. On 30 November the Guardian ran the headline "Anthropic says it has cracked form of advanced data protection encryption." The first sentence said Anthropic had "discovered a way to break a powerful form of encryption designed to be secure against future quantum computers." Further down, the same article quoted Anthropic's own words: "The results do not have practical, real-world consequences for today's security systems." NPR's headline was "Anthropic finds a way to crack lattice-based encryption in theory," and its on-page title, "Anthropic has found a theoretical way to crack advanced encryption." The piece was also heard on Morning Edition. Its standfirst said there was no immediate risk to the public, and the body added that researchers who had seen the work called the attack "completely impractical."

The BBC's headline was more careful than either of those. It said "Anthropic says it has found theoretical weaknesses in encryption technology." "Theoretical" is the right word, and it's to the BBC's credit. The opening line was that one of Anthropic's latest models "has found potential flaws in some of the world's most sophisticated encryption technology." The calm came in the second paragraph, which said the firm reported "no practical threat for 'today's security systems'." Further down, Professor Chris Peikert of the University of Michigan, speaking on BBC Radio 4's Today programme, put it plainly: "I think in the near term, no concern. The question longer term is what direction does this go?" The BBC printed the calm message early. A reader who stopped before the second paragraph would still have had only half of it.

The BBC item also placed the encryption papers next to other AI stories from the same day: the Prime Minister describing AI as reaching a "tipping point" where it could cause "significant harm," a cyber attack on a government department, and unauthorised activity on Canadian networks. Those are separate events. Read together, they make one paper about a theoretical attack sound like part of a general emergency.

Ars Technica, writing a day later, described what the earlier coverage had done. "The unwarranted fear was stoked by hyperbolic headlines and social media posts suggesting a then-forthcoming paper... would reveal a practical method for defeating the cryptography systems the world relies on today." When it appeared, Ars said, "the paper described nothing of the sort."

That's the cascade: a rumour, a "cracked" headline, a radio bulletin, then others joining in because the first wave has already reached the public. Some outlets then come back and put the qualifiers in the right place. Nature's headline kept both halves: it announced a "quantum code-breaking algorithm" and said "the Internet is safe for now." That's the same news, told without dropping the calm.

## What the Primary Sources Said

Set the headlines aside and go to those who issued the work and those whose job is to advise on it.

Anthropic, as quoted in the Guardian and NPR, said in a statement on X that the results "do not have practical, real-world consequences for today's security systems." The BBC reported the same point as "no practical threat for 'today's security systems'." Anthropic also said the work lowers its long-term confidence in one family of mathematics, which is a reason to keep moving rather than to panic.

On 1 December the UK's National Cyber Security Centre called the work "significant theoretical" research that "does not represent a threat" to the deployed standards (ML-KEM and ML-DSA). The resources needed for a practical attack, it said, are "enormous and far beyond the capabilities of any realistic future computer." Its advice to system owners is unchanged.

On 2 December, in a joint statement, CISA, the NSA and the Office of the National Cyber Director said their current assessment is that recent advances "do not present an immediate and widespread threat to that cryptography", speaking of some cryptography in use. They still asked industry and government to upgrade without delay.

In a separate press release the same day, the NSA said frontier companies had disclosed recent discoveries affecting some cryptography in use, and that this, "alongside the existing concerns about quantum computing, presents a significant threat to cryptographic systems protecting sensitive information." Reuters wrote that it "was unable to reconcile" that wording with the joint statement's "no immediate and widespread threat". I haven't tried to reconcile them either.

The same day, Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle issued a short joint statement saying they "strongly support" US guidance to move to the NIST post-quantum standards "and to accelerate the migration as soon as possible." That urges speed. It doesn't say your bank or your messages are unprotected.

So the statements differ, and they are not all about the same work. The NCSC's 1 December statement says the published lattice work does not represent a threat to the deployed standards. The joint US statement of 2 December says there's no immediate and widespread threat to cryptography currently in use; the NSA's press release of the same day speaks of a significant threat. Those 2 December statements did not say they referred to the 30 November papers. The eight companies urge moving as soon as possible. What they share is the direction: carry through a change that's already under way. Do it promptly and without panic. That's the grown-up version of the story. It's also close to what Professor Peikert told the BBC: no concern in the near term, and a question further out.

On 3 December 2026, as Alexander Martin reported in The Record, Ollie Whitehouse of the NCSC said the newly confirmed discovery was "related to other algorithms in use, currently in use," and was "not in the same ballpark" as the research Anthropic published on 30 November 2026. He declined to identify the algorithms affected. The confirmation, and what he said about the timetable and about Cloudflare, is in [The Encryption Headlines, Read Slowly](https://mx.allabout.network/blog/the-encryption-headlines-read-slowly.html).

On 4 December 2026 the Cyber Security Agency of Singapore (CSA) published advisory [AD-2026-020](https://www.csa.gov.sg/alerts-and-advisories/advisories/ad-2026-020/) on post-quantum cryptography (PQC). It called Anthropic's lattice papers "a theoretical advancement" that "does not currently pose a practical threat to the existing PQC standards". It also wrote: "CSA's quantum-safe migration recommendations and timelines remain unchanged." It's the same kind of official statement as the NCSC's: no practical threat to the existing post-quantum standards, and the published timelines still stand.

On 6 December 2026 the PKI Consortium, a group working on public key infrastructure (PKI), wrote: "No practical break of deployed cryptography has been publicly confirmed in connection with these findings." Source: [Post-Quantum Cryptography Is Now a Board Matter](https://pkic.org/2026/12/06/post-quantum-cryptography-is-now-a-board-matter/).

The NSA advisory shows how this happens. "Immediate Actions to Push Toward Post-Quantum" (PP-26-4956), dated 2 December 2026, asks operators to record which algorithms each system uses, "checking in particular for algorithms not approved under Commercial National Security Algorithm Suite (CNSA) 2.0 or 1.0". EdDSA appears among its examples. That's an inventory step. Filippo Valsorda read more into it, suggesting 256-bit curves (P-256, X25519, Ed25519) are likely broken or much weaker than assumed, and he's clear that this is his interpretation. As of 7 December, no government, lab or standards body had named a broken algorithm. The advisory asks for a list. A headline that says more than that has gone past its source. (The plan for MX is ML-DSA beside Ed25519 on the same record, so a forger would need to break both.)

The primary sources have dates too, and they're calmer than the coverage. NIST's final IR 8547, published 27 October 2026, lists EdDSA as deprecated after 2030 and disallowed after 2035. NIST has said a revised timeline is coming, so those dates may tighten. For a steady read on what's already working, I'd point you to Joel Varty's [Post-Quantum Cryptography: What It Means for Your Website and Apps](https://agilitycms.com/blog/post-quantum-cryptography-hosting) of 6 December 2026. Rather than repeat announcements, his team ran live TLS handshakes against the big hosting platforms. Agility reports that every connection it checked to its own stack negotiated X25519MLKEM768 over TLS 1.3: the Content Manager, the Content Fetch API and asset CDN, the Management API and the Agility MCP server. That's key exchange for connections, not signatures, and it's a quiet example of the switch already under way.

From 15 March 2027, Chrome intends to stop trusting Certification Authority (CA) keys that use Elliptic Curve Digital Signature Algorithm (ECDSA) P-256, and Microsoft Edge and WebView2 plan to stop trusting those keys by the same date. That is a certificate change for site operators. Check the chain, and swap the certificate if a CA key in it uses ECDSA P-256. Windows has an earlier date for root certificates: Microsoft's Trusted Root Program plans to remove trust in ECDSA P-256 roots on 23 February 2027. The practical write-up is in [The Encryption Headlines, Read Slowly](https://mx.allabout.network/blog/the-encryption-headlines-read-slowly.html).

The next one arrived on 4 December 2026. Martin Shkreli posted an unverified claim, citing unnamed sources and his own site Godel Terminal, that OpenAI had disclosed a proof of P = BQP to the US intelligence community. On 5 December 2026, [The Decoder](https://the-decoder.com/openai-denies-martin-shkrelis-unsupported-claim-of-a-pbqp-proof-that-could-threaten-rsa-and-bitcoin-encryption/) and [Yahoo Finance](https://finance.yahoo.com/technology/article/quantum-stocks-big-week-runs-into-an-openai-rumor--which-is-still-bad-for-bitcoin-224206123.html) both reported it, and Yahoo Finance wrote that no paper has been published.

On 4 December 2026 at 23:33:32 UK time, [Dan Roberts](https://x.com/danintheory/status/2128996152158904401) (@danintheory) wrote:

> Can confirm we do not have this result.

On 4 December 2026 at 23:52:40 UK time, [Martin Shkreli](https://x.com/MartinShkreli/status/2129000967035376095) wrote:

> there are 2 stories:
>
> 1) large tech ceo tells me ECs are breakable & on pathway to trivial breaks. this is the important one.
>
> 2) a proof that P=BQP (galatic) exists. person behind it is openai-affiliated mathematician, not openai employee. also believes will go non-galactic

His first story is unsourced. It rests on an unnamed CEO, and he gives no evidence. The second is still only his account. Meanwhile Yahoo Finance reported that IonQ, Rigetti Computing and D-Wave Quantum each fell more than 10% on Friday, after a run of about 40% earlier in the week. A headline like that can move markets even when the claim underneath it is unverified. The three checks below still apply. There was no paper to read, the claim wasn't about a system already broken, and the denial with a name on it came from researchers, not from a published proof. The way through is the same as the close further down.

## How to Read the Next One

You don't need to become a cryptographer. Three checks will take you most of the way.

1. **Find the primary source.** Look for the paper, the lab's own post, or the official statement, not only the write-up. A headline alone isn't the story.
2. **Look for "in theory" versus a claim about systems already in use.** The 30 November papers were a theoretical result. The company said there was no practical threat to today's systems. A headline that keeps "crack" and drops "in theory", or drops the part about systems already in use, has chosen a version of the story.
3. **See who's quoted.** A named expert, on the record, saying "in the near term, no concern," is a different kind of claim from an unsourced rumour, or from a first sentence about "potential flaws" that the rest of the article then qualifies.

If the headline and those three checks don't agree, wait. The second day's coverage is often calmer than the first. And do the ordinary things that help: keep your devices up to date, along with your browser and messaging apps, because that's how the real protections arrive. Plan any larger change, if you're responsible for one, in the open and without hurry.

Here's an example of a careful voice, from 12 December 2026. On 12 December 2026 Tim Ruffing, a cryptographer who has worked in and around Bitcoin for over a decade, wrote on [Delving Bitcoin](https://delvingbitcoin.org/t/why-bitcoin-needs-to-move-off-secp256k1-quickly/3588) that two AI labs appear to have found a real weakness in elliptic-curve cryptography. He says we can assume it "needs no quantum computer", but he notes that this comes from the New York Times' sources and that the labs haven't confirmed it explicitly. He also says nobody yet knows how bad it is. That's a warning about a possibility, not a report of a break, and nobody has shown one. The answer is the one this series keeps giving. It's an orderly move, in hybrid form rather than a straight swap, to methods that can be swapped out. The European guidance behind "hybrid" is in [PostQuantum.com's report](https://postquantum.com/security-pqc/eucc-ml-kem-hybrid-rules/).

## Never Panic

A newsroom's job is to tell you that something happened. A reader's job, especially with AI, is to ask whether it has happened to systems already in use or only in theory. And does the headline match what the people who did the work said?

The encryption story of 30 November to 3 December 2026 is a good drill. Nothing was broken. The coverage ran hot because unusual AI stories travel, and because once one of them lands, others follow. That will happen again. The way through it is the same each time. Read the source. Keep your devices updated. Plan the switch calmly. Never panic.

Neal Krawetz put it plainly in ["The Latest AI Bogeyman"](https://hackerfactor.com/blog/index.php?/archives/1110-The-Latest-AI-Bogeyman.html) on The Hacker Factor Blog on 1 December 2026: "The problem isn't AI. The problem comes from the existing vulnerabilities."

## What to Do Next

I keep the current, dated advice in one place: **[The Post-Quantum Advice, as It Stands](https://mx.allabout.network/blog/the-post-quantum-advice-as-it-stands.html)**. If you want help finding what depends on cryptography in your own services and code, CogNovaMX offers a post-quantum readiness consultancy engagement, which includes a repository check. It's paid work, it isn't a certificate, and it guarantees no outcome. Write to [info@cognovamx.com](mailto:info@cognovamx.com).

## A Declared Interest

I wrote the MX books and consult on MX through CogNovaMX; Tityra sells AX audits. I stand to gain if readers care about trust in what machines read. I work with AI assistants, including Claude, and Anthropic is the company behind the 30 November research. I've reported what the published articles and official statements said, and I didn't test the maths myself. This post is about how to read the coverage. It isn't legal advice.

## Method

- **Tim Ruffing's Delving Bitcoin post.** I read [Why Bitcoin needs to move off secp256k1 quickly](https://delvingbitcoin.org/t/why-bitcoin-needs-to-move-off-secp256k1-quickly/3588), posted on 12 December 2026, from its page on 13 December 2026. The post is under the username real-or-random; the forum's profile for that user gives the name Tim Ruffing. I quote only "needs no quantum computer" and paraphrase his point that nobody knows how bad the weakness is. The post says the claim about quantum computers comes from the New York Times' sources and that the labs have not confirmed it explicitly.
- **The European guidance.** I read Marin Ivezic's PostQuantum.com article of 12 December 2026 (updated 13 December) on Agreed Cryptographic Mechanisms version 3.0. The ENISA (European Union Agency for Cybersecurity) position of 7 December is as that article reports it, citing The Quantum State. I did not read ENISA's own text or The Quantum State, and I did not read the Agreed Cryptographic Mechanisms document itself.

- **The coverage.** I read the BBC article, including its headline and opening, then the Peikert quotation from Radio 4's Today programme.  I read the Guardian's 30 November piece for the "cracked" headline and Anthropic's own words further down. I read NPR's piece of 30 November for the "crack" headline and the passage saying the RSA fears were unfounded. Nature, The Record and Ars Technica gave me the rumour, the cascade and the change of tone afterwards.
- **The Cyber Security Agency of Singapore.** I read its 4 December 2026 advisory from [its page](https://www.csa.gov.sg/alerts-and-advisories/advisories/ad-2026-020/) on 6 December 2026. The typographic apostrophe in `CSA’s` (U+2019) is as that page printed it.

- **The Hacker Factor Blog.** I read Neal Krawetz's 1 December 2026 post, "The Latest AI Bogeyman", from [its page](https://hackerfactor.com/blog/index.php?/archives/1110-The-Latest-AI-Bogeyman.html) on 6 December 2026. The apostrophe in `isn't` is a straight apostrophe (U+0027), as that page printed it.
- **The primary sources.** The NCSC statement of 1 December. The 2 December joint statement from CISA, the NSA and the Office of the National Cyber Director. The NSA's separate press release of 2 December, which I fetched from its official page because ordinary download tools were refused. Those 2 December statements did not say they referred to the 30 November papers. I also read Alexander Martin's 3 December 2026 article in The Record, in which Whitehouse said the discovery was "not in the same ballpark" as that research, and Matthew Sparkes's article in New Scientist the same day. Reuters, as carried on Investing.com. The eight companies' statement of 2 December, which I read on both Anthropic's and OpenAI's sites. Anthropic's own post on X can't be fetched by the tools I used, so I've taken that wording as the Guardian and NPR printed it, and the BBC's paraphrase of it.
- **The Decoder and Yahoo Finance.** I read The Decoder's article of 5 December 2026, published at 10:50 UTC, and Yahoo Finance's article whose byline is 4 December 2026 at 8:46 PM EST, which is 5 December 2026 at 01:46 UK time, from those pages on 5 December 2026. Quotations are as those articles printed them. The draft does not use wording those two articles do not print. Shkreli's later two-story post is taken from the live post, recorded in the next Method bullet.
- **Dan Roberts's and Martin Shkreli's later posts.** Dan Roberts's X post of 4 December 2026 at 23:33:32 UK time, and Martin Shkreli's X post of 4 December 2026 at 23:52:40 UK time, were read in full from the posts themselves on 5 December 2026. The wording quoted is as those posts print it, including Shkreli's "galatic" and the ampersand in "ECs are breakable & on pathway to trivial breaks." Each live text also ends with a short URL that X appends for a quoted post (`https://t.co/TfW8eKMfde` on Roberts's post and `https://t.co/RspyP8IJ3v` on Shkreli's); those URLs are not treated as part of the wording quoted here.
- **What I left out.** I couldn't retrieve the Associated Press article (the page returned a block), so I left it out. I also haven't named individual reporters or treated any one of them as the problem.
- **Chrome, Edge, the PKI Consortium and ctlogs.dev.** I read these pages on 7 December 2026. The Chrome Security Team's 3 December 2026 post is [Keeping HTTPS Connections Safe in Chrome](https://blog.google/security/keeping-https-connections-safe-in-chrome/). The Microsoft Edge Team's 4 December 2026 post is [Post-quantum certificate changes coming to Microsoft Edge](https://blogs.windows.com/msedgedev/2026/12/04/post-quantum-certificate-changes-coming-to-microsoft-edge/). The PKI Consortium's 6 December 2026 post is [Post-Quantum Cryptography Is Now a Board Matter](https://pkic.org/2026/12/06/post-quantum-cryptography-is-now-a-board-matter/). I also read the ctlogs.dev page on Chrome's P-256 CA change, and the Microsoft Trusted Root Program announcement of 4 December 2026, [Microsoft to Remove Trust in ECDSA P-256 Root Certificates](https://github.com/TrustedRootProgram/Program-Requirements/blob/b0096788702a93d7061eb491d5eeb9c7cfa1b07d/Announcements.md). Quotations are as those pages printed them. That announcement sets 23 February 2027 for Windows and names root certificates. The Edge post does not mention that Windows date.
- **The NSA advisory, as ISOC LIVE and i-scoop report it.** I read the ISOC LIVE summary of 3 December 2026, which quotes the advisory's inventory step, including "checking in particular for algorithms not approved under Commercial National Security Algorithm Suite (CNSA) 2.0 or 1.0" and its list of examples, which includes EdDSA. The advisory is Cybersecurity Advisory PP-26-4956, dated 2 December 2026, at [the NSA's published PDF](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF). The NSA's own server refused my automated fetch of that PDF, so I checked the wording against the ISOC LIVE summary, not against the PDF itself. I read i-scoop's article of 7 December 2026, which says Filippo Valsorda reads the advisory as a sign that 256-bit curves (P-256 and the Curve25519 family, X25519 and Ed25519) are likely broken or much weaker than assumed, and that he stresses this is his interpretation, not a confirmed fact. The article also says: "No government, lab or standards body has named a broken algorithm." I treat his reading as an interpretation and not as a finding. This post does not treat any algorithm as broken.
- **Agility CMS and NIST IR 8547.** I read Joel Varty's post of 6 December 2026, [Post-Quantum Cryptography: What It Means for Your Website and Apps](https://agilitycms.com/blog/post-quantum-cryptography-hosting), from its page on 8 December 2026. It says that on 6 December 2026 Agility ran live TLS handshakes against the big hosting platforms, and that every connection it checked to its own stack negotiated X25519MLKEM768 over TLS 1.3: the Content Manager, the Content Fetch API and asset CDN, the Management API and the Agility MCP server. Those results are Agility's, as reported in Joel's post, and I did not run the checks. X25519MLKEM768 is a key exchange for connections, not a signature. For NIST IR 8547, I read the published PDF linked from [the CSRC page for the final report](https://csrc.nist.gov/pubs/ir/8547/final) on 8 December 2026. The CSRC document history lists "10/27/26: IR 8547 (Final)", and Table 2 lists EdDSA as "Deprecated after 2030" and "Disallowed after 2035".

- [Join The Gathering](https://tg.community)

## Sources

- BBC News. (2026, December 1). [Anthropic says it has found theoretical weaknesses in encryption technology](https://www.bbc.com/news/articles/c6y80vl349zko).
- The Guardian. (2026, November 30). [Anthropic says it has cracked form of advanced data protection encryption](https://www.theguardian.com/technology/2026/nov/30/anthropic-to-announce-it-has-cracked-encryption-designed-to-protect-against-quantum-computers).
- NPR. (2026, November 30). [Anthropic finds a way to crack lattice-based encryption in theory](https://www.npr.org/2026/11/30/nx-s1-6058206/anthropic-ai-lattice-advanced-encryption).
- Nature. (2026, December 1). [Anthropic releases quantum code-breaking algorithm - but the Internet is safe for now](https://www.nature.com/articles/d41586-026-03913-3).
- The Record. (2026, December 1). [AI 'encryption-breaking' discovery isn't a threat, cryptographers say](https://therecord.media/anthropic-quantum-cryptographic-attack-not-a-threat).
- Martin, A. (2026, December 3). [UK cyber agency confirms new encryption threat, separate from Anthropic research](https://therecord.media/uk-cryptography-cyber-encryption). The Record.
- Sparkes, M. (2026, December 3). [UK security agency confirms there is a real threat to encryption](https://www.newscientist.com/article/2602346-uk-security-agency-confirms-there-is-a-real-threat-to-encryption/). New Scientist.
- Ars Technica. (2026, December 1). [Forget the hyperbole. Here's what Anthropic's encryption paper really means.](https://arstechnica.com/security/2026/12/forget-the-hyperbole-heres-what-anthropics-encryption-paper-really-means/).
- National Cyber Security Centre. (2026, December 1). [NCSC statement on recent post-quantum cryptography research](https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research).
- Office of the National Cyber Director, National Security Agency, & Cybersecurity and Infrastructure Security Agency. (2026, December 2). [Joint statement on recent advances in cryptographic and cybersecurity capabilities](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities).
- National Security Agency. (2026, December 2). [NSA advises immediate transition to post-quantum cryptography to protect national security systems](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/).
- Reuters. (2026, December 2). ['Don't ignore this' - US tech companies urge adoption of advanced encryption 'as soon as possible'](https://www.investing.com/news/stock-market-news/us-tech-companies-tell-organizations-to-migrate-to-advanced-encryption-as-soon-as-possible-5063298), Raphael Satter, as carried on Investing.com.
- Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, & Oracle. (2026, December 2). [Joint statement on transition to post-quantum cryptography](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography). OpenAI's copy is at [https://openai.com/index/joint-statement-post-quantum-cryptography/](https://openai.com/index/joint-statement-post-quantum-cryptography/).
- Bastian, M. (2026, December 5). [OpenAI denies Martin Shkreli's unsupported claim of a P=BQP proof that could threaten RSA and Bitcoin encryption](https://the-decoder.com/openai-denies-martin-shkrelis-unsupported-claim-of-a-pbqp-proof-that-could-threaten-rsa-and-bitcoin-encryption/). The Decoder.
- Blikre, J. (2026, December 5). [Yahoo Finance article on the P=BQP rumour and the move in quantum stocks](https://finance.yahoo.com/technology/article/quantum-stocks-big-week-runs-into-an-openai-rumor--which-is-still-bad-for-bitcoin-224206123.html). Yahoo Finance. The byline is 4 December 2026 at 8:46 PM EST, which is 5 December 2026 at 01:46 UK time.
- Roberts, D. (2026, December 4). [Post on X](https://x.com/danintheory/status/2128996152158904401). Posted at 23:33:32 UK time.
- Shkreli, M. (2026, December 4). [Post on X](https://x.com/MartinShkreli/status/2129000967035376095). Posted at 23:52:40 UK time.
- Cyber Security Agency of Singapore. (2026, December 4). [Advisory AD-2026-020](https://www.csa.gov.sg/alerts-and-advisories/advisories/ad-2026-020/).
- Krawetz, N. (2026, December 1). [The Latest AI Bogeyman](https://hackerfactor.com/blog/index.php?/archives/1110-The-Latest-AI-Bogeyman.html). The Hacker Factor Blog.
- Chrome Security Team. (2026, December 3). [Keeping HTTPS Connections Safe in Chrome](https://blog.google/security/keeping-https-connections-safe-in-chrome/).
- Microsoft Edge Team. (2026, December 4). [Post-quantum certificate changes coming to Microsoft Edge](https://blogs.windows.com/msedgedev/2026/12/04/post-quantum-certificate-changes-coming-to-microsoft-edge/).
- Bailey, C., & van Brouwershaven, P. (2026, December 6). [Post-Quantum Cryptography Is Now a Board Matter](https://pkic.org/2026/12/06/post-quantum-cryptography-is-now-a-board-matter/). PKI Consortium.
- ctlogs.dev. [Chrome P-256 CA distrust](https://ctlogs.dev/blog/post-quantum-tls-certificates). Updated 7 December 2026 with Microsoft's plans for Edge and Windows.
- Microsoft Trusted Root Program. (2026, December 4). [Microsoft to Remove Trust in ECDSA P-256 Root Certificates](https://github.com/TrustedRootProgram/Program-Requirements/blob/b0096788702a93d7061eb491d5eeb9c7cfa1b07d/Announcements.md). Microsoft.
- National Security Agency. (2026, December). [Immediate Actions to Push Toward Post-Quantum (Cybersecurity Advisory PP-26-4956)](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF).
- ISOC LIVE. (2026, December 3). [NSA: Immediate Actions to Push Toward Post-Quantum](https://isoclive.substack.com/p/nsa-post-quantum). An ISOC LIVE summary of the advisory, on Substack.
- Cuylaerts, T. (2026, December 7). [AI, not a quantum computer, set off December's post-quantum alarm, and the suspicion falls on 256-bit curves](https://www.i-scoop.eu/post-quantum-cryptography-ai-alarm/). i-scoop.
- Varty, J. (2026, December 6). [Post-Quantum Cryptography: What It Means for Your Website and Apps](https://agilitycms.com/blog/post-quantum-cryptography-hosting). Agility CMS.
- Moody, D., Perlner, R., Regenscheid, A., Robinson, A., & Cooper, D. (2026, October). [Transition to post-quantum cryptography standards (NIST IR 8547)](https://csrc.nist.gov/pubs/ir/8547/final).
- Ruffing, T. (2026, December 12). [Why Bitcoin needs to move off secp256k1 quickly](https://delvingbitcoin.org/t/why-bitcoin-needs-to-move-off-secp256k1-quickly/3588). Delving Bitcoin.
- Ivezic, M. (2026, December 12). [Europe's Certification Group Says ML-KEM Must Be Combined With Classical Cryptography in Its Evaluation Guidance](https://postquantum.com/security-pqc/eucc-ml-kem-hybrid-rules/). PostQuantum.com.
