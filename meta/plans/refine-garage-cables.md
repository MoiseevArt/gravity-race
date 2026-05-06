---
SECTION_ID: plans.refine-garage-cables
TYPE: plan
STATUS: completed
PRIORITY: medium
---

# Refine Garage Cables: Curved and Fewer

GOAL: Replace straight cylinder cables with curved, wavy TubeGeometry cables and reduce their quantity for a more natural look.

## Tasks

### 1. Implement Curved Cables (Cody)
- [x] In `src/core/CarSelectionManager.js`, replace the cable loop in `setupEnvironment()`.
- [x] Use `CatmullRomCurve3` to create a wavy path for each cable (3-5 random points).
- [x] Use `TubeGeometry` to give the curve thickness (radius ~0.03).
- [x] Reduce the number of cables from 15 to 6-8.

### 2. Adjust Placement (Cody)
- [x] Ensure cables are placed on the floor (`y` near 0).
- [x] Randomize rotation and spread to make them look naturally coiled/curled.

### 3. Verification (Cody)
- [x] Verify the visual look in the garage.
- [x] Ensure performance remains stable.

## Success Criteria
- Cables are wavy/curved, not straight.
- There are fewer cables (6-8 instead of 15).
- Cables look more like realistic coiled wires on the floor.
