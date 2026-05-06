---
SECTION_ID: plans.car-selection-menu
TYPE: plan
STATUS: completed
PRIORITY: high
---

# Car Selection Menu Implementation Plan

GOAL: Add a car selection UI in the main menu with 3 distinct procedural cars that can be rotated, inspected, and selected for gameplay.

## Tasks

### 1. PlayerController & Procedural Cars Update
- [x] Modify `PlayerController.js` to support 3 distinct car shapes (e.g., Sports Car, Cyber Wedge, Heavy Cruiser).
- [x] Add a method to switch the current car model in `PlayerController` based on a selected index.

### 2. UI Updates (HTML/CSS)
- [x] Add a "Select Car" button to the main menu in `index.html`.
- [x] Add a hidden UI overlay for the car selection screen.

### 3. Car Selection 3D Scene
- [x] Implement a standalone Three.js scene or a specific camera mode in `Game.js`/`UIManager.js` to render the 3 cars.
- [x] Arrange the 3 cars one behind another at an angle.
- [x] Add drag/mouse controls to rotate and inspect the models.
- [x] Add "Select" button for each or a global "Choose this one" button.

### 4. Integration
- [x] When a car is selected, update the global game state/PlayerController.
- [x] Ensure the selected car is correctly loaded when the game starts.
