---
term: "CSV"
slug: csv
aliases: ["comma-separated values"]
fields: [ai-data-analysis]
topics: [data-preparation]
level: beginner
short_definition: "A text format for table rows in which commas separate fields."
example_prompt: "Read orders.csv as CSV with a header. Preserve leading zeros in order IDs and parse quoted commas correctly."
vague_phrases:
  - "open the spreadsheet export"
  - "load the comma file"
  - "let me export and import the data"
ai_mistake: "The model splits quoted names at commas or treats identifiers as numbers and drops leading zeros."
sources:
  - title: "RFC 4180, Common Format and MIME Type for CSV Files"
    url: "https://www.rfc-editor.org/rfc/rfc4180"
    supports: "Common CSV conventions, including headers and quoted fields"
status: reviewed
updated: 2026-12-15
---

## Explanation

A CSV stores one table as text. Think of rows on an order form with commas marking the boundary between boxes. Quoting allows a box to contain a comma itself.

## Why it exists

Different programs need a portable way to exchange rows. A plain text format makes sharing easy, but the reader still needs to know how to parse it.

## Where the name comes from

CSV stands for "comma-separated values." The source documents common conventions for the format, but does not document who coined the name.

## When prompting AI

Say which row contains headers, which fields are identifiers, and whether the file uses unusual delimiters or encodings.
