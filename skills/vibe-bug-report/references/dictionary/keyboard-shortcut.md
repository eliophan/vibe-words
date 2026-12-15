---
term: "keyboard shortcut"
slug: keyboard-shortcut
aliases: ["hotkey", "shortcut key", "key binding", "keybinding"]
fields: ["frontend-ui", "dev-slang"]
topics: ["interaction", "accessibility"]
level: beginner
short_definition: "A key or key combination that triggers an action without using a mouse or a menu."
example_prompt: "Add keyboard shortcuts to Inbox.tsx: j and k move between messages, e archives, and ? opens a help list. Ignore the keys while a text input is focused, and show each shortcut in the tooltip."
vague_phrases:
  - "add hotkeys"
  - "let me press a key to do it"
ai_mistake: "An AI may attach a global key listener that also fires while the user types in a text field, so typing the letter 'e' archives a message."
related: ["undo", "tool-approval", "focus-state"]
sources:
  - title: "Wikipedia: Keyboard shortcut"
    url: "https://en.wikipedia.org/wiki/Keyboard_shortcut"
    supports: "A keyboard shortcut, also hotkey or key binding, is a software-based assignment of an action to one or more keys on a computer keyboard."
status: reviewed
updated: 2026-12-15
---

## Explanation
A shortcut across a field gets you there faster than the road. A keyboard shortcut is the same for actions: instead of finding a menu item, you press keys and the action runs. Ctrl or Cmd plus C for copy is the best-known one.

## Why it exists
Moving the hand to the mouse and finding a button takes time, and for frequent actions it adds up. Keyboard users and people who cannot use a mouse also need a route. The shortcut gives a fast path without removing the slower, discoverable one.

## Where the name comes from
Wikipedia lists the alternative names hotkey and key binding. The word shortcut means a quicker route. The page does not give a date or coiner for the phrase.

## When prompting AI
List the keys and the actions, say when they must be ignored (for example while typing), and ask for them to be visible in tooltips or a help dialog. Check for clashes with browser shortcuts.
