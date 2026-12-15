---
term: "blue-green deployment"
slug: blue-green-deployment
fields: [deploy-ops, backend-database, frontend-ui]
topics: [rollouts, deployments]
level: intermediate
short_definition: "A release method that prepares a new version in a second production environment and switches traffic to it when ready."
example_prompt: "Prepare a blue-green deployment of API 2.4.1, verify /healthz on green, and show how traffic can switch back to blue."
vague_phrases:
  - "set up the next version beside the current one"
  - "have two copies and switch which serves traffic"
ai_mistake: "The AI overwrites the running deployment and removes the route back to the earlier environment."
related: [deploy-software, rollback-deploy, health-check-service]
sources:
  - title: "Martin Fowler on blue-green deployment"
    url: "https://martinfowler.com/bliki/BlueGreenDeployment.html"
    supports: "Two near-identical environments, traffic switching, the color labels, and uncertain naming credit."
status: reviewed
updated: 2026-12-15
---

## Explanation
One environment serves production traffic while the other gets the new version. After checks pass on the second environment, routing switches over. It is like opening a prepared second checkout desk and moving the queue to it while the first desk stays ready.

## Why it exists
Replacing software in place can mix startup, validation, and service interruption in the same step. A second environment lets a team prepare and test before moving traffic. The first environment can take traffic again if it remains compatible with shared data.

## Where the name comes from
Blue and green are labels for the two environments. Fowler uses the colors to distinguish the live side from the side being prepared and then swaps their roles. He credits Daniel Terhorst-North and Jez Humble with coming up with the name but is unsure how they shared the credit.

## When prompting AI
Identify both environments, the traffic switch, and the checks to run before switching. Include database compatibility and the conditions for sending traffic back.
