---
SECTION_ID: plans.garage-visual-polish-v3
TYPE: plan
STATUS: completed
PRIORITY: high
---

# Advanced Garage Visuals: Shadows, Brighter Cars & Detailed Environment

GOAL: Add realistic under-car shadows, make showroom cars brighter, add soft top/ambient lighting and many detailed garage props, and ensure cars have varied colors.

## Tasks

### 1. Under-Car Shadows (Cody)
- [x] Implement a soft, blurred shadow plane under each car in `CarSelectionManager.js`.
- [x] Ensure the shadow follows the car's rotation and scale.

### 2. Brighter Showroom Cars (Cody)
- [x] Increase the intensity of the top-down `DirectionalLight` and `SpotLight` in `CarSelectionManager.js`.
- [x] Adjust car materials (e.g., `emissiveIntensity`) specifically for the showroom to make them "pop".

### 3. Detailed Garage Environment (Cody)
- [x] Add more "props" to the garage (e.g., toolboxes, stacked tires, structural beams, or tech panels).
- [x] Implement soft top/ambient lighting to create a more atmospheric feel.
- [x] Refine the "ceiling grid" and "side walls" with more detail.

### 4. Varied Car Colors (Cody)
- [x] Update `CarSelectionManager.js` or `PlayerController.js` to assign distinct colors to the three cars in the showroom (e.g., Neon Blue, Cyber Purple, Racing Red).

## Success Criteria
- Cars have realistic soft shadows on the floor.
- Cars are bright and clearly visible.
- The garage feels like a detailed, high-end space with many props.
- Each car in the showroom has a unique, vibrant color.
