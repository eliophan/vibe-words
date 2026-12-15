---
term: bikeshedding
slug: bikeshedding
aliases: [bike-shedding, Parkinson's law of triviality, law of triviality]
fields: [dev-slang, vibe-coding]
topics: [working-style, code-review]
level: beginner
short_definition: Spending too much time debating trivial, easy-to-understand details while neglecting harder, more important decisions.
example_prompt: "Stop bikeshedding the button color names in styles.css. Pick one consistent naming scheme and move on to fixing the payment retry bug in checkout.ts."
vague_phrases:
  - arguing over tiny details
  - wasting time on small choices
  - everyone has an opinion on the trivial part
ai_mistake: When asked to evaluate an architecture or PR, an AI can spend paragraphs debating naming styles or folder layouts while overlooking a major data-integrity or concurrency flaw.
related: [nit, scope-creep, yak-shaving]
english_example: "We spent forty minutes bikeshedding the CLI flag name and ran out of time to review the database schema."
sources:
  - title: "Wikipedia: Law of triviality"
    url: "https://en.wikipedia.org/wiki/Law_of_triviality"
    supports: "definition; C. Northcote Parkinson's 1957 nuclear power plant and bicycle shed example; popularized in software by Poul-Henning Kamp in 1999"
status: reviewed
updated: 2026-12-15
---

## Explanation
Bikeshedding happens when a team spends hours arguing about a minor, simple detail—like tab width or a button label—while waving through a complex, high-risk decision in five minutes.
Think of a town council that approves a billion-dollar bridge without questions because nobody understands structural math, then argues all afternoon about what color to paint the benches.
The easier a topic is to grasp, the more people feel qualified to weigh in.

## Why it exists
Complex technical decisions require deep context to critique, so most people stay quiet and trust the author.
Trivial details require no special background, so everyone immediately has an opinion and wants to contribute.
Without a name for this trap, teams burn energy on low-impact choices and leave the hard, risky parts under-reviewed.

## Where the name comes from
In 1957, British historian C. Northcote Parkinson wrote about the "law of triviality" using a fictional committee approving plans for a nuclear power plant.
The committee spent most of its time on easy questions, such as what materials to use for the staff bicycle shed, and neglected the design of the plant itself.
Wikipedia says the terms bike-shed effect and bike-shedding come from Parkinson's example. Danish developer Poul-Henning Kamp popularized the idea in the BSD open-source community in 1999, and it then spread across software development.

## When prompting AI
Use "do not bikeshed" to stop an AI from obsessing over formatting, naming micro-choices, or minor lint preferences.
Tell it where to spend its attention instead, such as "focus only on failure modes and API contracts, not variable names."
