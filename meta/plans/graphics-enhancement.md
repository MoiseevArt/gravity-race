---
SECTION_ID: plans.graphics-enhancement
TYPE: plan
STATUS: in_progress
PRIORITY: high
---

# Graphics and Camera Enhancement Plan

GOAL: Move the in-game camera closer and improve rendering with advanced shaders, post-processing, and more visual details.

## Task Checklist

### Phase 1: Camera Refinement
- [x] Tighten camera distance and framing in `CameraController.js`.
- [x] Adjust FOV for a more cinematic feel.

### Phase 2: Rendering & Post-Processing
- [x] Enable and configure Bloom effect for neon glow.
- [x] Improve tone mapping and exposure in `Game.js`.
- [ ] Add Ambient Occlusion (SSAO) if performance allows.
- [x] Refine lighting and shadow settings (soft shadows, better light placement).

### Phase 3: Material & Detail Improvements
- [x] Upgrade materials with normal and roughness maps (e.g., for the road and car).
- [x] Add more visual details to the environment (e.g., more complex mesh details, performance-safe particles).
- [x] Improve obstacle materials (cars, rocks, barricades).

### Phase 4: Performance Optimization
- [x] Ensure enhancements are performance-safe.
- [x] Optimize particle counts and mesh complexity where needed.

## Success Criteria
- [x] Camera is closer to the player car.
- [x] Neon elements have a noticeable bloom/glow.
- [x] Materials look more realistic/detailed (metallic car, textured road).
- [x] Lighting feels more atmospheric and high-quality.
- [x] Game maintains a stable frame rate.
