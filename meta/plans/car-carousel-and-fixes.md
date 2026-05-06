---
SECTION_ID: plans.car-carousel-and-fixes
TYPE: plan
STATUS: completed
PRIORITY: high
---

# Car Carousel and Visual Fixes

GOAL: Move SUV roof lights to the front, remove the colorful 3D props from the garage, and implement a carousel for car selection where left/right neighbors are visible beside the pedestal and can be clicked.

## Tasks

### 1. Fix SUV Roof Lights (Cody)
- [x] In `src/core/PlayerController.js`, locate the `Roof Fog Lights` for Type 2 (SUV).
- [x] Change their `z` position so they are at the front of the roof (e.g., negative `z` value like `-0.4` or `-0.5`) rather than the back.

### 2. Clean Garage Props (Cody)
- [x] In `src/core/CarSelectionManager.js`, remove the code that adds the random colored 3D props (cones, barrels, cylinders) that were recently added to the garage floor.

### 3. Setup Static Pedestal (Cody)
- [x] In `src/core/CarSelectionManager.js`, remove the pedestal creation from `setupCars` (which attaches it to each car).
- [x] Add a single, static pedestal in `setupEnvironment` at `(0, 0.04, 0)` so the cars move *onto* it.

### 4. Implement Carousel Logic (Cody)
- [x] In `src/core/CarSelectionManager.js`, add `targetPositions` and `targetScales` arrays.
- [x] Create a method `updateCarouselTargets()` that calculates positions:
  - Selected car: `(0, 0.09, 0)`, scale `1.0`
  - Right car: `(7, 0.09, -4)`, scale `0.6`
  - Left car: `(-7, 0.09, -4)`, scale `0.6`
  - Back/Hidden car: `(0, 0.09, -8)`, scale `0.0`
- [x] Modify the `update()` loop to smoothly `lerp` all cars' positions and scales to their targets.
- [x] Keep all cars visible (or hide only the back one) so the transition is a smooth slide/scale.

### 5. Clickable Carousel (Cody)
- [x] In `setupInput()`, add Raycaster logic in the `pointerdown` (or `pointerup`) handler.
- [x] If the user clicks on a car mesh that is NOT the currently selected one, call `selectCar(clickedCarIndex)` to make the carousel rotate to it.

## Success Criteria
- SUV lights are at the front of the roof.
- Garage is free of the random neon cones/barrels.
- Cars slide/scale left and right in a 3D carousel.
- Left and right cars sit beside the pedestal and are clickable.