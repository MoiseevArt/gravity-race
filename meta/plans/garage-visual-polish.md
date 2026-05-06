---
SECTION_ID: plans.garage-visual-polish
TYPE: plan
STATUS: completed
PRIORITY: high
---

# Garage Visual Polish: Advanced 3D & Lighting

GOAL: Transform the garage into a high-end, photorealistic showroom with detailed environment assets, improved car models, and professional lighting.

## Tasks

### 1. Environment Assets (Cody)
- [x] Add a "ceiling grid" with large emissive light panels to `CarSelectionManager.js`.
- [x] Add side walls with glowing "tech" patterns or recessed neon strips.
- [x] Add background "props" (e.g., floating drones, tech crates, or structural pillars).
- [x] Improve the floor: add a subtle grid pattern or a "polished concrete" texture (using procedural noise/lines).
- [x] Lighten floor color and grid texture for better visibility.

### 2. Car Model Details (Cody)
- [x] Add interior silhouettes (steering wheel, seats) or darkened windows to `PlayerController.js`.
- [x] Add more "layered" body panels (e.g., side skirts, diffusers, hood scoops).
- [x] Add detailed headlights and taillights with emissive materials.
- [x] Add a subtle "underglow" light that reflects on the floor.
- [x] Tone down underglow intensity and remove selection ring for cleaner look.
- [x] Remove under-car glint (underglow light) specifically in Garage mode.

### 3. Professional Lighting (Cody)
- [x] Implement a large "Area Light" effect using multiple `SpotLight` objects or a large emissive mesh to simulate a ceiling light panel.
- [x] Ensure shadows are sharp and well-placed.
- [x] Add a subtle "rim light" to the cars to make them pop from the background.

## Success Criteria
- The garage feels like a rich, detailed 3D space.
- Cars look significantly more complex and "premium".
- Lighting is dramatic and highlights the car's form.
- Performance remains stable.
