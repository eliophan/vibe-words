---
term: embedding
slug: embedding-ai
sense: vectors that represent meaning
aliases: [text embedding, vector embedding, word embedding]
fields: [ai-agents, backend-database]
topics: [search, llm-basics]
level: intermediate
short_definition: A list of numbers that represents the meaning of a piece of text, so that texts with similar meaning have similar numbers.
example_prompt: "Compute an embedding for each FAQ answer in faq.json, store them in a vector table, and return the 3 answers closest to a user's question."
vague_phrases:
  - turn text into numbers so I can search by meaning
  - find similar sentences, not the same words
  - the vector thing for search
ai_mistake: An AI asked for "similar documents" may do keyword matching, which misses texts with the same meaning but different words.
related: [rag, token-llm, grounding]
english_example: "Each product description gets an embedding, so a search for 'cheap laptop' finds 'budget notebook'."
sources:
  - title: "Wikipedia: Word embedding"
    url: "https://en.wikipedia.org/wiki/Word_embedding"
    supports: "a representation of a word as a real-valued vector, where closer vectors mean similar meaning; created with language modeling and feature learning"
  - title: "Wikipedia: Large language model"
    url: "https://en.wikipedia.org/wiki/Large_language_model"
    supports: "word embeddings such as Word2Vec by Mikolov in 2013 as a step in language modeling"
status: reviewed
updated: 2026-12-15
---

## Explanation
An embedding is a point on a map of meaning, written as a long list of numbers.
Texts with similar meaning land close together, and texts with different meaning land far apart.
Think of a city map: two cafes on the same street have nearby coordinates, even if their names share no letters.

## Why it exists
Computers compare text by letters, so "car" and "automobile" look unrelated to them.
Keyword search then misses good answers that use different words.
We need a form of text where distance means difference in meaning, so that a program can measure it with simple math.
Turning text into vectors gives that, and makes search by meaning, grouping and recommendations possible.

## Where the name comes from
Wikipedia describes a word embedding as a representation of a word, usually a real-valued vector, where closer vectors mean similar meaning.
"Embed" means to fix something inside something else. Here, the words are placed inside a vector space.
The sources used here do not document who first called it that.

## When prompting AI
Say which model creates the embeddings and keep it the same for stored texts and questions.
Add how many results to return and how to measure closeness, such as cosine similarity.
