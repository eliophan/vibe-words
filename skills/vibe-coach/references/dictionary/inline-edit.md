---
term: "inline edit"
slug: inline-edit
fields: [vibe-coding]
topics: [coding-tools, ai-assistance]
level: beginner
short_definition: "Asking AI to change a piece of code right where it is in the editor, usually the part you have selected."
example_prompt: "I selected the parseDate function in src/utils/date.ts. Inline edit only that function so it returns null for an empty string. Do not touch other functions."
vague_phrases:
  - "change just this part"
  - "fix the highlighted code"
ai_mistake: "Without a clear scope, an AI may rewrite the whole file when you only wanted one selected function changed."
related: [ai-editor, autocomplete, agent-mode, ask-mode]
sources:
  - title: "Visual Studio Code Docs: Inline chat"
    url: "https://code.visualstudio.com/docs/chat/inline-chat"
    supports: "Inline chat generates code or makes edits directly in the editor, is scoped to the active editor's code, and suits quick targeted edits."
status: reviewed
updated: 2026-12-15
---

## Explanation
An inline edit is a small request made at the exact spot in your code. In VS Code, you can request an edit in inline chat and review the proposed change next to your code. Other tools may use a different interface or allow edits beyond the selection.
Think of a teacher correcting one sentence in your essay with a red pen, instead of rewriting the page.

## Why it exists
Many changes are small and local. Opening a separate chat, pasting code, and pasting the answer back costs more than the change itself. A request tied to the selected code keeps the AI focused on the right place and keeps the change small enough to review.

## Where the name comes from
"Inline" means in the same line or place as the code, not in a separate window. VS Code calls its version "inline chat". The sources do not say who first used "inline edit".

## When prompting AI
Select only the code you want changed. Say what must stay the same, such as the function's name and its arguments. For changes across many files, use agent mode instead.
