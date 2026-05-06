import os

# 1. Update RoadManager.js
with open('src/core/RoadManager.js', 'r', encoding='utf-8') as f:
    road_content = f.read()

# Add Grid Texture generation in initResources
grid_texture_code = """
        // Grid Texture for Road
        const gridCanvas = document.createElement('canvas');
        gridCanvas.width = 512;
        gridCanvas.height = 512;
        const ctxGrid = gridCanvas.getContext('2d');
        ctxGrid.fillStyle = '#ffffff'; // shiny base
        ctxGrid.fillRect(0, 0, 512, 512);
        ctxGrid.strokeStyle = '#222222'; // matte lines
        ctxGrid.lineWidth = 4;
        for(let i=0; i<=512; i+=64) {
            ctxGrid.beginPath(); ctxGrid.moveTo(i, 0); ctxGrid.lineTo(i, 512); ctxGrid.stroke();
            ctxGrid.beginPath(); ctxGrid.moveTo(0, i); ctxGrid.lineTo(512, i); ctxGrid.stroke();
        }
        this.roadRoughness = new THREE.CanvasTexture(gridCanvas);
        this.roadRoughness.wrapS = THREE.RepeatWrapping;
        this.roadRoughness.wrapT = THREE.RepeatWrapping;
        this.roadRoughness.repeat.set(4, 20);

        // Geometries
"""
road_content = road_content.replace("// Geometries", grid_texture_code)

old_road_mat = """        // Materials
        this.roadMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x1a1a25,
            roughness: 0.2,
            metalness: 0.8,
            emissive: 0x000000
        });"""

new_road_mat = """        // Materials
        this.roadMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x151520,
            roughness: 0.2,
            roughnessMap: this.roadRoughness,
            metalness: 0.9,
            emissive: 0x000000
        });"""
road_content = road_content.replace(old_road_mat, new_road_mat)

# Make corners and sciFi panels smoother
road_content = road_content.replace('cornerOutline: new RoundedBoxGeometry(0.8, CONSTANTS.ROAD_LENGTH, 0.08, 2, 0.02)', 'cornerOutline: new RoundedBoxGeometry(0.8, CONSTANTS.ROAD_LENGTH, 0.08, 4, 0.04)')
road_content = road_content.replace('corner: new RoundedBoxGeometry(0.5, CONSTANTS.ROAD_LENGTH, 0.1, 2, 0.02)', 'corner: new RoundedBoxGeometry(0.5, CONSTANTS.ROAD_LENGTH, 0.1, 4, 0.04)')
road_content = road_content.replace('innerCorner: new RoundedBoxGeometry(0.15, CONSTANTS.ROAD_LENGTH, 0.12, 2, 0.02)', 'innerCorner: new RoundedBoxGeometry(0.15, CONSTANTS.ROAD_LENGTH, 0.12, 4, 0.06)')
road_content = road_content.replace('ringHoriz: new RoundedBoxGeometry(CONSTANTS.ROAD_WIDTH + 0.5, 0.5, 0.2, 4, 0.05)', 'ringHoriz: new RoundedBoxGeometry(CONSTANTS.ROAD_WIDTH + 0.5, 0.5, 0.2, 6, 0.1)')
road_content = road_content.replace('ringVert: new RoundedBoxGeometry(0.5, CONSTANTS.ROAD_WIDTH + 0.5, 0.2, 4, 0.05)', 'ringVert: new RoundedBoxGeometry(0.5, CONSTANTS.ROAD_WIDTH + 0.5, 0.2, 6, 0.1)')
road_content = road_content.replace('sciFiPanel: new RoundedBoxGeometry(2, 4, 0.2, 4, 0.05)', 'sciFiPanel: new RoundedBoxGeometry(2, 4, 0.2, 5, 0.1)')
road_content = road_content.replace('sciFiVent: new THREE.CylinderGeometry(0.5, 0.5, 0.2, 16)', 'sciFiVent: new THREE.CylinderGeometry(0.5, 0.5, 0.2, 32)')

with open('src/core/RoadManager.js', 'w', encoding='utf-8') as f:
    f.write(road_content)


# 2. Update ObstacleManager.js
with open('src/core/ObstacleManager.js', 'r', encoding='utf-8') as f:
    obs_content = f.read()

