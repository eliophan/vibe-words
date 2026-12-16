---
term: "inverse kinematics"
slug: inverse-kinematics
aliases: ["IK", "foot IK", "full-body IK", "foot placement"]
fields: [game-design]
topics: [animation, characters, 3d-graphics]
level: intermediate
short_definition: "Solving joint angles backward from a target end position—such as placing a foot firmly on uneven stairs or making a hand grab a doorknob."
example_prompt: "Add foot inverse kinematics (IK) using downward raycasts from each ankle with pelvis height adjustment so the character's feet plant cleanly on stairs and slopes without floating or clipping."
vague_phrases:
  - "the character's back foot floats in mid-air when standing on stairs or a hill"
  - "make the character's hand reach accurately to grab any door handle or ledge"
  - "bend the knee and hip automatically so the foot touches the ground"
ai_mistake: "An AI raycasts foot targets without lowering the pelvis height, leaving the downhill leg stretched straight and still hovering above the slope."
related: [skeletal-animation, animation-blending, active-ragdolls]
sources:
  - title: "Wikipedia — Inverse kinematics"
    url: "https://en.wikipedia.org/wiki/Inverse_kinematics"
    supports: "Inverse kinematics (IK) mathematically computes the joint angles of a kinematic chain required to place an end effector (like a hand or foot) at a target position."
updated: 2026-12-16
---

## Explanation
Inverse kinematics (IK) works backward from where a hand or foot needs to end up and calculates the exact shoulder/elbow or hip/knee rotations to reach that spot. Foot IK raycasts onto stairs and hills so boots plant firmly on uneven ground; hand IK aligns fingers to weapons, steering wheels, or ledges at runtime. Think of reaching for a coffee mug on a desk: your brain picks the mug's position and lets your shoulder and elbow bend automatically to get your hand there.

## Why it exists
Pre-authored walk cycles assume flat, horizontal ground and fixed object positions. Without IK, characters clip through slopes, float above stairs, and miss interactive props whenever terrain height changes.

## Where the name comes from
Inverse contrasts with forward kinematics (where you set joint angles first to find where the hand ends up); IK goes in the opposite direction—from target position back to joint angles.

## When prompting AI
Specify which solver you need (two-bone IK for limbs or full-body IK for complex poses), include pole vectors so knees and elbows never bend backward, and remember to adjust pelvis height downward when one foot lands lower on a slope.
