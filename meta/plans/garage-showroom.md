---
SECTION_ID: plans.garage-showroom
TYPE: plan
STATUS: completed
PRIORITY: high
---

# Garage Showroom Enhancement

GOAL: Transform the garage into a high-end, futuristic showroom with a floor, neon pillars, and top-down lighting.

## Tasks

### 1. Environment Setup (Cody)
- [x] Add a large, dark, slightly reflective floor plane to `CarSelectionManager.js`.
- [x] Create and place neon pillars (cyan, purple, pink) in the background (z = -15 to -25).
- [x] Add top-down `SpotLight` or `PointLight` objects at `y = 5` to illuminate the cars.

### 2. Scene Integration (Cody)
- [x] Update `Game.js` `setGarageMode` to hide/show the `worldGroup` (tunnel).
- [x] Adjust fog distance to ensure pillars are visible but fade into the distance.

## Success Criteria
- Showroom looks futuristic and high-end.
- Neon pillars provide a nice background glow.
- Floor adds depth and reflections.
- Cars are well-lit from above.
