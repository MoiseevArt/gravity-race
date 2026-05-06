---
SECTION_ID: plans.alternative-garage-config
TYPE: plan
STATUS: completed
PRIORITY: medium
---

# Alternative Garage Configuration

GOAL: Rearrange the garage environment props in `src/core/CarSelectionManager.js` using the same rules (alternating types, no overlaps, x ≈ ±8..10, z ≈ -6..-15, spacing) but in a different, alternative layout.

## Tasks

### 1. Implement Alternative Layout (Cody)
- [x] In `src/core/CarSelectionManager.js`, locate the `Refined Props behind side pedestals` loop in `setupEnvironment()`.
- [x] Change the starting `z` position (e.g., from -7 to -6 or -8).
- [x] Change the `z` step or offset to shift the objects.
- [x] Change the `propType` sequence (e.g., start with Toolbox or Tire Stack instead of Open Crate).
- [x] Ensure the rules are still followed:
    - Alternating types (no identical neighbors).
    - No overlaps (minimum distance).
    - Positions: `x` around `±8` to `±10`, `z` around `-6` to `-15`.

### 2. Verification (Cody)
- [x] Ensure the new layout is visually distinct from the previous one.
- [x] Verify performance remains stable.

## Success Criteria
- A new, alternative configuration of props is implemented.
- All original rules (diversity, spacing, coordinates) are respected.
- No overlapping objects.
