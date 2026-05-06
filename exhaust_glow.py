import os

with open('src/core/PlayerController.js', 'r', encoding='utf-8') as f:
    content = f.read()

# For Sport car
old_sport_ex = """            const ex1 = new THREE.Mesh(this.geometries.exhaust, silverMaterial);
            ex1.position.set(-0.3, 0.15, 1.35);
            ex1.rotation.x = Math.PI / 2;
            group.add(ex1);
            const ex2 = new THREE.Mesh(this.geometries.exhaust, silverMaterial);
            ex2.position.set(0.3, 0.15, 1.35);
            ex2.rotation.x = Math.PI / 2;
            group.add(ex2);"""

new_sport_ex = old_sport_ex + """
            // Exhaust Glow
            const exGlowGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.05, 16);
            const exGlow1 = new THREE.Mesh(exGlowGeo, neonMaterial);
            exGlow1.position.set(-0.3, 0.15, 1.46);
            exGlow1.rotation.x = Math.PI / 2;
            group.add(exGlow1);
            const exGlow2 = new THREE.Mesh(exGlowGeo, neonMaterial);
            exGlow2.position.set(0.3, 0.15, 1.46);
            exGlow2.rotation.x = Math.PI / 2;
            group.add(exGlow2);
"""

# For SUV
old_suv_ex = """            // Dual Side Exhausts
            for (let i = 0; i < 2; i++) {
                const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.3, 24), silverMaterial);
                exhaust.rotation.z = Math.PI / 2;
                exhaust.position.set((i===0 ? -0.85 : 0.85), 0.25, 0.5);
                group.add(exhaust);
            }"""

new_suv_ex = """            // Dual Side Exhausts with Glow
            for (let i = 0; i < 2; i++) {
                const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.3, 24), silverMaterial);
                exhaust.rotation.z = Math.PI / 2;
                exhaust.position.set((i===0 ? -0.85 : 0.85), 0.25, 0.5);
                group.add(exhaust);
                
                const exGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 16), neonMaterial);
                exGlow.rotation.z = Math.PI / 2;
                exGlow.position.set((i===0 ? -1.01 : 1.01), 0.25, 0.5);
                group.add(exGlow);
            }"""

content = content.replace(old_sport_ex, new_sport_ex)
content = content.replace(old_suv_ex, new_suv_ex)

with open('src/core/PlayerController.js', 'w', encoding='utf-8') as f:
    f.write(content)
print("Added exhaust glows")