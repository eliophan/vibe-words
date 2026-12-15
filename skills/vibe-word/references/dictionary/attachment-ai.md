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
status: reviewed
updated: 2026-12-15
---

## Explanation
An attachment is something added to your message: a file, an image, a log, or a selection of code. The tool can make it available alongside your words. How much it can read depends on the tool and the file type.
It works like attaching a document to an email.

## Why it exists
Some information is too long or too visual to type. Logs, screenshots and big files carry facts that your own description would lose. An attachment gives the AI something concrete to read when the tool supports it.
It still uses context space, and not every model can read every file type.

## Where the name comes from
To attach means to add something to your message. The cited page does not trace the term.

## When prompting AI
Say what each attachment is and what to look for. Attach the relevant part, not the whole log. Ask the AI to confirm what it could read.
