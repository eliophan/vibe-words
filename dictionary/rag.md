---
term: RAG
slug: rag
aliases: [retrieval-augmented generation, retrieval augmented generation]
fields: [ai-agents, backend-database]
topics: [llm-reliability, search]
level: intermediate
short_definition: A method where the system first finds relevant documents, then gives them to the model so its answer is based on them.
example_prompt: "Build RAG over docs/*.md: split the files into chunks, store embeddings, retrieve the top 5 chunks for each question, and answer only from them with the file name cited."
vague_phrases:
  - let the AI read my documents before answering
  - make the AI use my own data
  - search first, then answer
ai_mistake: Without retrieval, an AI answers about your private docs from memory and invents details, instead of looking them up.
related: [embedding-ai, grounding, hallucination, context-window, token-llm]
confused_with:
  - slug: fine-tuning
    difference: RAG looks up documents at question time and puts them in the prompt, while fine-tuning changes the model itself by training it on more data.
english_example: "We use RAG so the support bot answers from the current help pages."
sources:
  - title: "Lewis et al.: Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (arXiv:2005.11401)"
    url: "https://arxiv.org/abs/2005.11401"
    supports: "RAG introduced in a paper submitted 22 May 2020; models combining parametric and non-parametric memory; the limits of knowledge stored in model parameters"
status: reviewed
updated: 2026-12-15
---

## Explanation
RAG has two steps. First, search a collection of documents for the parts that match the question. Second, put those parts in the prompt and ask the model to answer from them.
Think of an open-book exam: the student does not need to remember everything, only to find the right page.

## Why it exists
A model's knowledge is frozen when training ends, and it cannot hold your private or recent documents.
Updating that knowledge by training again is slow and costly.
The 2020 paper says that models storing facts in their parameters are limited in accessing and precisely using knowledge, and that giving a source for their answers and updating what they know remain open problems.
Looking facts up at question time helps with both: the data can stay fresh, and the answer can point to its source, though retrieval can still miss or misread a passage.

## Where the name comes from
The name comes from the paper "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks" by Patrick Lewis and colleagues, submitted to arXiv on 22 May 2020.
The abstract introduces "retrieval-augmented generation (RAG)" for models that combine memory stored in the model with an explicit memory that can be searched.
So the name states the recipe: generation (writing the answer) that is augmented (helped) by retrieval (finding documents).

## When prompting AI
Say what to retrieve from, how many pieces, and what to do when nothing relevant is found.
Ask for the source of every claim, and for "not found" when the documents do not answer.
