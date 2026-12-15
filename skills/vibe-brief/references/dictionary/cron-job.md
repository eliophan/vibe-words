---
term: "cron job"
slug: cron-job
aliases: ["cron", "scheduled job"]
fields: [deploy-ops, backend-database]
topics: [automation, scheduling]
level: beginner
short_definition: "A task configured to run automatically on a recurring time schedule using a system or cloud scheduler."
example_prompt: "Add a daily cron job at 03:00 UTC to archive expired sessions, make the handler idempotent, and emit structured logs for start, count, and errors."
vague_phrases:
  - "run a cleanup script automatically every night at midnight"
  - "background job that repeats every 5 minutes"
  - "scheduled task on the server"
ai_mistake: "An AI writes a non-idempotent cron script without overlap locks or logs, causing duplicate charges or silent failures when a run retries or runs slow."
related: [idempotent, logs, observability]
sources:
  - title: "Wikipedia: cron"
    url: "https://en.wikipedia.org/wiki/Cron"
    supports: "Time-based job scheduler used to automate repetitive tasks on a schedule; a scheduled task is called a cron job."
updated: 2026-12-16
---

## Explanation
A cron job is a command or endpoint scheduled to run automatically at recurring times—such as every five minutes or at 02:00 every Sunday—using a five-field schedule expression (like `0 2 * * *`). Think of an automatic coffee maker timer set to brew every morning at 7 a.m. without anyone pressing the button. Cloud hosts, CI workflows (GitHub Actions), and Unix servers all use cron syntax for recurring maintenance, digests, and cleanups.

## Why it exists
Cleanup scripts, billing reconciliations, and backups fail whenever humans have to remember to run them by hand. A built-in time scheduler triggers repetitive work reliably on a declared cadence.

## Where the name comes from
In Unix, the `cron` daemon gets its name from *chronos*, the Greek word for time, and tasks scheduled through it became known as cron jobs.

## When prompting AI
State the exact timezone (usually UTC) and schedule, require the job to be idempotent if retried or triggered twice, and ask for overlap protection and structured logs so silent failures are caught.
