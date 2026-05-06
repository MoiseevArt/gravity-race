---
SECTION_ID: plans.add-underglow
TYPE: plan
STATUS: in_progress
PRIORITY: high
---

# Add Underglow Lighting to All Cars

GOAL: Implement a more prominent and realistic underglow/suspension-style lighting for the player car and all obstacle cars.

## Task Checklist

### Phase 1: Re-enable Bloom
- [x] Re-enable `UnrealBloomPass` in `src/core/Game.js` to ensure the underglow actually glows.

### Phase 2: Player Car Underglow Enhancement
- [ ] Update `PlayerController.js` to make the underglow more intense.
- [ ] Consider adding a small `PointLight` under the player car for a real lighting effect on the road.
- [ ] Parameterize color and intensity.

### Phase 3: Obstacle Car Underglow Enhancement
- [ ] Update `ObstacleManager.js` to ensure all obstacle cars have a visible underglow.
- [ ] Use a more intense material or a small light (if performance allows).
- [ ] Randomize colors for variety.

### Phase 4: Verification
- [ ] Take a screenshot to verify the underglow effect on both player and obstacle cars.
- [ ] Ensure it looks like "suspension-style" lighting.

## Success Criteria
- Every car has a visible, glowing underbody light.
- The light interacts with the road surface (or at least looks like it does).
- Performance remains stable.
