---
term: "undo"
slug: undo
aliases: ["undo action", "revert last change", "ctrl+z"]
fields: ["frontend-ui", "dev-slang"]
topics: ["error-recovery", "interaction"]
level: beginner
short_definition: "A command that cancels the latest change and puts the content back in its earlier state."
example_prompt: "Add undo to the card editor in Editor.tsx: Ctrl/Cmd+Z reverts the last edit, up to 50 steps, and after deleting a card show a 'Card deleted. Undo' message for 8 seconds."
vague_phrases:
  - "let people take back what they did"
  - "bring back the thing I just deleted"
ai_mistake: "An AI may keep only the latest state, so undo works once, or it may delete data on the server so there is nothing to restore."
related: ["git-revert", "soft-delete", "confirmation-dialog", "keyboard-shortcut"]
sources:
  - title: "Wikipedia: Undo"
    url: "https://en.wikipedia.org/wiki/Undo"
    supports: "Undo erases the last change done to a document, reverting it to an older state, lets users explore without fear of mistakes, and not every action, such as scrolling, is stored in the undo list."
status: reviewed
updated: 2026-12-15
---

## Explanation
A pencil has an eraser. Undo is the eraser for digital work: it takes back the last thing you did. Many apps keep a list of changes, so you can undo several steps in a row.

## Why it exists
People make mistakes, and fear of mistakes makes them cautious. If a mistake can be taken back, they can explore. Asking "are you sure?" every time is annoying, and undo gives the same safety without interrupting. It needs the app to remember how things were, which means changes must be stored as steps or the old data must be kept.

## Where the name comes from
"Undo" is the plain English word for reversing an action. Wikipedia describes the feature but does not document who first used it as a command name.

## When prompting AI
Say what is undoable, how many steps, what shortcut triggers it, and how long the message stays. For deletes, ask for soft delete so the data is still there.
