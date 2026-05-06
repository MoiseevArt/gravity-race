---
SECTION_ID: plans.carousel-pedestals
TYPE: plan
STATUS: completed
PRIORITY: high
---

# Carousel Pedestals: Individual Pedestals for Each Car

GOAL: Add smaller circular pedestals under the left/right carousel cars in the garage. Each car should have its own pedestal that scales and moves with it.

## Tasks

### 1. Update CarSelectionManager.js (Cody)
- [x] In `setupCars()`, create a circular pedestal for each car.
- [x] Use `CylinderGeometry(3, 3, 0.1, 32)` with a light material (`0xcccccc`).
- [x] Add the pedestal as a child of the `carMesh`.
- [x] Position the pedestal at `y = -0.05` relative to the car mesh (so it sits on the floor at `y = 0.04` when car is at `y = 0.09`).
- [x] In `setupEnvironment()`, remove the single static pedestal creation.

## Success Criteria
- Each car in the carousel has its own pedestal.
- The pedestals under the side cars are smaller (scale 0.6) than the central one (scale 1.0).
- Pedestals move and scale smoothly during carousel transitions.
- The hidden car's pedestal is also hidden (scale 0.0).
