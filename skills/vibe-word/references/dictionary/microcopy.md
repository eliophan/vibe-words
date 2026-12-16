---
term: "microcopy"
slug: microcopy
aliases: ["UX copy", "interface copy", "UI microcopy"]
fields: [ai-writing-marketing, frontend-ui]
topics: [copywriting, ux, writing]
level: beginner
short_definition: "The short bits of text inside an interface—button labels, error messages, empty states, and helper hints—that guide users through actions without friction."
example_prompt: "Rewrite the checkout form's microcopy: replace generic 'Submit' with 'Pay $29 and start trial', add a 1-line helper under the email field explaining why we ask, and turn error codes into plain recovery steps."
vague_phrases:
  - "buttons say vague things like 'OK' or 'Submit' and error messages sound like robotic server codes"
  - "the tiny helper lines, placeholders, and button labels inside an app interface"
  - "polish short UI text so users never hesitate or guess what a button will do"
ai_mistake: "An AI writes generic labels like 'Submit', 'Cancel', and 'Invalid input' instead of specific action verbs and helpful recovery instructions."
related: [copy-marketing, empty-state, error-state, confirmation-dialog]
sources:
  - title: "Wikipedia — User interface design"
    url: "https://en.wikipedia.org/wiki/User_interface_design"
    supports: "Clear interface wording and feedback reduce cognitive load and help users understand actions and recover from errors."
updated: 2026-12-16
---

## Explanation
Microcopy is every tiny phrase living inside a product's UI: the verb on a button ("Delete 3 files" instead of "OK"), the reassuring line under a signup form ("No credit card required"), the empty-state prompt, and the plain-English error message explaining how to fix a typo. Though each string is only 2–10 words, sharp microcopy removes hesitation right at the moment of action. Think of clear signs inside an airport ("Baggage Claim → 2 min walk"): five crisp words save thousands of people from stopping to ask for directions.

## Why it exists
Users rarely read documentation; they decide what to click based on the three words on a button and the one sentence beneath an input. Vague or robotic UI strings cause abandoned forms and accidental destructive clicks.

## Where the name comes from
*Micro* (very small) + *copy* (written text)—coined in UX design to distinguish tiny in-app guidance strings from long-form marketing copy.

## When prompting AI
Ask for specific action verbs on buttons (naming the exact outcome), plain recovery steps in error messages (what failed and what to do next), and zero internal jargon or blame ("We couldn't find that email" instead of "User lookup failed: 404").
