---
term: "rollback"
slug: rollback-deploy
sense: "software delivery"
fields: [deploy-ops, backend-database, frontend-ui, vibe-coding]
topics: [deployments, recovery]
level: intermediate
short_definition: "Restoring a previously running version or configuration after a deployment causes trouble."
example_prompt: "Trigger a rollback of the API deployment to image 2.4.0 if checkout errors exceed 2% for five minutes, then verify that checkout recovers."
vague_phrases:
  - "go back to the working release"
  - "undo the live update"
ai_mistake: "The AI reverts the source commit but leaves the faulty image active in production."
related: [deploy-software, blue-green-deployment, hotfix]
sources:
  - title: "Kubernetes on Deployments"
    url: "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    supports: "Returning to an earlier deployment revision and the limits of pod template restoration."
status: reviewed
updated: 2026-12-15
---

## Explanation
A rollback restores a known earlier deployment. It is like replacing a new train timetable with the previous one when the new schedule breaks connections. A rollback can restore the old software while data written by the new version remains.

## Why it exists
Production has traffic, data, and dependencies that tests cannot fully reproduce. When a new version fails there, diagnosing and repairing it can take longer than users can wait. An earlier working version gives the team a faster recovery option when it can still use the current data.

## Where the name comes from
The words roll back suggest movement backward. In a deployment, that means returning to an earlier revision. The cited documentation does not give a naming history for this usage.

## When prompting AI
Specify the target, earlier version, trigger, and recovery check. Tell the AI to verify compatibility with any schema or data changes before switching.
