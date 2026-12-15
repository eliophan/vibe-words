---
term: circuit breaker
slug: circuit-breaker
aliases: [circuit breaker pattern]
fields: [backend-database, deploy-ops, vibe-coding]
topics: [reliability, fault-tolerance, distributed-systems]
level: intermediate
short_definition: A pattern that temporarily blocks calls to a failing dependency to limit repeated failures and give it time to recover.
example_prompt: "Wrap the shipping-rate HTTP client in a circuit breaker: open the circuit after 5 consecutive failures, fast-fail for 30 seconds, then allow one half-open probe request to test recovery."
vague_phrases:
  - stop calling a broken API for a while so it doesn't slow down our whole app
  - pause requests to a failing service until it recovers
  - prevent one slow downstream API from taking down everything
ai_mistake: Without a circuit breaker, an AI only adds retries and timeouts, which keeps hammering an already struggling downstream service and burns through all caller connections on every request.
related: [timeout, fallback, bulkhead, exponential-backoff]
english_example: "When the SMS provider went down, the circuit breaker tripped in two seconds and kept our signup endpoint fast."
sources:
  - title: "Martin Fowler: Circuit Breaker (2014)"
    url: "https://martinfowler.com/bliki/CircuitBreaker.html"
    supports: "definition of the Circuit Breaker pattern, open/closed/half-open states, and credit to Michael Nygard's book Release It! for popularizing it"
  - title: "Microsoft Learn: Circuit Breaker pattern"
    url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker"
    supports: "preventing cascading failures by stopping calls to an unresponsive remote service"
status: reviewed
updated: 2026-12-15
---

## Explanation
A circuit breaker monitors calls to a remote service. When too many calls fail or time out, the breaker "opens" and immediately rejects new calls (or runs a fallback) without even trying the network.
After a cooldown period, it moves to "half-open" and lets a small test request through: if it succeeds, normal traffic resumes ("closed"); if it fails, the breaker opens again.
Think of the electrical breaker box in your house: when a faulty toaster draws too much current, the switch flips off automatically so the wires in your walls do not catch fire.

## Why it exists
When a downstream API starts hanging, timeouts alone are not enough: thousands of incoming requests still wait 5 seconds each before failing, exhausting threads and memory across your entire system.
Continued traffic and retries can make it harder for the dependency to recover.
A circuit breaker cuts off the doomed calls immediately, protecting both the caller's resources and the sick downstream service.

## Where the name comes from
The pattern borrows its name and imagery from an electrical circuit breaker, which trips open to cut power during a fault.
Martin Fowler credits Michael Nygard's book *Release It!* with popularizing the Circuit Breaker pattern in software engineering.

## When prompting AI
Say "circuit breaker" and give concrete thresholds: the failure count or error rate that trips it open, the cooldown duration before probing (`half-open`), and the fallback or error to return while open.
Specify whether the breaker state lives per process (in memory) or shared across instances.
