---
term: Path traversal
slug: path-traversal
aliases: [directory traversal, dot-dot-slash attack]
fields: [security, backend-database]
topics: [injection, file-handling]
level: intermediate
short_definition: A flaw where user input in a file path, such as ../, lets someone read or write files outside the folder you meant.
example_prompt: "Prevent path traversal. In GET /download?file=, never join the user's value to a path. Look the file up by ID in the database, resolve the final path, and reject it if it is not inside /var/app/uploads. Add tests for ../../etc/passwd and an absolute path."
vague_phrases:
  - user can download any file from the server
  - file name comes from the URL
  - stop ../ in file paths
ai_mistake: An AI joins `req.query.name` onto an uploads folder with `path.join`, and a value like `../../.env` walks out of that folder.
related: [never-trust-client-input, validate-at-the-boundary, file-upload-protection, command-injection]
confused_with: []
english_example: "The download route had a path traversal bug: ?file=../../.env returned our secrets."
sources:
  - title: "OWASP Cheat Sheet Series: Path Traversal Prevention"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Path_Traversal_Prevention_Cheat_Sheet.html"
    supports: "happens when an app builds a file path from user input and the input can point outside the intended directory; ../, absolute paths and symbolic links can expose configuration, credentials or source code; avoid user input in file paths"
status: reviewed
updated: 2026-12-16
---

## Explanation
You ask a librarian for a book from the shelf marked "Cooking". If the system lets you write "go up one shelf, then up again", you can end up in the staff office.
In file paths, `..` means "go up one folder". Repeating it climbs out of the folder you meant to stay in.

## Why it exists
Programs join a base folder and a name that came from outside. The operating system follows `..`, absolute paths and links exactly as written. It does not know which folder you meant.
OWASP says the result can expose configuration, credentials or source code. The strongest fix is to not use user input in the path at all, and to look files up by an ID you control.

## Where the name comes from
"Traversal" means moving across or through something. Here the path moves through the directory tree, up and out of the intended folder. The OWASP page names it and points to CWE-22, but does not describe who coined the term.

## When prompting AI
Ask the AI to map an ID to a stored file instead of accepting a file name. If a name is unavoidable, ask for the final resolved path to be checked against the allowed folder.
Give test inputs: `../`, an absolute path and an encoded variant.
