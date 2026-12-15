---
term: sanitization
slug: sanitization
aliases: [sanitize, sanitizing input, input sanitization]
fields: [security, frontend-ui, backend-database]
topics: [input-handling, injection]
level: intermediate
short_definition: Removing or neutralizing the dangerous parts of data so the rest can be used safely in a specific place.
example_prompt: "Sanitize rich-text comments with DOMPurify before rendering. Allow only b, i, a and p tags and the href attribute on links. Allow HTTPS links only. Render plain-text fields as text. Test that formatting is preserved and disallowed markup and links are removed."
vague_phrases:
  - clean the user's text
  - strip the bad characters
  - remove dangerous stuff from input
ai_mistake: An AI often writes a regex that strips a few characters like < and ', and calls the input safe, but that breaks real names and still misses other attacks.
related: [validate-at-the-boundary, xss, sql-injection]
confused_with:
  - slug: validate-at-the-boundary
    difference: Validation accepts or rejects data against rules; sanitization changes data to remove dangerous parts, and is useful only for the specific place the data will be used.
  - slug: parameterized-query
    difference: "Sanitization cleans a value before use; a parameterized query keeps the value out of the SQL text, which is a stronger guarantee."
  - slug: allowlist
    difference: "Sanitization changes a value to make it safe, which can miss cases; an allowlist rejects anything not on the list."
english_example: "We sanitize the HTML from the editor with a library, and everything else is shown as plain text."
sources:
  - title: "MDN Web Docs: Cross-site scripting (XSS)"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS"
    supports: "sanitization as the process of removing unsafe features from a string of HTML; use a reputable library because it is difficult to get right"
  - title: "OWASP Cheat Sheet: Cross Site Scripting Prevention"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html"
    supports: "sanitization versus output encoding; use a library such as DOMPurify when users write HTML; do not modify content after sanitizing; keep the library patched"
  - title: "OWASP Cheat Sheet: Input Validation"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html"
    supports: "stripping suspicious characters can change meaning and is not parameterization or output encoding"
status: reviewed
updated: 2026-12-15
---

## Explanation
To sanitize data is to clean it: take out or neutralize the parts that could do harm, and keep the rest.
The best-known case is HTML. A user writes a comment with some formatting. A sanitizer keeps harmless tags such as bold and removes scripts and event handlers.
It is like a mail room that opens a package, removes the dangerous item and delivers the rest.

## Why it exists
Sometimes you must accept rich content from users, such as formatted text, and you still cannot let it run code in other people's browsers.
Rejecting the whole input would ruin the feature, and showing it as plain text would break the formatting. Sanitizing is the middle path.
But it is hard. MDN says it is difficult to get right and recommends a reputable library, and OWASP says bypasses are discovered regularly, so the library must be kept patched.
Roll-your-own character stripping fails in two ways: it breaks valid input (a name with an apostrophe) and it misses attacks.
For most text, the better tool is not sanitizing at all: use output encoding so text stays text, and parameterized queries for SQL.

## Where the name comes from
MDN defines sanitization as the process of removing unsafe features from a string of HTML, so the word means making data safe by cleaning it.
The sources I opened do not record who first used "sanitize" for data, or the word's older history, so that is not documented here.

## When prompting AI
Say where the data goes (HTML page, SQL query, shell command, log), because each place needs a different treatment.
Name the library and the allowed tags and attributes. Ask for output encoding or parameterized queries first, and sanitization only for content that truly needs to stay rich.
Ask for tests that confirm what is preserved and removed. Keep later transformations from adding markup after sanitization.
