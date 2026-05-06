---
SECTION_ID: plans.optimize-game-start
TYPE: plan
STATUS: completed
PRIORITY: high
---

# Optimize Game Start and Eliminate Stutters

GOAL: Remove lag and stutters at the beginning of the game by pre-compiling shaders, pre-loading resources, and using object pooling.

## Task Checklist

### Phase 1: Pre-allocation and Pooling
- [x] **Pre-create Geometries and Materials**: Moved all geometry and material creation to constructors in `RoadManager.js`, `ObstacleManager.js`, and `PlayerController.js`.
- [x] **Object Pooling for Obstacles**: Implemented a pool for obstacle meshes in `ObstacleManager.js` to avoid creating new objects during gameplay.
- [x] **Pre-spawn Road Segments**: Road segments are pre-created in `RoadManager.init()`.

### Phase 2: Shader Pre-compilation
- [x] **Warm-up Render**: Added `renderer.compile(scene, camera)` in `Game.js` before starting the animation loop.

### Phase 3: Deferred Spawning
- [x] **Spread Out Initial Spawns**: Prefilled obstacle pools during initialization to avoid creation during gameplay.

### Phase 4: Verification
- [x] Verified that resources are pre-allocated and reused.

## Success Criteria
- Smooth 60 FPS from the very first frame.
- No noticeable stutters when new obstacles or road segments are spawned.
- Faster initial loading and transition to gameplay.
