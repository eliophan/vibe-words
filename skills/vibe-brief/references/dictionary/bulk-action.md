---
term: "bulk action"
slug: bulk-action
aliases: ["batch action", "bulk edit", "mass action", "batch operation"]
fields: ["frontend-ui", "backend-database"]
topics: ["tables", "data-operations"]
level: beginner
short_definition: "One command applied to many selected items at once, such as deleting or tagging several rows."
example_prompt: "Add bulk actions to the OrdersTable in OrdersTable.tsx: a checkbox on each row and a select-all in the header, and when rows are selected show a bar with Archive and Delete for all selected. Confirm before Delete and show how many items changed."
vague_phrases:
  - "select several and delete them together"
  - "do this for all checked rows"
ai_mistake: "An AI may run one request per item in a loop, so a failure halfway leaves some items changed and some not, with no report."
related: ["confirmation-dialog", "undo", "idempotent", "transaction", "pagination"]
sources:
  - title: "Carbon Design System: Data table usage"
    url: "https://carbondesignsystem.com/components/data-table/usage/"
    supports: "Users can select rows with checkboxes and perform a single action or batch actions against the selected items."
status: reviewed
updated: 2026-12-15
---

## Explanation
Instead of washing plates one by one with soap each time, you soap the whole stack. A bulk action lets people tick several items and apply one command to all of them.

## Why it exists
Admin screens hold many records, and doing the same step on each is slow. A selection plus one action cuts the repeated work. It also raises the stakes: one click can change hundreds of items, so the interface must show what is selected and what happened.

## Where the name comes from
"Bulk" means a large amount, and "batch" means a group handled together. Carbon uses "batch actions" for the pattern. The sources listed do not document the origin of either name in software.

## When prompting AI
Say how items are selected (and whether "select all" covers all pages or just the visible one), which actions exist, how to confirm, and how failures are reported. Ask for partial-failure handling or an all-or-nothing transaction.
