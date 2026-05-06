import os

pc_file = 'src/core/PlayerController.js'
with open(pc_file, 'r', encoding='utf-8') as f:
    content = f.read()

# Replace Geometries
old_geoms = """            // Cyber Hypercar (Type 1)
            wedgeBody: new RoundedBoxGeometry(1.42, 0.28, 2.6, 5, 0.08),
            wedgeCabin: new RoundedBoxGeometry(1.0, 0.25, 1.2, 5, 0.08),
            wedgeNose: new RoundedBoxGeometry(1.3, 0.15, 0.9, 4, 0.06),
            wedgeGlass: new RoundedBoxGeometry(0.9, 0.28, 0.8, 4, 0.04),
            wedgeIntake: new RoundedBoxGeometry(0.15, 0.2, 0.6, 3, 0.03),"""

new_geoms = """            // Supercar (Type 1) - High Volume
            wedgeBody: new RoundedBoxGeometry(1.35, 0.35, 2.5, 5, 0.12),
            wedgeCabin: new RoundedBoxGeometry(0.95, 0.4, 1.3, 5, 0.2),
            wedgeNose: new RoundedBoxGeometry(1.25, 0.22, 0.9, 4, 0.1),
            wedgeGlass: new RoundedBoxGeometry(0.85, 0.42, 0.9, 4, 0.1),
            wedgeFender: new RoundedBoxGeometry(0.35, 0.45, 0.8, 5, 0.15),
            wedgeSpoiler: new RoundedBoxGeometry(1.4, 0.05, 0.4, 4, 0.02),
            wedgeSpoilerLeg: new RoundedBoxGeometry(0.05, 0.25, 0.2, 3, 0.02),
            wedgeIntake: new RoundedBoxGeometry(0.2, 0.3, 0.6, 4, 0.05),"""

if old_geoms in content:
    content = content.replace(old_geoms, new_geoms)
else:
    print("Failed to find old geoms")

# Assembly replace
start_marker = "} else if (type === 1) {"
end_marker = "} else if (type === 2) {"
start_idx = content.find(start_marker)
end_idx = content.find(end_marker)

new_assembly = """} else if (type === 1) {
            // VOLUMINOUS SUPERCAR
            const body = new THREE.Mesh(this.geometries.wedgeBody, bodyMaterial);
            body.position.y = 0.25;
            body.castShadow = true;
            group.add(body);

            // Aggressive Nose
            const nose = new THREE.Mesh(this.geometries.wedgeNose, bodyMaterial);
            nose.position.set(0, 0.2, -1.1);
            nose.rotation.x = Math.PI * 0.08;
            nose.castShadow = true;
            group.add(nose);

            // Tall Bubble Cabin
            const cabin = new THREE.Mesh(this.geometries.wedgeCabin, bodyMaterial);
            cabin.position.set(0, 0.45, 0.2);
            cabin.rotation.x = -Math.PI * 0.03;
            cabin.castShadow = true;
            group.add(cabin);

            // Curved Windshield
            const glass = new THREE.Mesh(this.geometries.wedgeGlass, this.materials.window);
            glass.position.set(0, 0.48, -0.15);
            glass.rotation.x = Math.PI * 0.15;
            group.add(glass);

            // Voluminous Fenders (Adds width and height to corners)
            const fenderPositions = [
                [-0.6, 0.3, -0.9], [0.6, 0.3, -0.9], // Front
                [-0.6, 0.35, 0.9], [0.6, 0.35, 0.9]  // Rear
            ];
            fenderPositions.forEach((pos, idx) => {
                const fender = new THREE.Mesh(this.geometries.wedgeFender, bodyMaterial);
                fender.position.set(pos[0], pos[1], pos[2]);
                // Slight tilt for aerodynamics
                fender.rotation.x = idx < 2 ? Math.PI * 0.05 : -Math.PI * 0.02;
                fender.castShadow = true;
                group.add(fender);
            });

            // Deep Side Intakes
            const intakeL = new THREE.Mesh(this.geometries.wedgeIntake, this.materials.darkTrim);
            intakeL.position.set(-0.65, 0.25, 0.1);
            group.add(intakeL);
            const intakeR = new THREE.Mesh(this.geometries.wedgeIntake, this.materials.darkTrim);
            intakeR.position.set(0.65, 0.25, 0.1);
            group.add(intakeR);

            // Massive Rear Spoiler
            const spoiler = new THREE.Mesh(this.geometries.wedgeSpoiler, bodyMaterial);
            spoiler.position.set(0, 0.7, 1.25);
            spoiler.rotation.x = -Math.PI * 0.05;
            group.add(spoiler);

            const legL = new THREE.Mesh(this.geometries.wedgeSpoilerLeg, this.materials.darkTrim);
            legL.position.set(-0.4, 0.55, 1.2);
            group.add(legL);
            const legR = new THREE.Mesh(this.geometries.wedgeSpoilerLeg, this.materials.darkTrim);
            legR.position.set(0.4, 0.55, 1.2);
            group.add(legR);

            // Glowing Cyber Accents
            const trimGeo = new RoundedBoxGeometry(1.3, 0.02, 2.6, 2, 0.01);
            const trim = new THREE.Mesh(trimGeo, neonMaterial);
            trim.position.set(0, 0.18, 0);
            group.add(trim);

            const centerStripe = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.02, 2.6, 2, 0.01), neonMaterial);
            centerStripe.position.set(0, 0.45, 0.1);
            group.add(centerStripe);

            // Quad Exhausts
            for (let i = 0; i < 4; i++) {
                const ex = new THREE.Mesh(this.geometries.exhaust, silverMaterial);
                ex.scale.set(0.7, 0.7, 0.7);
                ex.position.set((i - 1.5) * 0.2, 0.25, 1.35);
                ex.rotation.x = Math.PI / 2;
                group.add(ex);
                
                const exGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 16), neonMaterial);
                exGlow.position.set((i - 1.5) * 0.2, 0.25, 1.4);
                exGlow.rotation.x = Math.PI / 2;
                group.add(exGlow);
            }
        """

if start_idx != -1 and end_idx != -1:
    content = content[:start_idx] + new_assembly + content[end_idx:]
else:
    print("Failed to find assembly markers")

# Materials update
old_body_mat = """            body: new THREE.MeshPhysicalMaterial({ 
                color: 0x2a2a2a,
                roughness: 0.2,
                metalness: 0.7,
                clearcoat: 1.0,
                clearcoatRoughness: 0.1
            }),"""

new_body_mat = """            body: new THREE.MeshPhysicalMaterial({ 
                color: 0x2a2a2a,
                roughness: 0.15,
                metalness: 0.8,
                clearcoat: 1.0,
                clearcoatRoughness: 0.05,
                sheen: 1.0,
                sheenRoughness: 0.2,
                sheenColor: new THREE.Color(0xffffff)
            }),"""

if old_body_mat in content:
    content = content.replace(old_body_mat, new_body_mat)
else:
    print("Failed to find old material")

with open(pc_file, 'w', encoding='utf-8') as f:
    f.write(content)
print("Updated Car 2 to have volume and WOW factor")
