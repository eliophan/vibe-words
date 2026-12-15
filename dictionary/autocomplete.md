---
term: "autocomplete"
slug: autocomplete
aliases: ["inline suggestion", "code completion"]
fields: [vibe-coding, frontend-ui]
topics: [coding-tools, ai-assistance]
level: beginner
short_definition: "A feature that predicts the rest of what you are typing and offers it for you to accept or ignore."
example_prompt: "Turn on inline autocomplete for TypeScript files only, and make Tab accept the whole suggestion. Do not change any other editor settings."
vague_phrases:
  - "the grey text that finishes my line"
  - "code that appears while I type"
ai_mistake: "An AI may treat autocomplete as the same as agent mode and rewrite whole files, when you only wanted short suggestions as you type."
related: [ai-editor, inline-edit, agent-mode]
sources:
  - title: "Visual Studio Code Docs: AI-powered suggestions"
    url: "https://code.visualstudio.com/docs/editing/ai-powered-suggestions"
    supports: "Copilot suggests changes in the editor as you type, and you decide whether to accept, accept part, or keep typing."
  - title: "Wikipedia: Autocomplete"
    url: "https://en.wikipedia.org/wiki/Autocomplete"
    supports: "Autocomplete is a computing feature that predicts the ending of a word a user is typing."
status: draft
updated: 2026-12-15
---

## Explanation
Autocomplete guesses what you are about to type and shows it. You press a key to accept it, or you keep typing to ignore it. AI autocomplete can suggest a whole line or a few lines of code, not only one word.
Think of a friend who finishes your sentences, where you can say "no, not that" at any time.
You stay in control of every line, because nothing is added until you accept it.

## Why it exists
Code has many repeated parts: names, patterns, boilerplate. Typing all of it by hand is slow, and small typos cause bugs. A tool that predicts the next part saves keystrokes and reduces typing mistakes.

## Where the name comes from
"Auto" means automatic and "complete" means to finish. The program finishes what you started. The sources do not document who first used the word.

## When prompting AI
Do not use "autocomplete" when you want the AI to carry out a task. Use it when you mean short suggestions while typing. If you want a multi-file change, ask for agent mode or an edit request instead, and name the files.
