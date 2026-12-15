---
term: Credential stuffing
slug: credential-stuffing
aliases: [password spraying, brute-force attack]
fields: [security, backend-database]
topics: [authentication, abuse-prevention]
level: intermediate
short_definition: An attack that tries username and password pairs leaked from other sites against your login, hoping people reused them.
example_prompt: "Harden POST /login against credential stuffing: rate limit by IP and by account (5 failures per 15 minutes), return the same error for wrong user and wrong password, log every failure with IP and user id, and offer multi-factor authentication."
vague_phrases:
  - bots are trying thousands of logins
  - people keep getting hacked with old passwords
  - stop automated login attempts
ai_mistake: An AI limits attempts per IP only, so an attacker with thousands of IPs can still try one password on every account.
related: [rate-limiting, multi-factor-authentication, authentication, user-enumeration, hashing-and-salting]
confused_with: []
english_example: "The spike of failed logins from many IP addresses looked like credential stuffing."
sources:
  - title: "OWASP Cheat Sheet Series: Credential Stuffing Prevention"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html"
    supports: "table: brute force tests many passwords against one account; credential stuffing tests username/password pairs from another site's breach; password spraying tests one weak password against many accounts; MFA is the best defense"
status: draft
updated: 2026-12-16
---

## Explanation
Someone finds a ring of keys that fell out of another building. They walk down your street and try each key in every door.
Credential stuffing does this with leaked email and password pairs. Your site was not breached. Your users just reused a password.

## Why it exists
Many people reuse one password across sites, and large lists of leaked pairs circulate. Attackers use software to try millions of pairs at login forms.
OWASP separates three related attacks. Brute force tries many passwords on one account. Credential stuffing tries leaked pairs. Password spraying tries one weak password on many accounts. Because the traffic can come from many places, a limit that counts only one IP does not stop it.

## Where the name comes from
"Credentials" are the username and password. "Stuffing" describes pushing a large pile of them into a login form. The OWASP page defines the attack but does not say who coined the name or when.

## When prompting AI
Ask for limits per account and per IP, the same error message for every failure, failed-login logging with an alert, and MFA. Name the login route and the number of tries allowed.
Do not ask for a CAPTCHA as the only defense.
