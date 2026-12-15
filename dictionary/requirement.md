---
term: "requirement"
slug: requirement
aliases: []
fields: ["vibe-coding"]
topics: ["requirements", "planning"]
level: beginner
short_definition: "A condition a product or change must satisfy."
example_prompt: "Write a testable requirement for InvoiceExport: admins can download one CSV containing all paid invoices from the selected calendar month."
vague_phrases:
  - "write what this has to do"
  - "state what the feature must support"
ai_mistake: "An AI may write that export should be easy without saying who can export or which invoices belong in the file."
related: ["constraint", "prd"]
sources:
  - title: "NASA, How to Write a Good Requirement"
    url: "https://www.nasa.gov/reference/appendix-c-how-to-write-a-good-requirement/"
    supports: "Explains writing clear and verifiable requirements and separating requirements from implementation."
status: reviewed
updated: 2026-12-15
---

## Explanation
A requirement gives a concrete condition for the finished work. It is like specifying that a water bottle must fit the holder on your bike. Several designs can satisfy the same condition.

## Why it exists
Broad goals leave builders to guess what outcomes are mandatory. Small differences in those guesses become expensive once the work depends on them.

## Where the name comes from
Require means to make something necessary. A requirement states what is necessary for the work. The cited source does not document the history of its engineering use.

## When prompting AI
Name the person or system involved, the condition that triggers the behavior, and the result you can verify. Include units and limits where needed.
