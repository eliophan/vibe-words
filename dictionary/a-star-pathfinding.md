---
term: "A* pathfinding"
slug: a-star-pathfinding
aliases: ["A*", "A-star", "heuristic pathfinding"]
fields: [game-design]
topics: [game-ai, pathfinding, algorithms]
level: beginner
short_definition: "A graph-search algorithm finding the shortest weighted path by prioritizing nodes with the lowest sum of traveled cost plus estimated remaining distance."
example_prompt: "Implement A* pathfinding on the 2D tile grid using a binary min-heap open set, octile distance heuristic, and terrain movement costs (mud = 2.5, road = 1.0) with string-pulling smoothing."
vague_phrases:
  - "find the shortest route for an NPC around walls and expensive mud tiles"
  - "breadth-first search is too slow on a large map because it explores every direction equally"
  - "standard shortest-path algorithm for tile grids and navmeshes"
ai_mistake: "An AI uses an unsorted array scan instead of a priority queue (min-heap) for the A* open set, or uses an inadmissible heuristic that overestimates distance and returns suboptimal zig-zag paths."
related: [navmesh, steering-behaviors, spatial-hashing]
sources:
  - title: "Wikipedia — A* search algorithm"
    url: "https://en.wikipedia.org/wiki/A*_search_algorithm"
    supports: "A* finds the shortest path to a goal by prioritizing nodes with the lowest f(n) = g(n) + h(n), combining exact path cost with a heuristic estimate."
updated: 2026-12-16
---

## Explanation
A* (pronounced "A-star") searches a grid or navmesh graph by scoring each candidate step with `f = g + h`: the exact cost already spent to reach it (`g`) plus a quick straight-line guess of how far remains to the goal (`h`). Because it always expands the most promising node first, it heads straight toward the target while still guaranteeing the optimal route around walls and high-cost terrain like swamps. Think of driving with a compass and a road map: you always check streets heading toward your destination first instead of exploring every dead end in the opposite direction.

## Why it exists
Blind searches like Dijkstra or BFS fan out evenly in all directions, wasting CPU checking thousands of tiles behind the start point. Adding a lightweight distance heuristic cuts search work dramatically while preserving exact shortest paths.

## Where the name comes from
Named by Peter Hart, Nils Nilsson, and Bertram Raphael at Stanford Research Institute in 1968 as the optimal successor to their earlier "Algorithm A."

## When prompting AI
Ask for a binary min-heap priority queue for the open set, match the heuristic to movement rules (Manhattan for 4-way grids, octile/Euclidean for 8-way or navmeshes), and cap pathfinding requests per frame (time-slicing) when many units repath at once.
