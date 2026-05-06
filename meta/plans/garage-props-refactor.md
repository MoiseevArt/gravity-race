---
SECTION_ID: plans.garage-props-refactor
TYPE: plan
STATUS: completed
PRIORITY: medium
---

# Garage Props Refactor: Reduce Tech Crates and Add Variety

GOAL: Modify the garage environment in `src/core/CarSelectionManager.js` to keep only 2 tech crates and replace the other 6 with a mix of stacked tires, open tool crates, and toolboxes.

## Tasks

### 1. Refactor Tech Crates Loop (Cody)
- [x] In `src/core/CarSelectionManager.js`, locate the `Tech Crates` loop in `setupEnvironment()`.
- [x] Modify the loop to spawn only 2 tech crates (e.g., for `i < 2`).
- [x] For the remaining 6 iterations (`i >= 2`), implement logic to randomly spawn:
    - [x] Stacked Tires (using `TorusGeometry` and `MeshStandardMaterial`).
    - [x] Open Tool Crate (using `BoxGeometry` for base/lid and `CylinderGeometry` for tools).
    - [x] Toolbox (using `BoxGeometry` for body and drawers).
- [x] Ensure the positions (`x`, `z`) follow the same distribution as the original tech crates.
- [x] Adjust `y` positions based on the prop type (e.g., `0.15` for tires, `0.25` for open crates, `0.75` for toolboxes).

### 2. Verification (Cody)
- [x] Ensure all new objects are added to `this.group`.
- [x] Verify the visual variety and performance.

## Success Criteria
- Only 2 tech crates are present in the garage.
- The other 6 positions are filled with a mix of tires, open crates, and toolboxes.
- Performance remains stable.
