---
term: Federated identity
slug: federated-identity
aliases: [identity provider login, login with Google]
fields: [security, backend-database]
topics: [authentication, login]
level: intermediate
short_definition: A setup where your site lets a trusted third party, such as Google, log the user in and tell you who they are.
example_prompt: "Use federated identity here. Add 'Sign in with Google' using an OAuth/OpenID Connect library. Redirect to the identity provider, verify the returned token's signature, issuer and audience on the server, then create our own session. Do not trust any user data sent from the browser."
vague_phrases:
  - add login with Google
  - let people sign in with their other account
  - don't store passwords myself
ai_mistake: An AI trusts the user's email or ID coming back to the browser without verifying the token on the server, so someone can forge a login.
related: [authentication, jwt, never-trust-client-input]
confused_with: []
english_example: "We chose federated identity so users sign in through their company account and we never see a password."
sources:
  - title: "MDN Web Docs: Federated identity"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Authentication/Federated_identity"
    supports: "the website delegates authentication to an Identity Provider (IdP); the website is the Relying Party (RP) and trusts the IdP; the IdP returns a token the site must check is valid; it is more an architecture than an authentication method"
status: draft
updated: 2026-12-16
---

## Explanation
You show a passport at a hotel desk. The hotel did not issue it, but it trusts the country that did. In federated identity your site is the hotel, and Google or a company login is the passport office.
Your site sends the user there to sign in, then gets back a token that says who they are.

## Why it exists
Storing passwords is a risk and a chore. Users also dislike making one more account.
MDN says the website delegates authentication to an Identity Provider, which manages the credentials. The site, called the Relying Party, trusts what the provider says. That trust only holds if the site checks the returned token is valid.

## Where the name comes from
"Federated" means joined together by agreement, like states in a federation: several separate systems agree to trust one another's logins. The MDN page uses the term without giving a history of it, so the origin of the word in computing is not documented here.

## When prompting AI
Name the provider and ask for a maintained library. Ask the AI to verify the token on the server: signature, issuer, audience and expiry.
Also say what your app does after sign-in, such as creating its own session, and how an account with the same email from two providers is handled.
