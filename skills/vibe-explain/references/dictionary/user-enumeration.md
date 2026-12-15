---
term: User enumeration
slug: user-enumeration
aliases: [account enumeration]
fields: [security, backend-database]
topics: [authentication, login]
level: intermediate
short_definition: A flaw where a login, signup or reset form reveals whether an account exists, so attackers can build a list of valid users.
example_prompt: "Fix user enumeration on POST /forgot-password: always respond with 'If that email exists, we sent a link', make the response time the same whether or not the account exists, and send the reset link by email only."
vague_phrases:
  - the form says 'email not found'
  - attackers can check who has an account
  - don't tell people if the email is registered
ai_mistake: An AI returns 'No account with that email' for reset requests and 'Wrong password' for login, which tells an attacker exactly which emails are registered.
related: [authentication, credential-stuffing, error-message, rate-limiting]
confused_with: []
english_example: "The reset page leaked which emails had accounts, so we fixed the user enumeration by returning one message."
sources:
  - title: "OWASP Cheat Sheet Series: Forgot Password"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html"
    supports: "the forgot-password flow is a common source of vulnerabilities such as user enumeration; return a consistent message for existent and non-existent accounts; keep response time uniform"
status: reviewed
updated: 2026-12-16
---

## Explanation
A receptionist who says "Nobody named Sam works here" has told you Sam does not work here. One who says "I can't share who works here" tells you nothing.
User enumeration is the first kind of answer on a website. The page leaks a yes or no about an account.

## Why it exists
Helpful error messages are good for honest users and equally good for attackers. A list of real accounts makes credential stuffing and phishing much cheaper.
The OWASP cheat sheet says the reset flow is a common source of the flaw. It recommends one message for existing and missing accounts, and a response time that does not give the answer away.

## Where the name comes from
To "enumerate" is to list things one by one. The attacker builds a list of users. The OWASP page calls it "the renowned user enumeration attack" but does not say who first named it.

## When prompting AI
Ask for the same message and same timing for existing and missing accounts on login, signup and reset. Say the reset link goes only to the email address on file.
Ask for rate limits on all three, since these forms can still be probed in bulk.
