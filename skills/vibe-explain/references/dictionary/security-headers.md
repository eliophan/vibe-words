---
term: Security headers
slug: security-headers
aliases: [HTTP security headers, security response headers]
fields: [security, frontend-ui, backend-database]
topics: [headers, browser-security]
level: intermediate
short_definition: HTTP response headers that tell the browser to turn on protections, such as blocking framing, forcing HTTPS and stopping MIME type guessing.
example_prompt: "Add the right security headers. Add these headers to every response in the Express app using helmet or a small middleware: Strict-Transport-Security, X-Content-Type-Options: nosniff, X-Frame-Options: DENY, Cross-Origin-Opener-Policy and Cross-Origin-Resource-Policy. Show me the response headers from curl -I."
vague_phrases:
  - add the security stuff to the response
  - helmet settings
  - my site fails a security scan for headers
ai_mistake: An AI sets headers in a local dev server only, or sets some in code and others at the proxy with conflicting values, so production sends different headers than expected.
related: [content-security-policy, hsts, clickjacking, same-origin-policy, https]
confused_with: []
english_example: "The scanner said we were missing security headers, so we added HSTS and nosniff."
sources:
  - title: "web.dev: Security headers quick reference"
    url: "https://web.dev/articles/security-headers"
    supports: "headers recommended for all websites: X-Content-Type-Options, X-Frame-Options, CORP, COOP, HSTS; for sites with sensitive user data: CSP and Trusted Types; advanced: CORS and COEP; nosniff stops the browser misreading MIME types"
  - title: "OWASP Cheat Sheet Series: HTTP Headers"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html"
    supports: "lists security-relevant headers including Set-Cookie, Strict-Transport-Security, Content-Security-Policy, COOP, COEP, CORP, and Permissions-Policy, and shows how to test them"
status: reviewed
updated: 2026-12-16
---

## Explanation
Like handling labels on a shipping box ("fragile", "keep dry"), your server can attach small notes to its reply for the browser: "never frame this page", "only use HTTPS", "do not guess the file type". The browser obeys these notes.
Together they are called security headers. They cost one line each and close whole groups of attacks.

## Why it exists
Browsers have to stay compatible with old sites, so many protections are off until the site asks for them. The site owner knows what the site needs, so the owner turns each one on.
web.dev groups them: some are recommended for every website, others for sites that handle sensitive data or use advanced browser features.

## Where the name comes from
HTTP "headers" are the name-value lines sent before the body of a response. These are the ones about security. The pages use the phrase plainly and do not say who first grouped them under one name.

## When prompting AI
Ask for the full list by name, and ask where they are set (app code, proxy or hosting config) so they are not set twice.
Ask to verify with `curl -I https://your-site` on the deployed URL, since local results can differ. For CSP, ask for report-only first.
