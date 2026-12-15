---
term: "micro-interaction"
slug: micro-interaction
aliases: ["microinteraction"]
fields: ["frontend-ui"]
topics: ["interaction", "feedback"]
level: intermediate
short_definition: "A small, single-purpose response to a user action or a change in the system."
example_prompt: "Add a micro-interaction to the Save button. After saving succeeds, change its label to 'Saved' for two seconds without moving focus."
vague_phrases:
  - "give a small response when I press save"
  - "show a quick sign that the app noticed"
ai_mistake: "An AI animates the button on click but shows success before the save request returns."
related: ["hover-state", "toast", "loading-state"]
sources:
  - title: "Microinteractions in User Experience — Nielsen Norman Group"
    url: "https://www.nngroup.com/articles/microinteractions/"
    supports: "Defines microinteractions as trigger-feedback pairs and explains how they convey status and help prevent errors."
status: reviewed
updated: 2026-12-15
---

## Explanation
A micro-interaction ties a small event to a clear response. Think of the light that stays on after you press an elevator button. In an app, a bookmark icon can fill once the item has been saved.

## Why it exists
Many actions leave a user with almost the same screen as before. A short response gives them evidence that the action was noticed or that the system changed.

## Where the name comes from
Micro means small. Interaction refers to the event and the response the user can perceive. The source defines the pair and does not trace the phrase's origin.

## When prompting AI
Name the trigger, what should change, and when that change should end. Specify which feedback waits for a successful result.
