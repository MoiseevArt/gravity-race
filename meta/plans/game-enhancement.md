---
SECTION_ID: plans.game-enhancement
TYPE: note
---

# Game Enhancement Plan: UI, Obstacles, Gravity, and Environment

## Goal
Enhance the 3D runner game to match the provided dark neon tunnel reference image. Includes a beautiful UI, splash screen, diverse obstacles (cars, rocks), and a dark, glowing environment.

## Tasks
- [ ] **UI & Splash Screen (Jace)**:
    - [ ] Create a splash screen with a "Start" button.
    - [ ] Style the HUD to match the reference: Distance top-left, Status top-right, Controls bottom-left. Dark rounded panels.
    - [ ] Add a styled "Restart" button to the game-over screen.
- [x] **Cyclic Gravity Switching (Cody)**:
    - [x] Implement cyclic gravity switching: 'W' (Floor -> Right -> Ceiling -> Left -> Floor), 'S' (reverse).
    - [x] Ensure smooth camera/player rotation during gravity change.
- [x] **Obstacle Variety & Quantity (Cody)**:
    - [x] Update `ObstacleManager` to spawn different types of obstacles (cars with taillights, rocks).
    - [x] Increase spawn frequency and variety.
- [x] **Environment & Aesthetics (Cody)**:
    - [x] Change to Dark Neon Tunnel style (dark background, neon green/orange/pink edge lines).
    - [x] Glowing lane markers (pink/white).
    - [x] Square tunnel wireframe effect in the distance.
- [x] **Speed Sensation (Cody)**:
    - [x] Implement FOV stretching or wind line particles to enhance speed feeling.
    - [x] Increase base speed or add speed scaling over time.

## Status
- [ ] Planned
- [*] In Progress
- [ ] Completed
