import os

def replace_text(filename, old_str, new_str):
    with open(filename, 'r', encoding='utf-8') as f:
        content = f.read()
    content = content.replace(old_str, new_str)
    with open(filename, 'w', encoding='utf-8') as f:
        f.write(content)

# PlayerController modifications
pc_file = 'src/core/PlayerController.js'

texture_code = """        // Create elliptical underglow gradient texture
        const glowCanvas = document.createElement('canvas');
        glowCanvas.width = 256;
        glowCanvas.height = 512;
        const ctx = glowCanvas.getContext('2d');
        ctx.translate(128, 256);
        ctx.scale(1, 2);
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 128);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.8)');
        gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.2)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(-128, -128, 256, 256);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        this.underglowTexture = new THREE.CanvasTexture(glowCanvas);

        this.materials = {"""

replace_text(pc_file, '        this.materials = {', texture_code)

old_wedge_geom = """            // Cyber Wedge (Type 1)
            wedgeBody: new RoundedBoxGeometry(1.4, 0.35, 2.8, 4, 0.06),
            wedgeCabin: new RoundedBoxGeometry(1.1, 0.4, 1.4, 4, 0.06),
            wedgeNose: new RoundedBoxGeometry(1.4, 0.15, 0.8, 3, 0.04),
            techPanel: new RoundedBoxGeometry(0.3, 0.05, 0.5, 2, 0.01),"""

new_wedge_geom = """            // Cyber Hypercar (Type 1)
            wedgeBody: new RoundedBoxGeometry(1.42, 0.28, 2.6, 5, 0.08),
            wedgeCabin: new RoundedBoxGeometry(1.0, 0.25, 1.2, 5, 0.08),
            wedgeNose: new RoundedBoxGeometry(1.3, 0.15, 0.9, 4, 0.06),
            wedgeGlass: new RoundedBoxGeometry(0.9, 0.28, 0.8, 4, 0.04),
            wedgeIntake: new RoundedBoxGeometry(0.15, 0.2, 0.6, 3, 0.03),"""

replace_text(pc_file, old_wedge_geom, new_wedge_geom)

with open(pc_file, 'r', encoding='utf-8') as f:
    content = f.read()

start_marker = "} else if (type === 1) {"
end_marker = "} else if (type === 2) {"

new_car1_body = """} else if (type === 1) {
            // CYBER HYPERCAR
            const body = new THREE.Mesh(this.geometries.wedgeBody, bodyMaterial);
            body.position.y = 0.22;
            body.castShadow = true;
            group.add(body);

            // Sleek nose
            const nose = new THREE.Mesh(this.geometries.wedgeNose, bodyMaterial);
            nose.position.set(0, 0.18, -1.2);
            nose.rotation.x = Math.PI * 0.06;
            nose.castShadow = true;
            group.add(nose);

            // Sleek Cabin (Roof/Rear)
            const cabin = new THREE.Mesh(this.geometries.wedgeCabin, bodyMaterial);
            cabin.position.set(0, 0.4, 0.3);
            cabin.rotation.x = -Math.PI * 0.02;
            cabin.castShadow = true;
            group.add(cabin);

            // Windshield
            const glass = new THREE.Mesh(this.geometries.wedgeGlass, this.materials.window);
            glass.position.set(0, 0.42, -0.25);
            glass.rotation.x = Math.PI * 0.12;
            group.add(glass);

            // Side Intakes
            const intakeL = new THREE.Mesh(this.geometries.wedgeIntake, this.materials.darkTrim);
            intakeL.position.set(-0.7, 0.25, 0.2);
            intakeL.rotation.y = -Math.PI * 0.05;
            group.add(intakeL);
            
            const intakeR = new THREE.Mesh(this.geometries.wedgeIntake, this.materials.darkTrim);
            intakeR.position.set(0.7, 0.25, 0.2);
            intakeR.rotation.y = Math.PI * 0.05;
            group.add(intakeR);

            // Glowing Lines (Side)
            const stripeGeo = new RoundedBoxGeometry(1.44, 0.02, 2.0, 2, 0.01);
            const stripe = new THREE.Mesh(stripeGeo, neonMaterial);
            stripe.position.set(0, 0.18, 0);
            group.add(stripe);

            // Central Neon Strip (Tron style)
            const centerStripe = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.02, 2.6, 2, 0.01), neonMaterial);
            centerStripe.position.set(0, 0.38, 0.1);
            group.add(centerStripe);

            // Interior
            const seatL = new THREE.Mesh(this.geometries.seat, this.materials.interior);
            seatL.position.set(-0.25, 0.3, 0.1);
            group.add(seatL);
            const seatR = new THREE.Mesh(this.geometries.seat, this.materials.interior);
            seatR.position.set(0.25, 0.3, 0.1);
            group.add(seatR);
            const wheel = new THREE.Mesh(this.geometries.steeringWheel, this.materials.interior);
            wheel.position.set(-0.25, 0.4, -0.2);
            wheel.rotation.x = Math.PI * 0.15;
            group.add(wheel);

            // Cyber Fin (Rear aerodynamic fin)
            const cyberFin = new THREE.Mesh(new RoundedBoxGeometry(0.04, 0.2, 0.8, 2, 0.01), bodyMaterial);
            cyberFin.position.set(0, 0.55, 0.8);
            cyberFin.rotation.x = -Math.PI * 0.05;
            group.add(cyberFin);
            
            // Fin glow edge
            const finGlow = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.21, 0.05, 2, 0.01), neonMaterial);
            finGlow.position.set(0, 0.58, 1.15);
            finGlow.rotation.x = -Math.PI * 0.05;
            group.add(finGlow);
        """

