---
SECTION_ID: plans.garage-spotlights
TYPE: plan
STATUS: completed
PRIORITY: medium
---

# Garage Spotlights: Fixed 3D Spotlights for Showroom

GOAL: Add fixed 3D spotlights on the floor for the Center, Left, and Right carousel positions. They should NOT rotate or scale with the cars.

## Tasks

### 1. Update CarSelectionManager.js (Cody)
- [x] Remove spotlight creation and `lookAt` logic from `setupCars()`.
- [x] Create `setupFixedSpotlights()` method.
- [x] Call `setupFixedSpotlights()` in the constructor.
- [x] In `setupFixedSpotlights()`, create 3 pairs of spotlights (Center, Left, Right) using `createSpotlightModel(0xffffff)`.
- [x] Add spotlights to `this.group` (the floor group).
- [x] Set positions and targets:
  - Center Pair: `x = +/- 2.5, z = -4.0`, target `(0, 0.5, 0)`
  - Left Pair: `x = -7 +/- 1.5, z = -8.0`, target `(-7, 0.5, -4)`
  - Right Pair: `x = 7 +/- 1.5, z = -8.0`, target `(7, 0.5, -4)`

## Success Criteria
- Spotlights are fixed to the floor and do not move/rotate with the cars.
- Three pairs of spotlights illuminate the three visible carousel positions.
- Spotlights use a neutral white color.
- Carousel transitions look professional with static lighting.
