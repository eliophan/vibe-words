---
term: "open source"
slug: open-source
aliases: ["open-source", "open source software", "OSS"]
fields: ["vibe-coding", "dev-slang"]
topics: ["licensing"]
level: beginner
short_definition: "Software whose source code is available under a license that lets anyone use, change and share it, meeting set criteria."
example_prompt: "Before I add this npm package to my app, check its license. Tell me if it is open source under the Open Source Definition, and whether I can use it in a paid product."
vague_phrases:
  - "free code I can use"
  - "code anyone can see"
ai_mistake: "An AI says a library is open source because the code is public, and misses a license that blocks commercial use."
related: ["open-weights", "npm", "dependency-vulnerability"]
confused_with:
  - slug: open-weights
    difference: "Open source is about source code under a free-use license, while open weights is about a published trained model whose license may be limited."
sources:
  - title: "Open Source Initiative, The Open Source Definition"
    url: "https://opensource.org/osd"
    supports: "Open source does not just mean access to the source code; distribution terms must meet criteria including free redistribution and inclusion of source code."
status: draft
updated: 2026-12-15
---

## Explanation
Open source means you can read the code and also have a license that lets you use, change and share it. Seeing the code is not enough. It is like a recipe printed with a note that says you may cook it, change it and sell the dish.

## Why it exists
Code is covered by copyright by default, so being able to read it does not give you the right to reuse it. A clear license removes the doubt. People can then build on each other's work without asking permission each time.

## Where the name comes from
The name says the source code is open to the public. The Open Source Initiative publishes the Open Source Definition with the criteria a license must meet. The page does not describe where the phrase came from, so this entry does not claim a history.

## When prompting AI
Name the license you need to stay within, such as one that allows commercial use. Ask the AI to read each dependency's license and list any that does not meet it. Do not rely on a repository being public as proof it is open source.
