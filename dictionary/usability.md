---
term: "usability"
slug: usability
aliases: ["ease of use"]
fields: ["frontend-ui"]
topics: ["usability", "user-experience", "testing"]
level: beginner
short_definition: "How easily, accurately, and efficiently people can complete real tasks with a product or interface."
example_prompt: "Review src/components/DateRangePicker.tsx for usability: ensure keyboard selection works, show the active range format clearly, and prevent selecting an end date before the start date."
vague_phrases:
  - "how easy the app is for real people to figure out"
  - "make sure users do not get confused or make mistakes"
  - "check if the controls are intuitive to use"
ai_mistake: "An AI designs clever minimalist controls that look clean in a screenshot but hide labels, offer no feedback on errors, and trip up first-time users."
related: ["ux", "ui", "affordance", "readability"]
sources:
  - title: "Nielsen Norman Group: Usability 101"
    url: "https://www.nngroup.com/articles/usability-101-introduction-to-usability/"
    supports: "defines usability as how easily people can complete tasks with a design and explains improving it by observing representative users doing realistic tasks"
status: reviewed
updated: 2026-12-15
---

## Explanation
Usability measures how easily people can learn, operate, and finish real tasks in a product without getting lost or making avoidable mistakes. It depends on who the users are, what they are trying to do, and the context they are in—like using a phone one-handed on a bright street. Think of a doorway with a flat push plate instead of a handle you might mistakenly pull: good usability makes the right action obvious without a sign.

## Why it exists
Builders know their own software inside out, so they miss ambiguous labels, hidden menus, and error traps that stall real users. Treating usability as a concrete quality—something you test by watching people do realistic tasks—catches those barriers before launch.

## Where the name comes from
"Usability" combines "usable" (able to be used) with "-ity" (the quality or state of being). Nielsen Norman Group uses it as a core quality attribute of user interfaces; the cited overview does not document when the word entered human-computer interaction.

## When prompting AI
Ask the AI to check specific usability criteria—clear labels, error prevention, visible feedback, keyboard access, and sensible defaults—for a named user task. Giving a concrete user scenario produces far better fixes than asking to "make it user-friendly."
