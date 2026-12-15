---
term: template
slug: template
aliases: [project template, code template]
fields: [vibe-coding, frontend-ui, backend-database]
topics: [scaffolding, productivity]
level: beginner
short_definition: A pre-built file, layout, or repository structure with placeholders that you copy and customize to start faster.
example_prompt: "Create a GitHub issue template in .github/ISSUE_TEMPLATE/bug.md with sections for steps to reproduce, expected behavior, and actual behavior."
vague_phrases:
  - a ready-made starting pattern to copy
  - a reusable layout with blanks to fill in
  - a pre-built file structure to start from
ai_mistake: An AI may leave template placeholders or example copy untouched when generating a project or page from a template.
related: [starter-kit, boilerplate, placeholder]
english_example: "We created a repository template so every new microservice starts with the same linter and CI setup."
sources:
  - title: "GitHub Docs: Creating a template repository"
    url: "https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository"
    supports: "defines a template repository as a reusable starting directory structure and set of files for new projects"
  - title: "Wikipedia: Template (file format)"
    url: "https://en.wikipedia.org/wiki/Template_(file_format)"
    supports: "defines a template as a standardized starting model or file reused as the basis for new items"
status: reviewed
updated: 2026-12-15
---

## Explanation
A template is a ready-made starting file, layout, or folder setup that already has the common structure in place so you only fill in the parts that change. Think of a stencil or a form letter: the frame stays the same while you swap in the specific name and details. Developers use templates for emails, HTML views, pull requests, and whole repositories.

## Why it exists
Setting up the same structure from a blank page every time wastes hours and invites small inconsistencies. A template captures the repeating skeleton once so every new file or project starts clean and uniform.

## Where the name comes from
In woodworking and metalwork, a "template" is a physical pattern used as a guide for cutting identical shapes. Computing borrowed the word for reusable digital patterns and layouts; the cited sources do not trace its first computing use.

## When prompting AI
Share your existing template file or ask the AI to follow a specific template format, and list which sections must be replaced with real project data so no sample text slips through.
