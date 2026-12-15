---
term: "open source"
slug: open-source
aliases: ["open-source", "open source software", "OSS"]
fields: ["vibe-coding", "dev-slang"]
topics: ["licensing"]
level: beginner
short_definition: "Software whose source code is available under a license that allows anyone to use, modify and redistribute it."
example_prompt: "Before I add this npm package to my app, check its license. Tell me if it is open source under the Open Source Definition, and whether I can use it in a paid product."
vague_phrases:
  - "free code I can use"
  - "code anyone can see"
ai_mistake: "An AI says a library is open source because the code is public, and misses a license that blocks commercial use."
related: ["open-weights", "npm", "dependency-vulnerability"]
confused_with:
  - slug: open-weights
    difference: "Open source grants rights to use, modify and share source code. An open-weight release makes trained model parameters available under its own terms."
sources:
  - title: "Open Source Initiative, The Open Source Definition"
    url: "https://opensource.org/osd"
    supports: "Open source does not just mean access to the source code; distribution terms must meet criteria including free redistribution and inclusion of source code."
status: reviewed
updated: 2026-12-15
---

## Explanation
Open source software comes with source code and a license that lets people use, change and share it. Think of a recipe supplied with permission to publish your own version. The license may require you to keep an attribution or share changes under the same terms.

## Why it exists
Code is covered by copyright by default, so being able to read it does not give you the right to reuse it. A clear license removes the doubt. People can then build on each other's work without asking permission each time.

## Where the name comes from
“Source” refers to source code, and “open” refers to access and the permissions granted by the license. The Open Source Initiative sets out the criteria. The history of the phrase is not documented on that page.

## When prompting AI
Name the license you need to stay within, such as one that allows commercial use. Ask the AI to read each dependency's license and list any that does not meet it. Do not rely on a repository being public as proof it is open source.
