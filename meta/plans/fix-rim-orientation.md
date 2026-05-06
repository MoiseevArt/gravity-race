---
SECTION_ID: plans.fix-rim-orientation
TYPE: plan
STATUS: in_progress
PRIORITY: high
---

# Fix Rim Orientation: Rotate 90 Degrees

GOAL: Rotate chrome/silver rim meshes by 90 degrees so rims are oriented correctly on the wheel faces (perpendicular to the wheel rotation plane).

## Tasks

### 1. Analyze Wheel Assembly (Cody)
- [x] Review `src/core/PlayerController.js` wheel assembly logic for all car types.
- [x] Identify the correct axis for `rimGroup`, `overlay`, and `spoke` rotations.

### 2. Adjust Rim Rotations (Cody)
- [x] Modify `rimGroup.rotation.y` or the components inside to align with the wheel's rotation plane (YZ plane).
- [x] Ensure `rimOverlay` and `rimSpoke` are correctly positioned on the wheel's face.
- [x] Verify for both `TorusGeometry` (Sport/Cyber/etc.) and `CylinderGeometry` (SUV) wheels.

## Success Criteria
- [x] Rims are perpendicular to the wheel rotation plane (facing outward).
- [x] Rims are correctly positioned on the wheel faces for all car types.
