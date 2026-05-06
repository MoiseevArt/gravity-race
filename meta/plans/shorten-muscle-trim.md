---
SECTION_ID: plans.shorten-muscle-trim
TYPE: plan
STATUS: completed
PRIORITY: high
---

# Shorten Muscle Car Yellow Trim Cylinders

GOAL: Shorten the yellow cylinder-shaped trim pieces (beveled trim) that run across the front and back bumpers of the Muscle car (Type 3, index 3) in `src/core/PlayerController.js` by 50%.

## Tasks

### 1. Analyze and Identify (Cody)
- [x] Confirm the `beveledTrim` pieces in `src/core/PlayerController.js` for `type === 3` that are oriented across the car (front and back bumpers).
- [x] Verify their current length (likely `2.0` from `geometries.beveledTrim`).

### 2. Modify Muscle (Type 3) (Cody)
- [x] Shorten the length of these two pieces by 50% (e.g., by setting `scale.y = 0.5` or using a new geometry).
- [x] Ensure they remain centered on the bumpers.

### 3. Verification (Cody)
- [x] Ensure the car looks visually polished and the trim is correctly sized.
- [x] Verify performance remains stable.

## Success Criteria
- The yellow cylinders on the front and back bumpers of the Muscle car are 50% shorter.
- Performance remains stable.
