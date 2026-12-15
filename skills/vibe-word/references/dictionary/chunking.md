---
term: "chunking"
slug: chunking
aliases: ["text chunking", "document chunking"]
fields: [ai-agents, ai-data-analysis, vibe-coding]
topics: [rag, embeddings, search]
level: intermediate
short_definition: "Splitting long source documents into smaller pieces before creating embeddings so retrieval fits model limits and finds focused answers."
example_prompt: "Update src/ingest/split.ts to use heading-aware chunking with 400-token slices and 50-token overlap instead of cutting mid-sentence."
vague_phrases:
  - "cut PDFs and Markdown docs into smaller sections before embedding"
  - "right-sizing passages for RAG vector search"
  - "how many tokens per snippet with overlap when indexing documents"
ai_mistake: "An AI chops documents every fixed 500 characters straight through sentences, tables, and headings, destroying meaning and hiding the answer during search."
related: [vector-database, embedding-ai, rag, context-window, token-llm]
sources:
  - title: "Pinecone Learn: Chunking Strategies for LLM Applications"
    url: "https://www.pinecone.io/learn/chunking-strategies/"
    supports: "Breaking large text into smaller segments for vector databases so inputs fit embedding model context windows without truncation while preserving enough context for accurate semantic search."
updated: 2026-12-16
---

## Explanation
Chunking is the preprocessing step of dividing long documents—manuals, PDFs, web pages, or code files—into smaller segments before turning each segment into an embedding for vector search. Think of slicing a 200-page textbook into self-contained index cards by section: a single card covering one topic matches a question tightly, whereas stuffing the whole chapter onto one card blurs dozens of unrelated points together. Good boundaries try to keep complete thoughts intact while staying compact enough for fast retrieval.

## Why it exists
Embedding models have fixed token limits that silently truncate text beyond their window, and compressing an entire multi-topic book into one single vector dilutes every topic inside it. On the flip side, chopping too small creates isolated sentences with no context ("It was fixed in v2" without naming what "It" is). Thoughtful splitting gives retrieval both precision and surrounding meaning.

## Where the name comes from
Comes directly from breaking long text into manageable "chunks" prior to indexing and retrieval.

## When prompting AI
State your chunk size target in tokens (not rough characters), whether overlap preserves continuity across boundaries, and what structural boundaries to split on first (Markdown headings, paragraphs, code functions), plus storing parent metadata (`doc_title`, `section`, `url`) on every segment.
