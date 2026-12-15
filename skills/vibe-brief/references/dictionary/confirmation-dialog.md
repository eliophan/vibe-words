---
term: "confirm dialog"
slug: confirmation-dialog
aliases: ["confirmation dialog", "are you sure dialog", "confirm modal"]
fields: ["frontend-ui"]
topics: ["error-prevention", "dialogs"]
level: beginner
short_definition: "A pop-up that asks the user to confirm or cancel an action they just chose, before it runs."
example_prompt: "Before deleting a project in ProjectMenu.tsx, show a confirmation dialog titled 'Delete Acme Redesign?' with a red 'Delete project' button and a 'Cancel' button. Cancel is the default focus. Do not ask for confirmation on archive."
vague_phrases:
  - "ask are you sure first"
  - "popup before delete"
ai_mistake: "An AI may use a generic 'OK / Cancel' dialog for every action, so people click through without reading and the real danger is missed."
related: ["undo", "human-in-the-loop", "tool-approval", "soft-delete"]
sources:
  - title: "NN/g: Confirmation Dialogs Can Prevent User Errors — If Not Overused"
    url: "https://www.nngroup.com/articles/confirmation-dialog/"
    supports: "A confirmation dialog asks users whether they are sure they want to proceed with a command they just issued, usually a modal dialog; overuse makes people agree without reading."
  - title: "MDN: Window confirm()"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/confirm"
    supports: "window.confirm() asks the browser to display a dialog and wait until the user confirms or cancels."
status: reviewed
updated: 2026-12-15
---

## Explanation
A bank asks "Send this payment of 5,000?" before it leaves your account. A confirmation dialog is that last question, shown before a risky or hard-to-reverse action.

## Why it exists
Clicks are fast and sometimes wrong. For actions that destroy data or cost money, one wrong click is expensive. A pause lets the user catch a slip. But NN/g warns the pause loses value if used too often: people learn to click "OK" without reading.

## Where the name comes from
"Confirm" means to check that something is right. The browser method `confirm()` has used the name for a long time, and NN/g uses "confirmation dialog" for the pattern. The sources do not give a date for the first use.

## When prompting AI
Say which actions need it (hard to undo ones only), what the title and buttons say, and which button is the default. Name the thing being deleted in the text. Prefer undo for easy-to-reverse actions.
