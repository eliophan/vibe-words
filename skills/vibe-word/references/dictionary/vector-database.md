---
term: "vector database"
slug: vector-database
aliases: ["vector store", "vector DB"]
fields: [ai-agents, backend-database, ai-data-analysis, vibe-coding]
topics: [rag, search, databases]
level: intermediate
short_definition: "A specialized search store that indexes numeric embedding coordinates so apps can retrieve records by semantic similarity instead of exact keywords."
example_prompt: "Index our support docs in a vector database filtered by tenant_id, and fetch the top 5 matching passages for RAG answers."
vague_phrases:
  - "store embeddings so we can search by meaning instead of exact words"
  - "similarity search engine for RAG documents"
  - "database for high-dimensional embedding vectors"
ai_mistake: "An AI searches the whole vector index globally without filtering by tenant or permission metadata, leaking private documents across customer accounts."
related: [embedding-ai, rag, chunking, sql]
sources:
  - title: "Wikipedia: Vector database"
    url: "https://en.wikipedia.org/wiki/Vector_database"
    supports: "Stores and retrieves high-dimensional vector embeddings using approximate nearest neighbor algorithms for semantic similarity search, recommendations, and RAG rather than exact match queries."
updated: 2026-12-16
---

## Explanation
A vector database stores numerical arrays called embeddings—high-dimensional coordinates produced by an embedding model to capture meaning—alongside text and metadata, and quickly finds the closest matches to a query vector. Think of a giant three-dimensional bookstore arranged by topic meaning rather than author spelling: books on "canceling an order" sit next to articles titled "refund request" even though they share zero words. Instead of scanning for exact keywords, most vector databases run approximate nearest neighbor (ANN) indexes for fast similarity search in RAG and recommendation pipelines.

## Why it exists
Traditional keyword or SQL filters miss results when a user asks with different phrasing ("reset login" vs "forgot password") or searches across images and text. At the same time, computing cosine distance across millions of 1,500-number vectors row by row is too slow at runtime. Specialized vector indexes make semantic lookup fast enough for live user queries.

## Where the name comes from
Combines "vector"—the mathematical list of numbers encoding each item's position in embedding space—with "database" for persistent storage, filtering, and retrieval.

## When prompting AI
Specify the distance metric (cosine, dot product, L2), required metadata pre-filters (`tenant_id`, access permissions, freshness dates), and top-k result limits, and ask whether hybrid search (combining vector similarity with keyword search) is needed so exact IDs and error codes still match.
