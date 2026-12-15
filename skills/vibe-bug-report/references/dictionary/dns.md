---
term: "DNS"
slug: dns
aliases: ["Domain Name System"]
fields: [deploy-ops, backend-database, security]
topics: [networking, web-fundamentals]
level: beginner
short_definition: "The internet system that translates human-readable domain names into the numeric IP addresses computers use to connect."
example_prompt: "Document the required DNS A and CNAME records to point www.example.com at our Vercel deployment and redirect it to the apex domain."
vague_phrases:
  - "how a domain name finds the server"
  - "the records you update to point a domain at hosting"
  - "why a new domain takes time to propagate across the internet"
ai_mistake: "An AI blames application code when a custom domain fails to load because DNS records are missing, stale, or still cached."
related: [localhost, https, cdn]
sources:
  - title: "MDN Web Docs: DNS"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/DNS"
    supports: "Defines DNS (Domain Name System) as a hierarchical, decentralized naming system that maps human-friendly domain names to IP addresses via DNS lookup."
updated: 2026-12-16
---

## Explanation
DNS (Domain Name System) translates easy-to-remember names like `vibe-words.com` into numeric IP addresses so browsers and clients know which server to contact. It works like a distributed phone book across the internet: you type a name, your machine asks DNS resolvers for the matching record, and gets back the network address or target host. Because DNS responses are cached with time-to-live (TTL) rules, changes to domain records can take minutes or hours to show up everywhere.

## Why it exists
Numeric IP addresses change whenever hosting providers rotate servers and are impossible for people to memorize across thousands of sites. A decentralized lookup system decouples memorable human names from underlying server addresses.

## Where the name comes from
"DNS" stands for "Domain Name System," the hierarchical naming system connecting domain names to network records.

## When prompting AI
When debugging a domain setup, share the exact `dig` or `nslookup` output and hosting provider instructions rather than guessing whether the bug is in DNS or app routing.
