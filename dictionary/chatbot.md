---
term: "chatbot"
slug: chatbot
aliases: ["chat bot", "chatterbot"]
fields: ["ai-agents", "vibe-coding"]
topics: ["llm-basics"]
level: beginner
short_definition: "A software program that holds a conversation with a person through text or speech."
example_prompt: "Design a support chatbot for my bakery site: it answers only from FAQ.md, replies in under 60 words, and says 'I will pass this to a person' when it cannot find an answer."
vague_phrases:
  - "a bot people can talk to on my site"
  - "the chat box that answers questions"
ai_mistake: "An AI builds a chatbot that answers any question from memory, so it makes up store hours and prices."
related: ["agent-ai", "llm", "system-prompt", "grounding"]
sources:
  - title: "Wikipedia, Chatbot"
    url: "https://en.wikipedia.org/wiki/Chatbot"
    supports: "A chatbot, originally chatterbot, is a software application designed to converse through text or speech; LLM-based chatbots became popular in the 2020s; ELIZA was a 1966 chatbot."
status: draft
updated: 2026-12-15
---

## Explanation
A chatbot is a program you talk to. You type or speak, and it replies. It is like a receptionist who answers questions at a desk. A chatbot may follow fixed rules or use a language model.

## Why it exists
People already know how to talk. A chat box lets them ask for help without learning menus or forms, and a program can answer at any hour. The hard part is making the answers correct and within the topic, which is why a chatbot needs rules and sources.

## Where the name comes from
Wikipedia says the word was originally "chatterbot". It is a shortened blend of "chat" and "bot". The page shows ELIZA from 1966 as an early chatbot, and does not name who coined the word.

## When prompting AI
Give the chatbot a scope, a source of truth, a length limit and a rule for what to do when it does not know. Say who the users are. Put these rules in the system prompt, and test with questions it should refuse.