# Make obstacles much smoother
replacements = {
    'barricadeLeg: new RoundedBoxGeometry(0.2, 1.6, 0.2, 2, 0.02)': 'barricadeLeg: new RoundedBoxGeometry(0.2, 1.6, 0.2, 4, 0.05)',
    'barricadeBoard: new RoundedBoxGeometry(2.8, 0.4, 0.15, 2, 0.02)': 'barricadeBoard: new RoundedBoxGeometry(2.8, 0.4, 0.15, 4, 0.05)',
    'barricadeStripe: new RoundedBoxGeometry(0.4, 0.4, 0.17, 2, 0.02)': 'barricadeStripe: new RoundedBoxGeometry(0.4, 0.4, 0.17, 4, 0.05)',
    'barricadeLight: new RoundedBoxGeometry(0.3, 0.3, 0.3, 2, 0.02)': 'barricadeLight: new RoundedBoxGeometry(0.3, 0.3, 0.3, 4, 0.08)',
    'barricadeBase: new RoundedBoxGeometry(0.6, 0.2, 0.6, 2, 0.02)': 'barricadeBase: new RoundedBoxGeometry(0.6, 0.2, 0.6, 4, 0.05)',
    'barricadeCross: new RoundedBoxGeometry(0.1, 1.4, 0.1, 2, 0.02)': 'barricadeCross: new RoundedBoxGeometry(0.1, 1.4, 0.1, 4, 0.05)',
    
    'techBase: new RoundedBoxGeometry(3.5, 0.2, 0.8, 2, 0.02)': 'techBase: new RoundedBoxGeometry(3.5, 0.2, 0.8, 5, 0.08)',
    'techPillar: new RoundedBoxGeometry(0.3, 2.5, 0.3, 2, 0.02)': 'techPillar: new RoundedBoxGeometry(0.3, 2.5, 0.3, 4, 0.05)',
    'techBeam: new RoundedBoxGeometry(3.5, 0.3, 0.3, 2, 0.02)': 'techBeam: new RoundedBoxGeometry(3.5, 0.3, 0.3, 4, 0.05)',
    'techNeon: new RoundedBoxGeometry(0.05, 2.0, 0.05, 2, 0.01)': 'techNeon: new RoundedBoxGeometry(0.06, 2.0, 0.06, 4, 0.03)',
    'techSupport: new THREE.CylinderGeometry(0.1, 0.1, 2.0, 16)': 'techSupport: new THREE.CylinderGeometry(0.1, 0.1, 2.0, 32)',
    'techStripe: new RoundedBoxGeometry(0.35, 0.4, 0.35, 2, 0.02)': 'techStripe: new RoundedBoxGeometry(0.35, 0.4, 0.35, 4, 0.05)',
    'techLight: new RoundedBoxGeometry(0.2, 0.2, 0.2, 2, 0.02)': 'techLight: new RoundedBoxGeometry(0.2, 0.2, 0.2, 4, 0.08)',

    'energyPillar: new RoundedBoxGeometry(0.5, 3.0, 0.5, 2, 0.05)': 'energyPillar: new RoundedBoxGeometry(0.5, 3.0, 0.5, 5, 0.1)',
    'energyBase: new RoundedBoxGeometry(4.0, 0.1, 1.0, 2, 0.02)': 'energyBase: new RoundedBoxGeometry(4.0, 0.2, 1.0, 5, 0.08)',
    'energyCore: new THREE.IcosahedronGeometry(0.6, 1)': 'energyCore: new THREE.IcosahedronGeometry(0.6, 3)',
    'energyRing: new THREE.TorusGeometry(0.6, 0.05, 16, 32)': 'energyRing: new THREE.TorusGeometry(0.6, 0.05, 32, 64)',
    'energyBaseLayer: new THREE.CylinderGeometry(0.8, 1.0, 0.2, 32)': 'energyBaseLayer: new THREE.CylinderGeometry(0.8, 1.0, 0.2, 64)',

    'scrapCrate: new RoundedBoxGeometry(1.0, 1.0, 1.0, 2, 0.05)': 'scrapCrate: new RoundedBoxGeometry(1.0, 1.0, 1.0, 4, 0.1)',
    'scrapTire: new THREE.TorusGeometry(0.4, 0.15, 16, 32)': 'scrapTire: new THREE.TorusGeometry(0.4, 0.15, 32, 48)',
    'scrapBeam: new RoundedBoxGeometry(0.2, 0.2, 4.0, 2, 0.02)': 'scrapBeam: new RoundedBoxGeometry(0.2, 0.2, 4.0, 4, 0.05)',
    'scrapPipe: new THREE.CylinderGeometry(0.1, 0.1, 1.5, 16)': 'scrapPipe: new THREE.CylinderGeometry(0.1, 0.1, 1.5, 32)',
    'scrapGear: new THREE.TorusGeometry(0.3, 0.1, 16, 24)': 'scrapGear: new THREE.TorusGeometry(0.3, 0.1, 32, 48)'
}

for old_g, new_g in replacements.items():
    obs_content = obs_content.replace(old_g, new_g)

old_tech_metal = "techMetal: new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.3, metalness: 0.9 }),"
new_tech_metal = "techMetal: new THREE.MeshPhysicalMaterial({ color: 0x1a1a1a, roughness: 0.2, metalness: 0.9, clearcoat: 1.0, clearcoatRoughness: 0.1 }),"
obs_content = obs_content.replace(old_tech_metal, new_tech_metal)

with open('src/core/ObstacleManager.js', 'w', encoding='utf-8') as f:
    f.write(obs_content)

print("Environment and Obstacles upgraded!")