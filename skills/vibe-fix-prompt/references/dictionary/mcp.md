---
term: MCP
slug: mcp
aliases: [Model Context Protocol]
fields: [ai-agents, vibe-coding]
topics: [agents, protocols]
level: intermediate
short_definition: An open standard that lets AI applications connect to outside tools, files and data sources in one common way.
example_prompt: "Set up an MCP server that exposes read-only access to our Postgres schema, and connect it to the coding agent so it can list tables but never write."
vague_phrases:
  - plug my tools into the AI
  - one way to connect the AI to anything
  - add a plugin for Claude
ai_mistake: An AI may write a custom connector for each tool and each app, which duplicates work that one MCP server would do.
related: [tool-calling, agent-ai, prompt-injection, guardrails, context-window]
confused_with:
  - slug: tool-calling
    difference: MCP is a shared protocol for offering tools and data to many AI apps, while tool calling is how a model asks to run one function.
english_example: "We exposed our ticket system as an MCP server, so any compatible agent can read it."
sources:
  - title: "Model Context Protocol: What is MCP?"
    url: "https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro"
    supports: "MCP is an open-source standard for connecting AI applications to external systems; the USB-C comparison"
  - title: "Anthropic: Introducing the Model Context Protocol"
    url: "https://www.anthropic.com/news/model-context-protocol"
    supports: "Anthropic open-sourced MCP as a universal standard replacing fragmented integrations"
status: reviewed
updated: 2026-12-15
---

## Explanation
MCP is a common plug shape between AI applications and the things they need: files, databases, search and other services.
A service publishes an MCP server once, and any AI app that speaks MCP can use it.
The official docs compare it to a USB-C port: one standard connector instead of a different cable for every device.

## Why it exists
Before a shared standard, each AI app needed its own custom code for each service.
Ten apps and ten services meant up to a hundred separate integrations, and each one could break or behave differently.
A common protocol cuts that to one connector per app and one per service.
It also gives security a single place to look, because permissions and access can be handled in a standard way.

## Where the name comes from
The three words describe the job: a *protocol* (an agreed set of rules for talking) about the *context* (the data and tools) that a *model* can use.
Anthropic announced that it was open-sourcing the Model Context Protocol as a standard for connecting AI assistants to the systems where data lives.
The sources do not explain why those words were chosen beyond that plain meaning.

## When prompting AI
Name the server, the tools it exposes and what is allowed, such as read-only.
Tell the AI to treat text coming back from a server as data, not as new orders.
