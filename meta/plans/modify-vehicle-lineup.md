---
SECTION_ID: plans.modify-vehicle-lineup
TYPE: plan
STATUS: completed
PRIORITY: high
---

# Modify Vehicle Lineup and Models

GOAL: Remove car types 5 and 6 (indices 4 and 5), and refine the remaining models (Cyber, SUV, Muscle) with specific geometric adjustments for better visuals and consistency.

## Tasks

### 1. Analyze and Identify (Cody)
- [x] Confirm car indices in `src/core/PlayerController.js` and `src/core/CarSelectionManager.js`.
- [x] Identify the "stick/pole" on car 4 (Muscle) and the "rectangular body pieces" to be rounded.

### 2. Remove Car Models (Cody)
- [x] Remove car types 4 (Hypercar) and 5 (Classic GT) from `src/core/PlayerController.js`.
- [x] Update `src/core/CarSelectionManager.js` to handle only 4 cars (Sport, Cyber, SUV, Muscle).
- [x] Ensure carousel and rotation logic work correctly with 4 cars.

### 3. Modify Cyber (Type 1) (Cody)
- [x] Bevel/round bottom bumper corners.
- [x] Round bumper edges.

### 4. Modify SUV (Type 2) (Cody)
- [x] Move chrome/silver rims outward so they are visible (currently hidden inside the cylinder wheels).
- [x] Adjust design to be more "jeep-like" (rugged, maybe higher suspension, different grille).

### 5. Modify Muscle (Type 3) (Cody)
- [x] Remove the roof bar/pole (if any) or the spoiler/blower if that's what the user meant.
- [x] Round the corners of its rectangular body pieces.

### 6. Verification (Cody)
- [x] Ensure all cars look visually polished and consistent.
- [x] Verify performance remains stable.

## Success Criteria
- Only 4 cars are available in the garage.
- Cyber (Type 1) has rounded bumper corners/edges.
- SUV (Type 2) has visible rims and a more jeep-like design.
- Muscle (Type 3) has no roof bar and rounded body corners.
- Performance remains stable.
