---
SECTION_ID: plans.garage-and-suv-fixes
TYPE: plan
STATUS: completed
PRIORITY: high
---

# Garage and SUV Visual Fixes

GOAL: Adjust SUV roof lights to not be recessed, remove black square artifacts from the garage floor, and add more colored 3D props.

## Tasks

### 1. Fix SUV Roof Lights (Cody)
- [x] In `src/core/PlayerController.js`, locate the SUV (Type 2) roof fog lights.
- [x] Adjust their `y` position (height) and `z` position so they sit clearly on top of the roof/rack and are not recessed into the geometry. 

### 2. Clean Garage Floor (Cody)
- [x] In `src/core/CarSelectionManager.js`, locate the `plateGeo` metallic plates under "Floor Decorative Inserts".
- [x] Remove the metallic plates completely to eliminate the "black square" artifacts, keeping only the neon strips.

### 3. Add Colored 3D Props (Cody)
- [x] In `src/core/CarSelectionManager.js`, add a new loop to spawn additional colored 3D props (e.g., cones, cylinders, or small barrels).
- [x] Place them scattered around the floor with various bright colors.

## Success Criteria
- SUV roof lights are visible and sit cleanly on the roof.
- The garage floor no longer has dark square artifacts around the neon strips.
- More colorful 3D objects populate the garage floor.