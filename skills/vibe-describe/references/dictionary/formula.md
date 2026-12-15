---
term: formula
slug: formula
sense: spreadsheets
aliases: [spreadsheet formula]
fields: [ai-data-analysis]
topics: [tabular-data, reporting]
level: beginner
short_definition: An expression placed in a spreadsheet cell that calculates a value automatically from numbers, text, or other cells.
example_prompt: "Write a Google Sheets formula for D2:D500 that divides Revenue in C by Orders in B. Leave the result blank when either input is blank or Orders is zero, since revenue per order is undefined with no orders."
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
  - title: "Wiktionary: formula"
    url: "https://en.wiktionary.org/wiki/formula"
    supports: "the mathematical sense of a rule written in symbols"
status: reviewed
updated: 2026-12-15
---

## Explanation

A spreadsheet formula is an instruction in a cell that computes a result. It is like a recipe that uses whatever ingredients you have on hand: change the inputs and the result changes. For example, =SUM(B2:B20) adds values in rows 2 through 20 of column B.

## Why it exists

Typing calculated totals by hand breaks the moment any input number changes, and those silent stale totals cause wrong reports.
Storing the calculation rule inside the cell itself keeps every derived number in sync with the underlying data.

## Where the name comes from

“Formula” means a rule written in symbols. In a spreadsheet, the rule can use cell names and functions. The source does not document when spreadsheets began using the word.

## Example

`=IF(OR(B2="", C2="", B2=0), "", C2/B2)` computes revenue per order in row 2. It leaves the cell blank if either input is blank or there are zero orders.

## When prompting AI

Name the spreadsheet app (Google Sheets or Excel), the exact column letters and row ranges, and how to handle blanks or zero denominators.
Ask the AI to explain what each nested function does so you can verify the cell references before pasting.
