---
SECTION_ID: plans.enhance-3d-models
TYPE: plan
STATUS: in_progress
PRIORITY: high
---

# Enhance 3D Models for Cars and Obstacles

GOAL: Convert low-poly/angular procedural assets into smooth mid-poly models with proper topology, UVs, and clean PBR materials. Replace boxy shapes with detailed meshes (tires, rims, headlights) and add LOD (Level of Detail) support to maintain performance.

## Tasks

### 1. Upgrade Car Models (`src/core/PlayerController.js`) (Cody)
- [ ] Import `RoundedBoxGeometry` from `three/addons/geometries/RoundedBoxGeometry.js`.
- [ ] Update `initResources` to use `RoundedBoxGeometry` for car chassis, hood, roof, and other angular parts to give them smooth bevels.
- [ ] Upgrade materials to `MeshPhysicalMaterial` to simulate realistic car paint (clearcoat, metalness, roughness).
- [ ] Improve tire and rim details (add more geometry segments, distinct materials).
- [ ] Implement `THREE.LOD` for the player car, providing a high-detail mesh for close-up and a simpler boxy version for distance.

### 2. Upgrade Obstacle Models (`src/core/ObstacleManager.js`) (Cody)
- [ ] Import `RoundedBoxGeometry`.
- [ ] Update geometries in `initResources` (or where they are created) to use `RoundedBoxGeometry` and higher-segment cylinders.
- [ ] Upgrade materials to `MeshStandardMaterial` or `MeshPhysicalMaterial` with proper PBR values.
- [ ] Implement `THREE.LOD` for obstacles to maintain performance when many are spawned.

### 3. Review and Polish (Cody)
- [ ] Ensure smooth shading (compute vertex normals if needed).
- [ ] Check performance with LODs active.

## Success Criteria
- Cars and obstacles use smooth, beveled geometry (`RoundedBoxGeometry`).
- Materials look like realistic PBR (car paint, metal, rubber, glowing neon).
- LODs are active for performance.