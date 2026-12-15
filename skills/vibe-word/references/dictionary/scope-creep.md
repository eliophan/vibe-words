---
term: scope creep
slug: scope-creep
aliases: [feature creep, requirement creep]
fields: [dev-slang, vibe-coding, deploy-ops]
topics: [working-style, product]
level: beginner
short_definition: Gradual, uncontrolled growth of a project's requirements or feature list after work has already started.
example_prompt: "Check this PR diff against issue #18 for scope creep. Flag any files or new features that are not strictly required to finish issue #18 so I can move them to a follow-up PR."
vague_phrases:
  - requirements keep growing
  - we keep adding extra features
  - task got much bigger than planned
ai_mistake: Asked to build a small feature, an AI often introduces scope creep on its own—adding dark mode toggles, extra settings pages, or speculative abstractions you never asked for.
related: [mvp, ship-it, bikeshedding, yak-shaving]
english_example: "Adding custom themes and team permissions to a one-week login ticket is pure scope creep."
sources:
  - title: "Wikipedia: Scope creep"
    url: "https://en.wikipedia.org/wiki/Scope_creep"
    supports: "definition as continuous or uncontrolled growth in project scope after a project begins; synonyms 'feature creep' and 'requirement creep'; link to schedule and cost overruns"
status: reviewed
updated: 2026-12-15
confused_with:
  - slug: review-anchoring
    difference: "Scope creep is work growing beyond the plan; review anchoring is the reviewer's blind spot that lets unplanned edits through."
---

## Explanation
Scope creep happens when small extra requests ("while you're in there, could you also...") quietly pile onto a task until a two-day job turns into a three-week project.
Think of planning to repaint one bedroom wall and slowly deciding to replace the floor, rewire the lamps, and remodel the hallway too.
Each addition sounds small on its own, but together they delay shipping and raise the risk of bugs.

## Why it exists
Scope creep starts when a project's scope is not clearly defined, written down, or controlled. Then each new idea or unclear requirement can be added without anyone deciding to grow the project, and work expands faster than the team can finish it.
Naming scope creep gives teams a polite, neutral way to say "great idea—let's put it in a separate ticket for later."

## Where the name comes from
"Scope" is the defined boundary of a project, and "creep" describes slow, almost unnoticeable movement.
Together, "scope creep" (and its software cousin "feature creep") describes boundaries slowly stretching without a deliberate decision. No single coiner is documented on Wikipedia.

## When prompting AI
Guard against AI-driven scope creep by stating explicit non-goals: "avoid scope creep—edit only src/search.ts, do not refactor unrelated helpers, and do not add new UI controls."
Ask the AI to list any "nice to have" ideas at the end of its reply instead of implementing them unasked.
