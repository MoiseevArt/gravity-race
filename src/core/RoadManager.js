import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/addons/utils/BufferGeometryUtils.js';
import { CONSTANTS } from '../utils/Constants.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

/**
 * Manages the procedural generation and recycling of the 4-sided tunnel road.
 */
export class RoadManager {
    constructor(game) {
        this.game = game;
        this.segments = [];
        this.lastZ = 0;

        this.initResources();
        this.init();
    }

    initResources() {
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
        this.geometries = {
            road: new THREE.PlaneGeometry(CONSTANTS.ROAD_WIDTH, CONSTANTS.ROAD_LENGTH),
            marking: new THREE.PlaneGeometry(0.15, 6),
            cornerOutline: new RoundedBoxGeometry(0.8, CONSTANTS.ROAD_LENGTH, 0.08, 4, 0.04),
            corner: new RoundedBoxGeometry(0.5, CONSTANTS.ROAD_LENGTH, 0.1, 4, 0.04),
            innerCorner: new RoundedBoxGeometry(0.15, CONSTANTS.ROAD_LENGTH, 0.12, 4, 0.06),
            ringHoriz: new RoundedBoxGeometry(CONSTANTS.ROAD_WIDTH + 0.5, 0.5, 0.2, 6, 0.1),
            ringVert: new RoundedBoxGeometry(0.5, CONSTANTS.ROAD_WIDTH + 0.5, 0.2, 6, 0.1),
            sciFiPanel: new RoundedBoxGeometry(2, 4, 0.2, 5, 0.1),
            sciFiVent: new THREE.CylinderGeometry(0.5, 0.5, 0.2, 32),
            neonPipe: new THREE.CylinderGeometry(0.1, 0.1, CONSTANTS.ROAD_LENGTH, 16)
        };

        // Materials
        this.roadMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x151520,
            roughness: 0.2,
            roughnessMap: this.roadRoughness,
            metalness: 0.9,
            emissive: 0x000000
        });
        
        this.laneMarkingMaterial = new THREE.MeshStandardMaterial({ 
            color: 0xffffff,
            emissive: 0x00d4ff,
            emissiveIntensity: 3.0, // Increased from 1.5
            roughness: 0.1
        });
        
        this.cornerMaterial = new THREE.MeshStandardMaterial({
            color: 0x8338ec,
            emissive: 0x8338ec,
            emissiveIntensity: 2.5 // Increased from 1.2
        });

        this.cornerOutlineMaterial = new THREE.MeshStandardMaterial({
            color: 0x100020,
            emissive: 0x8338ec,
            emissiveIntensity: 1.5, // Increased from 0.8
            roughness: 0.1
        });

        this.innerCornerMaterial = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            emissive: 0x8338ec,
            emissiveIntensity: 4.0, // Increased from 2.0
            roughness: 0.0
        });

        this.ringMaterial = new THREE.MeshStandardMaterial({
            color: 0x8338ec,
            emissive: 0x8338ec,
            emissiveIntensity: 3.0, // Increased from 1.5
            transparent: true,
            opacity: 0.9
        });

        this.sciFiPanelMaterial = new THREE.MeshStandardMaterial({
            color: 0x222233,
            roughness: 0.3,
            metalness: 0.9,
        });

        this.ventMaterial = new THREE.MeshStandardMaterial({
            color: 0x111111,
            roughness: 0.6,
            metalness: 0.4,
        });

        this.pipeMaterial = new THREE.MeshStandardMaterial({
            color: 0x00d4ff,
            emissive: 0x00d4ff,
            emissiveIntensity: 2.0,
            roughness: 0.1,
            metalness: 0.8
        });
    }

    init() {
        for (let i = 0; i < CONSTANTS.MAX_ROAD_SEGMENTS; i++) {
            this.spawnSegment();
        }
    }

    spawnSegment() {
        const segmentGroup = new THREE.Group();
        const halfWidth = CONSTANTS.ROAD_WIDTH / 2;

                // Geometries to merge
        const roadGeoms = [];
        const markingGeoms = [];
        const cornerOutlineGeoms = [];
        const cornerGeoms = [];
        const innerCornerGeoms = [];
        const panelGeoms = [];
        const ventGeoms = [];
        const pipeGeoms = [];

        const addRoadGeoms = (rotation, position, isFloor) => {
            const matrix = new THREE.Matrix4().makeRotationZ(rotation).premultiply(new THREE.Matrix4().makeTranslation(position.x, position.y, position.z));
            
            // Road plane needs X rotation
            const roadMatrix = matrix.clone().multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2));
            const roadGeom = this.geometries.road.clone().applyMatrix4(roadMatrix);
            roadGeoms.push(roadGeom);

            const markingLength = 6;
            const markingGap = 4;
            const numMarkings = Math.floor(CONSTANTS.ROAD_LENGTH / (markingLength + markingGap));
            const markingXPositions = [-CONSTANTS.ROAD_WIDTH / 6, CONSTANTS.ROAD_WIDTH / 6];

            markingXPositions.forEach(laneX => {
                for (let j = 0; j < numMarkings; j++) {
                    const zPos = -CONSTANTS.ROAD_LENGTH / 2 + j * (markingLength + markingGap) + markingLength / 2;
                    const markingMatrix = matrix.clone()
                        .multiply(new THREE.Matrix4().makeTranslation(laneX, 0.02, zPos))
                        .multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2));
                    const markingGeom = this.geometries.marking.clone().applyMatrix4(markingMatrix);
                    markingGeoms.push(markingGeom);
                }
            });
            // Add sci-fi details if not floor
            if (!isFloor) {
                // Panels
                const panelMatrix1 = matrix.clone().multiply(new THREE.Matrix4().makeTranslation(-2, 0.1, 0)).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2));
                const panelMatrix2 = matrix.clone().multiply(new THREE.Matrix4().makeTranslation(2, 0.1, 0)).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2));
                panelGeoms.push(this.geometries.sciFiPanel.clone().applyMatrix4(panelMatrix1));
                panelGeoms.push(this.geometries.sciFiPanel.clone().applyMatrix4(panelMatrix2));
                
                // Vents
                const ventMatrix = matrix.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0.1, 0));
                ventGeoms.push(this.geometries.sciFiVent.clone().applyMatrix4(ventMatrix));
            }
        };

        addRoadGeoms(0, new THREE.Vector3(0, 0, 0), true);
        addRoadGeoms(Math.PI, new THREE.Vector3(0, CONSTANTS.ROAD_WIDTH, 0), false);
        addRoadGeoms(-Math.PI / 2, new THREE.Vector3(-halfWidth, halfWidth, 0), false);
        addRoadGeoms(Math.PI / 2, new THREE.Vector3(halfWidth, halfWidth, 0), false);

        const corners = [
            { x: -halfWidth, y: 0 },
            { x: halfWidth, y: 0 },
            { x: -halfWidth, y: CONSTANTS.ROAD_WIDTH },
            { x: halfWidth, y: CONSTANTS.ROAD_WIDTH }
        ];

        corners.forEach(pos => {
            const matrix = new THREE.Matrix4().makeTranslation(pos.x, pos.y, 0).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2));
            
            cornerOutlineGeoms.push(this.geometries.cornerOutline.clone().applyMatrix4(matrix));
            cornerGeoms.push(this.geometries.corner.clone().applyMatrix4(matrix));
            innerCornerGeoms.push(this.geometries.innerCorner.clone().applyMatrix4(matrix));

            // Neon pipes along corners
            const pipeMatrix1 = new THREE.Matrix4().makeTranslation(pos.x + 0.4, pos.y + 0.4, 0).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2));
            const pipeMatrix2 = new THREE.Matrix4().makeTranslation(pos.x - 0.4, pos.y - 0.4, 0).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2));
            pipeGeoms.push(this.geometries.neonPipe.clone().applyMatrix4(pipeMatrix1));
            pipeGeoms.push(this.geometries.neonPipe.clone().applyMatrix4(pipeMatrix2));
        });

        // Create merged meshes
        const roadMesh = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(roadGeoms), this.roadMaterial);
        roadMesh.receiveShadow = true;
        segmentGroup.add(roadMesh);

        const markingMesh = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(markingGeoms), this.laneMarkingMaterial);
        segmentGroup.add(markingMesh);

        const cornerOutlineMesh = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(cornerOutlineGeoms), this.cornerOutlineMaterial);
        segmentGroup.add(cornerOutlineMesh);

        const cornerMesh = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(cornerGeoms), this.cornerMaterial);
        segmentGroup.add(cornerMesh);

        const innerCornerMesh = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(innerCornerGeoms), this.innerCornerMaterial);
        segmentGroup.add(innerCornerMesh);

        if (panelGeoms.length > 0) {
            const panelMesh = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(panelGeoms), this.sciFiPanelMaterial);
            segmentGroup.add(panelMesh);
        }
        if (ventGeoms.length > 0) {
            const ventMesh = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(ventGeoms), this.ventMaterial);
            segmentGroup.add(ventMesh);
        }
        if (pipeGeoms.length > 0) {
            const pipeMesh = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(pipeGeoms), this.pipeMaterial);
            segmentGroup.add(pipeMesh);
        }

        // Rings (keep separate as they have unique colors)
        if (this.segments.length % 2 === 0) {
            const ringZ = 0;
            const ringColor = CONSTANTS.NEON_COLORS[Math.floor(Math.random() * CONSTANTS.NEON_COLORS.length)];
            const ringMat = this.ringMaterial.clone();
            ringMat.color.setHex(ringColor);
            ringMat.emissive.setHex(ringColor);

            const ringGeoms = [];
            
            ringGeoms.push(this.geometries.ringHoriz.clone().applyMatrix4(new THREE.Matrix4().makeTranslation(0, CONSTANTS.ROAD_WIDTH, ringZ)));
            ringGeoms.push(this.geometries.ringHoriz.clone().applyMatrix4(new THREE.Matrix4().makeTranslation(0, 0, ringZ)));
            ringGeoms.push(this.geometries.ringVert.clone().applyMatrix4(new THREE.Matrix4().makeTranslation(-halfWidth, halfWidth, ringZ)));
            ringGeoms.push(this.geometries.ringVert.clone().applyMatrix4(new THREE.Matrix4().makeTranslation(halfWidth, halfWidth, ringZ)));

            const ringMesh = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(ringGeoms), ringMat);
            segmentGroup.add(ringMesh);
        }

        segmentGroup.position.z = this.lastZ;
        segmentGroup.position.y = -6; // Смещение для вращения вокруг центра (0, 6)
        this.lastZ -= CONSTANTS.ROAD_LENGTH;

        this.game.worldGroup.add(segmentGroup);
        this.segments.push(segmentGroup);
    }

    update(deltaTime) {
        if (this.segments.length === 0) return;

        const playerZ = this.game.player.mesh.position.z;
        
        if (this.segments[0].position.z > playerZ + CONSTANTS.ROAD_LENGTH) {
            const segment = this.segments.shift();
            segment.position.z = this.lastZ;
            this.lastZ -= CONSTANTS.ROAD_LENGTH;
            this.segments.push(segment);
        }
    }
}
