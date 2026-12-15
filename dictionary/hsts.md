---
term: HSTS
slug: hsts
aliases: [HTTP Strict Transport Security, Strict-Transport-Security]
fields: [security, deploy-ops, backend-database]
topics: [headers, transport-security]
level: intermediate
short_definition: A response header telling the browser to use only HTTPS for your site for a set time, even if someone uses an http link.
example_prompt: "Enable HSTS by sending Strict-Transport-Security: max-age=300 on all HTTPS responses of the production site, then plan raising max-age to 31536000 once verified. Do not send it on http or localhost. First confirm every subdomain works on HTTPS before adding includeSubDomains."
vague_phrases:
  - force the site to always use https
  - redirect http to https permanently
  - browser keeps going to http
ai_mistake: An AI adds `includeSubDomains` and a very long max-age before every subdomain is ready for HTTPS, which can lock users out of a subdomain that has no certificate.
related: [https, tls, security-headers, session-hijacking]
confused_with: []
english_example: "With HSTS on, the browser upgrades http://shop.example to https before it sends any request."
sources:
  - title: "web.dev: Security headers quick reference"
    url: "https://web.dev/articles/security-headers"
    supports: "Strict-Transport-Security tells the browser it should never load the site over HTTP and use HTTPS instead, without a redirect, for the duration set in the header; example max-age=31536000"
status: reviewed
updated: 2026-12-16
---

## Explanation
A shop puts a sign on the door: "Always use the secure entrance." A visitor who reads it once remembers it for the next year, and no longer even tries the unlocked side door.
HSTS is that sign, stored by the browser for the time you set.

## Why it exists
A redirect from http to https still starts with one plain http request. Anyone on the network can read or change that first request.
web.dev says HSTS tells the browser to use HTTPS for the domain without a redirect for the length of time in the header. The first request is then already encrypted on later visits.

## Where the name comes from
It is the initials of HTTP Strict Transport Security: strict about the transport, which means HTTPS. The header name is `Strict-Transport-Security`. The web.dev page does not give the history of the name.

## When prompting AI
Ask for the header only on HTTPS responses and confirm HTTPS works first on the domain, and on subdomains if you will include them.
Start with a short `max-age`, then raise it once everything works, because a browser keeps the rule for the whole period.
