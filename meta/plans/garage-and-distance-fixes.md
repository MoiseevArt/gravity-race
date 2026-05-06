---
SECTION_ID: plans.garage-and-distance-fixes
TYPE: plan
STATUS: completed
PRIORITY: high
---

# Garage Car Positioning & Distance Counter Fix

GOAL: Raise showroom cars to sit on top of the pedestal and fix the distance counter bug so it starts from the 'launch' button click.

## Tasks

### 1. Raise Showroom Cars (Cody)
- [ ] In `src/core/CarSelectionManager.js`, update `setupCars` to lift the car meshes.
- [ ] Set `carMesh.position.y = 0.09` (so wheels rest on pedestal top).
- [ ] Set `pedestal.position.y = -0.05` (so pedestal bottom sits on the floor at `y = -0.01`).
- [ ] Adjust the shadow position to `y = 0.01` relative to `carMesh` (so it's at `0.1` total, just above the pedestal top).

### 2. Fix Distance Counter Bug (Cody)
- [ ] In `src/core/Game.js`, add `this.startZ = 0` in the constructor.
- [ ] In `start()`, set `this.startZ = this.player.mesh.position.z`.
- [ ] In `animate()`, update the score calculation to use `(this.startZ - this.player.mesh.position.z) / 10`.

## Success Criteria
- Showroom cars' wheels rest perfectly on the pedestal top.
- Distance counter starts at 0m when the 'launch' button is clicked.
# Garage and Distance Fixes

GOAL: Raise showroom cars to rest on the pedestal and fix the distance counter to start from 0m when the game is launched.

## Tasks

### 1. Raise Showroom Cars (Cody)
- [x] In `src/core/CarSelectionManager.js`, update `setupCars`.
- [x] Set `carMesh.position.y = 0.09`.
- [x] Set `pedestal.position.y = -0.05`.
- [x] Adjust the shadow position to `y = 0.01` relative to `carMesh`.

### 2. Fix Distance Counter Bug (Cody)
- [x] In `src/core/Game.js`, add `this.startZ = 0` in the constructor.
- [x] In `start()`, set `this.startZ = this.player.mesh.position.z`.
- [x] In `animate()`, update the score calculation to use `(this.startZ - this.player.mesh.position.z) / 10`.

## Success Criteria
- Showroom cars' wheels rest perfectly on the pedestal top.
- Distance counter starts at 0m when the 'launch' button is clicked.
