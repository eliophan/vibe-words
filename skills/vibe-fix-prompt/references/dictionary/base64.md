---
term: "Base64"
slug: base64
fields: [backend-database, frontend-ui, security, vibe-coding]
topics: [encoding, data-formats, web]
level: beginner
short_definition: "A reversible binary-to-text scheme converting arbitrary bytes into 64 printable ASCII characters so files survive text-only channels."
example_prompt: "Decode the incoming Base64 webhook signature header in src/webhooks/verify.ts into a raw Buffer before running timing-safe comparison."
vague_phrases:
  - "encode binary bytes or images as plain ASCII text"
  - "safe printable string version of raw binary data"
  - "text strings ending in = or == in JWTs and data URLs"
ai_mistake: "An AI treats Base64 encoding as encryption or obfuscation to protect secrets, even though anyone can decode it instantaneously."
related: [utf-8, jwt, json, http-header]
sources:
  - title: "MDN Web Docs: Base64"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/Base64"
    supports: "Binary-to-text encoding scheme (RFC 4648 section 4) representing binary data in ASCII radix-64 characters plus '=' padding for text-only channels and data URLs; originated from MIME content transfer encoding."
  - title: "Wikipedia: Base64"
    url: "https://en.wikipedia.org/wiki/Base64"
    supports: "Maps 6-bit segments to 64 printable characters so binary data travels over text-only channels, increasing encoded size by roughly 33%."
updated: 2026-12-16
---

## Explanation
Base64 is a standardized recipe (RFC 4648) for turning raw binary bytes—such as an image, cryptographic signature, or compressed blob—into a plain text string made only of 64 safe ASCII letters, digits, two symbols (`+`/`/` or `-`/`_`), and optional `=` padding. Think of spelling out unreadable raw Morse taps using standard dictionary letters so a regular text telegram carries them intact without losing punctuation. Importantly, Base64 is pure translation, never encryption: anyone can decode it back to the original bytes in one line, and it makes data roughly 33% larger.

## Why it exists
Text formats like JSON, email bodies, URLs, and environment variables cannot safely hold arbitrary raw binary bytes—special byte values look like line breaks, quotes, or end-of-message markers and get mangled in transit. Converting binary bytes into a narrow printable alphabet lets binary signatures, certificates, and small inline assets travel through text-only pipes cleanly.

## Where the name comes from
"Base64" names the base-64 (radix-64) numeral alphabet of 64 printable characters used to represent every 6 bits of binary input; the term originated with MIME's Base64 content transfer encoding.

## When prompting AI
Say whether standard Base64 or URL-safe Base64 (`base64url`, used in JWTs) is needed, and make sure the AI does not embed huge images as inline Base64 data URLs or mistake Base64 encoding for security.
