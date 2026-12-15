---
term: snapshot test
slug: snapshot-test
aliases: [snapshot testing]
fields: [testing-debugging, frontend-ui, vibe-coding]
topics: [automated-testing, ui-testing]
level: intermediate
short_definition: A test that saves a reference copy of a component's or function's output and fails whenever future output differs from it.
example_prompt: "Add a snapshot test in src/components/Receipt.test.tsx for the rendered receipt HTML, keeping the snapshot small and inline so diffs stay readable in code review."
vague_phrases:
  - save the current output and warn me if it changes
  - compare the rendered HTML against a saved file
  - catch accidental UI output changes
ai_mistake: Asked to add snapshot tests, an AI often snapshots huge component trees or unstable timestamps, creating noisy diffs that developers blindly overwrite with `--updateSnapshot`.
related: [regression-test, assertion, unit-test]
english_example: "The snapshot test caught an extra whitespace change in our generated email HTML."
sources:
  - title: "Jest Documentation: Snapshot Testing"
    url: "https://jestjs.io/docs/snapshot-testing"
    supports: "definition; rendering a component, comparing against a stored reference snapshot file, and failing on unexpected diffs"
status: reviewed
updated: 2026-12-15
confused_with:
  - slug: visual-regression-test
    difference: "A visual regression test compares screenshots of the rendered page; a snapshot test usually compares stored text or data output."
---

## Explanation
A snapshot test captures the exact output of a piece of code—such as rendered HTML, JSON, or a CLI report—and saves it as a reference file next to the test.
On every future run, the test generates the output again and compares it line by line against the saved copy, failing if anything changed.
It is like taking a photo of a display window so you can spot immediately if someone moved an item overnight.

## Why it exists
Some outputs, like formatted invoices, serializations, or UI markup, have too many small details to check one field at a time with manual assertions.
Snapshot tests let you lock down the whole output shape quickly so accidental formatting or structural regressions show up as a clear diff.
The trade-off is that large snapshots break on harmless changes, tempting people to update them without reading the diff.

## Where the name comes from
"Snapshot" comes from photography: a quick picture capturing how something looks at one moment in time.
Jest uses the name for tests that compare output with a stored snapshot. The cited source does not trace where the phrase started in software testing.

## When prompting AI
Ask for "small inline snapshot tests" for deterministic outputs like serialized JSON, CLI output, or small UI components.
Tell the AI to freeze or strip unstable fields like timestamps and random IDs, and use regular assertions instead when testing business logic.
