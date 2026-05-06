---
SECTION_ID: plans.refine-garage-placement
TYPE: plan
STATUS: completed
PRIORITY: medium
---

# Refine Garage Environment Placement

GOAL: Refine the garage environment in `src/core/CarSelectionManager.js` to be more concise: prevent adjacent identical open toolboxes, reduce overlapping open crates on the left side, and ensure neighboring props are different and spaced.

## Tasks

### 1. Refine Prop Spawn Logic (Cody)
- [x] In `src/core/CarSelectionManager.js`, locate the `Open Toolboxes behind side pedestals` loop in `setupEnvironment()`.
- [x] Reduce the number of open crates on the left side if they overlap.
- [x] Implement a "diversity check" or a sequence of different prop types (e.g., alternating between open crate, toolbox, and tire stack) to avoid identical neighbors.
- [x] Ensure a minimum distance between prop positions (especially in the `z` axis) to prevent overlapping.
- [x] Target positions: `x` around `±8` to `±10`, `z` around `-6` to `-15`.

### 2. Cleanup (Cody)
- [x] Remove any redundant or overlapping props that might be cluttering the area too much.
- [x] Ensure the overall layout feels more organized and "concise".

## Success Criteria
- No identical props are placed directly next to each other.
- No overlapping props (especially open crates on the left).
- Props are well-spaced and follow the requested coordinates.
- Performance remains stable.
