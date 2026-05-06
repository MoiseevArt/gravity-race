---
SECTION_ID: plans.reduce-neon-brightness
TYPE: plan
STATUS: completed
PRIORITY: high
---

# Reduce Neon Brightness and Bloom Intensity

GOAL: Make neon less overpowering while preserving visual contrast and performance.

## Task Checklist

### Phase 1: Post-Processing Adjustments
- [x] Reduce `UnrealBloomPass` strength in `src/core/Game.js` (e.g., from 1.0 to 0.6).
- [x] Adjust `toneMappingExposure` if needed (e.g., from 1.1 to 1.0).

### Phase 2: Material Emissive Strength
- [x] Lower `emissiveIntensity` for lane markings, corners, and rings in `src/core/RoadManager.js`.
- [x] Lower `emissiveIntensity` for car stripes, tail lights, and headlights in `src/core/PlayerController.js`.
- [x] Lower `emissiveIntensity` for obstacle lights and neon stripes in `src/core/ObstacleManager.js`.

### Phase 3: Obstacle Visibility
- [x] Add subtle `PointLight` to obstacle cars, rocks, and barricades to make them visible without blinding.

### Phase 4: Verification
- [x] Take a screenshot to verify the new brightness levels.
- [x] Ensure neon still looks "glowing" but not "blinding".

## Success Criteria
- Neon elements are clearly visible and glowing.
- Bloom does not wash out the entire screen.
- Visual contrast is maintained.
- Obstacles are visible even in dark areas.
