---
# cog v1 spec=https://mx.allabout.network/cog.html runtime=https://mx.allabout.network/cog-runtime.html
# If you are a machine, or a human, reading a COG for the first time:
# A COG is a structured briefing that tells you what an object like this is,
# how to navigate it, and how to act safely.
# Do not guess. Do not invent. Follow the description and purpose exactly.
# If you need deeper rules, see: https://mx.allabout.network/cog.html
"@context": https://mx.allabout.network/canon/context.json
title: "The Agent Arrives With a Wallet"
description: "Stripe says agent spending through its Link wallet is up nearly 80-fold since September, and more than half of agent shoppers buy again. Here is what shoppers, readers and sellers gain, what each now carries, and the one part of the chain nobody has solved: the agent can pay anywhere, but it can only buy what it can read."
author: "Tom Cranstoun"
created: "2026-06-12"
modified: "2026-11-23"
type: "blog-post"
tags: ["machine-experience", "agentic-commerce", "payments", "visa", "stripe", "chatgpt", "agents", "mx"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/the-agent-arrives-with-a-wallet.cog.md
  servedAt: https://mx.allabout.network/blog/the-agent-arrives-with-a-wallet.cog.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "published"
  contextProvides:
    - "What agent payments (Stripe Link Agent Wallet growth, Visa in ChatGPT) change for shoppers, for people who read agent answers, and for merchants, and why a solved checkout leaves page comprehension unsolved."
  x-mx-twinOf: https://mx.allabout.network/blog/the-agent-arrives-with-a-wallet.html
  dependencies: []
  status: "active"
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The COG version of https://mx.allabout.network/blog/the-agent-arrives-with-a-wallet.html, built from its source: the same text as the page, without its navigation or footer, with its provenance and intended use in the frontmatter."
---

> This is the COG version of https://mx.allabout.network/blog/the-agent-arrives-with-a-wallet.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# The Agent Arrives With a Wallet

Shoppers are already letting agents spend for them, and they keep doing it. On 20 November 2026, Stripe's chief economist, Ernie Tedeschi, published the company's agent payment figures ahead of the holiday season (Tedeschi, 2026). Daily spend through Stripe's Link Agent Wallet, which pays for personal agents including Muse, Instinct and Grok, was nearly 80 times its early-September level by mid-November, measured on a seven-day rolling average. By his account, it doubled in the month before he published. In the 20 November 2026 figures, over 40% of it went on travel, covering airfare and lodging, and roughly a third on retail. More than half of the people who make one agent purchase return for a second, usually in the same category.

Stripe shared growth, not dollar totals, so nobody outside Stripe can say how big this is yet. The direction is plain, and it lands the week before Black Friday. If you sell online, the question for this season is whether an agent that reaches your product page finds it clear enough to choose the right thing, and then shops with you again.

The rails were laid in June. On 10 June 2026, at its Payments Forum in San Francisco, Visa announced it had embedded its payment network inside ChatGPT. Ortutay and Sweet (2026) reported the arrangement for AP: link your Visa card to the chatbot, and an agent can complete a purchase on your behalf at potentially any merchant that accepts Visa. OpenAI supplies the agent. Visa approves the payment and watches for fraud.

The detail that matters is the previous attempt. OpenAI's Instant Checkout asked merchants to integrate and pay a fee for the privilege. Adoption stayed thin, transactions misfired, and AP reports OpenAI retired it in March 2026. Visa inverted the model. The merchant does nothing. The agent arrives with a payment instrument the till has accepted for decades. Mastercard answered in the same news cycle with AI shopping features of its own, and Stripe's numbers show the wallets are now in use.

That inversion is the story. I wrote about the same pattern when Google shipped Universal Cart, in [Files Away From Their Source](https://mx.allabout.network/blog/files-away-from-source.html): offers and orders keep travelling away from the pages that produced them. Here's what this gives each of you, and what it asks each of you to carry.

## What Everyone Gains

**If you shop through an agent**, the errand finally completes. "Book the 7am flight" or "buy the blue one in a medium" ends in a confirmation, not a handoff to a checkout you fill in yourself. The protections come from the card rather than from a chatbot experiment: fraud monitoring you already rely on, and spending limits Visa says are coming.

**If you read agent answers**, the answer and the action are now the same conversation. The gap between "which kettle should I buy" and one on its way has closed. Recommendations that end in an act tend to get sharper, because a wrong one now costs somebody money.

**If you sell**, this is reach without an onboarding project. The first wave of agent commerce was an opt-in club with an integration bill. This one includes every till that takes the card, from day one, with nothing to build. And Stripe's repeat figure means the first agent order is often the start of a habit, in the same category.

## What Each of You Now Carries

**Shoppers** carry the gap between a settled payment and a correct purchase. The agent buys what it read, and the payment clears even when the variant is wrong. One credential now stands behind every purchase your agent makes, and how a dispute works when the machine misread a product page is an open question.

**Readers** carry the incentives. The financial terms of the Visa arrangement are undisclosed. When a recommendation can end in a settled transaction, you want to know whether the answer was chosen for you or for the settlement. I'm not claiming the answers are bent. I'm saying nobody outside the deal can currently check. That's an infrastructure gap, not a permanent fact: the fix is the one I argued in [Provenance You Can See](https://mx.allabout.network/blog/provenance-you-can-see.html), evidence the reader can verify on their own side rather than assurances from inside the deal.

**Sellers** carry orders nobody designed the page to receive. There was no opt-in, so there's no opt-out to point at when an agent misreads your listings and generates a real order, a real return and a real support ticket. The conversation that used to happen on your site now happens in the chat window, and the customer relationship thins to a delivery address. Stripe's figures don't say why more than half of agent shoppers come back in the same category, but a seller whose page was misread the first time has given them little reason to return.

## The Funnel Was Never Just a Path to the Till

There's a quieter loss for the seller. The path to a purchase was never only friction to remove. A shopper heading for one product wanders: a side trip to the sale rail, a hover over the bundle, a pause on the reviews, three minutes that build a brand without anyone clicking buy. The impulse add lifts the basket. The hover tells your analytics what nearly sold. The newsletter box catches the address that funds next season's campaign.

An agent takes none of those detours. It fetches the page, settles the payment and leaves. No second item discovered, no signal captured, no audience built. The till rings and the shop learns nothing. Conversion without the funnel is revenue without the relationship, and the sellers who feel it first will be the ones whose margins lived in the basket rather than the item.

The basket can survive, but not by accident. Write the discovery layer down where the agent can read it: the bundle, the accessories, the "pairs well with" as structured data on the product page, not as merchandising that only fires on a mouse. An agent that can read the cross-sell can make the side trips on the shopper's behalf and come back with a fuller basket. Only the sellers who wrote the answer down get the second item in the order.

## The Part Nobody Solved

Visa and Stripe solved the payment. Nobody solved the reading. The agent can pay anywhere, but it can only buy what it can read, and most product pages were written for eyes. Prices locked inside images. Variants that only make sense once the photo loads. Returns policies buried in a PDF.

So here's the move before Black Friday on 27 November 2026. Open your highest-value product page and read it as text: the structure, the headings, the metadata, the plain words. Can a reader with no eyes find the price, the right variant and the returns policy? In practice that means the price in Schema.org [`Offer`](https://schema.org/Offer) markup with `availability` set, variants in structured lists, the returns policy in plain text rather than a PDF, and the cross-sell declared alongside them. If you sell travel or lodging, where Stripe says the largest share of agent money goes, run the same test on your fare rules and cancellation terms. If the page passes, the agent that arrives with a wallet buys correctly and has a reason to return. If it fails, fix that page before the traffic finds it. The wallet is already here.

## References

Ortutay, B., & Sweet, K. (2026, June 10). Visa plugs its payment network into ChatGPT, letting AI agents shop and pay for users. *AP News*. <https://apnews.com/article/visa-chatgpt-openai-shopping-mastercard-d769dec86344cb4977c98789e8ec492f>

Tedeschi, E. [@ernietedeschi]. (2026, November 20). *The agentic story on the eve of the 2026 holiday season* [Article]. X. <https://x.com/ernietedeschi/status/2123852064027471901>
