---
SECTION_ID: plans.garage-visual-polish-v4
TYPE: plan
STATUS: completed
PRIORITY: medium
---

# Garage Visual Polish: Fog and Glossy Floor

GOAL: Add light fog/volumetric effect to the garage and make the floor glossy with reflections.

## Tasks

### 1. Update Floor Material (Cody)
- [x] In `src/core/CarSelectionManager.js`, locate `floorMat` in `setupEnvironment()`.
- [x] Change `roughness` to `0.3` (range 0.2-0.4).
- [x] Increase `metalness` to `0.2` for better light interaction.

### 2. Enhance Garage Fog (Cody)
- [x] In `src/core/Game.js`, update `setGarageMode(active)`.
- [x] Adjust `THREE.Fog` parameters for a more "volumetric" feel (e.g., darker color, closer near/far).
- [x] Experiment with `FogExp2` for a smoother transition if it looks better.

## Success Criteria
- The garage floor looks glossy and reflects light sources.
- There is a visible "misty" or "volumetric" fog effect in the background.
- The overall atmosphere feels more premium and "showroom-like".
