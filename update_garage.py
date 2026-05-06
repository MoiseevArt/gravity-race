import os

file_path = 'src/core/CarSelectionManager.js'
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

if 'RoundedBoxGeometry' not in content:
    content = content.replace("import * as THREE from 'three';", "import * as THREE from 'three';\nimport { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';")

content = content.replace('new THREE.BoxGeometry(0.1, 2, 3)', 'new RoundedBoxGeometry(0.1, 2, 3, 2, 0.02)')
content = content.replace('new THREE.BoxGeometry(0.8, 15, 0.8)', 'new RoundedBoxGeometry(0.8, 15, 0.8, 2, 0.05)')
content = content.replace('new THREE.BoxGeometry(0.2, 15, 0.2)', 'new RoundedBoxGeometry(0.2, 15, 0.2, 2, 0.02)')
content = content.replace('new THREE.BoxGeometry(1.5, 1.5, 1.5)', 'new RoundedBoxGeometry(1.5, 1.5, 1.5, 4, 0.05)')
content = content.replace('new THREE.BoxGeometry(1.2, 1.5, 0.6)', 'new RoundedBoxGeometry(1.2, 1.5, 0.6, 4, 0.05)')
content = content.replace('new THREE.BoxGeometry(1.1, 0.18, 0.05)', 'new RoundedBoxGeometry(1.1, 0.18, 0.05, 2, 0.01)')
content = content.replace('new THREE.BoxGeometry(1.0, 0.8, 0.5)', 'new RoundedBoxGeometry(1.0, 0.8, 0.5, 4, 0.05)')
content = content.replace('new THREE.BoxGeometry(1.5, 0.5, 1.5)', 'new RoundedBoxGeometry(1.5, 0.5, 1.5, 4, 0.05)')
content = content.replace('new THREE.BoxGeometry(1.5, 0.1, 1.5)', 'new RoundedBoxGeometry(1.5, 0.1, 1.5, 4, 0.02)')

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)
print('Updated CarSelectionManager.js')