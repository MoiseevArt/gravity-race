import os

def replace_between(file_path, start_marker, end_marker, replacement):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    start_idx = content.find(start_marker)
    end_idx = content.find(end_marker, start_idx)
    
    if start_idx != -1 and end_idx != -1:
        new_content = content[:start_idx] + replacement + content[end_idx:]
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {file_path}")
    else:
        print(f"Markers not found in {file_path}")

pc_start = "    initResources() {"
pc_end = "    createCarMesh("
pc_repl = """    initResources() {
        this.geometries = {
            // Sport Car (Type 0)
            chassis: new RoundedBoxGeometry(1.3, 0.25, 2.7, 5, 0.08),
            hood: new RoundedBoxGeometry(1.2, 0.2, 0.9, 4, 0.06),
            roof: new RoundedBoxGeometry(1.0, 0.3, 1.1, 5, 0.1),
            windshield: new RoundedBoxGeometry(0.95, 0.35, 0.6, 4, 0.04),
            rearWindow: new RoundedBoxGeometry(0.95, 0.3, 0.7, 4, 0.04),
            spoilerMain: new RoundedBoxGeometry(1.4, 0.05, 0.4, 4, 0.02),
            spoilerPlate: new RoundedBoxGeometry(0.05, 0.3, 0.5, 3, 0.02),
            spoilerLeg: new RoundedBoxGeometry(0.1, 0.2, 0.1, 3, 0.02),
            sideMirror: new RoundedBoxGeometry(0.15, 0.1, 0.2, 4, 0.04),
            hoodVent: new RoundedBoxGeometry(0.4, 0.02, 0.3, 2, 0.01),
            grille: new RoundedBoxGeometry(1.0, 0.15, 0.05, 2, 0.01),
            
            // Cyber Wedge (Type 1)
            wedgeBody: new RoundedBoxGeometry(1.4, 0.35, 2.8, 4, 0.06),
            wedgeCabin: new RoundedBoxGeometry(1.1, 0.4, 1.4, 4, 0.06),
            wedgeNose: new RoundedBoxGeometry(1.4, 0.15, 0.8, 3, 0.04),
            techPanel: new RoundedBoxGeometry(0.3, 0.05, 0.5, 2, 0.01),
            
            // Heavy SUV (Type 2)
            suvBody: new RoundedBoxGeometry(1.5, 0.5, 2.6, 5, 0.1),
            suvCabin: new RoundedBoxGeometry(1.4, 0.5, 1.6, 5, 0.1),
            suvBumper: new RoundedBoxGeometry(1.6, 0.3, 0.3, 4, 0.05),
            suvBumperGuard: new RoundedBoxGeometry(1.2, 0.4, 0.1, 4, 0.04),
            suvRackRail: new RoundedBoxGeometry(0.05, 0.05, 1.5, 3, 0.02),
            suvRackCross: new RoundedBoxGeometry(1.2, 0.05, 0.05, 3, 0.02),
            suvWheel: new THREE.CylinderGeometry(0.45, 0.45, 0.4, 32),
            
            // Muscle Car (Type 3)
            muscleBody: new RoundedBoxGeometry(1.4, 0.3, 2.8, 5, 0.08),
            muscleHood: new RoundedBoxGeometry(1.3, 0.15, 1.2, 4, 0.05),
            muscleRoof: new RoundedBoxGeometry(1.1, 0.3, 1.0, 4, 0.06),
            muscleBlower: new RoundedBoxGeometry(0.4, 0.2, 0.4, 3, 0.04),
            muscleSpoiler: new RoundedBoxGeometry(1.4, 0.1, 0.3, 4, 0.03),
            
            // Common
            tailLight: new RoundedBoxGeometry(1.2, 0.08, 0.1, 3, 0.03),
            headLight: new RoundedBoxGeometry(0.35, 0.08, 0.1, 3, 0.02),
            wheel: new THREE.TorusGeometry(0.22, 0.08, 24, 48),
            rimCenter: new THREE.CylinderGeometry(0.15, 0.15, 0.25, 32),
            rimSpoke: new RoundedBoxGeometry(0.02, 0.22, 0.02, 2, 0.01),
            rimOverlay: new THREE.TorusGeometry(0.18, 0.01, 16, 64),
            exhaust: new THREE.CylinderGeometry(0.08, 0.08, 0.2, 24),
            brakeDisc: new THREE.CylinderGeometry(0.18, 0.18, 0.05, 32),
            brakeCaliper: new RoundedBoxGeometry(0.08, 0.12, 0.1, 3, 0.02),
            
            // Interior
            seat: new RoundedBoxGeometry(0.4, 0.5, 0.4, 4, 0.05),
            steeringWheel: new THREE.TorusGeometry(0.1, 0.02, 16, 32),
            
            // Extra Details
            sideSkirt: new RoundedBoxGeometry(0.1, 0.05, 2.0, 3, 0.02),
            diffuser: new RoundedBoxGeometry(1.1, 0.15, 0.3, 4, 0.04),
            hoodScoop: new RoundedBoxGeometry(0.3, 0.08, 0.4, 3, 0.03),
            sideStep: new RoundedBoxGeometry(0.15, 0.05, 2.0, 3, 0.02),
            beveledTrim: new THREE.CylinderGeometry(0.03, 0.03, 2.0, 24),
            beveledTrimLarge: new THREE.CylinderGeometry(0.06, 0.06, 2.0, 24)
        };

        this.materials = {
            body: new THREE.MeshPhysicalMaterial({ 
                color: 0x2a2a2a,
                roughness: 0.2,
                metalness: 0.7,
                clearcoat: 1.0,
                clearcoatRoughness: 0.1
            }),
            window: new THREE.MeshPhysicalMaterial({ 
                color: 0x111111, 
                roughness: 0.1, 
                metalness: 0.8,
                transmission: 0.9,
                thickness: 0.5,
                clearcoat: 1.0,
                clearcoatRoughness: 0.0
            }),
            interior: new THREE.MeshStandardMaterial({
                color: 0x050505,
                roughness: 0.9
            }),
            darkTrim: new THREE.MeshStandardMaterial({ 
                color: 0x111111, 
                roughness: 0.6, 
                metalness: 0.5 
            }),
            tailLight: new THREE.MeshStandardMaterial({
                color: 0xd90429,
                emissive: 0xd90429,
                emissiveIntensity: 3
            }),
            headLight: new THREE.MeshStandardMaterial({
                color: 0xedf2f4,
                emissive: 0xedf2f4,
                emissiveIntensity: 4
            }),
            wheel: new THREE.MeshStandardMaterial({ 
                color: 0x050505,
                roughness: 0.3,
                metalness: 0.8
            }),
            brakeDisc: new THREE.MeshStandardMaterial({
                color: 0x888888,
                roughness: 0.4,
                metalness: 0.9
            }),
            brakeCaliper: new THREE.MeshStandardMaterial({
                color: 0xd90429,
                roughness: 0.3,
                metalness: 0.6
            })
        };
    }

"""
replace_between('src/core/PlayerController.js', pc_start, pc_end, pc_repl)

