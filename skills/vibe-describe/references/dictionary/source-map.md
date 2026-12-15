---
term: "source map"
slug: source-map
aliases: ["sourcemap", "source maps"]
fields: ["testing-debugging", "frontend-ui", "deploy-ops"]
topics: ["devtools", "build-tools"]
level: intermediate
short_definition: "A file that maps minified or compiled code back to the original source so debuggers show the code you wrote."
example_prompt: "Production errors show `main.min.js:1:48213`. Enable source maps in the Vite build for src/, serve them only to our error tracker, and show how to map that position back to the original file and line."
vague_phrases:
  - "the error points to a line in minified code"
  - "I can't read the code in DevTools"
  - "the stack trace is all one line"
ai_mistake: "An AI tries to debug the minified bundle line by line, or ships source maps publicly without saying that this exposes the source."
related: ["stack-trace", "console", "debug", "breakpoint-debugging"]
sources:
  - title: "Chrome DevTools: Debug your original code with source maps"
    url: "https://developer.chrome.com/docs/devtools/javascript/source-maps"
    supports: "source maps map original code to the minified or compiled code that runs; DevTools shows the original in the Sources panel"
status: reviewed
updated: 2026-12-16
---

## Explanation
A browser runs compiled or minified code, but you wrote readable code. A source map is a lookup table between the two, so DevTools shows your own files and lines while the browser runs the compiled version.
It is like an index in a translated book that points each passage back to the page in the original.

## Why it exists
Build tools shrink and rewrite code to make it small and fast. The result is hard to read, and error positions point to places in a file you never wrote.
A mapping from output position back to source position keeps the build optimization without giving up debugging.

## Where the name comes from
It is a map from the output file back to its source.
The cited page explains how DevTools uses it but does not trace the name.

## When prompting AI
Ask for source maps in the build config and say where they may be served. Add "do not expose them publicly" if the source is private.
When you paste an error from production, say whether the code was minified so the AI knows the positions do not match your files.
