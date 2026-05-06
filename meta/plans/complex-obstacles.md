---
SECTION_ID: plans.complex-obstacles
TYPE: plan
STATUS: in_progress
PRIORITY: high
---

# Complex 3D Obstacles and Garage Cleanup

GOAL: Remove cables from the garage and implement new, multi-part 3D obstacles in the tunnel for a more challenging and visually rich experience.

## Tasks

### 1. Garage Cleanup (Cody)
- [x] Remove the cable generation loop in `src/core/CarSelectionManager.js`.

### 2. Design Complex Obstacles (Cody)
- [x] Define "Tech Barrier" (base + pillars + cross-beams).
- [x] Define "Scrap Pile" (merged crates, pipes, and beams).
- [x] Define "Energy Gate" (side pillars with glowing nodes).
- [x] Implement these in `src/core/ObstacleManager.js` using geometry merging for performance.

### 3. Materials & Collisions (Cody)
- [x] Apply detailed materials (metallic, emissive, weathered).
- [x] Ensure collision boxes are accurately sized for the complex shapes.

### 4. Verification (Cody)
- [x] Verify obstacles spawn correctly in the tunnel.
- [x] Ensure performance remains stable with more complex meshes.

## Success Criteria
- No cables in the garage.
- Tunnel features complex, multi-part obstacles instead of simple blocks.
- Game maintains 60 FPS.
