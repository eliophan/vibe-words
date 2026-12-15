---
term: "modal"
slug: modal
aliases: ["modal dialog"]
fields: ["frontend-ui"]
topics: ["interaction", "dialogs"]
level: beginner
short_definition: "A dialog that blocks interaction with the rest of the interface while it is open."
example_prompt: "Use a modal for RenameFolder. Focus the name field when it opens, close it with Escape, and return focus to the Rename button."
vague_phrases:
  - "open a box that blocks the page"
  - "make users close this form before returning to the page"
ai_mistake: "An AI draws a centered overlay but leaves the background buttons reachable by keyboard."
related: ["focus-state", "dropdown"]
sources:
  - title: "The Dialog element — MDN"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog"
    supports: "Explains how a modal dialog makes the rest of the page inert and covers keyboard and focus behavior."
status: reviewed
updated: 2026-12-15
---

## Explanation
A modal lets a person work on one task while the rest of the interface waits. It is like a checkout counter where you finish paying or step away before continuing to shop. The dialog can close when the task is done or canceled.

## Why it exists
Some actions need the user's attention before other actions make sense. If the page stays interactive, the person can change the context while a prompt is still asking them to make a decision about it.

## Where the name comes from
Modal relates to a mode. Opening the dialog puts the interface in a condition where that dialog is the active area. The source explains this behavior and does not trace the name's history.

## When prompting AI
Say what opens it, which control gets focus, and how it closes. Ask for focus to return to the opener and for background controls to stay unavailable while it is open.
