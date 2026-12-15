---
term: "mental model"
slug: mental-model
aliases: ["mental models"]
fields: ["vibe-coding", "dev-slang"]
topics: ["learning", "communication"]
level: beginner
short_definition: "A person's picture of how a system works, built from what they know or believe, used to predict what it will do."
example_prompt: "Give me a mental model for how React re-renders work, in 5 sentences, using a restaurant kitchen comparison. Then name one place where the comparison breaks down."
vague_phrases:
  - "help me picture how this works"
  - "explain how to think about this"
ai_mistake: "Asked to explain a topic, an AI lists facts and API names but gives no simple picture, so you cannot predict what the system does next."
related: ["eli5"]
sources:
  - title: "Nielsen Norman Group, Mental Models"
    url: "https://www.nngroup.com/articles/mental-models/"
    supports: "A mental model is what a user believes about a system and uses to predict its behavior."
status: reviewed
updated: 2026-12-15
---

## Explanation
A mental model is the picture you carry in your head of how something works. You use it to guess what will happen before you try. Think of how you know a light switch turns a light on: you do not know the wiring, but your picture lets you predict the result.

## Why it exists
People cannot hold every detail of a system in mind. They keep a smaller picture and act on it. When the picture is wrong, their predictions fail and they make mistakes. A good explanation gives a picture that is simple enough to remember and close enough to the truth to predict with.

## Where the name comes from
“Mental” means in the mind, and a “model” is a simplified representation. Nielsen Norman Group describes it as what a user believes about a system. The history of the phrase is not documented in the article.

## When prompting AI
Ask for a mental model when you need to predict behavior, not memorize facts. Name the topic, the comparison domain you know, and the length. Ask the AI to say where the comparison stops being true, so you do not keep a wrong picture.
