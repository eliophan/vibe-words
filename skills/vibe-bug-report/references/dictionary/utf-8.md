---
term: "UTF-8"
slug: utf-8
fields: [backend-database, frontend-ui, vibe-coding]
topics: [encoding, text, web]
level: beginner
short_definition: "The dominant variable-width character encoding representing every Unicode letter, symbol, and emoji in one to four bytes."
example_prompt: "Read CSV uploads in src/import.ts explicitly as UTF-8 so accented names and Japanese characters never turn into broken question marks."
vague_phrases:
  - "text encoding that handles accents, Vietnamese, CJK, and emoji cleanly"
  - "fixing weird mojibake symbols when opening exported files"
  - "the default character encoding for web pages and JSON"
ai_mistake: "An AI slices strings or truncates fixed byte limits without respecting multi-byte boundaries, splitting an emoji or accented character in half."
related: [base64, json, http-header]
sources:
  - title: "MDN Web Docs: UTF-8"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/UTF-8"
    supports: "Variable-width encoding using 1 to 4 bytes per character; backward-compatible with ASCII (0–127) and can represent any standard Unicode character."
  - title: "Wikipedia: UTF-8"
    url: "https://en.wikipedia.org/wiki/UTF-8"
    supports: "Covers all 1,112,064 Unicode code points; name derives from Unicode Transformation Format 8-bit; designed by Ken Thompson and Rob Pike in September 1992 for Plan 9 and presented at USENIX."
updated: 2026-12-16
---

## Explanation
UTF-8 is the universal character encoding that turns text—plain English, accented European letters, Vietnamese, Chinese, Arabic, and emoji—into bytes using 1 to 4 8-bit units per character. Think of a modular shipping crate system: everyday ASCII characters (`A`–`Z`, `0`–`9`, punctuation) fit into a single tiny 1-byte box identical to classic ASCII, while characters across the rest of Unicode expand smoothly into 2, 3, or 4 bytes without corrupting neighboring text. Almost every modern web page, JSON payload, and source file relies on UTF-8.

## Why it exists
Early 7-bit ASCII could not represent non-English alphabets, leading different countries to invent incompatible code pages where the same byte values meant completely different letters—producing scrambled garbled text ("mojibake") whenever files crossed regions. Fixed 16-bit or 32-bit alternatives doubled or quadrupled file sizes for English and broke legacy byte tools expecting zero bytes only as terminators. A backward-compatible, variable-length encoding solved both problems at once.

## Where the name comes from
UTF-8 stands for Unicode Transformation Format – 8-bit (originally UCS Transformation Format 8), because it translates Unicode code points into sequences of 8-bit bytes. Ken Thompson and Rob Pike designed it on a New Jersey diner placemat in September 1992 for Bell Labs' Plan 9 operating system.

## When prompting AI
Specify `utf-8` explicitly when reading or writing files (`fs.readFile(path, 'utf8')`), configuring database connections, or setting HTTP `Content-Type` headers (`text/plain; charset=utf-8`), and remind the AI to count characters or grapheme clusters—not raw byte indices—when truncating user names or tweets.