# Now add wheels logic and headlights
with open('src/core/PlayerController.js', 'r', encoding='utf-8') as f:
    content = f.read()

wheel_logic_old = """        wheelPositions.forEach(pos => {
            const wheelGroup = new THREE.Group();
            
            // Tire
            const tire = new THREE.Mesh(wheelGeom, this.materials.wheel);
            if (type !== 2) tire.rotation.y = Math.PI / 2;
            else tire.rotation.z = Math.PI / 2;
            wheelGroup.add(tire);"""

wheel_logic_new = """        wheelPositions.forEach(pos => {
            const wheelGroup = new THREE.Group();
            
            // Brake System (Disc + Caliper)
            const brakeGroup = new THREE.Group();
            const disc = new THREE.Mesh(this.geometries.brakeDisc, this.materials.brakeDisc);
            disc.rotation.z = Math.PI / 2;
            brakeGroup.add(disc);
            
            const caliper = new THREE.Mesh(this.geometries.brakeCaliper, this.materials.brakeCaliper);
            // Position caliper offset from center
            caliper.position.set(0, 0.12, 0.05);
            caliper.rotation.z = Math.PI / 2;
            brakeGroup.add(caliper);
            
            // Orient brakes same as wheels
            if (type !== 2) brakeGroup.rotation.y = Math.PI / 2;
            else brakeGroup.rotation.z = Math.PI / 2;
            
            // Mirror left/right sides
            if (pos[0] < 0) brakeGroup.rotation.y += Math.PI;
            
            wheelGroup.add(brakeGroup);

            // Tire
            const tire = new THREE.Mesh(wheelGeom, this.materials.wheel);
            if (type !== 2) tire.rotation.y = Math.PI / 2;
            else tire.rotation.z = Math.PI / 2;
            wheelGroup.add(tire);"""

