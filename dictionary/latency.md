---
term: "latency"
slug: latency
fields: ["backend-database", "frontend-ui", "deploy-ops", "game-design"]
topics: ["performance", "measurement"]
level: beginner
short_definition: "Elapsed time from a chosen start event to the matching response or result."
example_prompt: "Measure end-to-end latency for GET /search from request send to full body receipt at 50 requests per second. Report median and p95 in milliseconds."
vague_phrases:
  - "measure how long one request takes"
  - "how long does the user wait for a response"
  - "it's slow"
ai_mistake: "An AI may time only the database call and leave out network delay and time spent waiting in a queue."
related: ["p95-p99-latency", "bottleneck"]
confused_with:
  - slug: throughput
    difference: "Latency is the time for one result, while throughput is the number of results per unit of time."
sources:
  - title: "Wikipedia, Latency (engineering)"
    url: "https://en.wikipedia.org/wiki/Latency_(engineering)"
    supports: "Defines latency as the delay between a cause and its effect, gives measurement-boundary examples, and traces the word from 'latent' and its shift toward 'late'."
  - title: "Google SRE Book, Monitoring Distributed Systems"
    url: "https://sre.google/sre-book/monitoring-distributed-systems/"
    supports: "Explains why percentiles expose slow responses and describes the 99th percentile in monitoring."
status: reviewed
updated: 2026-12-15
---

## Explanation
Latency is the wait for one result. In a coffee shop you can measure from placing your order to picking up the drink. For a web request, you choose equivalent start and finish points.

## Why it exists
A fast step can be surrounded by slower steps, and work may wait in queues before any processing starts. Measuring the interval a caller actually waits helps reveal delays that internal timers miss.

## Where the name comes from
Latency originally comes from 'latent', from Latin for 'hidden'. Wikipedia notes that the engineering sense of 'delay' appears to come from its similarity to the English word 'late'. In engineering it names the delay between a cause and its effect, such as sending a request and receiving a response.

## When prompting AI
Name your start and finish events, measurement location, and workload. If different requests take different times, ask for percentiles over a stated time window.
