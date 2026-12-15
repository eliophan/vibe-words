---
term: Passkey
slug: passkey
aliases: [passkeys]
fields: [security, frontend-ui, backend-database]
topics: [authentication, login]
level: intermediate
short_definition: A login credential made of a public and private key pair, so you sign in with your device instead of typing a password.
example_prompt: "Add passkey sign-in with the WebAuthn API: let a logged-in user register a passkey on /settings/security, store the public key and credential id on the server, and let them sign in with it on /login. Keep password login as a fallback for now."
vague_phrases:
  - login with fingerprint or face
  - no password login
  - sign in with the phone like apps do
ai_mistake: An AI stores a fingerprint-like secret or builds a custom 'biometric login' in the app, instead of using the browser's WebAuthn passkey flow where the private key never leaves the device.
related: [authentication, multi-factor-authentication, jwt]
confused_with: []
english_example: "Our app supports passkeys, so users unlock with their phone and there is no password to steal."
sources:
  - title: "MDN Web Docs: Passkeys"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Authentication/Passkeys"
    supports: "passkeys let users authenticate without entering passwords; a public/private key pair bound to a user's account on a site; the private key lives in an authenticator, the public key on the server; scope helps defend against phishing"
status: reviewed
updated: 2026-12-16
---

## Explanation
Think of a lock and a key that you never copy. The website keeps the lock (the public key). Your phone, laptop or hardware key keeps the key (the private key). To sign in, your device proves it holds the key, without sending it anywhere.

## Why it exists
A password is a shared secret: you and the site both know it. A leak on either side, or a fake site that tricks you into typing it, gives it away.
MDN explains that a passkey is a key pair instead of a shared secret, and that the private key stays in an authenticator on your device. A passkey is also tied to the site it was made for, which helps against phishing sites that look like the real one.

## Where the name comes from
The word is a blend of "password" and "key", which fits what it replaces and how it works. The MDN page does not give the history of the term, so who coined it is not documented here.

## When prompting AI
Ask the AI to use the standard WebAuthn flow in the browser and a maintained server library. Do not let it invent its own scheme.
Say what happens when a user loses the device: a second passkey, a recovery path, or both.
