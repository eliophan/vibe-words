---
term: "load testing"
slug: load-testing
fields: ["testing-debugging", "deploy-ops", "backend-database", "frontend-ui"]
topics: ["performance", "traffic", "measurement"]
level: intermediate
short_definition: "Running a system under a defined volume and pattern of work to measure its behavior."
example_prompt: "Run load testing against staging GET /catalog with 100 requests per second for 15 minutes. Require p95 under 250 ms and fewer than 1 percent errors."
vague_phrases:
  - "try it with realistic traffic"
  - "see how the service behaves with many users at once"
ai_mistake: "An AI may hammer a single cached URL, leaving the database and the other routes untested."
related: ["throughput", "p95-p99-latency", "bottleneck"]
sources:
  - title: "Grafana k6 documentation, Types of load testing"
    url: "https://grafana.com/docs/k6/latest/testing-guides/test-types/"
    supports: "Explains the workloads a load test applies, including an average-load test for expected traffic."
status: reviewed
updated: 2026-12-15
---

## Explanation
A load test is like a rehearsal for a busy hour at a restaurant. Give the system a planned mix of activity and watch how it handles the demand. You might simulate searches, cart updates, and checkouts at their usual rates.

## Why it exists
Several operations can compete for the same connections, workers, or memory. A request that works on its own may start queueing or failing when enough other requests arrive at the same time.

## Where the name comes from
Load means the work placed on the system. Testing means applying a known workload to observe its effects. Grafana describes expected traffic as one type of load test. The naming history is not documented in the source.

## When prompting AI
Name the test environment, traffic mix, ramp, duration, and pass conditions. Include both response time and error rate so failed requests cannot make the run look fast.
