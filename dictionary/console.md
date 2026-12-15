---
term: "console"
slug: console
aliases: ["browser console", "JavaScript console"]
fields: ["frontend-ui", "testing-debugging"]
topics: ["browser-tools", "debugging"]
level: beginner
short_definition: "A browser developer tool that displays messages and lets you run JavaScript in the current page."
example_prompt: "Open the browser console, reproduce the broken checkout click once, and report the first error with its file and line number."
vague_phrases:
  - "open the browser window that shows errors"
  - "show the browser messages from this click"
ai_mistake: "An AI may search server logs for an error that happens only in the browser."
related: ["logs", "debug"]
sources:
  - title: "Chrome DevTools, Console overview"
    url: "https://developer.chrome.com/docs/devtools/console/"
    supports: "Explains viewing messages and running JavaScript in the browser Console."
status: reviewed
updated: 2026-12-15
---

## Explanation
The browser console gives you messages from a running page and a place to run small checks. It is like a car dashboard where you can see a warning as it appears. A console error can help you find which part of the page failed.

## Why it exists
The page can look normal even when a request or script fails. Developers need to see the messages and values from inside the page while they reproduce the problem.

## Where the name comes from
Chrome DevTools calls this panel the Console. It presents messages and an input for commands. The cited source does not document the origin of that name.

## When prompting AI
Name the browser and the action to reproduce. Ask for the first relevant error and include any details needed to connect it to the code.
