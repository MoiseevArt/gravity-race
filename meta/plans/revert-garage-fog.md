---
SECTION_ID: plans.revert-garage-fog
TYPE: plan
STATUS: completed
PRIORITY: medium
---

# Revert Garage Fog and Floor Changes

GOAL: Restore the previous fog parameters in the garage and restore the matte floor finish.

## Tasks

### 1. Revert Fog and Background (Cody)
- [x] In `src/core/Game.js`, update `setGarageMode(active)`.
- [x] Set `this.scene.fog = new THREE.Fog(0x333333, 5, 40)` when `active` is true.
- [x] Restore `this.scene.background` and `renderer.setClearColor` to `0x333333`.

### 2. Revert Floor Material (Cody)
- [x] In `src/core/CarSelectionManager.js`, update `floorMat` in `setupEnvironment()`.
- [x] Restore `roughness` to `0.6`.
- [x] Restore `metalness` to `0.1`.

## Success Criteria
- No fog is visible in the garage.
- The background color is back to the previous gray (`0x333333`).
- The floor is matte and no longer reflects light as strongly.