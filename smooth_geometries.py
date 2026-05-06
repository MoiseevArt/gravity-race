import os
import re

files_to_process = [
    'src/core/PlayerController.js',
    'src/core/ObstacleManager.js',
    'src/core/CarSelectionManager.js',
    'src/core/GravitySystem.js',
    'src/core/ParticleSystem.js',
    'src/core/RoadManager.js'
]

def replacer(match):
    w, h, d = match.groups()
    radius = '0.01'
    if float(w) > 1.0 or float(d) > 1.0 or float(h) > 1.0:
        radius = '0.02'
    return f'new RoundedBoxGeometry({w}, {h}, {d}, 2, {radius})'

for file_path in files_to_process:
    if not os.path.exists(file_path):
        continue
        
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Ensure import is present if we are adding RoundedBoxGeometry
    if 'RoundedBoxGeometry' not in content and 'BoxGeometry' in content:
        content = content.replace("import * as THREE from 'three';", "import * as THREE from 'three';\nimport { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';")

    new_content = re.sub(r'new\s+THREE\.BoxGeometry\(\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)\s*\)', replacer, content)
    
    # Smooth Cylinders
    new_content = re.sub(r'new\s+THREE\.CylinderGeometry\(\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*8\s*\)', r'new THREE.CylinderGeometry(\1, \2, \3, 24)', new_content)
    new_content = re.sub(r'new\s+THREE\.CylinderGeometry\(\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*12\s*\)', r'new THREE.CylinderGeometry(\1, \2, \3, 32)', new_content)
    
    # Smooth Torus
    new_content = re.sub(r'new\s+THREE\.TorusGeometry\(\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*12\s*,\s*24\s*\)', r'new THREE.TorusGeometry(\1, \2, 16, 48)', new_content)

    if new_content != content:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f'Updated {file_path}')
