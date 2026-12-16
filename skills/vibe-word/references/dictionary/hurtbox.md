---
term: "hurtbox"
slug: hurtbox
aliases: ["hurtboxes", "damage receiver volume"]
fields: [game-design]
topics: [combat, physics, game-feel]
level: beginner
short_definition: "The vulnerable collision volume on a character or enemy that registers incoming damage when overlapped by an attacker's active hitbox."
example_prompt: "Separate each character's physics collider, offensive weapon hitbox, and vulnerable hurtbox—making the player's hurtbox 15% smaller than their visual sprite so dodging feels fair and generous."
vague_phrases:
  - "the player feels cheated because bullets graze their empty cape or hair and still kill them"
  - "separate the area that deals damage from the vulnerable body area that receives damage"
  - "make dodging feel generous by shrinking the player's vulnerable body volume"
ai_mistake: "An AI uses one single bounding box for wall collision, weapon attacks, and taking damage, making dodging feel punishing and melee swings feel frustratingly short."
related: [hitbox, frame-data, hitstop]
sources:
  - title: "Wikipedia — Hitbox (Hurtbox)"
    url: "https://en.wikipedia.org/wiki/Hitbox"
    supports: "A hurtbox is a dedicated collision volume that detects incoming damage, distinct from an offensive hitbox that deals damage."
updated: 2026-12-16
---

## Explanation
A hurtbox is the invisible vulnerable volume attached to a character's body (or specific body parts like head vs torso) that checks for overlap against an attacker's offensive **hitbox**. Separating the two lets designers make player hurtboxes slightly forgiving (smaller than the visual cape or silhouette) while making enemy hurtboxes slightly generous so attacks feel crisp and fair. Think of fencing: the foil tip is the hitbox, and the padded metallic vest that scores points when touched is the hurtbox.

## Why it exists
Using a single physics collider for walking into walls, swinging a sword, and taking damage makes combat feel unfair—players get clipped by attacks that visually missed their body, or miss enemies by a hair.

## Where the name comes from
Contrasts cleanly with *hitbox*: the hitbox *hits* (deals damage), and the hurtbox gets *hurt* (receives damage).

## When prompting AI
Explicitly separate physics pushboxes (wall/floor collision), offensive hitboxes (active only during attack frames), and vulnerable hurtboxes (slightly smaller on the player, toggled off during invincibility frames / i-frames on dodge rolls).
