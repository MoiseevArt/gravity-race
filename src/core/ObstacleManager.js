import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { CONSTANTS } from '../utils/Constants.js';

export class ObstacleManager {
    constructor(game) {
        this.game = game;
        this.obstacles = [];
        this.pool = {
            car: [],
            rock: [],
            barricade: [],
            tech_barrier: [],
            energy_gate: [],
            scrap_pile: []
        };
        this.spawnTimer = 0;
        
        this.initResources();
        this.prefillPools(10); // Pre-create 10 of each type
    }

    initResources() {
        // Create elliptical underglow gradient texture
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

        this.geometries = {
            carBody: new RoundedBoxGeometry(1.4, 0.35, 2.8, 5, 0.1),
            carHood: new RoundedBoxGeometry(1.3, 0.25, 1.2, 4, 0.08),
            carTrunk: new RoundedBoxGeometry(1.3, 0.2, 0.8, 4, 0.06),
            carCabin: new RoundedBoxGeometry(1.1, 0.4, 1.2, 5, 0.1),
            carWindow: new RoundedBoxGeometry(1.15, 0.35, 1.1, 4, 0.08),
            carLight: new RoundedBoxGeometry(1.3, 0.08, 0.1, 2, 0.02),
            carWheel: new THREE.CylinderGeometry(0.35, 0.35, 0.3, 32),
            carSiren: new RoundedBoxGeometry(0.6, 0.1, 0.2, 2, 0.02),
            rockBase: new THREE.DodecahedronGeometry(1.5, 1),
            rockDetail: new THREE.DodecahedronGeometry(1.0, 1),
            rockShard: new THREE.TetrahedronGeometry(0.4, 1),
            barricadeLeg: new RoundedBoxGeometry(0.2, 1.6, 0.2, 4, 0.05),
            barricadeBoard: new RoundedBoxGeometry(2.8, 0.4, 0.15, 4, 0.05),
            barricadeStripe: new RoundedBoxGeometry(0.4, 0.4, 0.17, 4, 0.05),
            barricadeLight: new RoundedBoxGeometry(0.3, 0.3, 0.3, 4, 0.08),
            barricadeBase: new RoundedBoxGeometry(0.6, 0.2, 0.6, 4, 0.05),
            barricadeCross: new RoundedBoxGeometry(0.1, 1.4, 0.1, 4, 0.05),
            
            // Tech Barrier
            techBase: new RoundedBoxGeometry(3.5, 0.2, 0.8, 5, 0.08),
            techPillar: new RoundedBoxGeometry(0.3, 2.5, 0.3, 4, 0.05),
            techBeam: new RoundedBoxGeometry(3.5, 0.3, 0.3, 4, 0.05),
            techNeon: new RoundedBoxGeometry(0.06, 2.0, 0.06, 4, 0.03),
            techSupport: new THREE.CylinderGeometry(0.1, 0.1, 2.0, 32),
            techStripe: new RoundedBoxGeometry(0.35, 0.4, 0.35, 4, 0.05),
            techLight: new RoundedBoxGeometry(0.2, 0.2, 0.2, 4, 0.08),

            // Energy Gate
            energyPillar: new RoundedBoxGeometry(0.4, 3.0, 0.4, 5, 0.1),
            energyField: new THREE.PlaneGeometry(2.4, 2.5),
            energyBase: new RoundedBoxGeometry(3.0, 0.2, 1.0, 5, 0.08),
            energyCore: new THREE.IcosahedronGeometry(0.5, 3),
            energyRing: new THREE.TorusGeometry(0.5, 0.05, 32, 64),
            energyBaseLayer: new THREE.CylinderGeometry(0.6, 0.8, 0.2, 64),

            // Scrap Pile
            scrapCrate: new RoundedBoxGeometry(1.0, 1.0, 1.0, 4, 0.1),
            scrapTire: new THREE.TorusGeometry(0.4, 0.15, 32, 48),
            scrapBeam: new RoundedBoxGeometry(0.2, 0.2, 4.0, 4, 0.05),
            scrapPipe: new THREE.CylinderGeometry(0.1, 0.1, 1.5, 32),
            scrapGear: new THREE.TorusGeometry(0.3, 0.1, 32, 48)
        };

        this.materials = {
            carBody: new THREE.MeshPhysicalMaterial({ color: 0x2a2a2a, roughness: 0.15, metalness: 0.8, clearcoat: 1.0, clearcoatRoughness: 0.05, sheen: 1.0, sheenColor: new THREE.Color(0xffffff) }),
            carLights: new THREE.MeshStandardMaterial({ color: 0xd90429, emissive: 0xd90429, emissiveIntensity: 3.0 }),
            carHeadlights: new THREE.MeshStandardMaterial({ color: 0xedf2f4, emissive: 0xedf2f4, emissiveIntensity: 4.0 }),
            carWindow: new THREE.MeshPhysicalMaterial({ 
                color: 0x111111, 
                roughness: 0.1, 
                metalness: 0.8,
                transmission: 0.9,
                thickness: 0.5,
                clearcoat: 1.0,
                clearcoatRoughness: 0.0
            }),
            carWheel: new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.5, metalness: 0.5 }),
            carSirenLight: new THREE.MeshStandardMaterial({ color: 0x00d4ff, emissive: 0x00d4ff, emissiveIntensity: 3.0 }), // New
            rock: new THREE.MeshStandardMaterial({ 
                color: 0x2a2a2a, 
                emissive: 0x8338ec,
                emissiveIntensity: 1.5,
                roughness: 0.2, 
                metalness: 0.8,
                flatShading: true 
            }),
            rockCrystal: new THREE.MeshStandardMaterial({ // New
                color: 0xffffff,
                emissive: 0x00ffcc,
                emissiveIntensity: 4.0,
                roughness: 0.1,
                metalness: 0.2,
                flatShading: true
            }),
            barricade: new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.2, metalness: 0.8 }),
            barricadeStripe: new THREE.MeshStandardMaterial({ 
                color: 0xffffff, 
                emissive: 0xff5d8f,
                emissiveIntensity: 2.0,
                roughness: 0.2 
            }),
            barricadeLight: new THREE.MeshStandardMaterial({ color: 0xffa200, emissive: 0xffa200, emissiveIntensity: 2.0 }),
            
            // New Materials
            techMetal: new THREE.MeshPhysicalMaterial({ color: 0x1a1a1a, roughness: 0.2, metalness: 0.9, clearcoat: 1.0, clearcoatRoughness: 0.1 }),
            techNeon: new THREE.MeshStandardMaterial({ color: 0x00f2ff, emissive: 0x00f2ff, emissiveIntensity: 5.0 }),
            techLightMat: new THREE.MeshStandardMaterial({ color: 0xff0000, emissive: 0xff0000, emissiveIntensity: 2.0 }),
            energyField: new THREE.MeshStandardMaterial({ 
                color: 0x00d4ff, 
                emissive: 0x00d4ff, 
                emissiveIntensity: 2.0, 
                transparent: true, 
                opacity: 0.4,
                side: THREE.DoubleSide
            }),
            energyCoreMat: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x00d4ff, emissiveIntensity: 3.0, wireframe: true }),
            energyRingMat: new THREE.MeshStandardMaterial({ color: 0x00d4ff, emissive: 0x00d4ff, emissiveIntensity: 2.0 }),
            scrapMetal: new THREE.MeshStandardMaterial({ color: 0x444444, roughness: 0.8, metalness: 0.2 }),
            scrapRust: new THREE.MeshStandardMaterial({ color: 0x8b4513, roughness: 0.9, metalness: 0.1 })
        };
    }

    prefillPools(count) {
        for (let i = 0; i < count; i++) {
            const car = this.createObstacleMesh('car');
            const rock = this.createObstacleMesh('rock');
            const barricade = this.createObstacleMesh('barricade');
            const techBarrier = this.createObstacleMesh('tech_barrier');
            const energyGate = this.createObstacleMesh('energy_gate');
            const scrapPile = this.createObstacleMesh('scrap_pile');

            // Position within camera frustum for warm-up render
            [car, rock, barricade, techBarrier, energyGate, scrapPile].forEach(mesh => {
                mesh.position.set(0, 0, -20);
                this.game.worldGroup.add(mesh);
            });

            this.pool.car.push(car);
            this.pool.rock.push(rock);
            this.pool.barricade.push(barricade);
            this.pool.tech_barrier.push(techBarrier);
            this.pool.energy_gate.push(energyGate);
            this.pool.scrap_pile.push(scrapPile);
        }
    }

    hidePooledObjects() {
        Object.values(this.pool).forEach(typePool => {
            typePool.forEach(mesh => {
                mesh.visible = false;
            });
        });
    }

    spawnObstacle() {
        const types = [
            'car', 'car', 'car', 'car', 
            'rock', 'rock', 
            'barricade', 'barricade', 
            'tech_barrier', 'energy_gate', 'scrap_pile'
        ];
        const type = types[Math.floor(Math.random() * types.length)];
        let lane = Math.floor(Math.random() * 3);
        let gravityIndex = Math.floor(Math.random() * 4);

        const gravity = [
            CONSTANTS.GRAVITY_DIRECTIONS.FLOOR,
            CONSTANTS.GRAVITY_DIRECTIONS.RIGHT,
            CONSTANTS.GRAVITY_DIRECTIONS.CEILING,
            CONSTANTS.GRAVITY_DIRECTIONS.LEFT
        ][gravityIndex];

        let mesh = this.pool[type].pop();
        if (!mesh) {
            mesh = this.createObstacleMesh(type);
            this.game.worldGroup.add(mesh);
        }

        mesh.visible = true;

        // Reset rock variety if needed
        if (type === 'rock') {
            const rockColor = CONSTANTS.NEON_COLORS[Math.floor(Math.random() * CONSTANTS.NEON_COLORS.length)];
            mesh.children.forEach(child => {
                if (child.material && child.material.emissive) {
                    // Clone material so we don't change all rocks
                    child.material = child.material.clone();
                    child.material.emissive.setHex(rockColor);
                }
                if (child.isLight) {
                    child.color.setHex(rockColor);
                }
            });
            mesh.scale.setScalar(0.8 + Math.random() * 0.4);
            mesh.rotation.set(Math.random(), Math.random(), Math.random());
        }

        this.positionObstacle(mesh, lane, gravity);
        mesh.position.z = this.game.player.mesh.position.z - 120;

        this.obstacles.push({ mesh, type, lane, gravity });
    }

    createObstacleMesh(type) {
        let mesh;
        if (type === 'car') {
            mesh = new THREE.Group();
            const neonColor = CONSTANTS.NEON_COLORS[Math.floor(Math.random() * (CONSTANTS.NEON_COLORS.length - 1))];
            
            const bodyMaterial = new THREE.MeshPhysicalMaterial({ 
                color: neonColor, 
                roughness: 0.2, 
                metalness: 0.7,
                clearcoat: 1.0,
                clearcoatRoughness: 0.1
            });

            // Main body
            const body = new THREE.Mesh(this.geometries.carBody, bodyMaterial);
            body.position.y = 0.25;
            body.castShadow = true;
            mesh.add(body);

            // Hood
            const hood = new THREE.Mesh(this.geometries.carHood, bodyMaterial);
            hood.position.set(0, 0.45, -0.8);
            hood.rotation.x = Math.PI * 0.08;
            hood.castShadow = true;
            mesh.add(hood);

            // Trunk
            const trunk = new THREE.Mesh(this.geometries.carTrunk, bodyMaterial);
            trunk.position.set(0, 0.45, 1.0);
            trunk.castShadow = true;
            mesh.add(trunk);

            // Cabin
            const cabin = new THREE.Mesh(this.geometries.carCabin, bodyMaterial);
            cabin.position.set(0, 0.6, 0.1);
            cabin.castShadow = true;
            mesh.add(cabin);
            
            // Windows
            const windows = new THREE.Mesh(this.geometries.carWindow, this.materials.carWindow);
            windows.position.set(0, 0.6, 0.1);
            mesh.add(windows);

            // Tail lights
            const tailLight = new THREE.Mesh(this.geometries.carLight, this.materials.carLights);
            tailLight.position.set(0, 0.45, 1.41);
            mesh.add(tailLight);

            // Headlights
            const headLight = new THREE.Mesh(this.geometries.carLight, this.materials.carHeadlights);
            headLight.position.set(0, 0.35, -1.41);
            mesh.add(headLight);

            // Siren/Police light on top
            const siren = new THREE.Mesh(this.geometries.carSiren, this.materials.carSirenLight);
            siren.position.set(0, 0.85, 0.1);
            mesh.add(siren);

            // Wheels
            const wheelPositions = [
                [-0.75, 0.35, 1.0], [0.75, 0.35, 1.0],
                [-0.75, 0.35, -1.0], [0.75, 0.35, -1.0]
            ];

            wheelPositions.forEach(pos => {
                const wheel = new THREE.Mesh(this.geometries.carWheel, this.materials.carWheel);
                wheel.rotation.z = Math.PI / 2;
                wheel.position.set(...pos);
                mesh.add(wheel);
            });

            // Underglow
            const underglowLight = new THREE.PointLight(neonColor, 1.5, 5);
            underglowLight.position.set(0, 0.1, 0);
            underglowLight.castShadow = false;
            mesh.add(underglowLight);

            const underglowPlaneGeom = new THREE.PlaneGeometry(2.4, 4.4);
            const underglowPlaneMat = new THREE.MeshBasicMaterial({
                color: neonColor,
                transparent: true,
                opacity: 0.6,
                map: this.underglowTexture,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
                side: THREE.DoubleSide
            });
            const underglowPlane = new THREE.Mesh(underglowPlaneGeom, underglowPlaneMat);
            underglowPlane.rotation.x = Math.PI / 2;
            underglowPlane.position.y = 0.05;
            mesh.add(underglowPlane);
            
        } else if (type === 'rock') {
            mesh = new THREE.Group();
            
            // Base rock
            const base = new THREE.Mesh(this.geometries.rockBase, this.materials.rock.clone());
            base.castShadow = true;
            mesh.add(base);

            // Detail rocks to make it look less perfectly dodecahedral
            const detail1 = new THREE.Mesh(this.geometries.rockDetail, this.materials.rock.clone());
            detail1.position.set(0.8, 0.5, 0.5);
            detail1.castShadow = true;
            mesh.add(detail1);

            const detail2 = new THREE.Mesh(this.geometries.rockDetail, this.materials.rock.clone());
            detail2.position.set(-0.5, 0.8, -0.8);
            detail2.castShadow = true;
            mesh.add(detail2);

            // Glowing crystals
            for (let i = 0; i < 3; i++) {
                const crystal = new THREE.Mesh(this.geometries.rockShard, this.materials.rockCrystal.clone());
                crystal.position.set(
                    (Math.random() - 0.5) * 1.5,
                    (Math.random() - 0.5) * 1.5 + 0.5,
                    (Math.random() - 0.5) * 1.5
                );
                crystal.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
                mesh.add(crystal);
            }

            // Rock Aura Light
            const rockLight = new THREE.PointLight(0xffffff, 3.0, 8);
            rockLight.position.set(0, 1.0, 0);
            mesh.add(rockLight);
            
        } else if (type === 'barricade') {
            mesh = new THREE.Group();
            
            const base1 = new THREE.Mesh(this.geometries.barricadeBase, this.materials.barricade);
            base1.position.set(-0.9, 0.1, 0);
            mesh.add(base1);

            const base2 = new THREE.Mesh(this.geometries.barricadeBase, this.materials.barricade);
            base2.position.set(0.9, 0.1, 0);
            mesh.add(base2);

            const leg1 = new THREE.Mesh(this.geometries.barricadeLeg, this.materials.barricade);
            leg1.position.set(-0.9, 0.8, 0);
            leg1.rotation.z = 0.15;
            mesh.add(leg1);

            const leg2 = new THREE.Mesh(this.geometries.barricadeLeg, this.materials.barricade);
            leg2.position.set(0.9, 0.8, 0);
            leg2.rotation.z = -0.15;
            mesh.add(leg2);

            for (let i = 0; i < 2; i++) {
                const board = new THREE.Mesh(this.geometries.barricadeBoard, this.materials.barricade);
                board.position.y = 0.7 + i * 0.5;
                board.rotation.x = -0.1;
                mesh.add(board);

                for (let j = 0; j < 5; j++) {
                    const stripe = new THREE.Mesh(this.geometries.barricadeStripe, this.materials.barricadeStripe);
                    stripe.position.set(-1.1 + j * 0.55, 0.7 + i * 0.5, 0.02);
                    stripe.rotation.x = -0.1;
                    stripe.rotation.z = -0.3; // Angle the stripes like real chevrons
                    mesh.add(stripe);
                }
            }

            // Cross support
            const cross1 = new THREE.Mesh(this.geometries.barricadeCross, this.materials.barricade);
            cross1.position.set(-0.9, 0.8, -0.3);
            cross1.rotation.x = 0.5;
            mesh.add(cross1);

            const cross2 = new THREE.Mesh(this.geometries.barricadeCross, this.materials.barricade);
            cross2.position.set(0.9, 0.8, -0.3);
            cross2.rotation.x = 0.5;
            mesh.add(cross2);

            const warnLight1 = new THREE.Mesh(this.geometries.barricadeLight, this.materials.barricadeLight);
            warnLight1.position.set(-1.2, 1.5, 0);
            mesh.add(warnLight1);

            const warnLight2 = new THREE.Mesh(this.geometries.barricadeLight, this.materials.barricadeLight);
            warnLight2.position.set(1.2, 1.5, 0);
            mesh.add(warnLight2);
            
        } else if (type === 'tech_barrier') {
            mesh = new THREE.Group();
            
            // Base
            const base = new THREE.Mesh(this.geometries.techBase, this.materials.techMetal);
            base.position.y = 0.1;
            mesh.add(base);

            // Pillars
            const pillarL = new THREE.Mesh(this.geometries.techPillar, this.materials.techMetal);
            pillarL.position.set(-1.5, 1.25, 0);
            mesh.add(pillarL);

            const pillarR = new THREE.Mesh(this.geometries.techPillar, this.materials.techMetal);
            pillarR.position.set(1.5, 1.25, 0);
            mesh.add(pillarR);

            // Cross-beam
            const beam = new THREE.Mesh(this.geometries.techBeam, this.materials.techMetal);
            beam.position.set(0, 2.2, 0);
            mesh.add(beam);

            // Neon strips on pillars
            const neonL = new THREE.Mesh(this.geometries.techNeon, this.materials.techNeon);
            neonL.position.set(-1.5, 1.25, 0.16);
            mesh.add(neonL);

            const neonR = new THREE.Mesh(this.geometries.techNeon, this.materials.techNeon);
            neonR.position.set(1.5, 1.25, 0.16);
            mesh.add(neonR);

            // Diagonal side supports
            const supportL = new THREE.Mesh(this.geometries.techSupport, this.materials.techMetal);
            supportL.position.set(-2.0, 0.8, 0);
            supportL.rotation.z = -0.5;
            mesh.add(supportL);
            
            const supportR = new THREE.Mesh(this.geometries.techSupport, this.materials.techMetal);
            supportR.position.set(2.0, 0.8, 0);
            supportR.rotation.z = 0.5;
            mesh.add(supportR);

            // Warning hazard stripes on cross-beam
            for(let i = 0; i < 7; i++) {
                const stripe = new THREE.Mesh(this.geometries.techStripe, this.materials.barricadeStripe);
                stripe.position.set(-1.5 + i * 0.5, 2.2, 0);
                mesh.add(stripe);
            }

            // Rotating hazard lights
            const lightL = new THREE.Mesh(this.geometries.techLight, this.materials.techLightMat);
            lightL.position.set(-1.5, 2.45, 0);
            lightL.userData = { rotSpeedY: 5.0 }; // Animate
            mesh.add(lightL);

            const lightR = new THREE.Mesh(this.geometries.techLight, this.materials.techLightMat);
            lightR.position.set(1.5, 2.45, 0);
            lightR.userData = { rotSpeedY: 5.0 }; // Animate
            mesh.add(lightR);

            // Holographic Laser Grid
            const laserFenceGeo = new THREE.PlaneGeometry(2.8, 1.8, 14, 9);
            const laserFenceMat = new THREE.MeshStandardMaterial({
                color: 0xff0000,
                emissive: 0xff0000,
                emissiveIntensity: 2.0,
                transparent: true,
                opacity: 0.6,
                wireframe: true
            });
            const laserFence = new THREE.Mesh(laserFenceGeo, laserFenceMat);
            laserFence.position.set(0, 1.25, 0);
            mesh.add(laserFence);

        } else if (type === 'energy_gate') {
            mesh = new THREE.Group();

            // Metallic bases with a layered look
            const baseL = new THREE.Mesh(this.geometries.energyBaseLayer, this.materials.techMetal);
            baseL.position.set(-1.2, 0.1, 0);
            mesh.add(baseL);
            
            const baseR = new THREE.Mesh(this.geometries.energyBaseLayer, this.materials.techMetal);
            baseR.position.set(1.2, 0.1, 0);
            mesh.add(baseR);

            // Pillars
            const pillarL = new THREE.Mesh(this.geometries.energyPillar, this.materials.techMetal);
            pillarL.position.set(-1.2, 1.5, 0);
            mesh.add(pillarL);

            const pillarR = new THREE.Mesh(this.geometries.energyPillar, this.materials.techMetal);
            pillarR.position.set(1.2, 1.5, 0);
            mesh.add(pillarR);

            // Rotating rings around pillars
            for(let i=0; i<3; i++) {
                const ringL = new THREE.Mesh(this.geometries.energyRing, this.materials.energyRingMat);
                ringL.position.set(-1.2, 0.8 + i * 0.7, 0);
                ringL.rotation.x = Math.PI / 2;
                ringL.userData = { rotSpeedX: 2.0, rotSpeedY: 1.0 };
                mesh.add(ringL);
                
                const ringR = new THREE.Mesh(this.geometries.energyRing, this.materials.energyRingMat);
                ringR.position.set(1.2, 0.8 + i * 0.7, 0);
                ringR.rotation.x = Math.PI / 2;
                ringR.userData = { rotSpeedX: -2.0, rotSpeedY: -1.0 };
                mesh.add(ringR);
            }

            // Central floating core
            const core = new THREE.Mesh(this.geometries.energyCore, this.materials.energyCoreMat);
            core.position.set(0, 1.5, 0);
            core.userData = { rotSpeedX: 1.5, rotSpeedY: 2.0, rotSpeedZ: 1.0 };
            mesh.add(core);

            // Energy Field (Optional, keeping as faint background)
            const field = new THREE.Mesh(this.geometries.energyField, this.materials.energyField);
            field.position.set(0, 1.5, 0);
            mesh.add(field);

            // Add a point light for the energy field
            const light = new THREE.PointLight(0x00d4ff, 2, 5);
            light.position.set(0, 1.5, 0);
            mesh.add(light);

        } else if (type === 'scrap_pile') {
            mesh = new THREE.Group();

            // Broken/ruined chassis
            const chassis = new THREE.Mesh(this.geometries.carBody, this.materials.scrapMetal);
            chassis.position.set(0, 0.5, 0);
            chassis.rotation.set(0.2, 0.5, -0.3);
            mesh.add(chassis);

            // Crates
            for (let i = 0; i < 2; i++) {
                const crate = new THREE.Mesh(this.geometries.scrapCrate, this.materials.scrapRust);
                crate.position.set(
                    (i - 0.5) * 1.5,
                    0.5,
                    (Math.random() - 0.5) * 1.0
                );
                crate.rotation.y = Math.random() * 0.5;
                mesh.add(crate);
            }

            // Tires
            for (let i = 0; i < 3; i++) {
                const tire = new THREE.Mesh(this.geometries.scrapTire, this.materials.carWheel);
                tire.position.set(
                    (Math.random() - 0.5) * 3,
                    0.15,
                    (Math.random() - 0.5) * 2
                );
                tire.rotation.x = Math.PI / 2;
                tire.rotation.z = Math.random() * Math.PI;
                mesh.add(tire);
            }

            // Gears and Pipes
            for(let i=0; i<3; i++) {
                const gear = new THREE.Mesh(this.geometries.scrapGear, this.materials.scrapRust);
                gear.position.set((Math.random() - 0.5)*2, 0.3, (Math.random() - 0.5)*2);
                gear.rotation.set(Math.random()*Math.PI, Math.random()*Math.PI, 0);
                mesh.add(gear);
                
                const pipe = new THREE.Mesh(this.geometries.scrapPipe, this.materials.scrapMetal);
                pipe.position.set((Math.random() - 0.5)*2, 0.5, (Math.random() - 0.5)*2);
                pipe.rotation.set(Math.random()*Math.PI, Math.random()*Math.PI, 0);
                mesh.add(pipe);
            }

            // Flickering spark light
            const spark = new THREE.PointLight(0xffaa00, 3.0, 5);
            spark.position.set(0, 1.0, 0);
            spark.userData = { flicker: true, baseIntensity: 3.0 };
            mesh.add(spark);
        }
        
        // Add simple LOD for performance
        const lod = new THREE.LOD();
        lod.addLevel(mesh, 0);
        
        const lowDetailGroup = new THREE.Group();
        const lowBox = new THREE.Mesh(
            new RoundedBoxGeometry(1.5, 1.5, 1.5, 2, 0.02),
            new THREE.MeshStandardMaterial({ color: 0x222222 })
        );
        lowBox.position.y = 0.75;
        lowDetailGroup.add(lowBox);
        lod.addLevel(lowDetailGroup, 100);
        
        return lod;
    }

    positionObstacle(mesh, lane, gravity) {
        const laneOffset = (lane - 1) * CONSTANTS.LANE_WIDTH;
        
        switch (gravity) {
            case CONSTANTS.GRAVITY_DIRECTIONS.FLOOR:
                mesh.position.x = laneOffset;
                mesh.position.y = -6; // 0 - 6
                mesh.rotation.set(0, 0, 0);
                break;
            case CONSTANTS.GRAVITY_DIRECTIONS.RIGHT:
                mesh.position.x = 6;
                mesh.position.y = -laneOffset; // 6 - 6 - laneOffset
                mesh.rotation.set(0, 0, Math.PI / 2);
                break;
            case CONSTANTS.GRAVITY_DIRECTIONS.CEILING:
                mesh.position.x = -laneOffset;
                mesh.position.y = 6; // 12 - 6
                mesh.rotation.set(0, 0, Math.PI);
                break;
            case CONSTANTS.GRAVITY_DIRECTIONS.LEFT:
                mesh.position.x = -6;
                mesh.position.y = laneOffset; // 6 - 6 + laneOffset
                mesh.rotation.set(0, 0, -Math.PI / 2);
                break;
        }
    }

    update(deltaTime) {
        // Prevent obstacles from spawning during the first 12 seconds
        if (this.game.gameTime >= 12) {
            // Increase spawn frequency as speed increases
            const spawnInterval = (CONSTANTS.OBSTACLE_SPAWN_INTERVAL * 0.8) / this.game.speedMultiplier;
            
            this.spawnTimer += deltaTime;
            if (this.spawnTimer >= spawnInterval) {
                this.spawnObstacle();
                this.spawnTimer = 0;
            }
        }

        // Remove obstacles that are far behind the player and apply animations
        const playerZ = this.game.player.mesh.position.z;
        for (let i = this.obstacles.length - 1; i >= 0; i--) {
            const obstacle = this.obstacles[i];
            
            if (obstacle.mesh.isLOD) {
                obstacle.mesh.update(this.game.camera);
            }
            
            // Apply animations
            obstacle.mesh.traverse((child) => {
                if (child.userData) {
                    if (child.userData.rotSpeedX) child.rotation.x += child.userData.rotSpeedX * deltaTime;
                    if (child.userData.rotSpeedY) child.rotation.y += child.userData.rotSpeedY * deltaTime;
                    if (child.userData.rotSpeedZ) child.rotation.z += child.userData.rotSpeedZ * deltaTime;
                    if (child.userData.flicker) {
                        child.intensity = Math.random() > 0.1 ? child.userData.baseIntensity : 0;
                    }
                }
            });

            if (obstacle.mesh.position.z > playerZ + 20) {
                obstacle.mesh.visible = false;
                this.pool[obstacle.type].push(obstacle.mesh);
                this.obstacles.splice(i, 1);
            }
        }
    }
}
