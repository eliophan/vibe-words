---
term: tone of voice
slug: tone-of-voice
aliases: [tone, writing tone]
fields: [ai-writing-marketing, frontend-ui]
topics: [copywriting, ux-writing, branding]
level: beginner
short_definition: The attitude and emotional register a piece of writing uses to match a specific situation and reader mood.
example_prompt: "Write the payment-failed email in emails/payment-failed.md using a calm, respectful, matter-of-fact tone of voice—no jokes or exclamation marks. State the exact amount, why it failed, and a single link to update the card."
vague_phrases:
  - make this sound more serious for an error message
  - don't sound too cheerful here
  - match the mood of the user
ai_mistake: Asked to write playful copy, an AI often carries jokes or upbeat slang into error messages, billing failures, or security alerts where users feel stressed.
related: [style-guide, target-audience-persona, readability]
confused_with:
  - slug: brand-voice
    difference: Tone of voice changes to fit the situation and reader's mood, while brand voice is the steady personality that stays constant.
english_example: "We switched to a calm, direct tone of voice on the outage status page."
sources:
  - title: "Nielsen Norman Group: The Four Dimensions of Tone of Voice"
    url: "https://www.nngroup.com/articles/tone-of-voice-dimensions/"
    supports: "definition of tone of voice as how an organization feels about its message; four dimensions (formal vs. casual, serious vs. funny, respectful vs. irreverent, matter-of-fact vs. enthusiastic); literary origin"
  - title: "Mailchimp Content Style Guide: Voice and Tone"
    url: "https://styleguide.mailchimp.com/voice-and-tone/"
    supports: "voice stays steady while tone changes based on context and the reader's emotional state"
status: reviewed
updated: 2026-12-15
---

## Explanation
Tone of voice is how your writing adjusts its mood for the moment the reader is in.
You keep the same identity, but you speak differently when celebrating a launch than when explaining a failed charge.
Think of speaking with your own voice at a birthday dinner versus in a serious meeting with your boss: same person, different tone.

## Why it exists
The same message can reassure or frustrate a reader depending on how it is delivered.
When a reader is worried, rushed, or confused, forced humor or hype makes the product feel careless and breaks trust.
Separating tone from voice lets teams stay consistent in identity while responding with the right level of seriousness, formality, and energy in each screen or email.

## Where the name comes from
In literature, "tone of voice" refers to the author's attitude toward a subject as expressed through writing, mirroring how pitch and phrasing reveal feeling in speech.
Web and UX writing adopted the same phrase; Nielsen Norman Group breaks it into four scales: formal vs. casual, serious vs. funny, respectful vs. irreverent, and matter-of-fact vs. enthusiastic.

## Example
For the same fact ("Your payment did not go through"), a casual, enthusiastic tone ("Oops! That card didn't work!") feels jarring, while a calm, matter-of-fact tone ("We could not charge card ending in 4242. Update your card to keep your plan active.") helps the reader fix it quickly.

## When prompting AI
Name the reader's emotional state and place your tone of voice on concrete scales, such as "casual, serious, respectful, and matter-of-fact".
Always specify tone separately for high-stakes copy like errors, cancellations, and billing notices.
