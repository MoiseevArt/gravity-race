---
SECTION_ID: plans.3d-runner-game
TYPE: note
---

# 3D Endless Runner Game Prototype Plan

## Goal
Implement a 3D endless-runner car game prototype with gravity switching between four roads (floor, ceiling, left and right walls), 3-lane smooth lane switching, procedural road segment generation, random obstacle spawning, collision/game-over UI, camera follow, gravity-change arrow indicator, and modular code structure.

## Architecture
- `index.html`: Entry point, canvas, and UI container.
- `src/main.js`: Entry point, initializes the `Game` class.
- `src/core/Game.js`: Main game loop, scene, camera, and renderer setup. Manages all other modules.
- `src/core/PlayerController.js`: Handles player movement, lane switching, and gravity switching.
- `src/core/GravitySystem.js`: Manages gravity state and visual indicators (arrows).
- `src/core/RoadManager.js`: Procedurally generates and recycles road segments.
- `src/core/ObstacleManager.js`: Spawns and manages obstacles on the road.
- `src/core/CameraController.js`: Handles camera follow logic.
- `src/core/UIManager.js`: Manages game-over UI and score display.
- `src/utils/Constants.js`: Global constants (lane width, road length, speeds, etc.).

## Tasks
- [x] Project Setup & Architecture Design (Archy)
- [x] Road & Tunnel Generation (Cody)
- [x] Player Controller & Lane Switching (Cody)
- [ ] Gravity System & Arrow Indicators (Cody)
- [ ] Obstacle Manager & Collision (Cody)
- [ ] Camera & UI (Jace)
- [ ] Final Integration & Testing (Cody)

## Status
- [ ] Planned
- [*] In Progress
- [ ] Completed
