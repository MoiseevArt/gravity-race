---
SECTION_ID: plans.garage-pedestal-decor
TYPE: plan
STATUS: completed
PRIORITY: medium
---

# Garage Pedestal Decoration: Neon Ring Frame

GOAL: Add a decorative ring of small, inclined rectangular light fixtures around the perimeter of each circular pedestal in the garage.

## Tasks

### 1. Update CarSelectionManager.js (Cody)
- [x] In `setupCars()`, after creating the `pedestal` mesh, add a loop to create a ring of decorative elements.
- [x] Parameters for the ring:
  - Count: 16-24 elements.
  - Radius: Exactly the same as the pedestal (3.0).
  - Geometry: Small thin boxes (e.g., `0.4 x 0.02 x 0.2`).
  - Material: Emissive material matching the car's color (`carColors[i]`).
- [x] Positioning:
  - Arrange elements in a circle using `Math.cos` and `Math.sin`.
  - Tilt each element (e.g., rotate by 30-45 degrees) so they look like inclined lights fixed to the floor.
  - Ensure they are oriented towards the center of the pedestal.
- [x] Attachment: Add these elements as children of the `carMesh` (or a sub-group) so they move and scale with the pedestal.

## Success Criteria
- Each pedestal has a glowing ring of tilted rectangular lights.
- The lights match the car's theme color.
- The decoration moves and scales smoothly with the carousel.
- The effect looks like a high-end, futuristic showroom detail.
