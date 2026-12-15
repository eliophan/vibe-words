---
term: "SSO"
slug: sso
aliases: ["single sign-on"]
fields: [security, backend-database, vibe-coding]
topics: [authentication, identity]
level: intermediate
short_definition: "An authentication scheme allowing a person to log in once and reach several connected applications without re-entering credentials."
example_prompt: "Wire company SSO sign-in in src/auth/oidc.ts so employees log in once via Okta and receive a local app session after server-side token verification."
vague_phrases:
  - "log in once with company identity provider across multiple apps"
  - "enterprise sign-in via Okta or Microsoft Entra without another password"
  - "shared login across all internal tools"
ai_mistake: "An AI trusts user email or group claims returned in a browser redirect without validating the identity provider's signed assertion on the server."
related: [federated-identity, oauth, authentication, cookie, multi-factor-authentication]
sources:
  - title: "Wikipedia: Single sign-on"
    url: "https://en.wikipedia.org/wiki/Single_sign-on"
    supports: "Authentication scheme letting a user sign in with a single ID once and access multiple related but independent systems without re-entering credentials; distinct from directory 'same sign-on' where each app still prompts for login."
updated: 2026-12-16
---

## Explanation
SSO lets a user prove who they are once at a central identity provider and immediately enter multiple separate apps without typing passwords or MFA codes again for each tool. Think of getting one airport security badge checked at the main terminal gate so every boarding lounge inside waves you through cleanly. Unlike basic shared-directory login ("same sign-on", where every tool still pops up its own password box), true SSO passes signed verification between systems behind the scenes.

## Why it exists
Asking employees or customers to register separate passwords for ten connected tools multiplies weak password reuse, IT reset tickets, and MFA fatigue—and makes offboarding dangerous because disabling one account leaves nine others active. Delegating sign-in to one central provider ensures strong login policies and instant company-wide revocation from a single place.

## Where the name comes from
SSO is the initialism for single sign-on: signing on a single time covers every connected application.

## When prompting AI
Name the protocol and provider (such as OpenID Connect or SAML with Okta or Google Workspace), require server-side signature, issuer, audience, and expiry verification before issuing an app session, and specify how existing email accounts map and revoke access when a user is removed from the provider.
