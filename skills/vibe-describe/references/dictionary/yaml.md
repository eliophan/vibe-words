---
term: "YAML"
slug: yaml
aliases: ["yml"]
fields: [deploy-ops, vibe-coding, backend-database]
topics: [data-formats, configuration]
level: beginner
short_definition: "A human-readable text format that uses indentation to represent nested configuration and structured data without heavy punctuation."
example_prompt: "Check the YAML indentation in .github/workflows/ci.yml and fix the workflow syntax without altering existing job steps."
vague_phrases:
  - "the indented config format used in GitHub Actions and frontmatter"
  - "config file where spacing matters instead of braces"
  - "human-friendly key-value config format"
ai_mistake: "An AI puts unquoted colons or wrong indentation inside YAML, breaking parsers or turning strings like 'no' or 'on' into unexpected values."
related: [json, markdown, ci-cd]
sources:
  - title: "Wikipedia: YAML"
    url: "https://en.wikipedia.org/wiki/YAML"
    supports: "Human-readable data serialization language widely used for configuration files; uses Python-style indentation for nesting and generally does not require quotes around string values."
updated: 2026-12-16
---

## Explanation
YAML is a plain-text data format commonly used for CI workflows, Docker configs, and Markdown frontmatter, relying on indentation and dashes rather than curly braces or brackets. It is like an outline written with clean bullet lists and indented sub-items instead of nested parentheses. Because indentation defines structure, a single misaligned space can change how a file is read.

## Why it exists
Hand-editing large config files in JSON—which forbids comments and requires quotes and braces everywhere—is noisy and easy to mistype. YAML makes configuration files easy for humans to scan and comment while still mapping cleanly into objects and lists.

## Where the name comes from
"YAML" is the official acronym for the human-readable data serialization language; its files usually end in `.yml` or `.yaml`.

## When prompting AI
Remind the AI to quote strings containing colons, leading punctuation, or boolean-looking words (such as `on` or `no`) and validate parsed YAML against a strict schema.
