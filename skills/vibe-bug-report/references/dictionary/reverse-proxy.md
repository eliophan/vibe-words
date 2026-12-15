---
term: "reverse proxy"
slug: reverse-proxy
fields: [deploy-ops, backend-database, security, vibe-coding]
topics: [networking, infrastructure, scaling]
level: intermediate
short_definition: "A front-door server receiving public web traffic and forwarding requests inward to hidden backend application servers."
example_prompt: "Put Nginx as a reverse proxy in front of our Node service in deploy/nginx.conf to terminate TLS and forward X-Forwarded-For headers."
vague_phrases:
  - "an Nginx or Caddy gateway in front of our backend app"
  - "terminate HTTPS and route requests to local server ports"
  - "front-facing server hiding internal backend services"
ai_mistake: "An AI strips or fails to trust proxy headers like X-Forwarded-Proto and X-Forwarded-For, breaking HTTPS redirect detection and client IP rate limiting."
related: [load-balancer, tls, cdn, https, docker-container]
sources:
  - title: "Wikipedia: Reverse proxy"
    url: "https://en.wikipedia.org/wiki/Reverse_proxy"
    supports: "Intermediary server appearing to clients as the web server while forwarding requests to backend web servers, hiding internal servers behind a firewall and improving scalability, performance, resilience, and security."
updated: 2026-12-16
---

## Explanation
A reverse proxy is an intermediary server sitting at the public entrance of your infrastructure: browsers talk directly to it as if it were your app, while behind the scenes it terminates TLS, enforces rules, and forwards requests to private backend services on an internal network. Think of a hotel reception desk: guests hand requests only to the front desk, which routes deliveries to back-office rooms without letting visitors wander down private hallways. Common examples include Nginx, Caddy, Envoy, and cloud edge gateways.

## Why it exists
Exposing raw application runtimes (Node, Python, Go containers) directly to the public internet forces every service to manage TLS certificates, slow-client buffering, static file serving, and firewall isolation on its own. Routing everything through one hardened front door lets teams keep internal servers off the public network while handling HTTPS, routing, and protection centrally.

## Where the name comes from
A classic forward proxy sits in front of outgoing clients (employees reaching the internet); placing a proxy on the opposite ("reverse") side to protect and front-end incoming traffic to servers earned the name "reverse proxy" (also called a surrogate server).

## When prompting AI
State what the proxy terminates (TLS, gzip/brotli, max body size, SSE buffering settings) and specify which forwarded headers (`Host`, `X-Forwarded-For`, `X-Forwarded-Proto`) your app should trust—and tell the app's framework how many trusted proxy hops sit in front of it so attackers cannot spoof IP headers.
