---
term: "health check"
slug: health-check-service
sense: "software operations"
fields: [deploy-ops, backend-database, testing-debugging]
topics: [reliability, deployments]
level: beginner
short_definition: "A probe that tests whether a service meets a condition such as being alive or ready for traffic."
example_prompt: "Add a readiness health check at GET /readyz that returns 503 until the API can accept traffic."
vague_phrases:
  - "tell the load balancer when the app is ready"
  - "give the service an alive endpoint"
ai_mistake: "The AI returns 200 as soon as the process starts, sending users to an instance that is still loading its configuration."
related: [deploy-software, observability]
sources:
  - title: "Kubernetes on liveness, readiness and startup probes"
    url: "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/"
    supports: "Different service checks and what the platform does when they fail."
status: reviewed
updated: 2026-12-15
---

## Explanation
A health check asks a running service a small question about its condition. It is like checking whether a shop is ready for customers before unlocking the door. An operator can use different probes to decide whether to send traffic or restart a process.

## Why it exists
A process can exist while startup is incomplete or while it cannot serve requests. A platform that only sees a running process has too little information to choose what to do. Probes give it signals tied to specific operational decisions.

## Where the name comes from
Health here means the operating condition of a service. A check is a test of a particular part of that condition, such as readiness to receive traffic. The cited documentation does not give a naming history for this usage.

## When prompting AI
Say which decision the check drives, what it must verify, and how quickly it must respond. Name the expected response for pass and failure.
