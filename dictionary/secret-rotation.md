---
term: Secret rotation
slug: secret-rotation
aliases: [key rotation, credential rotation, rotate the key]
fields: [security, deploy-ops, backend-database]
topics: [secrets, incident-response]
level: intermediate
short_definition: Replacing a password, API key or token with a new one on a schedule or after a leak, then disabling the old one.
example_prompt: "Walk me through secret rotation. I pasted our Stripe secret key into a public GitHub commit. Give me the steps in order: create a new key, update it in the host's environment variables, redeploy, then revoke the old key in the Stripe dashboard, and check logs for use of the old key since the commit."
vague_phrases:
  - I leaked my api key, what now
  - change the keys without downtime
  - the old token should stop working
ai_mistake: An AI deletes the key from the code and calls it fixed, without telling you the old key still works and stays in git history until it is revoked.
related: [secrets-out-of-code, api-key, environment-variable, least-privilege, audit-log]
confused_with: []
english_example: "After the leak, we did a secret rotation: new key in production, old key revoked within the hour."
sources:
  - title: "OWASP Cheat Sheet Series: Secrets Management"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html"
    supports: "secrets should exist only as long as necessary (rotate often), have a method for automatic rotation, be visible only to those who need them, be revocable and never be logged; sections on secret lifecycle, detection and incident response"
status: draft
updated: 2026-12-16
---

## Explanation
You change the locks after losing a key. Rotating a secret is the same: issue a new one, move everything to it, and make the old one stop working.
The last step matters most. A leaked key that still works is still a door left open.

## Why it exists
Secrets leak: in commits, logs, screenshots, chat messages and old laptops. A secret that never changes stays dangerous forever after one leak.
The OWASP cheat sheet says secrets should live only as long as necessary, rotate often, support automatic rotation and be revocable. Deleting a secret from the code does not remove it from git history or from anyone who copied it.

## Where the name comes from
To "rotate" is to turn a thing so a new part is in use, the way crops or tires are rotated. For secrets, the new value takes the place of the old one in turn. The OWASP page uses the word as normal practice and does not give its history.

## When prompting AI
Ask for the ordered steps: create the new secret, deploy it, verify, revoke the old one, then check logs. Say what service and where it is stored.
If a key was in a commit, ask for a check of how it got there and what to add so it cannot happen again.
