---
SECTION_ID: plans.garage-props-refactor-v2
TYPE: plan
STATUS: completed
PRIORITY: medium
---

# Garage Props Refactor V2: More Open Toolboxes and Fewer Tech Crates

GOAL: Further reduce the number of "black cubes" (tech crates) and add more "open toolboxes" (open crates) specifically behind the side pedestals (around x = ±8, z = -6 to -15).

## Tasks

### 1. Refine Prop Spawn Logic (Cody)
- [x] In `src/core/CarSelectionManager.js`, locate the `Tech Crates` loop in `setupEnvironment()`.
- [x] Reduce the number of tech crates to 0 or 1.
- [x] Add a new loop or modify existing ones to spawn more "Open Tool Crates" (the ones with tools inside).
- [x] Position these new open crates near and behind the side pedestals:
    - Left side: `x` around `-8` to `-10`, `z` around `-6` to `-15`.
    - Right side: `x` around `8` to `10`, `z` around `-6` to `-15`.
- [x] Ensure they are rotated randomly for a natural look.

### 2. Cleanup (Cody)
- [x] Remove or reposition any other props that might be cluttering the area too much.
- [x] Ensure the "black cubes" (tech crates) are almost entirely gone.

## Success Criteria
- Almost no "black cubes" (tech crates) are visible.
- Significantly more "open toolboxes" are present.
- Open toolboxes are placed behind the side pedestals (x = ±8, z = -6 to -15).
- Performance remains stable.
