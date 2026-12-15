---
term: SSRF
slug: ssrf
aliases: [server-side request forgery, server side request forgery]
fields: [security, backend-database]
topics: [injection, network-security]
level: advanced
short_definition: An attack that makes your server send a request to a place the attacker chose, often an internal address the attacker could not reach alone.
example_prompt: "The /fetch-image?url= endpoint is open to SSRF. Only fetch URLs whose host is in an allowlist (images.example.com), allow only https, resolve the host and reject private and loopback addresses, disable redirects, and add a test for http://localhost/admin and file:///etc/passwd."
vague_phrases:
  - my server fetches a URL the user gives
  - let users paste an image link or webhook url
  - stop the server from calling internal addresses
ai_mistake: An AI writes `fetch(req.query.url)` for an 'import from URL' feature without limits, so a user can make the server call internal services or cloud metadata addresses.
related: [never-trust-client-input, allowlist, validate-at-the-boundary, owasp-top-10, webhook-signature-verification]
confused_with:
  - slug: csrf
    difference: SSRF makes your server send a request to a place the attacker picks; CSRF makes a user's browser send a request to your site.
english_example: "The link-preview feature had an SSRF hole: it fetched any URL, including addresses inside our network."
sources:
  - title: "MDN Web Docs: Server-side request forgery (SSRF)"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/SSRF"
    supports: "definition: lets an attacker make network requests to arbitrary destinations originating from within the server, which typically has broader access; example of a fetch-image endpoint that takes a URL, including localhost and file:// URLs"
  - title: "OWASP Cheat Sheet Series: Server-Side Request Forgery Prevention"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html"
    supports: "two cases: the app can call only identified trusted applications (allowlist available) or any external address (allowlist unavailable); sections on network-layer protection, IMDSv2 in AWS, and deny-list as a last resort"
  - title: "OWASP Top 10:2025, A01 Broken Access Control"
    url: "https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/"
    supports: "CWE-918 Server-Side Request Forgery is listed among the notable CWEs in this 2025 category"
status: reviewed
updated: 2026-12-16
---

## Explanation
You ask a receptionist to post a letter for you. If she mails whatever address you write, you can also make her send a letter to the locked room inside the building, where you could never walk in.
SSRF is this. Your server fetches a URL for a user, and the user picks a URL that points at something only the server can reach.

## Why it exists
Servers often sit inside a private network with access that outside users lack: admin pages, databases, cloud metadata. A feature that fetches a user-supplied URL lends that access to the user.
MDN's example is an image fetch endpoint. Passing `http://localhost:443/admin` or a `file://` URL makes the server read something the client could not, and send it back.

## Where the name comes from
The name states the attack: a request is forged (made to look like the server's own) on the server side, in contrast with forgery that happens in the browser. The MDN and OWASP pages use the name but do not say who coined it.

## Example
```ts
// Wrong
const res = await fetch(req.query.url);

// Better: parse, allowlist the host, https only, no redirects.
const u = new URL(req.query.url);
if (u.protocol !== "https:" || !ALLOWED_HOSTS.has(u.hostname)) return res.status(400).end();
const r = await fetch(u, { redirect: "error" });
```

## When prompting AI
Say which hosts the feature may call and use "allowlist". If users can enter any URL, say so and ask for network-level limits as well, since OWASP treats that case as harder.
Name the cases to test: localhost, private IP ranges, `file://` and redirects.
