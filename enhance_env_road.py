import os

file_path = 'src/core/RoadManager.js'
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Add procedural texture for the road
init_start = "    initResources() {"
init_repl = """    initResources() {
        // Create a canvas for procedural road texture
        const roadCanvas = document.createElement('canvas');
        roadCanvas.width = 512;
        roadCanvas.height = 512;
        const rctx = roadCanvas.getContext('2d');
        
        // Base road color
        rctx.fillStyle = '#101015';
        rctx.fillRect(0, 0, 512, 512);
        
        // Draw grid lines
        rctx.strokeStyle = '#202028';
        rctx.lineWidth = 4;
        for(let i=0; i<=512; i+=64) {
            rctx.beginPath(); rctx.moveTo(i, 0); rctx.lineTo(i, 512); rctx.stroke();
            rctx.beginPath(); rctx.moveTo(0, i); rctx.lineTo(512, i); rctx.stroke();
        }
        // Add some noise/dirt
        for(let i=0; i<5000; i++) {
            rctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.1)';
            rctx.fillRect(Math.random()*512, Math.random()*512, 2, 2);
        }

        const roadTexture = new THREE.CanvasTexture(roadCanvas);
        roadTexture.wrapS = THREE.RepeatWrapping;
        roadTexture.wrapT = THREE.RepeatWrapping;
        roadTexture.repeat.set(4, CONSTANTS.ROAD_LENGTH / 4);
        
        // Normal map approximation (we just use the same canvas to break up reflections)
        const normalTexture = new THREE.CanvasTexture(roadCanvas);
        normalTexture.wrapS = THREE.RepeatWrapping;
        normalTexture.wrapT = THREE.RepeatWrapping;
        normalTexture.repeat.set(4, CONSTANTS.ROAD_LENGTH / 4);
"""

if init_start in content and "roadTexture =" not in content:
    content = content.replace(init_start, init_repl)

# Update road material
old_mat = """        this.roadMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x1a1a25,
            roughness: 0.2,
            metalness: 0.8,
            emissive: 0x000000
        });"""

new_mat = """        this.roadMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x1a1a25,
            roughness: 0.2,
            metalness: 0.8,
            map: roadTexture,
            bumpMap: normalTexture,
            bumpScale: 0.02,
            emissive: 0x000000
        });"""

if old_mat in content:
    content = content.replace(old_mat, new_mat)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Road material upgraded.")
