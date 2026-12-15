---
term: "attachment"
slug: attachment-ai
sense: AI prompts
aliases: ["file attachment", "attach file"]
fields: [vibe-coding, ai-agents]
topics: [context-management, coding-tools]
level: beginner
short_definition: "A file, image or selection that you send along with your prompt so the AI can use it as context."
example_prompt: "I added an attachment: error.log and a screenshot of the failing page. Use only those two to find the cause of the 500 error in /api/orders, and tell me what else you need."
vague_phrases:
  - "send the file to the AI"
  - "let the AI see my screenshot"
ai_mistake: "An AI may say it read an attachment it could not open, and answer from guesses about its contents."
related: [at-mention, context-ai, screenshot-to-code, context-window]
sources:
  - title: "Visual Studio Code Docs: Chat context"
    url: "https://code.visualstudio.com/docs/chat/copilot-chat-context"
    supports: "You can attach context to a prompt, such as files, folders, editor selections, pasted stack traces and terminal output."
status: draft
updated: 2026-12-15
---

## Explanation
An attachment is something added to your message: a file, an image, a log, or a selection of code. The AI receives it along with your words.
It works like attaching a document to an email.

## Why it exists
Some information is too long or too visual to type. Logs, screenshots and big files carry facts that your own description would lose. An attachment moves them into the AI's context exactly as they are.
It still uses context space, and not every model can read every file type.

## Where the name comes from
The word comes from email and chat apps, where you "attach" a file to a message. The cited page does not trace the word.

## When prompting AI
Say what each attachment is and what to look for. Attach the relevant part, not the whole log. Ask the AI to confirm what it could read.
