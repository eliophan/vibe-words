---
term: tool calling
slug: tool-calling
aliases: [function calling, tool use]
fields: [ai-agents, vibe-coding]
topics: [agents, llm-basics]
level: intermediate
short_definition: A way for a language model to ask the program around it to run a named function and then use the result in its answer.
example_prompt: "Add tool calling to the chat endpoint: define a get_weather(city) tool with a JSON schema, run it when the model asks, and send the result back before the final answer."
vague_phrases:
  - let the AI use my functions
  - make the AI call an API
  - AI that can look things up
ai_mistake: An AI without tool calling invents the answer, such as the weather or a database value, instead of asking your code to fetch it.
related: [mcp, agent-ai, hallucination, grounding, prompt-injection]
confused_with:
  - slug: mcp
    difference: Tool calling is the model's ability to request a function call, while MCP is a standard for how tools and data sources are offered to AI applications.
english_example: "The model returned a tool call for search_docs, and our code ran it."
sources:
  - title: "Claude Docs: Tool use with Claude"
    url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview"
    supports: "how tool use works; you define tools, the model requests them, your code runs them and returns results; parallel tool use"
  - title: "OpenAI API docs: Function calling"
    url: "https://developers.openai.com/api/docs/guides/function-calling"
    supports: "the same capability under the name function calling"
status: reviewed
updated: 2026-12-15
---

## Explanation
You give the model a list of tools, each with a name, a description and the inputs it needs.
When the model decides it needs one, it does not run it. It replies with the tool name and the inputs.
That individual request is a tool call. For a tool your app provides, your code runs it and sends the result back to the model.
Think of a customer who fills in a request form, and a clerk who goes and gets the item.

## Why it exists
A model only produces text. It cannot read your database, check today's date or send an email.
Without a way to reach outside, it guesses, and guesses are how it makes things up.
Tool calling gives the model a safe, structured way to ask for real facts and real actions, while your code stays in charge of what actually runs.

## Where the name comes from
The two names for this are plain descriptions. OpenAI's docs use "function calling" (noting it is also known as "tool calling"), and Claude's docs use "tool use".
They name the same idea: the model "calls" a function, as a program calls a subroutine.
The sources used here do not document who coined either name.

## When prompting AI
Name each tool, its inputs and when it should be used.
Say what the code must check before it runs a tool, especially for tools that change data.
