---
term: "environment"
slug: environment-deploy
sense: "software delivery"
aliases: ["deployment environment"]
fields: [deploy-ops, backend-database, frontend-ui, testing-debugging]
topics: [deployments, environments]
level: beginner
short_definition: "The resources and settings where an instance of software runs, such as local development, staging, or production."
example_prompt: "Set up a staging environment for cart-api with a test database and sandbox payments, then verify a checkout."
vague_phrases:
  - "give QA its own place to run the app"
  - "run the same app with test resources"
ai_mistake: "The AI changes one environment variable but still points the test app at the production database."
related: [staging-deploy, infrastructure-as-code]
sources:
  - title: "Wikipedia on deployment environments"
    url: "https://en.wikipedia.org/wiki/Deployment_environment"
    supports: "Local, test, staging, and production contexts for running software."
status: reviewed
updated: 2026-12-15
---

## Explanation
An environment is the setup around a running copy of an app. It is like the venue for a performance, where the same script can use a different stage, lighting, and crew. A software environment can include servers, data stores, routes, credentials, and settings.

## Why it exists
An app behaves differently when its dependencies or data change. Without clear separation, trials or development changes can affect real users or real data. Defined environments give each kind of work its own resources and configuration.

## Where the name comes from
Environment means surroundings or conditions. In deployment, it refers to the specific surroundings the software runs in. The cited documentation does not give a naming history for this usage.

## When prompting AI
Name the environment, the intended users, and which resources the app should connect to. Give the AI a way to verify where requests and writes go.
