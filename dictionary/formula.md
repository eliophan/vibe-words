---
term: formula
slug: formula
sense: spreadsheets
aliases: [spreadsheet formula]
fields: [ai-data-analysis]
topics: [tabular-data, reporting]
level: beginner
short_definition: An expression placed in a spreadsheet cell that calculates a value automatically from numbers, text, or other cells.
example_prompt: "Write a Google Sheets formula for column D that divides column C (Revenue) by column B (Orders) for rows 2 to 500, returning 0 instead of #DIV/0! when Orders is 0."
vague_phrases:
  - calculation expression inside a cell
  - equation that updates automatically in Excel
  - rule that adds up other columns
ai_mistake: Asked for a spreadsheet formula without naming the tool or empty-cell behavior, an AI may use Excel-only syntax in Google Sheets or leave divide-by-zero errors across blank rows.
related: [spreadsheet, aggregation, pivot-table]
english_example: "Replace the hand-typed totals in column F with a SUM formula so the sheet updates when new rows arrive."
sources:
  - title: "Google Docs Editors Help: Add formulas & functions"
    url: "https://support.google.com/docs/answer/46977"
    supports: "using formulas and functions in Google Sheets to automate calculations in a spreadsheet"
  - title: "Wikipedia: Spreadsheet"
    url: "https://en.wikipedia.org/wiki/Spreadsheet"
    supports: "spreadsheet cells containing the results of formulas that automatically calculate and display a value based on the contents of other cells"
status: draft
updated: 2026-12-15
---

## Explanation

A spreadsheet formula is an instruction you type into a cell (usually starting with `=`) that computes a result from other cells, numbers, or built-in functions.
Think of a recipe card taped to a jar: instead of writing down the final weight once, it says "add jar A plus jar B" and recalculates whenever either jar changes.
For example, `=SUM(B2:B20)` adds up all values in rows 2 through 20 of column B.

## Why it exists

Typing calculated totals by hand breaks the moment any input number changes, and those silent stale totals cause wrong reports.
Storing the calculation rule inside the cell itself keeps every derived number in sync with the underlying data.

## Where the name comes from

In mathematics and science, a "formula" is a rule written with symbols that defines how to compute a result.
Spreadsheets borrowed the word for cell expressions that compute values from other cells; the cited sources do not document when the term first appeared in spreadsheet software.

## Example

`=IF(B2=0, 0, C2/B2)` computes revenue per order in row 2 and returns `0` instead of an error when `B2` is zero.

## When prompting AI

Name the spreadsheet app (Google Sheets or Excel), the exact column letters and row ranges, and how to handle blanks or zero denominators.
Ask the AI to explain what each nested function does so you can verify the cell references before pasting.
