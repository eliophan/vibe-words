---
term: JWT
slug: jwt
aliases: [JSON Web Token, JWT token]
fields: [security, backend-database, vibe-coding]
topics: [tokens, identity]
level: intermediate
short_definition: A compact, web-safe format for sending statements such as a user identifier or expiry time as a JSON object.
example_prompt: "At login, use a maintained library to issue a signed JWT with iss, aud, sub and an exp 15 minutes ahead. On each protected request, verify the signature with the configured algorithm and a key trusted for the expected issuer. Check the issuer and audience, require a valid subject for that issuer, and reject a missing, invalid or expired exp."
vague_phrases:
  - the login token thing
  - keep the user logged in without a database
  - bearer token
ai_mistake: An AI often decodes the token and reads the user id without verifying the signature, or accepts any algorithm the token names, so a forged token passes.
related: [authentication, hashing-and-salting, encryption]
english_example: "The JWT expires in fifteen minutes, so the app asks for a new one with the refresh token."
ipa: { value: "/dʒɒt/", verified: false }
sources:
  - title: "RFC 7519: JSON Web Token (JWT)"
    url: "https://www.rfc-editor.org/rfc/rfc7519"
    supports: "JWT claims encoded in a JWS or JWE, the suggested pronunciation 'jot', and the requirement to cryptographically secure JWT contents and bind them to the context of a trust decision"
  - title: "RFC 8725: JSON Web Token Best Current Practices"
    url: "https://www.rfc-editor.org/rfc/rfc8725.html"
    supports: "best practices for selecting algorithms and validating issuer, subject and audience"
status: reviewed
updated: 2026-12-15
---

## Explanation
A JWT carries statements called claims. A claim might identify a user or say when the token expires.
A signed JWT is like a concert pass with a stamp the staff know how to check.
The staff look at the pass itself and do not need to phone the ticket office each time.

## Why it exists
Two systems often need to exchange claims in a format they both understand. A JWT gives them a common format.
In a login system, an API can verify a signed token from an issuer it trusts.
A signed token's claims are normally readable. An encrypted JWT can hide them.
To cancel access before expiry, the API may also need to check server-side state.
For a trust decision, verify the token and check that its claims fit the application and the request.

## Where the name comes from
JWT stands for JSON Web Token. RFC 7519 defines a compact, URL-safe format that represents claims as a JSON object and suggests pronouncing JWT like "jot".
The RFC does not explain why each word was chosen. Plainly, "JSON" is the data format, "Web" points to web use, and "Token" is a small item that stands for something else.

## When prompting AI
Ask the server to verify the signature with a trusted issuer's key and a fixed algorithm, check the expiry and audience, and confirm that the issuer and subject are valid for the application.
Use a maintained library, and name which claims every token must contain.
Say how long a token lives and what happens when access must be revoked before it expires.
Do not put secrets in the claims, because a signed token is readable.
