---
"@context": https://mx.allabout.network/canon/context.json
title: "Check What Your CMS Signs"
description: "Never panic. For AEM, WordPress and Intent CMS, the post-quantum headlines of 30 November to 5 December 2026 mostly concern the connection, which your host and CDN upgrade for you. The things worth checking are the ones that sign: sign-in, tokens, webhooks, update and package signatures. What the vendors' own pages say, what the WordPress code does, and what the FAIR package manager signs with."
author: "Tom Cranstoun"
created: "2026-12-03"
modified: "2026-12-08"
category: "mx-content"
type: "blog-post"
tags: ["watching-the-machines", "post-quantum", "cryptography", "cms", "aem", "wordpress", "intent-cms", "signatures", "readiness", "machine-experience"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/watching-the-machines/check-what-your-cms-signs.md
  servedAt: https://mx.allabout.network/blog/drafts/watching-the-machines/check-what-your-cms-signs.md
  audience: [humans, machines]
  stability: "stable"
  x-mx-contentState: "draft"
  x-mx-tityraMentioned: true
  partOf: https://mx.allabout.network/blog/drafts/watching-the-machines/
  refersTo:
    - https://mx.allabout.network/blog/drafts/watching-the-machines/
    - https://mx.allabout.network/blog/the-encryption-headlines-read-slowly.html
    - https://mx.allabout.network/blog/a-signature-has-to-outlast-the-maths.html
    - https://mx.allabout.network/blog/why-ai-headlines-run-hot.html
  contextProvides:
    - "The connection between a reader and a CMS-run site is mostly the host's and the CDN's to upgrade. The things to check in AEM, WordPress and Intent CMS are the ones that sign: sign-in assertions, tokens, webhooks, and update and package signatures."
    - "Adobe's pages say AEM Publish validates a signed SAML assertion with the identity provider's public certificate, that Adobe's Service Account (JWT) credentials reached end of life on 30 June 2025 (integrations stop by 1 March 2026 at the latest) and are deprecated in AEM, and that the replacement OAuth Server-to-Server credential needs no signed JWT, private key or certificate. Adobe I/O Events webhooks are signed with an RSA key pair, two signatures at a time."
    - "WordPress 5.2 added Ed25519 signature checks on core updates. A June 2024 changeset switched package signature verification off, at least until software signing is fully implemented on wordpress.org, and the trusted-key function in the code read on 3 December 2026 adds one key only before 1 April 2021, so it returns none after that date unless other code adds one."
    - "The FAIR package manager, a Linux Foundation project, verifies Ed25519 signatures on packages. Its specification has clients support did:plc and did:web and its guide recommends did:plc, whose identities control themselves with ECDSA rotation keys (secp256k1 or P-256). I found no published FAIR post-quantum plan. Its DID documents can hold more than one signing key, which leaves room for a second key from different maths, though that would need new client code."
    - "Intent CMS emits static pages and its provenance Record is unsigned; signing is the publisher's act, with the site key. REGINALD signs with Ed25519 and is not post-quantum ready; the plan is ML-DSA beside Ed25519, with no date."
    - "The 2 and 3 December 2026 discovery described by the NSA and the NCSC is separate from Anthropic's lattice papers. IBM Research found no practical threat to ML-KEM or ML-DSA from those papers. This post names no algorithm as confirmed broken."
    - "On 3 December 2026 at 17:43 UK time, Justin Drake, a researcher at the Ethereum Foundation, posted his opinion on X. He wrote: \"Frontier mathematical superintelligence has found an improved classical attack on elliptic curve discrete log. No quantum computer required.\" He wrote that secp256k1 \"can no longer be considered unconditionally safe\". He wrote: \"BLS12-381 and BN254, with their additional pairing structure, are even more exposed.\" He wrote: \"Do not panic. Do not rush.\" He says \"the attack runtime is not public\", and wrote: \"this paragraph is me making speculative best guesses.\" His own guess was that the effect on secp256k1 would be \"a significant hit, though not necessarily an existential one.\" That is his opinion and his speculation, and this post does not treat any of those curves as confirmed broken. Drake's post does not mention the NSA, the NCSC, Curve25519, P-256 or Ed25519. For someone with about 170,000 followers who doesn't know the actual result, I think a long post alternating between scary speculation and telling people not to panic was the only choice. That post is not a claim about what a CMS signs."
    - "On 4 December 2026 the Cyber Security Agency of Singapore, in advisory AD-2026-020, described Anthropic's lattice papers as \"a theoretical advancement\" that \"does not currently pose a practical threat to the existing PQC standards\". It also wrote: \"CSA's quantum-safe migration recommendations and timelines remain unchanged.\" That advisory is not a claim about what a CMS signs."
    - "On 4 December 2026 an unverified rumour that OpenAI had proved P = BQP landed in the same news cycle. On 5 December 2026, The Decoder and Yahoo Finance both reported it. On 4 December 2026 at 23:33:32 UK time, Dan Roberts, posting as @danintheory, wrote: \"Can confirm we do not have this result.\" On 4 December 2026 at 23:52:40 UK time, Martin Shkreli wrote the later two-story post quoted in the body. His first story is unsourced. It rests on an unnamed CEO, and he gives no evidence. The second is still unverified. Yahoo Finance reported that IonQ, Rigetti Computing and D-Wave Quantum each fell more than 10% on Friday, after a run of about 40% earlier in the week. That rumour is not a claim about what a CMS signs."
    - "On 1 December 2026 Neal Krawetz put it plainly in \"The Latest AI Bogeyman\" on The Hacker Factor Blog: \"The problem isn't AI. The problem comes from the existing vulnerabilities.\""
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/watching-the-machines/check-what-your-cms-signs.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/watching-the-machines/check-what-your-cms-signs.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# Check What Your CMS Signs

Part of **[Watching the Machines](https://mx.allabout.network/blog/drafts/watching-the-machines/)**, a record of how the companies shipping AI treat the people who own the devices and write the content.

The post-quantum headlines of 30 November to 5 December 2026 left a fair question for anyone who runs a content management system. Is mine exposed? I've told the news for a general reader in **[The Encryption Headlines, Read Slowly](https://mx.allabout.network/blog/the-encryption-headlines-read-slowly.html)**, and for people who publish signed records in **[A Signature Has to Outlast the Maths](https://mx.allabout.network/blog/a-signature-has-to-outlast-the-maths.html)**. This one is for people who run AEM, WordPress or Intent CMS.

My answer is short. Never panic. Most of what protects a visitor's connection to your site is your host's job and your CDN's, and they upgrade it for you. The things worth checking are the ones your CMS, or the software around it, signs. That's a readiness question. It isn't a compliance one.

Neal Krawetz put it plainly in ["The Latest AI Bogeyman"](https://hackerfactor.com/blog/index.php?/archives/1110-The-Latest-AI-Bogeyman.html) on The Hacker Factor Blog on 1 December 2026: "The problem isn't AI. The problem comes from the existing vulnerabilities."

## What the Headlines Said, in Three Lines

The fuller account is in the general post. Three lines are enough here, and the first two are a different story from the third.

- The joint statement of 2 December 2026 from the Office of the National Cyber Director, the NSA and CISA said American companies had disclosed "discoveries that impact the security of some cryptography currently in use". Its assessment on 2 December 2026 was that recent advances "do not present an immediate and widespread threat to that cryptography".
- On 3 December 2026, as Alexander Martin reported in The Record, Ollie Whitehouse of the NCSC said the discovery was "related to other algorithms in use, currently in use," and was "not in the same ballpark" as the research Anthropic published on 30 November 2026. He declined to identify the algorithms affected. This post names none.
- IBM Research wrote on 1 December 2026 about Anthropic's lattice papers and the two standards they concern: ML-KEM and ML-DSA. Its verdict: "they do not currently pose a practical threat to either standard, nor do they change the imperative for organizations to transition to quantum-safe cryptography."

Keep the lattice papers and the 2 and 3 December discovery apart. IBM was writing about the first. Nobody has said in public what the second is.

On 3 December 2026 at 17:43 UK time, [Justin Drake](https://x.com/drakefjustin/status/2128545577956782355), a researcher at the Ethereum Foundation, posted his opinion on X. He wrote: "Frontier mathematical superintelligence has found an improved classical attack on elliptic curve discrete log. No quantum computer required." He wrote that secp256k1 "can no longer be considered unconditionally safe". He wrote: "BLS12-381 and BN254, with their additional pairing structure, are even more exposed." He wrote: "Do not panic. Do not rush." He says "the attack runtime is not public", and wrote: "this paragraph is me making speculative best guesses." His own guess was that the effect on secp256k1 would be "a significant hit, though not necessarily an existential one." That is his opinion and his speculation, and this post does not treat any of those curves as confirmed broken. Drake's post does not mention the NSA, the NCSC, Curve25519, P-256 or Ed25519. For someone with about 170,000 followers who doesn't know the actual result, I think a long post alternating between scary speculation and telling people not to panic was the only choice. That post is not a claim about what a CMS signs.

On 4 December 2026 an unverified rumour that OpenAI had proved P = BQP landed in the same news cycle. On 5 December 2026, [The Decoder](https://the-decoder.com/openai-denies-martin-shkrelis-unsupported-claim-of-a-pbqp-proof-that-could-threaten-rsa-and-bitcoin-encryption/) and [Yahoo Finance](https://finance.yahoo.com/technology/article/quantum-stocks-big-week-runs-into-an-openai-rumor--which-is-still-bad-for-bitcoin-224206123.html) both reported it.

On 4 December 2026 at 23:33:32 UK time, [Dan Roberts](https://x.com/danintheory/status/2128996152158904401) (@danintheory) wrote:

> Can confirm we do not have this result.

On 4 December 2026 at 23:52:40 UK time, [Martin Shkreli](https://x.com/MartinShkreli/status/2129000967035376095) wrote:

> there are 2 stories:
>
> 1) large tech ceo tells me ECs are breakable & on pathway to trivial breaks. this is the important one.
>
> 2) a proof that P=BQP (galatic) exists. person behind it is openai-affiliated mathematician, not openai employee. also believes will go non-galactic

His first story is unsourced. It rests on an unnamed CEO, and he gives no evidence. The second is still unverified, and the fuller account is in the general post. Yahoo Finance wrote that newer encryption designed to withstand quantum computers should hold even if the rumour were true. It also reported that IonQ, Rigetti Computing and D-Wave Quantum each fell more than 10% on Friday, after a run of about 40% earlier in the week. That rumour isn't a claim about what a CMS signs either.

On 4 December 2026 the Cyber Security Agency of Singapore (CSA) published advisory [AD-2026-020](https://www.csa.gov.sg/alerts-and-advisories/advisories/ad-2026-020/) on post-quantum cryptography (PQC). It called Anthropic's lattice papers "a theoretical advancement" that "does not currently pose a practical threat to the existing PQC standards". It also wrote: "CSA's quantum-safe migration recommendations and timelines remain unchanged." It says nothing about what a CMS signs, though.

## The Connection Is Mostly Borrowed

When a reader opens a page, the padlock is set up by whatever sits in front of the CMS. For AEM as a Cloud Service, Adobe says it "comes with an integrated CDN", and its CDN page describes configuring and installing SSL certificates there. A WordPress site gets its connection from its host or a CDN. I can't point to one page that says so for every host, so that part is my reading of how sites are run, not a sourced fact. Intent CMS is simpler still. Its build writes static pages, and its own README says: "No JavaScript runs at serve time; composition happens once, in Node, at generation." Whoever serves those files owns the connection.

That's why the news about the web's key exchange is mostly good for a CMS owner. The Record reported Whitehouse saying that about 70% of U.K. internet traffic was already protected by post-quantum encryption on 3 December 2026, and that people who use reputable online services and devices that receive automatic software updates "will automatically get the uplift." Keep your platform and your host's plan updated. If you want one question for your host or CDN, ask whether it offers a hybrid post-quantum key exchange, and if it doesn't, when it plans to.

## What Signs

A signature is different from a secret. It carries nothing to decrypt. Its risk comes on the day its algorithm breaks, and then anyone could produce one that looks as good as the original. IBM Research puts the long-run point plainly: "Widely used cryptographic algorithms, including RSA and elliptic-curve cryptography, will be vulnerable to quantum-driven attacks". That's the reason to list what your CMS signs and who holds the keys. I'll go through what I could source.

### AEM sign-in

Adobe's page on SAML 2.0 for AEM as a Cloud Service describes the flow. The identity provider generates an assertion and "signs it using the IDP's private certificate". AEM Publish then "validates the SAML assertion's integrity and authenticity using the IDP public certificate". That certificate sits in AEM's Global Trust Store. The algorithm is your identity provider's choice, and AEM trusts the certificate you installed. For authors, the same page says to integrate the identity provider with Adobe IMS, Adobe's identity service.

The readiness question is for the identity provider. What does it sign with, and when will it offer a post-quantum option? I haven't found a published answer for any particular provider, so I'm not going to guess at one.

### Adobe IMS and tokens

Adobe's older way for a server to call its services was a Service Account (JWT) credential. Adobe's documentation says that "Custom integrations and applications need to use the certificate key pair to sign and generate a JWT token which is then exchanged for an Adobe IMS access token."

Adobe has ended that route. Its migration page says: "As of June 30, 2025, Service Account (JWT) credentials have reached their end of life and are no longer supported." It adds that those credentials "will not work after current certificates expire or March 1, 2026, whichever is earlier." Adobe's AEM page says: "Service Account (JWT) credentials are deprecated in favor of OAuth Server-to-Server." The replacement is the OAuth Server-to-Server credential, and the AEM page says of it: "No signed JWT, private key, or certificate is required." That page also notes that the credential type in the AEM Developer Console is available starting 4 November 2026. Adobe's stated reasons are practical. You no longer rotate a certificate and private key every year. It wasn't done for post-quantum reasons, as far as Adobe's pages say. It does mean one private-key signature fewer on that path, and a shared client secret over HTTPS in its place.

If any of your integrations still sign a JWT, they're worth finding. A JWT names its algorithm. RFC 7515 says the "alg" header "identifies the cryptographic algorithm used to secure the JWS." That helps, because a verifier can see what it's being asked to accept and refuse anything it didn't expect. That last part is my advice, not the RFC's.

### Signed webhooks

Adobe I/O Events signs what it sends to your webhook. Adobe's documentation says: "The event payload is signed digitally using a fixed public/private key pair generated by Adobe I/O Events." Two signatures arrive with each event, made with two keys, and the guide says to "verify if any one of the signatures validation is successful, then the event can be considered valid." The hash algorithm named in the guide is `rsa-sha256`.

Your code does the verifying, so the key type is something your receiving code was written to expect. Two keys, either of which is accepted, is also the shape of a rotation. It's a good habit to copy for your own webhooks.

### WordPress sign-in and tokens

WordPress's own documentation for its REST API says: "Cookie authentication is the standard authentication method included with WordPress." It adds Application Passwords, which are sent as Basic Auth over HTTPS. For anything else it says: "Some example plugins are OAuth 1.0a Server and JSON Web Tokens." The documented built-in options carry no token-signing keys that I could find. Anything you add, such as a JSON Web Tokens plugin, brings its own, and those are yours to look at.

### WordPress updates

Read this part twice, and calmly. WordPress 5.2, in 2019, added signature checks for core updates. The developer note said: "We are now cryptographically signing WordPress updates with a key that is held offline, and your website will verify these signatures before applying updates." It added: "The signatures were calculated using Ed25519 of the SHA384 hash of the file's contents." In core's code the function is documented as one that "Verifies the contents of a file against its ED25519 signature."

Two things in the code surprised me. I read WordPress's development repository on 3 December 2026, and I read the release tags before it.

- The check is switched off. In WordPress 6.5 the core updater asks for verification. In 6.6 it doesn't. The change was a June 2024 changeset, which says it works by "disabling package signature verification, at least until software signing is fully implemented on wordpress.org." Its title is about removing the "download authenticity message", and it says that message "had no actionability and only led to more support." In the trunk code I read on 3 December 2026 I found no place where core asks for it on an update.
- The trusted key has lapsed. The function that lists trusted keys adds one key only while the time is before 1 April 2021, so after that date it returns none unless other code adds one through its filter. The key carries the comment "WordPress.org Key #1 - This key is only valid before April 1st, 2021." and, below it, "TODO: Add key #2 with longer expiration." The developer reference shows the same code.

I'm not saying WordPress updates are unsafe. The update packages are still downloaded over HTTPS from downloads.wordpress.org; the live update offer I read on 3 December 2026 points there. I haven't tested a running site, only read the code and the changeset. My reading is that the first question about WordPress update signing isn't which algorithm it uses. It's whether the check runs. A post-quantum signature on a check that's switched off adds nothing. Whether and when WordPress.org switches it back on is for WordPress.org to say, and I haven't found a statement.

### Plugins and packages

At the 5.2 release, WordPress.org provided signatures for core only. A 2019 changeset says the API servers "will only provide signatures for core update packages", that it "Disables signature tests for Plugins, Themes, and Translations, leaving only core updates," and adds: "Signatures for those other items will become available later." I haven't checked whether that has changed since.

That gap is what the FAIR package manager was built for. The Linux Foundation announced the FAIR Package Manager project on 6 June 2025, and FAIR's 1.0 announcement, at an address dated 24 September 2025, says the plugin "Performs ED25519 signature verification on FAIR software packages for security". In February 2026 the project wrote that its work "remains active under the Linux Foundation", and also that it "hasn't yet been able to secure the funding or board participation from the WordPress ecosystem needed to sustain the project at that scale".

I read the FAIR plugin's code, not only its announcement. It hands the keys from a package's DID document to WordPress core's own `verify_file_signature` function, and its comments say: "FAIR uses Base58BTC-encoded Ed25519 keys." It then skips anything else: "Ed25519 keys only."

A DID, a decentralised identifier, is how FAIR names a package's publisher. FAIR's specification has clients support two kinds of DID, did:plc and did:web, and its guide strongly recommends did:plc, which controls itself with separate rotation keys, and FAIR's own guide says: "Rotation keys must use ECDSA, with either a K-256 (secp256k1) or NIST P-256 (secp256r1/prime256v1) key." The did:plc specification, version 0.3.0 of December 2025, says only those two kinds are "currently supported for rotation keys". Kaspars Dambis, in his notes on FAIR, describes the checks a client makes on a did:plc identity as including "ECDSA (secp256k1, P-256) signature checks". So there are two layers, both classical. Package signatures are Ed25519. The identity that vouches for the signing key is controlled with ECDSA. Both are the elliptic-curve family IBM named above, and neither is post-quantum.

I searched for a post-quantum plan. On 3 December 2026 I looked through FAIR's site, its protocol and plugin repositories, and the issues and pull requests of its GitHub organisation for "quantum", "post-quantum", "ML-DSA" and "dilithium". I found nothing, so I found no published FAIR plan. That's what the search shows, not a criticism.

Here's what looks hopeful, and what's unfinished.

- **The hopeful part.** Kaspars Dambis, in notes dated 23 August 2025, a month before the 1.0 announcement of 24 September 2025, wrote that "The protocol does elegantly handle key rotation but the burden of verification falls entirely on the consumer." FAIR's specification says a DID document must hold "one or more verification methods", and that a signature must be valid for one of its signing keys. The did:plc specification says "verificationMethods keys can be any syntactically-valid did:key". So a publisher's DID can list a second signing key from different maths next to the Ed25519 one. That's the route I've set out for REGINALD, which signs with Ed25519 as of 3 December 2026 and plans ML-DSA beside it, with no date.
- **The unfinished part.** As of 3 December 2026 nothing verifies such a key, because the plugin reads Ed25519 only. The specification also accepts a signature valid for one of the signing keys, and a hybrid needs both to hold, so a second key would be a fallback until the rule changed. The rotation keys that control the identity stay on ECDSA until the did:plc specification allows something else. And Kaspars Dambis's notes date from 23 August 2025, before FAIR 1.0, so I used them only for those two facts and read the plugin code for the rest. This is a possible route. It isn't a plan, and it isn't mine to announce for FAIR.

### Intent CMS

I build Intent CMS, so I can say what it does from the cog that describes it. It turns markdown into static pages, and nothing at serve time signs or logs anyone in. On its page path, each composed page carries a content provenance Record, and the cog says: "The Record is unsigned: signing is the publisher's act, with the site key." So there's no signature inside Intent CMS to upgrade. The question moves to the publisher's key: which algorithm it uses, whether the record names it, and whether a verifier would refuse one it didn't expect. That's the subject of **[A Signature Has to Outlast the Maths](https://mx.allabout.network/blog/a-signature-has-to-outlast-the-maths.html)**. REGINALD, the public registry that holds the records and lets an outsider verify them, signs with Ed25519 and isn't post-quantum ready. I'm not claiming that Intent CMS is either.

## A Short Readiness List

This is my own advice, built on what's above. It isn't something the sources say.

1. **Ask your host or CDN** whether it offers a hybrid post-quantum key exchange, and keep your platform updated.
2. **Write down what signs.** Sign-in assertions, tokens, webhooks, update packages, plugin packages, and anything you publish with a signature.
3. **For each one, find who holds the key and which algorithm is named.** If the record doesn't name it, that's the first fix.
4. **Find out whether the check is switched on.** WordPress core update signing is the example. A signature nobody verifies protects nothing.
5. **Keep a second slot open.** IBM Research recommends you "Prioritize cryptographic agility so that algorithms can be replaced as security requirements and standards evolve." It also says to "Evaluate hybrid approaches that diversify the mathematical foundations on which cryptographic security depends."
6. **Don't rip anything out.** Nothing in these sources says a CMS is broken. IBM's advice is to keep going with the standards and monitor.

Both halves are true at once. There's no immediate threat to your pages. Official statements of 2 and 3 December 2026 still urge a faster move. That's a reason to make the list, and not a reason to panic.

## What to Do Next

I keep the current, dated advice in one place: **[The Post-Quantum Advice, as It Stands](https://mx.allabout.network/blog/the-post-quantum-advice-as-it-stands.html)**. If you want help finding what depends on cryptography in your own services and code, CogNovaMX offers a post-quantum readiness consultancy engagement, which includes a repository check. It's paid work, it isn't a certificate, and it guarantees no outcome. Write to [info@cognovamx.com](mailto:info@cognovamx.com).

## A Declared Interest

I wrote the MX books and consult on MX through CogNovaMX; Tityra sells AX audits. I also build Intent CMS, so I've an interest in how a CMS gets judged. I work with AI assistants, including Claude, and Anthropic is the company behind the 30 November research. I've described AEM, WordPress and FAIR only from their own published pages and code, and I haven't tested any live system. This post is about readiness for a planned change. It isn't legal advice.

## Method

- **The news.** The CISA page for the 2 December 2026 joint statement, Alexander Martin's 3 December 2026 article in The Record, and IBM Research's 1 December 2026 post by Vadim Lyubashevsky. I quote each only as that page printed the words. The general post has the wider reading.
- **The Cyber Security Agency of Singapore.** Its 4 December 2026 advisory comes from [its page](https://www.csa.gov.sg/alerts-and-advisories/advisories/ad-2026-020/) on 6 December 2026. The typographic apostrophe in `CSA’s` (U+2019) is as that page has it.

- **The Hacker Factor Blog.** I read Neal Krawetz's 1 December 2026 post, "The Latest AI Bogeyman", from [its page](https://hackerfactor.com/blog/index.php?/archives/1110-The-Latest-AI-Bogeyman.html) on 6 December 2026. The apostrophe in `isn't` is a straight apostrophe (U+0027), as that page printed it.
- **Justin Drake's post.** Justin Drake's X post of 3 December 2026 was read in full from the post itself, and his public follower count was read the same day. ethereum.org, on a video page dated 15 July 2025, describes him as an Ethereum Foundation researcher.
- **The Decoder and Yahoo Finance.** I read The Decoder's article of 5 December 2026, published at 10:50 UTC, and Yahoo Finance's article whose byline is 4 December 2026 at 8:46 PM EST, which is 5 December 2026 at 01:46 UK time, from those pages on 5 December 2026. Quotations are as those articles printed them. The draft does not use wording those two articles do not print. Shkreli's later two-story post is taken from the live post, recorded in the next Method bullet.
- **Dan Roberts's and Martin Shkreli's later posts.** Dan Roberts's X post of 4 December 2026 at 23:33:32 UK time, and Martin Shkreli's X post of 4 December 2026 at 23:52:40 UK time, were read in full from the posts themselves on 5 December 2026. The wording quoted is as those posts print it, including Shkreli's "galatic" and the ampersand in "ECs are breakable & on pathway to trivial breaks." Each live text also ends with a short URL that X appends for a quoted post (`https://t.co/TfW8eKMfde` on Roberts's post and `https://t.co/RspyP8IJ3v` on Shkreli's); those URLs are not treated as part of the wording quoted here.
- **AEM and Adobe.** Adobe's AEM pages on its CDN, SAML 2.0 and server-side access tokens, the Adobe Developer Console pages on the end of Service Account (JWT) credentials and on certificate expiry, and the Adobe I/O Events page on signature verification. All were read on 3 December 2026. Several carry their own last-update dates in October and November 2026.
- **WordPress.** The 2019 Security in 5.2 developer note, the REST API authentication handbook page, and the developer reference for the trusted-keys function. I read the `wordpress-develop` repository at its trunk commit of 3 December 2026 (17:10 UTC), and the 5.2, 6.5 and 6.6 release tags of the core upgrader. The June 2024 and April 2019 changesets are quoted from their GitHub copies, because the Trac site refused automatic requests. I also read the live update offer from api.wordpress.org.
- **FAIR.** The Linux Foundation announcement of 6 June 2025, FAIR's 1.0 announcement and its February 2026 post, the protocol specification and repository guide, the plugin's updater code at its 10 November 2026 commit, the did:plc specification, and Kaspars Dambis's notes of 23 August 2025, a month before the 1.0 announcement of 24 September 2025. I searched FAIR's site, protocol and plugin repositories, and GitHub organisation for post-quantum terms.
- **Intent CMS.** The README and the cog in the MX hub, read on 3 December 2026.
- **What I couldn't check.** I haven't run a live AEM or WordPress site. I haven't found what any particular identity provider signs with, or whether it plans a post-quantum option. I don't know whether WordPress.org plans to switch package signature verification back on. I didn't find a source for how WordPress webhooks are signed, so I left that out. The Trac pages and the NSA's own press release can't be fetched with ordinary tools, and I didn't use either.

- [Join The Gathering](https://tg.community)

## Sources

- Office of the National Cyber Director, National Security Agency, & Cybersecurity and Infrastructure Security Agency. (2026, December 2). [Joint statement on recent advances in cryptographic and cybersecurity capabilities](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities).
- Martin, A. (2026, December 3). [UK cyber agency confirms new encryption threat, separate from Anthropic research](https://therecord.media/uk-cryptography-cyber-encryption). The Record.
- Lyubashevsky, V. (2026, December 1). [What Anthropic's new research means for the security of post-quantum cryptography](https://research.ibm.com/blog/anthropic-pqc-security). IBM Research.
- Adobe. (2026, November 23). [CDN in AEM as a Cloud Service](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/content-delivery/cdn).
- Adobe. (2026, October 9). [SAML 2.0 authentication](https://experienceleague.adobe.com/en/docs/experience-manager-learn/cloud-service/authentication/saml-2-0).
- Adobe. (2026, October 29). [Generating access tokens for server-side APIs](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/developing/generating-access-tokens-for-server-side-apis).
- Adobe. [Migrating from Service Account (JWT) credential to OAuth Server-to-Server credential](https://developer.adobe.com/developer-console/docs/guides/authentication/ServerToServerAuthentication/migration).
- Adobe. [Certificate expiry overview](https://developer.adobe.com/developer-console/docs/guides/email-alerts/cert-expiry).
- Adobe. [Signature verification for events](https://developer.adobe.com/events/docs/guides/sdk/sdk-signature-verification). Adobe I/O Events SDK.
- Jones, M., Bradley, J., & Sakimura, N. (2015, May). [JSON Web Signature (JWS), RFC 7515](https://www.rfc-editor.org/rfc/rfc7515.html). IETF.
- WordPress. (2026, October 14). [REST API handbook: Authentication](https://developer.wordpress.org/rest-api/using-the-rest-api/authentication/).
- Earnhardt, W., after Arciszewski, S. (2019, May 17). [Security in 5.2](https://make.wordpress.org/core/2019/05/17/security-in-5-2/). Make WordPress Core.
- WordPress. (2026, August 20). [wp_trusted_keys()](https://developer.wordpress.org/reference/functions/wp_trusted_keys/). Code reference.
- WordPress core. (2024, June 4). [Upgrade/Install: Remove the download authenticity message from Core/Plugins/Themes updates (changeset 58319, fixes #47315)](https://github.com/WordPress/wordpress-develop/commit/565c2f9446d53c773fd630488427d23abf512db6). GitHub copy of the wordpress-develop repository.
- WordPress core. (2019, April 24). [Upgrade/install: fix verification bugs and scale back signature checks (changeset 45262)](https://github.com/WordPress/wordpress-develop/commit/134385846710d2d1edb56fc22563fcc7ae02bb99). GitHub copy of the wordpress-develop repository.
- The Linux Foundation. (2025, June 6). [Linux Foundation announces the FAIR Package Manager project for open source content management system stability](https://www.linuxfoundation.org/press/linux-foundation-announces-the-fair-package-manager-project-for-open-source-content-management-system-stability).
- FAIR. (2025, September 24). [Discover, trust, install: FAIR 1.0 is here](https://fair.pm/blog/2025/09/24/discover-trust-install-fair-1-0-is-here/). The date is from the page's address.
- FAIR. (2026, February 26). [Second star to the right and straight on till morning](https://fair.pm/blog/2026/02/26/second-star-to-the-right-and-straight-on-till-morning/).
- Dambis, K. (2025, August 23). [Notes on FAIR Package Manager](https://kaspars.net/blog/notes-fair-package-manager).
- FAIR. [FAIR protocol: specification and repository guide](https://github.com/fairpm/fair-protocol). Read at its 1 September 2026 commit.
- FAIR. [FAIR plugin](https://github.com/fairpm/fair-plugin). Read at its 10 November 2026 commit.
- [did:plc method specification, version 0.3.0](https://web.plc.directory/spec/v0.1/did-plc). December 2025.
- Cranstoun, T. Intent CMS README and cog. MX hub, read on 3 December 2026. The hub repository is private, so the two sentences quoted here are the only part of it on this page.
- Drake, J. (2026, December 3). [Post on X](https://x.com/drakefjustin/status/2128545577956782355).
- ethereum.org. (2025, July 15). [Ethereum's quantum plan Before Q-Day with Justin Drake](https://ethereum.org/videos/ethereums-quantum-plan-justin-drake/).
- Bastian, M. (2026, December 5). [OpenAI denies Martin Shkreli's unsupported claim of a P=BQP proof that could threaten RSA and Bitcoin encryption](https://the-decoder.com/openai-denies-martin-shkrelis-unsupported-claim-of-a-pbqp-proof-that-could-threaten-rsa-and-bitcoin-encryption/). The Decoder.
- Blikre, J. (2026, December 5). [Yahoo Finance article on the P=BQP rumour and the move in quantum stocks](https://finance.yahoo.com/technology/article/quantum-stocks-big-week-runs-into-an-openai-rumor--which-is-still-bad-for-bitcoin-224206123.html). Yahoo Finance. The byline is 4 December 2026 at 8:46 PM EST, which is 5 December 2026 at 01:46 UK time.
- Roberts, D. (2026, December 4). [Post on X](https://x.com/danintheory/status/2128996152158904401). Posted at 23:33:32 UK time.
- Shkreli, M. (2026, December 4). [Post on X](https://x.com/MartinShkreli/status/2129000967035376095). Posted at 23:52:40 UK time.
- Cyber Security Agency of Singapore. (2026, December 4). [Advisory AD-2026-020](https://www.csa.gov.sg/alerts-and-advisories/advisories/ad-2026-020/).
- Krawetz, N. (2026, December 1). [The Latest AI Bogeyman](https://hackerfactor.com/blog/index.php?/archives/1110-The-Latest-AI-Bogeyman.html). The Hacker Factor Blog.
