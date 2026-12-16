---
term: "command palette"
slug: command-palette
aliases: ["cmdk", "command menu", "quick switcher"]
fields: [frontend-ui]
topics: [interaction, keyboard, components]
level: beginner
short_definition: "A keyboard-triggered modal search bar (typically `⌘K` / `Ctrl+K`) that lets users jump to pages, run actions, or toggle settings by typing."
example_prompt: "Add a command palette opened with `⌘K` / `Ctrl+K` (and `/` when not typing in an input) supporting fuzzy filtering, Up/Down arrow navigation, Enter to run, and Escape to close."
vague_phrases:
  - "the Spotlight-style popup search bar you open with Cmd+K to jump anywhere or run actions"
  - "keyboard-first quick launcher for pages, search, and app commands"
  - "a searchable action menu like VS Code or Linear's Cmd+K dialog"
ai_mistake: "An AI builds a command palette that triggers `/` even while the user is typing inside a form input, or forgets keyboard arrow selection and focus restoration on close."
related: [keyboard-shortcut, focus-trap, roving-tabindex]
sources:
  - title: "Wikipedia — Keyboard shortcut"
    url: "https://en.wikipedia.org/wiki/Keyboard_shortcut"
    supports: "Keyboard-invoked command interfaces allow users to trigger commands and navigation directly from the keyboard instead of traversing nested menus."
updated: 2026-12-16
---

## Explanation
A command palette is a lightweight, keyboard-first search modal—usually summoned with `⌘K` / `Ctrl+K`—that unifies navigation, search, and application commands in one filterable list. Users type a few letters, highlight a result with arrow keys, and hit Enter without ever touching a mouse or hunting through nested menus. Think of a concierge desk right at the front door: instead of reading floor directories, you just say what you want and go straight there.

## Why it exists
As web apps and developer tools grow beyond a handful of pages, nested menus become slow to navigate and hide power-user actions. A single searchable command palette scales cleanly to hundreds of actions while keeping the visible chrome minimal.

## Where the name comes from
Popularized by code editors like Sublime Text and VS Code: a floating "palette" of executable commands.

## When prompting AI
Specify the shortcut (`⌘K` / `Ctrl+K`, ignoring plain `/` when focused in text inputs), group results clearly (Pages, Actions, Recent), support fuzzy matching and keyboard-only navigation (Up/Down/Enter/Esc), and restore focus to the previous element on close.
