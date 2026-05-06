---
SECTION_ID: plans.more-cars-and-rims
TYPE: plan
STATUS: in_progress
PRIORITY: high
---

# More Cars & Chrome Rims: Detailed 3D Models

GOAL: Increase the number of car models in the garage from 3 to 5-6, ensuring each is highly detailed and visually polished, and implement chrome/silver rims (circular rim overlay with radial lines) for every car.

## Tasks

### 1. New Car Models (Cody)
- [x] Define 2-3 new car types (e.g., Muscle Car, Hypercar, Classic GT) in `src/core/PlayerController.js`.
- [x] Create detailed geometries and materials for these new types (layered panels, vents, spoilers, etc.).
- [x] Ensure each new car has a unique, polished look.

### 2. Chrome/Silver Rims (Cody)
- [x] Implement a chrome/silver rim design for all car types in `src/core/PlayerController.js`.
- [x] Use a circular rim overlay with radial lines (spokes) for a high-end look.
- [x] Ensure the material is reflective/metallic (silver).

### 3. Garage Integration (Cody)
- [x] Update `src/core/CarSelectionManager.js` to include 5-6 cars in the showroom.
- [x] Ensure the carousel navigation (`nextCar`, `prevCar`) works correctly with the increased number of cars.
- [x] Update `setupCars` to loop through all available car types.

## Success Criteria
- 5-6 distinct, highly detailed car models are available in the garage.
- All cars feature chrome/silver rims with radial lines.
- Garage navigation is smooth and handles all cars.
- Performance remains stable.
