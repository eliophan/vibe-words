---
term: style guide
slug: style-guide
aliases: [content style guide, style manual, editorial style guide]
fields: [ai-writing-marketing, frontend-ui, vibe-coding]
topics: [copywriting, documentation, content-strategy]
level: beginner
short_definition: A shared reference document setting rules for writing, spelling, formatting, and presentation across a publication or organization.
example_prompt: "Edit docs/pricing-faq.md to follow our style guide in docs/style-guide.md: use sentence case for headings, active voice, American English spelling, and digits for numbers 10 and above. List every rule violation you fixed."
vague_phrases:
  - write down our writing rules so every page matches
  - keep capitalization and spelling the same everywhere
  - make a rules doc for the copy
ai_mistake: Without a style guide, an AI switches between Title Case and sentence case, mixes US and UK spellings, and formats dates, buttons, and product names differently in every draft.
related: [brand-voice, tone-of-voice, readability, few-shot-prompting]
confused_with:
  - slug: content-brief
    difference: A style guide sets permanent writing and formatting rules for every piece of content, while a content brief gives the goals and plan for one specific piece.
english_example: "Before shipping the help center, we checked every article against the company style guide."
sources:
  - title: "Wikipedia: Style guide"
    url: "https://en.wikipedia.org/wiki/Style_guide"
    supports: "definition as a set of standards for writing, formatting, and design of documents; types (general, discipline, house/corporate); terms style manual and style sheet"
  - title: "Mailchimp Content Style Guide"
    url: "https://styleguide.mailchimp.com/"
    supports: "use of a company content style guide to keep writing clear and consistent across teams and channels"
status: reviewed
updated: 2026-12-15
---

## Explanation
A style guide is a rulebook that records how an organization writes and formats text so different pages look and read as if they belong together.
It covers practical choices like capitalization, spelling, punctuation, date formats, active vs. passive voice, and preferred terms.
Think of a restaurant's recipe book that ensures a dish tastes the same no matter which cook is on shift.

## Why it exists
Language allows many valid choices—such as "sign in" vs. "log in", or "10%" vs. "ten percent"—and people naturally pick different ones.
Over time, small inconsistencies make a site or product harder to scan and less trustworthy, especially when multiple teammates and AI chats produce copy.
Writing the choices down once removes guesswork and stops teams from arguing over the same formatting details on every draft.

## Where the name comes from
The phrase combines "style" (the manner of writing and formatting) and "guide" (a reference document).
Longer books are often called a "style manual" or "manual of style", while a short one-to-few-page version is called a "style sheet"; the exact first use of the phrase "style guide" is not documented in the sources cited here.

## Example
A lightweight project `style-guide.md` might state: "Use sentence case in headings. Say 'Sign in', never 'Log in'. Write dates as `Dec 15, 2026`. Prefer short active sentences and avoid exclamation marks in UI copy."

## When prompting AI
Save a concise style guide in your repo (such as `docs/style-guide.md`) and attach it whenever you ask an AI to draft or edit copy.
Explicit rules for capitalization, banned words, and button labels prevent drift across dozens of generated pages.
