---
SECTION_ID: plans.garage-pedestal-light
TYPE: plan
STATUS: completed
PRIORITY: high
---

# Garage Showroom: Lit Pedestal & Camera-Linked Lighting

GOAL: Add a light-colored circular pedestal under each car and a camera-mounted light to illuminate them better.

## Tasks

### 1. Lit Pedestal Platform (Cody)
- [x] In `src/core/CarSelectionManager.js`, update `setupCars` to create a circular pedestal under each car.
- [x] Use `CylinderGeometry(3, 3, 0.1, 32)` with a light material (e.g., `0xcccccc`).
- [x] Position it at `y = 0.05` (half height) so it sits on the floor.
- [x] Attach it to the `carMesh` so it shows/hides with the car.

### 2. Camera-Linked Lighting (Cody)
- [x] In `src/core/CarSelectionManager.js`, update `setupEnvironment` to add a `SpotLight` or `PointLight` to `this.group`.
- [x] Position it at `(0, 2, 5)` relative to the group (which is attached to the camera).
- [x] Adjust intensity (e.g., `4.0`) to make the cars pop.

## Success Criteria
- Each car in the showroom stands on a light-colored circular pedestal.
- Cars are better illuminated from the camera's direction.
