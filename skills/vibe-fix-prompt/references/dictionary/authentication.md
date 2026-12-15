---
term: authentication
slug: authentication
aliases: [authn, auth, verifying identity]
fields: [security, backend-database, vibe-coding]
topics: [identity, access-control]
level: beginner
short_definition: Checking that a person or system is who it claims to be, or that something is genuine.
example_prompt: "Add authentication to the API: users log in with email and password, passwords are stored as salted hashes, and every route except /health and /login returns 401 when there is no valid session."
vague_phrases:
  - make people log in
  - check who is calling
  - add login
ai_mistake: An AI often adds a login page and stops, so the API routes behind it still answer anyone who calls them directly, and checks of what the user may do (authorization) are missing.
related: [authorization, jwt, hashing-and-salting]
confused_with:
  - slug: authorization
    difference: Authentication verifies an identity or another claim. Authorization decides whether a specific action is permitted.
english_example: "Authentication failed because the token had expired, so the server returned 401."
sources:
  - title: "Wikipedia: Authentication"
    url: "https://en.wikipedia.org/wiki/Authentication"
    supports: "definition as proving an assertion; difference from authorization; Greek origin from authentikos and authentes"
status: reviewed
updated: 2026-12-15
---

## Explanation
For a login, authentication checks whether you are who you say you are.
You show something only the real person or system should have: a password, a code from a phone, a key, a fingerprint.
It is like showing your ID at the airport. The check does not say where you may go. It only says who you are.

## Why it exists
Anyone can claim to be anyone. A request that says "I am Mai" is only words.
Without a way to check the claim, a service cannot keep one person's data away from another, or know who to blame when something goes wrong.
A service verifies identity when a decision depends on who is asking.
Passwords alone are weak because they can be guessed, reused or stolen, so many systems add a second proof, such as a code sent to a phone.

## Where the name comes from
Wikipedia traces "authentication" to the Greek *authentikos*, meaning "real, genuine", which comes from *authentes*, meaning "author".
So the word is about showing that something is genuine. Wikipedia also separates this from identification: identifying says who something claims to be, and authentication verifies it.

## When prompting AI
Say "authentication" for the "who are you" step and "authorization" for the "what may you do" step, and ask for both.
Name the method (session cookie, password, passkey, token), what happens on failure (401), and which routes are public.
Ask that passwords are stored as salted hashes and that login attempts are rate-limited.
