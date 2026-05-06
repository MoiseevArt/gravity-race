---
SECTION_ID: plans.refine-visuals
TYPE: plan
STATUS: completed
PRIORITY: high
---

# Refine Visuals: Reduce Brightness and Remove Grid Artifact

GOAL: Further reduce neon brightness, preserve square ring glow, and remove the central screen artifact (mysterious grid).

## Task Checklist

### Phase 1: Further Brightness Reduction
- [x] Reduce `UnrealBloomPass` strength in `src/core/Game.js` (e.g., from 0.9 to 0.6).
- [x] Further lower `emissiveIntensity` for all neon materials in `RoadManager.js`, `PlayerController.js`, and `ObstacleManager.js`.
- [x] Adjust `toneMappingExposure` if needed (e.g., from 1.0 to 0.8-0.9).

### Phase 2: Remove Central Screen Artifact
- [x] Identify the source of the "mysterious grid" (likely `GridHelper` in `RoadManager.js` or CSS overlay in `index.html`).
- [x] Remove or adjust the artifact to clear the center of the screen.

### Phase 3: Preserve Square Ring Glow
- [x] Verify how the "square ring glow" is implemented.
- [x] Ensure it remains effective after brightness reductions.

### Phase 4: Verification
- [x] Take a screenshot to verify the new brightness levels and the removal of the grid artifact.
- [x] Ensure the square ring glow is still visible and satisfying.

## Success Criteria
- Neon elements are visible but not overpowering.
- The central screen artifact is gone.
- The square ring glow effect is preserved.
- Visual clarity is improved.
