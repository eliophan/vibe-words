---
term: "serverless"
slug: serverless
aliases: ["serverless computing", "FaaS"]
fields: [deploy-ops, backend-database, vibe-coding]
topics: [cloud, architecture, scaling]
level: intermediate
short_definition: "A cloud execution model where the provider provisions, scales, and manages all machines while you deploy only application code."
example_prompt: "Deploy the webhook receiver in api/stripe.ts as a serverless function with a 10-second timeout and stateless database pooling."
vague_phrases:
  - "run backend endpoints on demand without managing virtual machines"
  - "cloud functions that scale to zero when idle"
  - "Functions as a Service like AWS Lambda or Vercel Functions"
ai_mistake: "An AI keeps in-memory sessions, local temp files, or uncapped database TCP pools across serverless calls, failing randomly as instances scale or recycle."
related: [cold-start, docker-container, microservices, latency, endpoint]
sources:
  - title: "Wikipedia: Serverless computing"
    url: "https://en.wikipedia.org/wiki/Serverless_computing"
    supports: "Cloud model (ISO/IEC 22123-2) where users deploy application code/data without provisioning or managing underlying servers; includes Function as a Service (FaaS) and managed services; provider servers still run the code."
updated: 2026-12-16
---

## Explanation
Serverless is a cloud deployment model where you hand your functions or handlers to the platform, and the cloud provider handles provisioning machines, scaling up under traffic spikes, scaling down when idle, and patching the OS. Think of hailing a rideshare instead of buying, insuring, and parking a car: real cars and drivers still make the trip, yet you only pay for each ride without maintaining the vehicle. Because servers still run behind the scenes, developers often say "serverless" means server management disappears from your plate—not that servers vanish.

## Why it exists
Provisioning always-on virtual machines forces small teams to patch operating systems, monitor idle capacity, and pay 24/7 bills even for endpoints called a few times an hour—or scramble to scale when traffic suddenly jumps tenfold. Moving machine lifecycle to the cloud provider lets developers ship stateless handlers quickly and pay mainly per invocation and compute duration.

## Where the name comes from
Coined as "server-less" from the application developer's perspective: you write functions without provisioning or administering servers, even though cloud provider servers still execute the work (as noted in ISO/IEC 22123-2 discussions).

## When prompting AI
Remind the AI that execution environments are short-lived and stateless: store sessions, uploaded files, and queues in external stores rather than local memory or disk, set execution timeouts and memory limits, and use serverless-friendly database connections (HTTP drivers or connection poolers).
