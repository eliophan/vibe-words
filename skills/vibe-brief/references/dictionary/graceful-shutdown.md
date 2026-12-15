---
term: graceful shutdown
slug: graceful-shutdown
aliases: [clean shutdown]
fields: [backend-database, deploy-ops, vibe-coding]
topics: [reliability, deployment]
level: intermediate
short_definition: "Stopping a server in an orderly sequence: stop taking new requests, finish in-flight work, close connections, and then exit."
example_prompt: "Add graceful shutdown to src/server.ts: listen for SIGTERM and SIGINT, stop accepting new HTTP connections, wait up to 25 seconds for active requests to finish, close the PostgreSQL pool, then exit 0."
vague_phrases:
  - finish current requests before restarting the server
  - don't cut off users during a deploy
  - close database connections cleanly when stopping the app
ai_mistake: When generating an HTTP server or queue worker, an AI rarely handles SIGTERM, so every deploy abruptly kills in-flight requests and leaves half-processed jobs or leaked database connections.
related: [graceful-degradation, timeout, transaction]
english_example: "Adding graceful shutdown eliminated the spike of 502 errors we used to see during every Kubernetes rolling deploy."
sources:
  - title: "Kubernetes Documentation: Pod Lifecycle (Pod termination)"
    url: "https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#pod-termination"
    supports: "sending SIGTERM and waiting a grace period before SIGKILL so workloads finish in-flight work cleanly"
  - title: "Node.js Documentation: Process signal events"
    url: "https://nodejs.org/api/process.html#signal-events"
    supports: "handling SIGTERM and SIGINT in Node.js to perform cleanup before exiting"
  - title: "Wikipedia: Graceful exit"
    url: "https://en.wikipedia.org/wiki/Graceful_exit"
    supports: "Controlled termination after a serious error."
status: reviewed
updated: 2026-12-15
---

## Explanation
Graceful shutdown means shutting down a running server or worker politely instead of pulling the plug.
When the operating system or orchestrator sends a stop signal (`SIGTERM`), the app stops accepting new traffic, lets requests already in progress finish, flushes logs, closes database pools, and exits cleanly.
Think of a shopkeeper locking the front door at closing time so no new customers enter, while calmly checking out everyone still standing inside before turning off the lights.

## Why it exists
In cloud environments, servers stop constantly—during deploys, autoscaling down, or machine maintenance.
If a process dies instantly mid-request, users get broken `502` errors, background jobs stop halfway through, and databases wait for dead connections to time out.
Graceful shutdown gives active work a chance to finish before a deploy or restart interrupts it.

## Where the name comes from
"Graceful" means smooth and orderly, and "shutdown" means stopping a machine or process.
The phrase contrasts an orderly stop (`SIGTERM` + cleanup) with a sudden crash or forced kill (`SIGKILL`). Its exact first coiner is not documented in the sources above.

## Example
When the HTTP server receives SIGTERM or SIGINT, start shutdown once and begin a 25-second deadline. Stop accepting new connections and let active requests finish. Close the database pool and flush logs, then let the process exit with code 0. Log cleanup failures and exit with code 1 if cleanup fails or the deadline expires.

## When prompting AI
Ask for "graceful shutdown on `SIGTERM` and `SIGINT`" whenever creating an HTTP server or queue worker, and specify a hard exit timeout (for example, 25 seconds—shorter than Kubernetes's 30-second grace period) so a stuck request cannot hang a deploy forever.
