---
term: "PRD"
slug: prd
aliases: ["product requirements document"]
fields: ["vibe-coding"]
topics: ["requirements", "planning"]
level: beginner
short_definition: "A document that describes what a product or feature should do, who needs it, and what counts as success."
example_prompt: "Draft a one-page PRD for CSV export in docs/csv-export.md. Cover account admins, a 10,000-row limit, and three release criteria."
vague_phrases:
  - "write down what the feature should do"
  - "make a product plan for this feature"
ai_mistake: "An AI may jump to database design before deciding who can export data."
related: ["requirement", "user-story", "specification"]
confused_with:
  - slug: specification
    difference: A PRD focuses on product goals, users, and success criteria for a feature, while a specification describes concrete system or change behavior.
sources:
  - title: "Atlassian, Product requirements"
    url: "https://www.atlassian.com/agile/product-management/requirements"
    supports: "Describes what a PRD covers and how teams use it."
status: reviewed
updated: 2026-12-15
---

## Explanation
A PRD gives the team a shared description of a product or feature. Think of a brief for renovating a kitchen that lists who cooks there, what needs to fit, and how the finished room should work.

## Why it exists
Product decisions get scattered across chats and meetings. People then fill in different answers about the same feature and build toward different outcomes.

## Where the name comes from
PRD stands for product requirements document. The words describe the contents and purpose of the document. The cited source does not document the phrase's history.

## When prompting AI
Name the reader, the user problem, and the decision the document should help the team make. Specify which fields to include and where to record open questions.
