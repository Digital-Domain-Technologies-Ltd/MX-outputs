---
"@context": https://mx.allabout.network/canon/context.json
title: "What Changed for Agents in November 2026"
description: "Between 2 and 20 November 2026, agents got wallets, a desktop and a Chrome sidebar, platforms began showing businesses a little of how assistants see them, and the UK data regulator closed its call for evidence on agentic AI. Here is each change with its source, what it asks of your pages, and a check you can run on your own site."
author: "Tom Cranstoun"
created: "2026-11-23"
modified: "2026-11-23"
type: "blog-post"
tags: ["machine-experience", "agents", "agentic-commerce", "ai-search", "chatgpt", "gemini", "stripe", "mx"]
mx:
  mxSpecVersion: "0.9"
  canonicalUri: https://mx.allabout.network/blog/drafts/agent-web/what-changed-for-agents-in-november-2026.md
  servedAt: https://mx.allabout.network/blog/drafts/agent-web/what-changed-for-agents-in-november-2026.md
  audience: [humans, machines]
  stability: "draft"
  x-mx-contentState: "draft"
  contextProvides:
    - "A dated, sourced summary of agent changes between 2 and 20 November 2026: ChatGPT Wallet, Stripe's Link Agent Wallet figures, Browser Use 1.0, Yandex Act!, Gemini computer use on the Mac, the Muse Chrome extension, Businesses in ChatGPT, the IAB AI-Era Attribution Blueprint, unfaded AI Overview citations, the free Palmata report, and the close of the ICO call for evidence on agentic AI."
  runbook: "Generated from the page's draft-site source; never edit this file. Change the source and regenerate the page, and this twin is rebuilt beside it."
  purpose: "The markdown version of https://mx.allabout.network/blog/drafts/agent-web/what-changed-for-agents-in-november-2026.html, built from its source: the same text as the page, without its navigation or footer."
---

> This is the markdown version of https://mx.allabout.network/blog/drafts/agent-web/what-changed-for-agents-in-november-2026.html. For the site index, see [llms.txt](https://mx.allabout.network/llms.txt).

# What Changed for Agents in November 2026

If you run a website, here's the November 2026 agent news in one place, sorted by what it asks of your pages, with a check at the end you can run on your own site.

There was a lot of it. Between 2 and 20 November 2026 I counted changes from OpenAI, Google, Meta, Stripe, Yandex, Salesforce, Browser Use, the Interactive Advertising Bureau (IAB) and the UK's data regulator. My guess is that the holiday season explains the timing. I can't prove that, and only one of the announcements I read says anything like it. That was from Stripe's chief economist, who released his figures looking ahead to "the kickoff of the holiday season" ([Tedeschi, 2026](https://x.com/ernietedeschi/status/2123852064027471901)).

