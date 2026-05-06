---
SECTION_ID: plans.garage-visual-clutter
TYPE: plan
STATUS: completed
PRIORITY: medium
---

# Garage Visual Clutter: Wall Signs, Cables, and Tools

GOAL: Add more detail and clutter to the garage environment in `src/core/CarSelectionManager.js` to make it feel more lived-in and professional.

## Tasks

### 1. Wall Signs (Cody)
- [x] Create a `createWallSignTexture(text)` helper in `CarSelectionManager.js`.
- [x] Add "GRAVITY RACE" signs to the left and right walls using `CanvasTexture`.
- [x] Position them prominently on the recessed panels or main wall surfaces.

### 2. Scattered Cables (Cody)
- [x] Add a loop to spawn thin `CylinderGeometry` or `TubeGeometry` as cables on the floor.
- [x] Place them near walls, pillars, and props.
- [x] Use dark, matte materials.

### 3. Open Toolboxes and Crates (Cody)
- [x] Add more toolboxes and crates.
- [x] Implement "open" versions with small internal details (e.g., metallic cylinders/boxes representing tools).
- [x] Scatter them around the floor.

### 4. More Stacked Tires (Cody)
- [x] Increase the number of tire stacks.
- [x] Place them in various corners and near pillars.

### 5. Verification (Cody)
- [x] Ensure all new objects are added to `this.group`.
- [x] Verify the visual appeal and performance.

## Success Criteria
- "GRAVITY RACE" signs are visible on the walls.
- Cables are scattered on the floor.
- Open toolboxes/crates with tools are present.
- More tire stacks are visible.
- Performance remains stable.
