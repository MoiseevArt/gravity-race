---
SECTION_ID: plans.improve-object-visibility
TYPE: plan
STATUS: completed
PRIORITY: high
---

# Improve Object Visibility: Cars and Obstacles (Subtle Update)

GOAL: Make cars and obstacles slightly more visible by subtly adjusting materials, lighting, and exposure.

## Task Checklist

### Phase 1: Material Adjustments
- [x] Subtly lighten car and obstacle bodies (color: `0x2a2a2a`, roughness: `0.2`, metalness: `0.8`).

### Phase 2: Lighting & Exposure
- [x] Increase `ambientLight` intensity to `0.5`.
- [x] Increase `playerLight` (headlights) intensity to `3` and distance to `30`.
- [x] Increase `toneMappingExposure` to `1.1`.
- [x] Increase `UnrealBloomPass` strength to `1.0`.

### Phase 3: Verification
- [x] Verify that objects are visible but the dark neon aesthetic is preserved.

## Success Criteria
- Objects are clearly distinguishable from the background.
- The scene feels slightly brighter and more balanced.