MIT Technology Review set the mood on 2 November 2026 with [The agentic web is here](https://www.technologyreview.com/2026/11/02/1147846/the-agentic-web-is-here/), by Grace Huckins. I answered that piece in *Agents Can Read Now. They Still Can't Check.* The rest of the month falls into three groups: agents that pay, agents that work in a browser, and platforms that show you part of how an assistant sees you. A regulator closed out the month.

## Agents that pay

On 13 November 2026 OpenAI introduced [ChatGPT Wallet](https://openai.com/index/introducing-chatgpt-wallet/), which it built with Mastercard, Visa, American Express and Chase as partners. A dot, OpenAI's personal agent, can now pay for something once the user has checked the items, the total and the card and approved it with a security check such as Face ID. The business gets a payment token in place of the real number. It starts with ChatGPT Pro subscribers in the US.

A week later, on 20 November 2026, Ernie Tedeschi, Stripe's chief economist, posted Stripe's data on agent shopping on his personal X account ([Tedeschi, 2026](https://x.com/ernietedeschi/status/2123852064027471901)). By his account, daily spend through Link Agent Wallet, which pays for personal agents including Muse, Instinct and Grok, was nearly 80 times its early September level by mid-November, on a seven-day rolling average. It doubled in the month before he published. Over 40% went on travel and lodging, including airfare, and roughly a third on retail. And more than half of the people who make one agent purchase come back for a second. I went through those figures in [The Agent Arrives With a Wallet](https://mx.allabout.network/blog/the-agent-arrives-with-a-wallet.html).

OpenAI's own announcement has the detail that matters most for your site. It says sites that want Wallet payments have to make sure they aren't blocking agents by accident, and that payment and fraud systems have to tell a real agent purchase from a bad one. OpenAI's Commerce Partner Playbook, published alongside it, asks businesses for current product information, for firewalls that let through ChatGPT agents signing their requests with Web Bot Auth, and for a word with their payment and risk providers ([OpenAI, 2026b](https://openai.com/index/introducing-chatgpt-wallet/)).

## Agents that work in a browser

On 10 November 2026 Browser Use shipped [version 1.0](https://github.com/browser-use/browser-use/releases/tag/1.0.0). It deleted 80% of the library, and the model now writes Python in one persistent session straight against the Chrome DevTools Protocol. On 12 November 2026 Yandex gave Alice AI a personal agent called [Act!](https://www.yandex.ru/company/news/12-11-2026-01), which runs its own cloud copy of Yandex Browser for each user, works across several sites, fills in forms, and hands the page back when it needs the user's login. Early access went to a few thousand Alice Plus users.

On 19 November 2026 Google added [computer use to the Gemini app for Mac](https://blog.google/innovation-and-ai/products/gemini-app/computer-use-mac/). Gemini works in an isolated background window with a live preview, you choose which apps it can reach, and you approve key steps before they run. It's rolling out in English in the US. On 20 November 2026 Meta's chief AI officer, Alexandr Wang, [announced the Muse Chrome extension](https://x.com/alexandr_wang/status/2123591819300934128) and said 200,000 people already use it. The [store listing](https://chromewebstore.google.com/detail/muse-from-meta/jnakhhjmpmoohbjgfccbccfoifnmbdjd) says you sign off before Muse acts, it keeps an activity log, and it "may be inaccurate or take unexpected actions".

Every one of these reads your page as it's served, and all but Browser Use describe a moment where the person approves or takes over. Your site doesn't get told about that moment. I covered why in my post on logging in versus delegating, and what Yandex's agent made of a country field in *I Typed United Kingdom and the Form Found Nothing*. Gemini on the Mac is in *The Operating System Makes Room for the Agent*.

## Platforms show you part of the picture

On 10 November 2026 OpenAI launched [Businesses in ChatGPT](https://openai.com/index/introducing-businesses-chatgpt/) in beta. Through Business Hub, a verified company can update its details, add product feeds with pricing and availability, and see aggregated mentions, website clicks and discovery topics. Digiday's [19 November 2026 briefing](https://digiday.com/media/media-briefing-chatgpts-new-business-hub-is-an-early-search-console-moment-for-publishers/) quoted John Shehata of NewzDash calling it "a very early, very limited Search Console moment for ChatGPT", with no prompts, no per-article breakdown and no competitor benchmarks. My take is in the post on mention counts.

On 12 November 2026 the IAB published its [AI-Era Attribution Blueprint](https://www.iab.com/news/iab-releases-ai-era-attribution-blueprint/). It sorts each sale as Human-Owned, AI-Assisted or AI-Executed, and says much of the evidence for a claim is either not captured or held by the AI platforms. I wrote about it in the post on the two ranking problems.

On 17 November 2026 Search Engine Roundtable [reported](https://www.seroundtable.com/google-ai-overviews-with-unfaded-citations-42563.html) that Google seems to have stopped fading the lower citation cards in AI Overviews, showing three by default. Brodie Clark spotted it, and Google hadn't commented in that report. That's the hook for *How AI Decides Which Page to Cite*.

On 18 November 2026 Marc Benioff promoted Palmata. [State of Brand reported](https://www.thestateofbrand.com/news/salesforce-palmata-ai-search-visibility) that Salesforce will run 450 prompts on ChatGPT and send back the results, recommended changes and a simulation, one free report per brand. Contentful [launched Palmata](https://www.contentful.com/newsroom/contentful-introduces-palmata/) on 23 June 2026. I covered that in *The AI Brand Report Is Free, and Your Pages Still Need Fixing*.

Put those four side by side and you get more numbers about your visibility than you had on 1 November 2026. None of them tells you why an assistant described you the way it did.

## A regulator asking how it works

The UK Information Commissioner's Office opened a [call for evidence](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/the-ico-s-call-for-evidence-on-agentic-ai/) on how data protection law applies to AI agents on 8 October 2026, and [set the closing date as the end of 20 November 2026](https://ico.org.uk/AgenticAI). Its [survey](https://citizen-space.ico.org.uk/regulatory-risk/agentic-ai-call-for-evidence/) was the response form. The ICO says what it hears will inform its guidance and its statutory code of practice on AI and automated decision-making, and that "policy alone can't address many of the challenges". *Purpose Checked Before Every Read* goes through what it asked.

> **Note:** This page describes regulatory frameworks in general terms only. Nothing here is legal advice. Requirements vary by jurisdiction, type of business, and use case. Consult qualified legal specialists for guidance specific to your situation.

## What to do with your own pages

Pick the one page you'd least like an agent to get wrong, usually your best seller or the place people book, and give it three checks.

First, read it as plain text. Can you find the price, whether it's in stock, the variant and the returns policy without the images? If not, put them in the text and in Schema.org [`Offer`](https://schema.org/Offer) markup, and make sure they match any product feed you send to Business Hub.

Second, ask whoever runs your firewall or bot protection if it blocks agents you'd want to buy from you, and whether it can tell a signed agent request from a scraper. OpenAI's playbook names Web Bot Auth as the way its agents sign their requests.

Third, write the one fact you most need an assistant to get right into the page itself, with the date you last checked it. Then write that date down, and look at your Business Hub numbers and your AI Overview citations again in a month. If they move, you can compare them with a dated change on your own page.

## References

Browser Use. (2026, November 10). *browser-use 1.0: CDP is all you need* [Release notes]. GitHub. <https://github.com/browser-use/browser-use/releases/tag/1.0.0>

Contentful. (2026, June 23). *Contentful introduces Palmata, giving brands influence over how AI represents their business*. <https://www.contentful.com/newsroom/contentful-introduces-palmata/>

Friedman, M. (2026, November 19). *Let Gemini tackle repetitive chores on your Mac*. Google. <https://blog.google/innovation-and-ai/products/gemini-app/computer-use-mac/>

Guaglione, S. (2026, November 19). Media Briefing: ChatGPT's new business hub is an early 'search console moment' for publishers. *Digiday*. <https://digiday.com/media/media-briefing-chatgpts-new-business-hub-is-an-early-search-console-moment-for-publishers/>

Huckins, G. (2026, November 2). The agentic web is here. *MIT Technology Review*. <https://www.technologyreview.com/2026/11/02/1147846/the-agentic-web-is-here/>

Information Commissioner's Office. (2026). *The ICO's call for evidence on agentic AI*. <https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/the-ico-s-call-for-evidence-on-agentic-ai/>. The consultation page that states the closing date is <https://ico.org.uk/AgenticAI>.

Interactive Advertising Bureau. (2026, November 12). *IAB releases AI-Era Attribution Blueprint*. <https://www.iab.com/news/iab-releases-ai-era-attribution-blueprint/>

Meta Platforms. (2026). *Muse from Meta* [Chrome Web Store listing]. <https://chromewebstore.google.com/detail/muse-from-meta/jnakhhjmpmoohbjgfccbccfoifnmbdjd>

OpenAI. (2026a, November 10). *Introducing Businesses in ChatGPT*. <https://openai.com/index/introducing-businesses-chatgpt/>

OpenAI. (2026b, November 13). *Introducing ChatGPT Wallet*. <https://openai.com/index/introducing-chatgpt-wallet/>

Schwartz, B. (2026, November 17). Google AI Overviews with unfaded citation block. *Search Engine Roundtable*. <https://www.seroundtable.com/google-ai-overviews-with-unfaded-citations-42563.html>

State of Brand Editorial. (2026, November 19). Salesforce is giving away the report AI search startups want to sell you. *State of Brand*. <https://www.thestateofbrand.com/news/salesforce-palmata-ai-search-visibility>

Tedeschi, E. [@ernietedeschi]. (2026, November 20). *The agentic story on the eve of the 2026 holiday season* [Article]. X. <https://x.com/ernietedeschi/status/2123852064027471901>

Wang, A. [@alexandr_wang]. (2026, November 20). *BELATED MUSE FEATURE ALERT* [Post]. X. <https://x.com/alexandr_wang/status/2123591819300934128>

Yandex. (2026, November 12). *Alice AI learned to act* [Press release, in Russian]. <https://www.yandex.ru/company/news/12-11-2026-01>
