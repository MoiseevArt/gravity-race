import re
import os

def update_player_controller():
    with open('src/core/PlayerController.js', 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. Imports
    if 'RoundedBoxGeometry' not in content:
        content = content.replace("import * as THREE from 'three';", "import * as THREE from 'three';\nimport { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';")

    # 2. Geometries
    content = content.replace('new THREE.BoxGeometry(1.3, 0.25, 2.7)', 'new RoundedBoxGeometry(1.3, 0.25, 2.7, 4, 0.05)')
    content = content.replace('new THREE.BoxGeometry(1.2, 0.2, 0.9)', 'new RoundedBoxGeometry(1.2, 0.2, 0.9, 4, 0.05)')
    content = content.replace('new THREE.BoxGeometry(1.0, 0.3, 1.1)', 'new RoundedBoxGeometry(1.0, 0.3, 1.1, 4, 0.05)')
    content = content.replace('new THREE.BoxGeometry(0.95, 0.35, 0.6)', 'new RoundedBoxGeometry(0.95, 0.35, 0.6, 2, 0.02)')
    content = content.replace('new THREE.BoxGeometry(0.95, 0.3, 0.7)', 'new RoundedBoxGeometry(0.95, 0.3, 0.7, 2, 0.02)')
    content = content.replace('new THREE.BoxGeometry(1.4, 0.05, 0.4)', 'new RoundedBoxGeometry(1.4, 0.05, 0.4, 2, 0.01)')
    
    # Cyber Wedge
    content = content.replace('new THREE.BoxGeometry(1.4, 0.35, 2.8)', 'new RoundedBoxGeometry(1.4, 0.35, 2.8, 4, 0.05)')
    content = content.replace('new THREE.BoxGeometry(1.1, 0.4, 1.4)', 'new RoundedBoxGeometry(1.1, 0.4, 1.4, 4, 0.05)')
    content = content.replace('new THREE.BoxGeometry(1.4, 0.15, 0.8)', 'new RoundedBoxGeometry(1.4, 0.15, 0.8, 4, 0.05)')
    
    # Heavy SUV
    content = content.replace('new THREE.BoxGeometry(1.5, 0.5, 2.6)', 'new RoundedBoxGeometry(1.5, 0.5, 2.6, 4, 0.08)')
    content = content.replace('new THREE.BoxGeometry(1.4, 0.5, 1.6)', 'new RoundedBoxGeometry(1.4, 0.5, 1.6, 4, 0.08)')
    content = content.replace('new THREE.BoxGeometry(1.6, 0.3, 0.3)', 'new RoundedBoxGeometry(1.6, 0.3, 0.3, 4, 0.05)')
    content = content.replace('new THREE.BoxGeometry(1.2, 0.4, 0.1)', 'new RoundedBoxGeometry(1.2, 0.4, 0.1, 4, 0.02)')
    content = content.replace('new THREE.CylinderGeometry(0.45, 0.45, 0.4, 16)', 'new THREE.CylinderGeometry(0.45, 0.45, 0.4, 32)')
    
    # Muscle Car
    content = content.replace('new THREE.BoxGeometry(1.4, 0.3, 2.8)', 'new RoundedBoxGeometry(1.4, 0.3, 2.8, 4, 0.06)')
    content = content.replace('new THREE.BoxGeometry(1.3, 0.15, 1.2)', 'new RoundedBoxGeometry(1.3, 0.15, 1.2, 4, 0.04)')
    content = content.replace('new THREE.BoxGeometry(1.1, 0.3, 1.0)', 'new RoundedBoxGeometry(1.1, 0.3, 1.0, 4, 0.05)')
    
    # Common
    content = content.replace('new THREE.CylinderGeometry(0.15, 0.15, 0.25, 16)', 'new THREE.CylinderGeometry(0.15, 0.15, 0.25, 32)')
    content = content.replace('new THREE.TorusGeometry(0.22, 0.08, 12, 24)', 'new THREE.TorusGeometry(0.22, 0.08, 16, 32)')
    content = content.replace('new THREE.TorusGeometry(0.18, 0.01, 8, 32)', 'new THREE.TorusGeometry(0.18, 0.01, 16, 64)')
    
    # 3. Materials
    content = content.replace('new THREE.MeshStandardMaterial({ \n                color: 0x2a2a2a,\n                roughness: 0.1,\n                metalness: 0.9\n            })', 
                              'new THREE.MeshPhysicalMaterial({ \n                color: 0x2a2a2a,\n                roughness: 0.2,\n                metalness: 0.7,\n                clearcoat: 1.0,\n                clearcoatRoughness: 0.1\n            })')
    
    # 4. LOD Implementation in createCarMesh
    # Find return group;
    lod_code = """
        // LOD Implementation
        const lod = new THREE.LOD();
        lod.addLevel(group, 0);

        // Create low-poly fallback for distance
        const lowDetailGroup = new THREE.Group();
        const lowGeo = new THREE.BoxGeometry(1.4, 0.4, 2.8);
        const lowMat = new THREE.MeshStandardMaterial({ color: neonColor, roughness: 0.5, metalness: 0.5 });
        const lowMesh = new THREE.Mesh(lowGeo, lowMat);
        lowMesh.position.y = 0.3;
        lowDetailGroup.add(lowMesh);
        
        lod.addLevel(lowDetailGroup, 50);
        
        lod.userData = group.userData;
        
        return lod;
"""
    if '// LOD Implementation' not in content:
        content = content.replace('return group;', lod_code)

    # 5. LOD update in update method
    update_method = "        // Forward movement"
    lod_update = "        if (this.mesh && this.mesh.isLOD) {\n            this.mesh.update(this.game.camera);\n        }\n\n        // Forward movement"
    if 'this.mesh.update(this.game.camera);' not in content:
        content = content.replace(update_method, lod_update)

    with open('src/core/PlayerController.js', 'w', encoding='utf-8') as f:
        f.write(content)
        
def update_obstacle_manager():
    with open('src/core/ObstacleManager.js', 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. Imports
    if 'RoundedBoxGeometry' not in content:
        content = content.replace("import * as THREE from 'three';", "import * as THREE from 'three';\nimport { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';")

    # 2. Geometries
    content = content.replace('carBody: new THREE.BoxGeometry(1.4, 0.35, 2.8)', 'carBody: new RoundedBoxGeometry(1.4, 0.35, 2.8, 4, 0.05)')
    content = content.replace('carHood: new THREE.BoxGeometry(1.3, 0.25, 1.2)', 'carHood: new RoundedBoxGeometry(1.3, 0.25, 1.2, 4, 0.05)')
    content = content.replace('carTrunk: new THREE.BoxGeometry(1.3, 0.2, 0.8)', 'carTrunk: new RoundedBoxGeometry(1.3, 0.2, 0.8, 4, 0.05)')
    content = content.replace('carCabin: new THREE.BoxGeometry(1.1, 0.4, 1.2)', 'carCabin: new RoundedBoxGeometry(1.1, 0.4, 1.2, 4, 0.05)')
    content = content.replace('carWheel: new THREE.CylinderGeometry(0.35, 0.35, 0.3, 12)', 'carWheel: new THREE.CylinderGeometry(0.35, 0.35, 0.3, 24)')
    
    # 3. Materials
    content = content.replace('new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.2, metalness: 0.8 })',
                              'new THREE.MeshPhysicalMaterial({ color: 0x2a2a2a, roughness: 0.2, metalness: 0.7, clearcoat: 0.8, clearcoatRoughness: 0.2 })')
    
    # 4. LOD Implementation in createObstacleMesh
    # Find return mesh;
    lod_code = """
        // LOD Implementation
        const lod = new THREE.LOD();
        lod.addLevel(mesh, 0);

        // Create low-poly fallback
        const lowDetailGroup = new THREE.Group();
        const lowMat = new THREE.MeshBasicMaterial({ color: 0x222222 });
        let lowGeo;
        if (type === 'car') {
            lowGeo = new THREE.BoxGeometry(1.4, 0.5, 2.8);
        } else if (type === 'rock') {
            lowGeo = new THREE.BoxGeometry(1.5, 1.5, 1.5);
        } else {
            lowGeo = new THREE.BoxGeometry(1, 1, 1);
        }
        const lowMesh = new THREE.Mesh(lowGeo, lowMat);
        lowMesh.position.y = 0.5;
        lowDetailGroup.add(lowMesh);
        
        lod.addLevel(lowDetailGroup, 60);
        
        return lod;
"""
    if '// LOD Implementation' not in content:
        content = content.replace('return mesh;', lod_code)

    # 5. LOD update in update method
    # find `obstacle.mesh.traverse((child) => {`
    # wait, traversing is done for animations, we should update LOD too.
    update_lod = "            if (obstacle.mesh && obstacle.mesh.isLOD) {\n                obstacle.mesh.update(this.game.camera);\n            }\n            \n            // Apply animations"
    if 'obstacle.mesh.update(this.game.camera)' not in content:
        content = content.replace('            // Apply animations', update_lod)

    with open('src/core/ObstacleManager.js', 'w', encoding='utf-8') as f:
        f.write(content)

update_player_controller()
update_obstacle_manager()
print("Updated successfully")
import re
import os

project_dir = os.path.dirname(os.path.abspath(__file__))

def update_player_controller():
    file_path = os.path.join(project_dir, 'src', 'core', 'PlayerController.js')
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. Imports
    if 'RoundedBoxGeometry' not in content:
        content = content.replace("import * as THREE from 'three';", "import * as THREE from 'three';\nimport { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';")

    # 2. Geometries
    content = content.replace('new THREE.BoxGeometry(1.3, 0.25, 2.7)', 'new RoundedBoxGeometry(1.3, 0.25, 2.7, 4, 0.05)')
    content = content.replace('new THREE.BoxGeometry(1.2, 0.2, 0.9)', 'new RoundedBoxGeometry(1.2, 0.2, 0.9, 4, 0.05)')
    content = content.replace('new THREE.BoxGeometry(1.0, 0.3, 1.1)', 'new RoundedBoxGeometry(1.0, 0.3, 1.1, 4, 0.05)')
    content = content.replace('new THREE.BoxGeometry(0.95, 0.35, 0.6)', 'new RoundedBoxGeometry(0.95, 0.35, 0.6, 2, 0.02)')
    content = content.replace('new THREE.BoxGeometry(0.95, 0.3, 0.7)', 'new RoundedBoxGeometry(0.95, 0.3, 0.7, 2, 0.02)')
    content = content.replace('new THREE.BoxGeometry(1.4, 0.05, 0.4)', 'new RoundedBoxGeometry(1.4, 0.05, 0.4, 2, 0.01)')
    
    # Cyber Wedge
    content = content.replace('new THREE.BoxGeometry(1.4, 0.35, 2.8)', 'new RoundedBoxGeometry(1.4, 0.35, 2.8, 4, 0.05)')
    content = content.replace('new THREE.BoxGeometry(1.1, 0.4, 1.4)', 'new RoundedBoxGeometry(1.1, 0.4, 1.4, 4, 0.05)')
    content = content.replace('new THREE.BoxGeometry(1.4, 0.15, 0.8)', 'new RoundedBoxGeometry(1.4, 0.15, 0.8, 4, 0.05)')
    
    # Heavy SUV
    content = content.replace('new THREE.BoxGeometry(1.5, 0.5, 2.6)', 'new RoundedBoxGeometry(1.5, 0.5, 2.6, 4, 0.08)')
    content = content.replace('new THREE.BoxGeometry(1.4, 0.5, 1.6)', 'new RoundedBoxGeometry(1.4, 0.5, 1.6, 4, 0.08)')
    content = content.replace('new THREE.BoxGeometry(1.6, 0.3, 0.3)', 'new RoundedBoxGeometry(1.6, 0.3, 0.3, 4, 0.05)')
    content = content.replace('new THREE.BoxGeometry(1.2, 0.4, 0.1)', 'new RoundedBoxGeometry(1.2, 0.4, 0.1, 4, 0.02)')
    content = content.replace('new THREE.CylinderGeometry(0.45, 0.45, 0.4, 16)', 'new THREE.CylinderGeometry(0.45, 0.45, 0.4, 32)')
    
    # Muscle Car
    content = content.replace('new THREE.BoxGeometry(1.4, 0.3, 2.8)', 'new RoundedBoxGeometry(1.4, 0.3, 2.8, 4, 0.06)')
    content = content.replace('new THREE.BoxGeometry(1.3, 0.15, 1.2)', 'new RoundedBoxGeometry(1.3, 0.15, 1.2, 4, 0.04)')
    content = content.replace('new THREE.BoxGeometry(1.1, 0.3, 1.0)', 'new RoundedBoxGeometry(1.1, 0.3, 1.0, 4, 0.05)')
    
    # Common
    content = content.replace('new THREE.CylinderGeometry(0.15, 0.15, 0.25, 16)', 'new THREE.CylinderGeometry(0.15, 0.15, 0.25, 32)')
    content = content.replace('new THREE.TorusGeometry(0.22, 0.08, 12, 24)', 'new THREE.TorusGeometry(0.22, 0.08, 16, 32)')
    content = content.replace('new THREE.TorusGeometry(0.18, 0.01, 8, 32)', 'new THREE.TorusGeometry(0.18, 0.01, 16, 64)')
    
    # 3. Materials
    content = content.replace('new THREE.MeshStandardMaterial({ \n                color: 0x2a2a2a,\n                roughness: 0.1,\n                metalness: 0.9\n            })', 
                              'new THREE.MeshPhysicalMaterial({ \n                color: 0x2a2a2a,\n                roughness: 0.2,\n                metalness: 0.7,\n                clearcoat: 1.0,\n                clearcoatRoughness: 0.1\n            })')
    
    # 4. LOD Implementation in createCarMesh
    # Find return group;
    lod_code = """
        // LOD Implementation
        const lod = new THREE.LOD();
        lod.addLevel(group, 0);

        // Create low-poly fallback for distance
        const lowDetailGroup = new THREE.Group();
        const lowGeo = new THREE.BoxGeometry(1.4, 0.4, 2.8);
        const lowMat = new THREE.MeshStandardMaterial({ color: neonColor, roughness: 0.5, metalness: 0.5 });
        const lowMesh = new THREE.Mesh(lowGeo, lowMat);
        lowMesh.position.y = 0.3;
        lowDetailGroup.add(lowMesh);
        
        lod.addLevel(lowDetailGroup, 50);
        
        lod.userData = group.userData;
        
        return lod;
"""
    if '// LOD Implementation' not in content:
        content = content.replace('return group;', lod_code)

    # 5. LOD update in update method
    update_method = "        // Forward movement"
    lod_update = "        if (this.mesh && this.mesh.isLOD) {\n            this.mesh.update(this.game.camera);\n        }\n\n        // Forward movement"
    if 'this.mesh.update(this.game.camera);' not in content:
        content = content.replace(update_method, lod_update)

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)
        
def update_obstacle_manager():
    file_path = os.path.join(project_dir, 'src', 'core', 'ObstacleManager.js')
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. Imports
    if 'RoundedBoxGeometry' not in content:
        content = content.replace("import * as THREE from 'three';", "import * as THREE from 'three';\nimport { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';")

    # 2. Geometries
    content = content.replace('carBody: new THREE.BoxGeometry(1.4, 0.35, 2.8)', 'carBody: new RoundedBoxGeometry(1.4, 0.35, 2.8, 4, 0.05)')
    content = content.replace('carHood: new THREE.BoxGeometry(1.3, 0.25, 1.2)', 'carHood: new RoundedBoxGeometry(1.3, 0.25, 1.2, 4, 0.05)')
    content = content.replace('carTrunk: new THREE.BoxGeometry(1.3, 0.2, 0.8)', 'carTrunk: new RoundedBoxGeometry(1.3, 0.2, 0.8, 4, 0.05)')
    content = content.replace('carCabin: new THREE.BoxGeometry(1.1, 0.4, 1.2)', 'carCabin: new RoundedBoxGeometry(1.1, 0.4, 1.2, 4, 0.05)')
    content = content.replace('carWheel: new THREE.CylinderGeometry(0.35, 0.35, 0.3, 12)', 'carWheel: new THREE.CylinderGeometry(0.35, 0.35, 0.3, 24)')
    
    # 3. Materials
    content = content.replace('new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.2, metalness: 0.8 })',
                              'new THREE.MeshPhysicalMaterial({ color: 0x2a2a2a, roughness: 0.2, metalness: 0.7, clearcoat: 0.8, clearcoatRoughness: 0.2 })')
    
    # 4. LOD Implementation in createObstacleMesh
    # Find return mesh;
    lod_code = """
        // LOD Implementation
        const lod = new THREE.LOD();
        lod.addLevel(mesh, 0);

        // Create low-poly fallback
        const lowDetailGroup = new THREE.Group();
        const lowMat = new THREE.MeshBasicMaterial({ color: 0x222222 });
        let lowGeo;
        if (type === 'car') {
            lowGeo = new THREE.BoxGeometry(1.4, 0.5, 2.8);
        } else if (type === 'rock') {
            lowGeo = new THREE.BoxGeometry(1.5, 1.5, 1.5);
        } else {
            lowGeo = new THREE.BoxGeometry(1, 1, 1);
        }
        const lowMesh = new THREE.Mesh(lowGeo, lowMat);
        lowMesh.position.y = 0.5;
        lowDetailGroup.add(lowMesh);
        
        lod.addLevel(lowDetailGroup, 60);
        
        return lod;
"""
    if '// LOD Implementation' not in content:
        content = content.replace('return mesh;', lod_code)

    # 5. LOD update in update method
    # find `obstacle.mesh.traverse((child) => {`
    # wait, traversing is done for animations, we should update LOD too.
    update_lod = "            if (obstacle.mesh && obstacle.mesh.isLOD) {\n                obstacle.mesh.update(this.game.camera);\n            }\n            \n            // Apply animations"
    if 'obstacle.mesh.update(this.game.camera)' not in content:
        content = content.replace('            // Apply animations', update_lod)

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)

update_player_controller()
update_obstacle_manager()
print("Updated successfully")