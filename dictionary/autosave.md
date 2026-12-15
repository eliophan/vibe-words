---
term: "autosave"
slug: autosave
aliases: ["auto-save", "automatic saving", "draft saving"]
fields: ["frontend-ui", "dev-slang"]
topics: ["data-loss", "forms"]
level: beginner
short_definition: "Saving the user's changes automatically, on a timer or after edits, without a manual save."
example_prompt: "Add autosave to the note editor in NoteEditor.tsx: save 1 second after the last keystroke with debounce, show 'Saving...' then 'Saved at 14:03', and keep the draft in localStorage if the request fails."
vague_phrases:
  - "don't lose my work"
  - "save as I type"
ai_mistake: "An AI may save on every keystroke, which floods the server, or save without showing status, so users do not know if their work is safe."
related: ["debounce", "undo", "offline-first", "optimistic-update"]
sources:
  - title: "Wikipedia: Autosave"
    url: "https://en.wikipedia.org/wiki/Autosave"
    supports: "Autosave is a function in many applications and games that automatically saves changes or progress to prevent data loss after a crash, freeze or user error, typically at set intervals or around events."
status: reviewed
updated: 2026-12-15
---

## Explanation
A good notebook never loses a page. Autosave is the app doing the saving for you, in the background, so closing a tab or a crash does not erase your work.

## Why it exists
People forget to save, and software crashes, loses power or loses the network. Each loss costs hours of work. Putting the saving duty on the software instead of the user removes this failure. It brings its own problems: when to save, how to show the status, and what to do on a failed save.

## Where the name comes from
"Auto" means automatic and "save" is storing work. Wikipedia describes the function but gives no date or coiner for the term.

## When prompting AI
State the trigger (interval or after a pause in typing), the status text, and the failure path (retry, local copy). Ask for conflict handling if the same document is open in two places.
