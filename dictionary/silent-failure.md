---
term: "silent failure"
slug: silent-failure
aliases: []
fields: ["testing-debugging", "deploy-ops"]
topics: ["error-handling", "observability"]
level: beginner
short_definition: "An operation that fails without reporting the problem to the person or code that needs to act on it."
example_prompt: "Find the silent failure in export.py. If the conversion process exits with a nonzero status, show an export error and record the exit code."
vague_phrases:
  - "tell me why this fails with no warning"
  - "make failed exports report what happened"
ai_mistake: "An AI may check only for thrown exceptions and still report success after the converter exits with an error."
related: ["error-message", "error-handling"]
sources:
  - title: "Python documentation, subprocess"
    url: "https://docs.python.org/3/library/subprocess.html#subprocess.run"
    supports: "Shows that subprocess.run can return a nonzero status without raising an exception unless check is enabled."
status: reviewed
updated: 2026-12-15
---

## Explanation
A silent failure hides the fact that an operation went wrong from whoever needs to respond. It is like putting a letter in a mailbox that never sends it and receiving no notice. An internal result can indicate trouble even while the rest of the app looks fine.

## Why it exists
System boundaries often use different ways of signaling failure, such as return codes or exceptions. If the caller checks for the wrong signal, it can continue as though the work succeeded.

## Where the name comes from
Silent describes the missing signal, and failure describes work that did not finish correctly. The cited source gives a concrete case and does not document the phrase's history.

## When prompting AI
Name the operation, how it signals failure, and where that signal should appear. Ask for a test that forces the operation to fail and checks the message or result.
