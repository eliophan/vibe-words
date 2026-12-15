---
term: streaming
slug: streaming-llm
sense: sending output in pieces
aliases: [response streaming, token streaming, streamed output]
fields: [ai-agents, frontend-ui, backend-database]
topics: [llm-basics, latency]
level: intermediate
short_definition: Sending a model's answer to the user piece by piece as it is produced, instead of waiting until the whole answer is ready.
example_prompt: "Use streaming for the chat reply from the Messages API to the browser: append each text chunk to the message as it arrives, and show a Stop button that cancels the request."
vague_phrases:
  - show the text as it is typed
  - don't make the user wait for the full answer
  - the typing effect in chat
ai_mistake: An AI that waits for the whole response before showing anything makes a long answer look frozen for many seconds.
related: [token-llm, inference-llm, headless]
english_example: "With streaming on, the first words appear in under a second."
sources:
  - title: "Wikipedia: Streaming media"
    url: "https://en.wikipedia.org/wiki/Streaming_media"
    supports: "streaming: data delivered as a stream of packets and used in real time, unlike downloading the whole file first"
  - title: "Claude Docs: Streaming messages"
    url: "https://platform.claude.com/docs/en/build-with-claude/streaming"
    supports: "streaming responses from the Messages API"
status: reviewed
updated: 2026-12-15
---

## Explanation
A model produces its answer one token at a time.
With streaming, each piece is sent to the screen as soon as it exists.
It works like water from a tap, not a full bucket you must wait for.

## Why it exists
A long answer can take many seconds to finish.
If the app waits for all of it, the user sees nothing and may think it has crashed.
Because the model already creates text in small pieces, the app can pass them on right away.
The total time stays the same, but the wait before the first word is much shorter, which is what people feel.
The new cost is more complex code: partial text, errors in the middle, and cancelling.

## Where the name comes from
"Streaming" comes from the older use for media. Wikipedia describes streaming media as data sent as a stream of packets that is played in real time or near real time, in contrast to downloading a whole file first.
The image is a flowing stream of small parts. Applying it to model output follows the same idea.
The sources used here do not document who first used it for language models.

## When prompting AI
Say how the stream is read (server-sent events, for example), what to do with partial text, and how the user can stop it.
Ask it to handle a connection that drops halfway.
