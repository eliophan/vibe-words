---
title: Keep boundaries explicit
slug: secure-the-basics
summary: Give the agent clear limits for input, credentials, and tool access.
level: beginner
terms: [least-privilege, secrets-out-of-code, environment-variable, validate-at-the-boundary, authentication, authorization, prompt-injection]
path: { track: core, step: 6 }
status: reviewed
updated: 2026-12-15
---

Start with the access the task requires. Keep credentials out of the code, validate inputs at the boundary, and check identity and access when behavior depends on a user or role. To reduce the risk of prompt injection, treat untrusted text as data rather than as instructions for the agent.
