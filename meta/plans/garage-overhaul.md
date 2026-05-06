---
SECTION_ID: plans.garage-overhaul
TYPE: plan
STATUS: completed
PRIORITY: high
---

# Garage Overhaul: Carousel & Improved Models

GOAL: Transform the garage into a full-screen carousel with high-quality car models and a fog-background effect.

## Tasks

### 1. Model Improvements (Cody)
- [x] Update `PlayerController.js` `initResources` with more complex geometries.
- [x] Add detailed rims (spokes, tires) to `createCarMesh`.
- [x] Add body details (mirrors, vents, layered panels) to Sport, Cyber, and SUV models.
- [x] Add emissive "trim" lines to car bodies.

### 2. Carousel Implementation (Cody)
- [x] Refactor `CarSelectionManager.js` to center cars at `(0, 0, 0)`.
- [x] Implement `nextCar()` and `prevCar()` methods.
- [x] Add smooth transition logic between cars.
- [x] Ensure rotation only affects the currently visible car.

### 3. UI & Interaction (Jace)
- [x] Add Left/Right arrow buttons to `#garage-screen` in `index.html`.
- [x] Style arrows to be neon/glassy.
- [x] Update `UIManager.js` to handle arrow clicks and swipe gestures.

### 4. Fog & Scene Setup (Archy)
- [x] Modify `Game.js` to use `THREE.Fog` (linear) during garage mode.
- [x] Set fog `near` property to be just behind the car (e.g., 5 units) and `far` to 20.
- [x] Adjust lighting to highlight the new model details.

## Success Criteria
- Cars look "premium" with detailed wheels and shapes.
- Navigation is intuitive via arrows or swiping.
- Background is foggy, but the car is perfectly clear.
