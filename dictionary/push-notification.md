---
term: "push notification"
slug: push-notification
fields: ["frontend-ui", "backend-database"]
topics: ["mobile", "notifications"]
level: intermediate
short_definition: "A message sent from a remote service through a platform delivery service to a device, where it may appear as an alert."
example_prompt: "Send a push notification for a dispatched order. On tap, open the matching order screen with the app closed or running. Verify users who decline alerts still see shipment status in the app."
vague_phrases:
  - "tell the user when their order ships"
  - "show a phone alert when the app is closed"
  - "send them a reminder"
ai_mistake: "An AI adds an in-app banner driven by polling, so users see no alert after leaving the app."
related: ["runtime-permission", "deep-link"]
sources:
  - title: "Apple documentation on remote notification servers"
    url: "https://developer.apple.com/tutorials/data/documentation/usernotifications/setting-up-a-remote-notification-server.json"
    supports: "How a provider server sends remote notifications to devices through Apple Push Notification service."
status: reviewed
updated: 2026-12-15
---

## Explanation
A server can send a message to a phone through a service such as Apple Push Notification service. Depending on the message and device settings, it can produce an alert or be handled in the background. It is like a doorbell someone outside can ring without you going to the door to check.

## Why it exists
The event happens on a server, possibly while the app is inactive. A platform service can deliver the message without the app keeping its own connection open to check for changes.

## Where the name comes from
Push describes delivery initiated by the sender, and notification is the message delivered to the device. The source does not document the history of the phrase.

## When prompting AI
Name the server event, alert content, and destination on tap. Ask for a delivery check on the target platform and a case where the user declines alerts.
