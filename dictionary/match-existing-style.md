---
term: "match existing style"
slug: match-existing-style
aliases: []
fields: ["vibe-coding"]
topics: ["coding-workflow", "style"]
level: beginner
short_definition: "An instruction to follow the conventions already used in the relevant part of a project."
example_prompt: "Add the email toggle in Notifications.tsx and match existing style. Use the same label, layout, and state update pattern as the SMS toggle."
vague_phrases:
  - "make it look like the rest"
  - "do this the same way as the nearby code"
ai_mistake: "An AI may add a second component pattern and different spacing for two controls in the same panel."
related: ["style-guide", "style-reference"]
sources:
  - title: "Google Engineering Practices, What to look for in a code review"
    url: "https://google.github.io/eng-practices/review/reviewer/looking-for.html"
    supports: "Explains using a codebase's style guidance and considering style in review."
status: draft
updated: 2026-12-15
---

## Explanation
Matching existing style makes the new work fit the surrounding work. It is like adding a shelf to a cabinet using the same spacing and finish as its other shelves.

## Why it exists
Local conventions often show up in existing files without being written down. An AI given only a feature request can choose a reasonable pattern from elsewhere that clashes with the project.

## Where the name comes from
Match means make consistent with the example, and existing style refers to patterns already in use. The cited source discusses style in review and does not document this instruction's history.

## When prompting AI
Point to one or two examples whose style should carry over. Say whether you mean layout, tone, naming, formatting, or an implementation pattern.
