---
term: "lint"
slug: lint-check
aliases: [linter, linting]
fields: [vibe-coding, testing-debugging]
topics: [coding-workflow, static-checks]
related: [type-check, unit-test]
confused_with:
  - slug: formatter
    difference: A linter checks code against rules to catch bugs and pattern violations; a formatter rewrites whitespace, line breaks, and punctuation into one consistent style without judging logic.
level: beginner
short_definition: "Checking source code against configured rules to catch common problems and enforce conventions."
example_prompt: "Run lint on the changed files and fix the reported findings without reformatting other files."
vague_phrases: ["run the style and common error checker","check the code for style issues and bad patterns"]
ai_mistake: "The AI reformats the repository without addressing the rule violation that failed CI."
sources:
  - title: "ESLint, Getting started"
    url: "https://eslint.org/docs/latest/use/getting-started"
    supports: "Linting analyzes code against configured rules and reports findings."
updated: 2026-12-16
---

## Explanation

Checking source code against configured rules to catch common problems and enforce conventions. A linter is like a proofreader working from a house style sheet.

## Why it exists

Common mistakes and conventions are easier to check consistently with rules than by rereading every line.

## Where the name comes from

In this setting, lint refers to the kinds of code problems a rule checker flags.

## When prompting AI

Use the project's lint command. Ask for findings and the files they concern.
