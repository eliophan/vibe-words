---
term: Information disclosure
slug: information-disclosure
aliases: [information leak, data leakage, verbose errors]
fields: [security, backend-database]
topics: [error-handling, data-exposure]
level: beginner
short_definition: A flaw where an app reveals details it should keep private, such as stack traces, internal paths, tokens or other users' data.
example_prompt: "Stop information disclosure in production errors: return a generic message and a request id to the client, log the full error and stack trace on the server only, and remove the X-Powered-By header. Add a test that a failing route returns no stack trace or file path."
vague_phrases:
  - the error page shows too much
  - users can see the stack trace
  - the API returns more fields than the screen needs
ai_mistake: An AI returns `err.message` or the full error object to the client, or returns the whole database row, which exposes internal details and fields like password hashes.
related: [error-message, security-misconfiguration, logs, never-trust-client-input, api-contract]
confused_with: []
english_example: "The 500 page showed the SQL query and the server's file path, a clear information disclosure."
sources:
  - title: "OWASP Cheat Sheet Series: Error Handling"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html"
    supports: "unhandled errors help attackers in reconnaissance by exposing names and versions of servers and frameworks; return a generic response and log details server-side; examples of stack trace and SQL error disclosure"
  - title: "OWASP Top 10:2025, A02 Security Misconfiguration"
    url: "https://top10.owasp.org/2025/A02_2025-Security_Misconfiguration/"
    supports: "error handling that reveals stack traces or other overly informative error messages is a misconfiguration"
  - title: "OWASP Top 10:2025, A01 Broken Access Control"
    url: "https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/"
    supports: "failures of access control typically lead to unauthorized information disclosure; CWE-200 Exposure of Sensitive Information to an Unauthorized Actor"
status: draft
updated: 2026-12-16
---

## Explanation
A friendly shop assistant who says "the manager is out because her mother is ill, and the safe code is 4521" told you too much. They answered the question and added secrets.
Information disclosure is a program doing this, usually through error pages, API responses or headers.

## Why it exists
During development you want detailed errors, so frameworks print them. If the same settings reach production, users see the same detail.
OWASP says attackers start by gathering technical information, such as server and framework versions, and unhandled errors help them. The fix is a generic response for the user and detailed logs on the server.

## Where the name comes from
The words are plain: information is disclosed, meaning shown, to someone who should not see it. OWASP uses this wording in its Top 10 text and CWE names. The sources do not say who first used it as a category.

## When prompting AI
Ask for one error handler that returns a generic message and a request ID, and writes the detail to the server log. Ask for responses to include only the fields the screen needs.
Add a test that checks a failing route for stack traces and file paths.
