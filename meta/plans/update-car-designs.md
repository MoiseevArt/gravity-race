---
SECTION_ID: plans.update-car-designs
TYPE: plan
STATUS: completed
PRIORITY: high
---

# Update 3D Car Designs: Less Angular & More Detailed

GOAL: Update all car models in `src/core/PlayerController.js` to be less angular (bevel/cut corners), add many multicolored decorative details and more 3D geometry, and fully redesign car type 5 (Classic GT) to be more detailed and realistic.

## Tasks

### 1. Analyze Current Geometries (Cody)
- [x] Review `src/core/PlayerController.js` to identify all car geometries and materials.
- [x] Identify areas where "beveled" or "cut" corners can be simulated with additional boxes or different shapes.

### 2. Update Car Types 0-4 (Cody)
- [x] Modify Sport, Cyber, SUV, Muscle, and Hypercar models to be less angular.
- [x] Add more 3D details: vents, layered panels, trim, and multicolored accents.
- [x] Ensure chrome/silver rims remain consistent and correctly oriented.

### 3. Redesign Classic GT (Type 5) (Cody)
- [x] Completely redesign the Classic GT model for higher detail and realism.
- [x] Use more complex geometry (e.g., curved hood, detailed bumpers, interior details).
- [x] Add unique decorative elements and high-end materials.

### 4. Verification & Performance (Cody)
- [x] Ensure all cars look visually polished and "premium".
- [x] Verify that performance remains stable with the increased geometry.
- [x] Check that all materials (neon, silver, body) are correctly applied.

## Success Criteria
- All cars are less angular and more detailed.
- Classic GT (Type 5) is fully redesigned and looks realistic.
- Multicolored decorative details are present on all models.
- Performance remains stable.
