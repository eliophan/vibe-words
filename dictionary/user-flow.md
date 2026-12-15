---
term: "user flow"
slug: user-flow
fields: ["frontend-ui"]
topics: ["interaction", "ux"]
level: beginner
short_definition: "The sequence of steps and choices someone makes in a product to reach a goal."
example_prompt: "Map the user flow from opening an invite link to joining a project. Include paths for signed-out users, expired links, and success."
vague_phrases:
  - "show the steps a person takes to finish"
  - "map what happens after each choice"
ai_mistake: "An AI lists the screens but misses the route back to the invitation after signing in."
related: ["onboarding", "error-state", "happy-path"]
sources:
  - title: "What is a user flow? — Figma"
    url: "https://www.figma.com/resource-library/user-flow/"
    supports: "Describes the steps and decisions a user takes to reach a goal and shows how to map them."
status: reviewed
updated: 2026-12-15
---

## Explanation
A user flow follows a goal from a starting point through actions and decisions. It is like a transit route that shows where to board and where to switch lines. One route can branch when a person needs to sign in or resolve a problem.

## Why it exists
Teams can design screens one at a time and miss the transitions between them. A user can reach a good screen at the wrong point or arrive at a dead end when a choice changes their route.

## Where the name comes from
User names the person taking the steps. Flow describes how those steps connect. The source does not trace the phrase's history.

## When prompting AI
Give the start, goal, decisions, and failures to include. Ask for the screens and transitions so the AI accounts for the route between individual pages.
