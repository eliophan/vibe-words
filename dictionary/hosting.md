---
term: hosting
slug: hosting
aliases: [web hosting]
fields: [deploy-ops, vibe-coding]
topics: [deployment, infrastructure]
level: beginner
short_definition: A service that stores your app's files and runs its server on internet-connected machines so anyone can visit it.
example_prompt: "Prepare this Next.js app for hosting on Vercel: add a production build check, verify environment variables, and remove any localhost-only URLs."
vague_phrases:
  - the service that puts my website online
  - where the site lives on the internet
  - renting a server to run my app
ai_mistake: An AI may assume your app runs on a persistent local filesystem or long-lived single machine, which breaks on serverless or static hosting platforms.
related: [deploy-software, server, domain, cdn]
english_example: "Static hosting made the docs site fast and cheap because there is no backend server to manage."
sources:
  - title: "Wikipedia: Web hosting service"
    url: "https://en.wikipedia.org/wiki/Web_hosting_service"
    supports: "defines web hosting as a service providing space and internet connectivity on servers so websites are accessible on the World Wide Web"
status: reviewed
updated: 2026-12-15
---

## Explanation
Hosting is the service that keeps your website or app running on always-on computers connected to the internet so other people can open it anytime. Think of renting space in a commercial building with power and an address instead of running a shop out of your own living room. Common hosting providers include Vercel, Netlify, Fly.io, Cloudflare, and AWS.

## Why it exists
Running a public app from your laptop stops working the moment you close the lid, lose Wi-Fi, or get a burst of visitors. Hosting providers maintain reliable power, fast network connections, security patches, and scaling across data centers.

## Where the name comes from
In computing, a computer that serves files or programs to others over a network is called a "host", borrowed from the everyday idea of a host welcoming guests. "Hosting" is the service of providing that host machine; the cited source does not trace a single coiner.

## When prompting AI
Name your target hosting platform (static host, serverless platform, container host, or VPS) so the AI chooses compatible storage, build output, and background-job patterns instead of writing code that only works on your laptop.
