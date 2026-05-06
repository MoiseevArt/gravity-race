---
SECTION_ID: plans.refine-car-details
TYPE: plan
STATUS: completed
PRIORITY: high
---

# Refine Car Details: Remove Cylinders and Shorten Trim Lines

GOAL: Remove unwanted cylinder-shaped bumper pieces from Car #2 (Cyber/Type 1) and shorten the yellow bumper trim lines by 50% on Car #4 (Muscle/Type 3) in `src/core/PlayerController.js`.

## Tasks

### 1. Analyze and Identify (Cody)
- [x] Confirm car indices in `src/core/PlayerController.js` and `src/core/CarSelectionManager.js`.
- [x] Identify the "cylinder-shaped bumper pieces" on Car #2 (Cyber, index 1).
- [x] Identify the "yellow bumper trim lines" on Car #4 (Muscle, index 3).

### 2. Modify Cyber (Type 1) (Cody)
- [x] Remove `frontEdge` and `rearEdge` (the `CylinderGeometry` pieces on the bumpers).
- [x] Remove `bumperBevelL` and `bumperBevelR` if they are also considered "unwanted cylinder-shaped pieces" (they use `beveledTrimLarge`).

### 3. Modify Muscle (Type 3) (Cody)
- [x] Shorten `detail5` and `detail6` (the yellow lines) by 50% (from `0.5` to `0.25` length).
- [x] Adjust their `z` position if needed to keep them centered or aligned.

### 4. Verification (Cody)
- [x] Ensure all cars look visually polished and consistent.
- [x] Verify performance remains stable.

## Success Criteria
- Cyber (index 1) has no cylinders on bumpers.
- Muscle (index 3) has shorter yellow trim lines.
- Performance remains stable.
