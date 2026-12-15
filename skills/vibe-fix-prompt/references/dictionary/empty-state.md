---
term: "empty state"
slug: empty-state
aliases: ["zero state", "blank slate"]
fields: ["frontend-ui"]
topics: ["interaction-design", "ux-writing"]
level: beginner
short_definition: "The screen or message shown when an area has no content to display, often with an explanation or next step."
example_prompt: "Design an empty state for the Projects page when the user has zero projects: a short title, one sentence on what projects are, and a primary \"Create project\" button."
vague_phrases:
  - "the page is blank when there is no data"
  - "what do we show for new users"
  - "it just says no results"
ai_mistake: "An AI renders an empty list and nothing else. The new user sees a blank page and cannot tell if it is broken, loading or normal."
related: ["progressive-disclosure", "affordance"]
sources:
  - title: "Nielsen Norman Group: Designing empty states in complex applications"
    url: "https://www.nngroup.com/articles/empty-state-interface-design/"
    supports: "definition; purposes; examples"
status: reviewed
updated: 2026-12-15
---

## Explanation
An empty state is what a list, page or panel shows when it has no content to display. Examples: no favourites, no messages, a search with no results.
It is like a sign on an empty shop shelf that says when new stock will arrive.

## Why it exists
A blank area is ambiguous: it can mean loading, an error, or really nothing. Users doubt the system, and new users, who see the most empty areas, lose the chance to learn what to do.
Nielsen Norman Group says empty states communicate system status, support learning and give direct paths to key tasks.

## Where the name comes from
The history of the phrase is not documented in the sources used here. The parts are plain: a state of the interface in which a container is empty.
Nielsen Norman Group describes empty states as containers, screens or panels for which content does not yet exist or cannot be displayed.

## When prompting AI
Say which case (first use, cleared, no search results, error) and ask for a title, one line of help and one action. Do not use one message for all cases.
