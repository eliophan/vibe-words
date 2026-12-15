---
term: "error state"
slug: error-state
fields: ["frontend-ui"]
topics: ["feedback", "error-recovery"]
level: beginner
short_definition: "What an interface shows and allows after an action or request fails."
example_prompt: "Add an error state to SaveProfile.tsx. Preserve the entered values, show the message above Save, and let the user retry the request."
vague_phrases:
  - "show something useful if saving fails"
  - "tell people how to recover from a bad request"
  - "the page goes blank"
ai_mistake: "An AI clears the form on failure and sends the user back to an empty screen with a generic alert."
related: ["loading-state", "empty-state", "error-handling"]
sources:
  - title: "Error-Message Guidelines — Nielsen Norman Group"
    url: "https://www.nngroup.com/articles/error-message-guidelines/"
    supports: "Explains how visible error messages help people understand and recover from a problem."
status: reviewed
updated: 2026-12-15
---

## Explanation
An error state tells someone what failed and gives them a way forward when one exists. It is like a ticket machine displaying a card error and inviting you to try another card. A form can keep your work visible while it points out the problem.

## Why it exists
A failed action leaves people unsure whether anything changed and whether trying again will work. The interface can explain the outcome and provide the next safe step.

## Where the name comes from
Error names the problem. State names the condition the interface is in after a failure. The source discusses error messages and does not trace the phrase's history.

## When prompting AI
Name the failures to handle, what information to keep, and what recovery actions are safe. Say where the message should appear and how the user can reach it.
