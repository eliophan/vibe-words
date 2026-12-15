---
term: "devil's advocate"
slug: devils-advocate
aliases: ["play devil's advocate", "devil's advocacy"]
fields: [vibe-coding, ai-agents]
topics: [prompting, critical-thinking]
level: beginner
short_definition: "Argue against a plan or claim on purpose, even if you agree with it, to expose weak points and hidden assumptions."
example_prompt: "Play devil's advocate on this migration plan: argue as strongly as you can against it, list the top three failure modes, and say which objections are serious."
vague_phrases:
  - "argue against my plan"
  - "tell me why my idea might be bad"
  - "take the opposite side on purpose"
ai_mistake: "When asked for feedback on a plan, an AI agrees and polishes the wording instead of raising real objections."
related: [sycophancy, counterexample, socratic-method, steelman, pre-mortem]
sources:
  - title: "Wikipedia: Devil's advocate"
    url: "https://en.wikipedia.org/wiki/Devil%27s_advocate"
    supports: "Definition as taking an opposing position for debate or to test reasoning; origin in the Catholic Church office of advocatus diaboli (Promoter of the Faith), established in 1587 under Pope Sixtus V, with first formal mention under Pope Leo X (1513-1521) and reforms in 1983."
updated: 2026-12-16
---

## Explanation
Playing devil's advocate means arguing the opposite side of an idea on purpose, even when everyone in the room already likes the plan. It is like hiring a mock prosecutor before a trial so your team discovers the hardest questions while you can still fix the case. The goal is not to win an argument; it is to surface flaws before real users or production hit them.

## Why it exists
People naturally defend ideas they already invested time in, and AI assistants often echo the user's framing instead of challenging it. Without someone tasked with arguing against the plan, blind spots stay hidden until a late rewrite or outage exposes them. Naming the role gives the model clear permission to look for problems.

## Where the name comes from
In the Catholic Church, the *advocatus diaboli* ("devil's advocate"), officially the Promoter of the Faith, was a canon lawyer appointed during canonization to argue against a candidate for sainthood and search for flaws in the evidence. The first formal mention appeared under Pope Leo X (1513–1521), the office was established in 1587 under Pope Sixtus V, and its role was reformed in 1983. Common English kept the title for anyone who tests an idea by arguing against it.

## When prompting AI
Ask the model to play devil's advocate on a specific plan, design, or diff, and require concrete objections rather than polite caveats. Ask it to rank which objections are serious versus minor, because an unranked list can mix real risks with noise.
