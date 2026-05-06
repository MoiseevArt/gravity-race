---
SECTION_ID: plans.player-controller
TYPE: plan
STATUS: in_progress
PRIORITY: high
---

# Player Controller & Lane Switching

GOAL: Implement smooth 3-lane switching and constant forward movement for the player car.

## Task Checklist

### Phase 1: Input & Basic Movement
- [x] Analyze existing PlayerController.js
- [x] Add A/D keys for lane switching
- [x] Implement smooth lane switching using lerp
- [x] Ensure constant forward speed

### Phase 2: Alignment & Visuals
- [x] Align car with the road surface (initially floor)
- [x] Use a simple car model (box)
- [x] Add collision detection placeholder

### Phase 3: Gravity Compatibility
- [*] Ensure lane switching works with different gravity states (future-proofing)

## Success Criteria
- [ ] Car moves forward at constant speed.
- [ ] Car switches between 3 lanes smoothly using A/D or Arrow keys.
- [ ] Car is aligned with the road surface.