content = content.replace(wheel_logic_old, wheel_logic_new)

old_hl = """        const hl1 = new THREE.Mesh(this.geometries.headLight, this.materials.headLight);
        hl1.position.set(-0.45, type === 2 ? 0.6 : 0.32, type === 2 ? -1.31 : (type === 1 ? -1.41 : -1.36));
        group.add(hl1);
        const hl2 = new THREE.Mesh(this.geometries.headLight, this.materials.headLight);
        hl2.position.set(0.45, type === 2 ? 0.6 : 0.32, type === 2 ? -1.31 : (type === 1 ? -1.41 : -1.36));
        group.add(hl2);"""

new_hl = old_hl + """

        // Headlight Spotlights for "Wow" effect
        if (options.includeUnderglow) {
            const spotIntensity = 8.0;
            const spotDist = 80;
            
            const hlLight1 = new THREE.SpotLight(0xedf2f4, spotIntensity, spotDist, Math.PI / 6, 0.5, 1);
            hlLight1.position.set(-0.45, type === 2 ? 0.6 : 0.32, type === 2 ? -1.31 : (type === 1 ? -1.41 : -1.36));
            
            // Create an object for the light to target
            const targetObject1 = new THREE.Object3D();
            targetObject1.position.set(-0.45, 0, -20);
            group.add(targetObject1);
            hlLight1.target = targetObject1;
            
            group.add(hlLight1);

            const hlLight2 = new THREE.SpotLight(0xedf2f4, spotIntensity, spotDist, Math.PI / 6, 0.5, 1);
            hlLight2.position.set(0.45, type === 2 ? 0.6 : 0.32, type === 2 ? -1.31 : (type === 1 ? -1.41 : -1.36));
            
            const targetObject2 = new THREE.Object3D();
            targetObject2.position.set(0.45, 0, -20);
            group.add(targetObject2);
            hlLight2.target = targetObject2;
            
            group.add(hlLight2);
        }
"""

content = content.replace(old_hl, new_hl)

with open('src/core/PlayerController.js', 'w', encoding='utf-8') as f:
    f.write(content)

# ObstacleManager.js
with open('src/core/ObstacleManager.js', 'r', encoding='utf-8') as f:
    content = f.read()

content = content.replace('carBody: new RoundedBoxGeometry(1.4, 0.35, 2.8, 4, 0.05)', 'carBody: new RoundedBoxGeometry(1.4, 0.35, 2.8, 5, 0.1)')
content = content.replace('carHood: new RoundedBoxGeometry(1.3, 0.25, 1.2, 4, 0.05)', 'carHood: new RoundedBoxGeometry(1.3, 0.25, 1.2, 4, 0.08)')
content = content.replace('carTrunk: new RoundedBoxGeometry(1.3, 0.2, 0.8, 4, 0.05)', 'carTrunk: new RoundedBoxGeometry(1.3, 0.2, 0.8, 4, 0.06)')
content = content.replace('carCabin: new RoundedBoxGeometry(1.1, 0.4, 1.2, 4, 0.05)', 'carCabin: new RoundedBoxGeometry(1.1, 0.4, 1.2, 5, 0.1)')
content = content.replace('carWindow: new RoundedBoxGeometry(1.15, 0.35, 1.1, 4, 0.05)', 'carWindow: new RoundedBoxGeometry(1.15, 0.35, 1.1, 4, 0.08)')

with open('src/core/ObstacleManager.js', 'w', encoding='utf-8') as f:
    f.write(content)

print("Obstacles geometries updated.")
