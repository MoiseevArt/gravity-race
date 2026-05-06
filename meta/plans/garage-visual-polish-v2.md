---
SECTION_ID: plans.garage-visual-polish-v2
TYPE: plan
STATUS: completed
PRIORITY: high
---

# Garage Visual Polish: Floor & Lighting Fixes

GOAL: Fix the garage floor visibility (it's too dark), remove the under-car glint, and add top-down lighting to illuminate the cars.

## Tasks

### 1. Floor Visibility (Cody)
- [x] Update `CarSelectionManager.js` `createGridTexture` to use a lighter background color (e.g., `#444444` instead of `#222222`).
- [x] Adjust `floorMat` in `setupEnvironment` to have a lighter base color and lower metalness/roughness for better visibility.
- [x] Ensure the floor is clearly visible in the showroom.

### 2. Under-Car Glint Removal (Cody)
- [x] Investigate `PlayerController.js` and `CarSelectionManager.js` for any remaining light sources or sprites that cause the "glint" under the car.
- [x] Specifically check the `spotLight` added to each car in `setupCars` and ensure it doesn't create a hotspot on the floor.
- [x] Remove or adjust any `PointLight` or `Sprite` that might be causing the issue.

### 3. Top-Down Lighting (Cody)
- [x] Add a strong `DirectionalLight` or `SpotLight` to the `CarSelectionManager.group` (which is attached to the camera) to ensure it follows the cars.
- [x] Position it at `y = 10` relative to the group, pointing down.
- [x] Adjust intensity to make the cars pop and be clearly visible.

## Success Criteria
- The garage floor is clearly visible and has a professional design.
- The under-car glint is completely gone.
- The cars are well-lit from above and look "premium".
- Performance remains stable.
