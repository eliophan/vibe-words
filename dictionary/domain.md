---
term: domain
slug: domain
aliases: [domain name]
fields: [deploy-ops, frontend-ui, vibe-coding]
topics: [networking, deployment, web-basics]
level: beginner
short_definition: The human-readable internet address, such as example.com, that maps to a server's IP address through DNS.
example_prompt: "Configure CORS and OAuth callback URLs in src/config.ts to read the production domain from APP_URL instead of hardcoding example.com."
vague_phrases:
  - the website address people type in the browser
  - the .com name for my site
  - the custom URL instead of the IP address
ai_mistake: An AI may hardcode `localhost:3000` or a preview URL into links, cookies, or CORS rules, causing login and redirects to fail once you attach your custom domain.
related: [hosting, https, cors, server]
english_example: "After pointing the domain's DNS records to our host, the site went live with HTTPS."
sources:
  - title: "MDN Glossary: Domain name"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/Domain_name"
    supports: "defines a domain name as a human-readable address identifying a website or server on the internet via DNS"
  - title: "Wikipedia: Domain name"
    url: "https://en.wikipedia.org/wiki/Domain_name"
    supports: "explains the Domain Name System hierarchy and mapping of names to IP addresses"
status: reviewed
updated: 2026-12-15
---

## Explanation
A domain (or domain name) is the readable address you type into a browser—like `example.com` or `docs.example.com`—so you do not have to memorize numeric IP addresses. Think of a contact name in your phonebook that dials a long phone number behind the scenes. The Domain Name System (DNS) translates the domain into the server's IP address.

## Why it exists
Computers route traffic using numeric IP addresses, which are hard for people to remember and can change whenever you switch hosting providers. A domain gives your site a stable, memorable name that you can point to a new server without breaking every user's bookmark.

## Where the name comes from
"Domain" comes from the general English word for a territory or area of administrative control. In the Domain Name System (DNS), each domain represents a zone of names managed under one authority.

## When prompting AI
Tell the AI to read the site's domain or base URL from an environment variable rather than hardcoding it, and specify any subdomains that need to share cookies or CORS access.
