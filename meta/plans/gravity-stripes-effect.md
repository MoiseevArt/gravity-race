---
SECTION_ID: plans.gravity-stripes-effect
TYPE: plan
STATUS: completed
---

# Gravity Change Neon Stripes Effect

GOAL: Make neon multicolored stripe effects appear ONLY when the player changes gravity, distributed along all tunnel surfaces.

## Task Checklist

### Phase 1: ParticleSystem.js Refactor
- [x] Remove continuous particle spawning in `init()` and `update()`.
- [x] Implement `spawnGravityStripes(lifetime)` to create a burst of neon stripes.
- [x] Update `update(deltaTime)` to handle particle lifetime and removal from the scene.

### Phase 2: GravitySystem.js Integration
- [x] Call `this.game.particleSystem.spawnGravityStripes(1.5)` (or similar lifetime) in `switchGravity(direction)`.
- [x] Ensure `burst()` is replaced or integrated with the new effect.

### Phase 3: PlayerController.js Verification
- [x] Verify that `W`/`S` keys trigger `switchGravity` and thus the new effect.

### Phase 4: Distributed Spawning
- [x] Update `spawnGravityStripes` to distribute particles along all 4 tunnel surfaces.
- [x] Randomize Z-position ahead of the player (e.g., 0 to -100 units).
- [x] Align stripe rotation with the surface they are spawned on.

## Success Criteria
- [x] No particles are visible during normal forward movement.
- [x] A burst of neon multicolored stripes appears only when gravity is switched.
- [x] Stripes are distributed along all 4 tunnel surfaces.
- [x] Stripes disappear after their lifetime ends.
- [x] No memory leaks (particles are removed from the scene and array).
