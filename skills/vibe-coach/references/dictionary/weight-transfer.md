---
term: "weight transfer"
slug: "weight-transfer"
sense: "vehicle dynamics"
aliases: ["load transfer"]
fields: ["game-design"]
topics: ["driving", "physics"]
level: "intermediate"
short_definition: "A shift in how much load each tire carries when a vehicle brakes, accelerates, or turns."
example_prompt: "Model weight transfer in ChassisModel.cs. At 0.8 g of braking, assert increased front axle load and conserved total vertical load on a flat road."
vague_phrases: ["make the front tires load up under braking", "shift tire load in turns"]
ai_mistake: "An AI may lower the front suspension visually without changing the tire loads passed to the grip model."
related: ["drift-forgiveness", "momentum-preservation"]
sources:
  - title: "Wikipedia, Weight transfer"
    url: "https://en.wikipedia.org/wiki/Weight_transfer"
    supports: "Explains that acceleration changes the load on each wheel, that the car industry calls this weight transfer, and that load transfer is the more exact name"
status: reviewed
updated: 2026-12-15
---

## Explanation
Under braking, a car's front tires carry more load and its rear tires carry less. Think of the extra pressure on the front wheels of a shopping cart when you stop it suddenly.

## Why it exists
Forces act through the vehicle's mass and its contact with the road. If the simulation assigns constant loads to the tires, it misses how braking and turning change which tires can contribute grip.

## Where the name comes from
In the car industry, weight transfer usually means the change in load each wheel carries when the vehicle brakes, accelerates, or turns. Wikipedia notes that load transfer is the more exact name, because the shift happens even when the vehicle's center of mass does not move. The history of the phrase is undocumented in the source.

## When prompting AI
Give the AI the mass, center-of-gravity height, wheelbase, track width, and acceleration inputs. Ask it to check total load as well as distribution.
