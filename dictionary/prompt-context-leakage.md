---
term: Prompt context leakage
slug: prompt-context-leakage
aliases: [context leakage, sensitive code exposure]
fields: [security, vibe-coding, ai-agents]
topics: [privacy, ai-coding-risk]
level: beginner
short_definition: The risk that the files, terminal output and project details an AI coding tool sends to its provider include secrets or private data.
example_prompt: "Reduce prompt context leakage. Add .env, .env.*, *.pem, *.key and credentials.json to our AI tool's ignore file (.cursorignore or equivalent). Tell me which files and folders this tool sends as context, and how to stop it from reading the secrets folder."
vague_phrases:
  - does the AI see my api keys
  - keep secrets out of what the AI reads
  - what does the coding assistant send to the cloud
ai_mistake: An AI reads `.env` or pastes terminal output with tokens into its context, so the secret goes to the model provider and may land in logs or chat history.
related: [secrets-out-of-code, ignore-file, environment-variable, context-window, api-key, secret-rotation]
confused_with: []
english_example: "Our .env file was open in the editor, so the assistant sent the keys as part of its context."
sources:
  - title: "OWASP Cheat Sheet Series: Secure Coding with AI"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Secure_Coding_with_AI_Cheat_Sheet.html"
    supports: "section 'Prompt Context Leakage and Sensitive Code Exposure': AI coding assistants send code context (open files, project structure, terminal output) to the provider's API, which may contain credentials, personal data or proprietary logic; review what is sent; exclude .env, *.pem, *.key and similar via .cursorignore or .copilotignore"
status: reviewed
updated: 2026-12-16
---

## Explanation
When you ask a helper to look at your desk, they photograph everything on it. If a sticky note with your bank PIN is on the desk, it is in the photo.
AI coding tools send open files, project structure and terminal output to a provider. Anything in that view can go with it.

## Why it exists
To answer well, the tool needs context, so it collects as much as it can. It does not know which files are secrets.
OWASP's AI coding sheet says that context may contain credentials, personal data, proprietary business logic and internal architecture details. Its advice is to review what is sent, and to exclude sensitive files with the tool's ignore file.

## Where the name comes from
"Context" is what the model is given with your prompt, and "leakage" means information escaping to a place it should not go. The OWASP section title is "Prompt Context Leakage and Sensitive Code Exposure". The page does not discuss the origin of the phrase.

## When prompting AI
Ask for the tool's ignore file to list secret files, and check that your real keys live outside the project folder or in a secrets manager.
Never paste a token into chat. If you did, rotate it.
