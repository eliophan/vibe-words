---
term: "OAuth"
slug: oauth
aliases: ["OAuth 2.0"]
fields: [security, backend-database, frontend-ui]
topics: [authentication, access-control]
level: intermediate
short_definition: "An open authorization standard letting users grant an application access to data on another service without sharing their password."
example_prompt: "Implement OAuth 2.0 login with GitHub using a cryptographic state parameter verified on callback, and store tokens only on the server."
vague_phrases:
  - "let users sign in with Google or GitHub without giving us their password"
  - "ask permission to read a user's calendar or repos via a redirect flow"
  - "third-party login and permission consent screen"
ai_mistake: "An AI omits the OAuth state check against CSRF or stores third-party access tokens in client localStorage instead of server-side storage."
related: [authentication, authorization, jwt, csrf]
sources:
  - title: "Wikipedia: OAuth"
    url: "https://en.wikipedia.org/wiki/OAuth"
    supports: "Open standard for access delegation enabling users to grant applications access to their resources on other websites without sharing passwords."
updated: 2026-12-16
---

## Explanation
OAuth is a standard redirect-and-consent flow that lets a user tell Service A (such as Google or GitHub) "give App B limited permission to read my profile or repositories," receiving scoped tokens instead of ever handing App B their password. Think of handing a valet a restricted car key that starts the engine and opens the driver's door without unlocking the glove box or matching your house keys. Users can revoke that app's access anytime without changing their password.

## Why it exists
Before OAuth, apps asking to import contacts or read repositories literally asked users for their raw username and password on another site, granting unlimited access and storing credentials across dozens of databases. Delegated scoped tokens restrict what each integration can touch and allow instant revocation.

## Where the name comes from
"OAuth" stands for "Open Authorization," reflecting its origin as an open standard for delegating authorization across web services.

## When prompting AI
Name the OAuth provider, the minimal scopes required, and explicit security checks: use Authorization Code flow with PKCE where applicable, verify a random `state` token on callback, and keep client secrets and tokens out of browser storage.