idx_start = content.find(start_marker)
idx_end = content.find(end_marker)
if idx_start != -1 and idx_end != -1:
    content = content[:idx_start] + new_car1_body + content[idx_end:]

# Replace the specific taillight/headlight coordinates for car 1
content = content.replace("type === 1 ? 1.41 : 1.36", "type === 1 ? 1.28 : 1.36")
content = content.replace("type === 1 ? 1.42 : 1.37", "type === 1 ? 1.29 : 1.37")
content = content.replace("type === 1 ? -1.41 : -1.36", "type === 1 ? -1.28 : -1.36")
content = content.replace("type === 1 ? -1.42 : -1.37", "type === 1 ? -1.29 : -1.37")

with open(pc_file, 'w', encoding='utf-8') as f:
    f.write(content)

old_glow = """            const underglowPlaneGeom = new THREE.PlaneGeometry(1.6, 3.0);
            const underglowPlaneMat = new THREE.MeshBasicMaterial({
                color: neonColor,
                transparent: true,
                opacity: 0.15,
                side: THREE.DoubleSide
            });"""

new_glow = """            const underglowPlaneGeom = new THREE.PlaneGeometry(2.6, 4.8);
            const underglowPlaneMat = new THREE.MeshBasicMaterial({
                color: neonColor,
                transparent: true,
                opacity: 0.5,
                map: this.underglowTexture,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
                side: THREE.DoubleSide
            });"""

replace_text(pc_file, old_glow, new_glow)

# ObstacleManager Modifications
om_file = 'src/core/ObstacleManager.js'

om_texture_code = """        // Create elliptical underglow gradient texture
        const glowCanvas = document.createElement('canvas');
        glowCanvas.width = 256;
        glowCanvas.height = 512;
        const ctx = glowCanvas.getContext('2d');
        ctx.translate(128, 256);
        ctx.scale(1, 2);
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 128);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.8)');
        gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.2)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(-128, -128, 256, 256);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        this.underglowTexture = new THREE.CanvasTexture(glowCanvas);

        this.geometries = {"""

replace_text(om_file, '        this.geometries = {', om_texture_code)

om_old_glow = """            const underglowPlaneGeom = new THREE.PlaneGeometry(1.4, 2.8);
            const underglowPlaneMat = new THREE.MeshBasicMaterial({
                color: neonColor,
                transparent: true,
                opacity: 0.5,
                side: THREE.DoubleSide
            });"""

om_new_glow = """            const underglowPlaneGeom = new THREE.PlaneGeometry(2.4, 4.4);
            const underglowPlaneMat = new THREE.MeshBasicMaterial({
                color: neonColor,
                transparent: true,
                opacity: 0.6,
                map: this.underglowTexture,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
                side: THREE.DoubleSide
            });"""

replace_text(om_file, om_old_glow, om_new_glow)
print("Updated Car 1 and Underglow")