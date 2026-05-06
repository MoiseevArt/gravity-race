import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export class CarSelectionManager {
    constructor(game) {
        this.game = game;
        this.isActive = false;
        
        this.group = new THREE.Group();
        this.game.camera.add(this.group); // Add to camera so it moves with it
        
        this.cars = [];
        this.selectedIndex = this.game.player.currentCarType;
        
        // Carousel target states
        this.targetPositions = [];
        this.targetScales = [];
        
        // Raycaster for clicking cars
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        
        // Drag controls
        this.isDragging = false;
        this.previousMousePosition = { x: 0, y: 0 };
        this.targetRotations = new Array(4).fill(0);
        this.currentRotations = new Array(4).fill(0);
        
        this.setupCars();
        this.setupEnvironment();
        this.setupFixedSpotlights();
        this.setupSciFiGate();
        this.setupRoboticArms();
        this.setupAtmosphere();
        this.setupInput();
        this.hide();
    }
    
    setupAtmosphere() {
        // Dust particles for volumetric feel
        const particleCount = 400;
        const particleGeo = new THREE.BufferGeometry();
        const posArray = new Float32Array(particleCount * 3);
        const sizesArray = new Float32Array(particleCount);
        
        for (let i = 0; i < particleCount; i++) {
            posArray[i * 3] = (Math.random() - 0.5) * 40; // x
            posArray[i * 3 + 1] = Math.random() * 15; // y
            posArray[i * 3 + 2] = (Math.random() - 0.5) * 40; // z
            sizesArray[i] = Math.random() * 0.15 + 0.05;
        }
        
        particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        particleGeo.setAttribute('size', new THREE.BufferAttribute(sizesArray, 1));
        
        const particleMat = new THREE.PointsMaterial({
            size: 0.1,
            color: 0x00d4ff,
            transparent: true,
            opacity: 0.4,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });
        
        this.dustParticles = new THREE.Points(particleGeo, particleMat);
        this.group.add(this.dustParticles);
    }

    setupSciFiGate() {
        // Back Wall massive gate/fan
        const backWallGeo = new THREE.PlaneGeometry(40, 15);
        const backWallMat = new THREE.MeshStandardMaterial({
            color: 0x050505,
            roughness: 0.4,
            metalness: 0.8
        });
        const backWall = new THREE.Mesh(backWallGeo, backWallMat);
        backWall.position.set(0, 5, -20);
        this.group.add(backWall);

        // Huge Sci-Fi Fan
        this.fanGroup = new THREE.Group();
        this.fanGroup.position.set(0, 7, -19.9);
        
        const fanCasingGeo = new THREE.TorusGeometry(5, 0.5, 16, 64);
        const fanCasingMat = new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.9, roughness: 0.2 });
        const fanCasing = new THREE.Mesh(fanCasingGeo, fanCasingMat);
        this.fanGroup.add(fanCasing);

        const fanCoreGeo = new THREE.CylinderGeometry(1.5, 1.5, 1, 32);
        const fanCore = new THREE.Mesh(fanCoreGeo, fanCasingMat);
        fanCore.rotation.x = Math.PI / 2;
        this.fanGroup.add(fanCore);

        const bladeGeo = new THREE.BoxGeometry(0.2, 4.5, 0.1);
        const bladeMat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.8, roughness: 0.3 });
        for (let i = 0; i < 6; i++) {
            const blade = new THREE.Mesh(bladeGeo, bladeMat);
            blade.position.y = 2.5;
            
            const bladePivot = new THREE.Group();
            bladePivot.rotation.z = (i / 6) * Math.PI * 2;
            
            blade.rotation.y = Math.PI / 6; // Angle the blade
            bladePivot.add(blade);
            this.fanGroup.add(bladePivot);
        }
        
        // Neon ring around fan
        const neonRing = new THREE.Mesh(
            new THREE.TorusGeometry(4.4, 0.1, 16, 64),
            new THREE.MeshStandardMaterial({ color: 0x00d4ff, emissive: 0x00d4ff, emissiveIntensity: 3 })
        );
        this.fanGroup.add(neonRing);

        this.group.add(this.fanGroup);
    }

    setupRoboticArms() {
        this.roboticArms = new THREE.Group();
        this.group.add(this.roboticArms);
        
        const createArm = (sideMultiplier) => {
            const armGroup = new THREE.Group();
            const armMat = new THREE.MeshStandardMaterial({ color: 0xdddddd, roughness: 0.2, metalness: 0.8 });
            const jointMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.5, metalness: 0.9 });
            
            // Base
            const base = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.6, 0.8, 32), jointMat);
            armGroup.add(base);
            
            // Lower Arm
            const lowerArm = new THREE.Mesh(new RoundedBoxGeometry(0.3, 3, 0.3, 2, 0.05), armMat);
            lowerArm.position.set(0, 1.5, 0);
            lowerArm.rotation.z = sideMultiplier * 0.3; // Lean inward
            armGroup.add(lowerArm);
            
            // Elbow Joint
            const elbow = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.4, 32), jointMat);
            elbow.rotation.x = Math.PI / 2;
            elbow.position.set(sideMultiplier * -0.4, 3.0, 0);
            armGroup.add(elbow);
            
            // Upper Arm
            const upperArm = new THREE.Mesh(new RoundedBoxGeometry(0.2, 2.5, 0.2, 2, 0.05), armMat);
            upperArm.position.set(sideMultiplier * -0.4, 4.2, 0);
            upperArm.rotation.z = sideMultiplier * -0.5; // Lean further inward
            armGroup.add(upperArm);
            
            // Welder/Scanner Head
            const head = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.4, 0.6, 2, 0.05), jointMat);
            head.position.set(sideMultiplier * 0.2, 5.2, 0);
            head.rotation.z = sideMultiplier * -0.8;
            
            // Glow tip
            const glow = new THREE.Mesh(
                new THREE.SphereGeometry(0.1, 16, 16),
                new THREE.MeshStandardMaterial({ color: 0x00ffcc, emissive: 0x00ffcc, emissiveIntensity: 5 })
            );
            glow.position.z = 0.3;
            head.add(glow);
            
            // Scanning light
            const scanLight = new THREE.PointLight(0x00ffcc, 2, 5);
            scanLight.position.z = 0.4;
            head.add(scanLight);
            
            armGroup.add(head);
            
            return armGroup;
        };

        const armLeft = createArm(1);
        armLeft.position.set(-4, 0, -2);
        armLeft.rotation.y = Math.PI / 4;
        this.roboticArms.add(armLeft);
        
        const armRight = createArm(-1);
        armRight.position.set(4, 0, -2);
        armRight.rotation.y = -Math.PI / 4;
        this.roboticArms.add(armRight);
    }

    setupFixedSpotlights() {
        const spotlightColor = 0xffffff;
        
        // Center Pair
        const centerPositions = [
            { x: -2.5, z: -4.0 },
            { x: 2.5, z: -4.0 }
        ];
        const centerTarget = new THREE.Vector3(0, 0.5, 0);
        
        centerPositions.forEach(pos => {
            const spotlight = this.createSpotlightModel(spotlightColor);
            spotlight.position.set(pos.x, 0, pos.z);
            spotlight.userData.head.lookAt(centerTarget);
            this.group.add(spotlight);
        });

        // Left Pair
        const leftPositions = [
            { x: -7 - 1.5, z: -8.0 },
            { x: -7 + 1.5, z: -8.0 }
        ];
        const leftTarget = new THREE.Vector3(-7, 0.5, -4);
        
        leftPositions.forEach(pos => {
            const spotlight = this.createSpotlightModel(spotlightColor);
            spotlight.position.set(pos.x, 0, pos.z);
            spotlight.userData.head.lookAt(leftTarget);
            this.group.add(spotlight);
        });

        // Right Pair
        const rightPositions = [
            { x: 7 - 1.5, z: -8.0 },
            { x: 7 + 1.5, z: -8.0 }
        ];
        const rightTarget = new THREE.Vector3(7, 0.5, -4);
        
        rightPositions.forEach(pos => {
            const spotlight = this.createSpotlightModel(spotlightColor);
            spotlight.position.set(pos.x, 0, pos.z);
            spotlight.userData.head.lookAt(rightTarget);
            this.group.add(spotlight);
        });
    }
    
    setupEnvironment() {
        const colors = [0x00d4ff, 0x8338ec, 0xff006e];
        // Floor: large, lighter gray, polished concrete look with clear grid
        const floorGeo = new THREE.PlaneGeometry(100, 100);
        const floorMat = new THREE.MeshStandardMaterial({ 
            color: 0x444444, 
            roughness: 0.15, // highly reflective
            metalness: 0.6 
        });
        
        // Add clear grid to floor
        const floorGrid = this.createGridTexture('#666666', 1024, 64);
        floorMat.map = floorGrid;
        
        const floor = new THREE.Mesh(floorGeo, floorMat);
        floor.rotation.x = -Math.PI / 2;
        floor.position.y = -0.01;
        floor.receiveShadow = true;
        this.group.add(floor);

        // Floor Decorative Inserts: Neon strips only
        for (let i = 0; i < 12; i++) {
            const px = (i % 2 === 0 ? -8 : 8) + (Math.random() - 0.5) * 4;
            const pz = -20 + i * 5;

            // Neon strips on floor
            const stripGeo = new RoundedBoxGeometry(0.1, 0.02, 4, 2, 0.02);
            const stripColor = colors[i % colors.length];
            const stripMat = new THREE.MeshStandardMaterial({ 
                color: stripColor, 
                emissive: stripColor, 
                emissiveIntensity: 3 
            });
            const strip = new THREE.Mesh(stripGeo, stripMat);
            strip.position.set(px + (i % 2 === 0 ? 1.1 : -1.1), 0.01, pz);
            this.group.add(strip);
        }

        // Specific accent neon strip in the left-back area
        const accentStripGeo = new RoundedBoxGeometry(0.05, 0.02, 6, 2, 0.02);
        const accentColor = 0x00d4ff;
        const accentStripMat = new THREE.MeshStandardMaterial({ 
            color: accentColor, 
            emissive: accentColor, 
            emissiveIntensity: 3 
        });
        const accentStrip = new THREE.Mesh(accentStripGeo, accentStripMat);
        accentStrip.position.set(7, 0.01, 2);
        this.group.add(accentStrip);

        // Ceiling: large plane at y = 10
        const ceilingGeo = new THREE.PlaneGeometry(100, 100);
        const ceilingMat = new THREE.MeshStandardMaterial({
            color: 0x111111,
            roughness: 0.5,
            metalness: 0.5,
            side: THREE.BackSide
        });
        const ceilingGrid = this.createGridTexture('#333333', 512, 32);
        ceilingMat.map = ceilingGrid;
        
        const ceiling = new THREE.Mesh(ceilingGeo, ceilingMat);
        ceiling.rotation.x = Math.PI / 2;
        ceiling.position.y = 10;
        this.group.add(ceiling);

        // Ceiling Light Panels
        for (let i = 0; i < 4; i++) {
            const panelGeo = new THREE.PlaneGeometry(10, 2);
            const panelMat = new THREE.MeshStandardMaterial({
                color: 0xffffff,
                emissive: 0xffffff,
                emissiveIntensity: 2,
                side: THREE.DoubleSide
            });
            const panel = new THREE.Mesh(panelGeo, panelMat);
            panel.rotation.x = Math.PI / 2;
            panel.position.set((i % 2 === 0 ? -1 : 1) * 10, 9.9, (i < 2 ? -1 : 1) * 10);
            this.group.add(panel);
        }

        // Side Walls
        const wallGeo = new THREE.PlaneGeometry(100, 15);
        const wallMat = new THREE.MeshStandardMaterial({
            color: 0x050505,
            roughness: 0.3,
            metalness: 0.7
        });
        
        // Left Wall
        const leftWall = new THREE.Mesh(wallGeo, wallMat);
        leftWall.position.set(-20, 5, 0);
        leftWall.rotation.y = Math.PI / 2;
        this.group.add(leftWall);
        
        // Right Wall
        const rightWall = new THREE.Mesh(wallGeo, wallMat);
        rightWall.position.set(20, 5, 0);
        rightWall.rotation.y = -Math.PI / 2;
        this.group.add(rightWall);

        // Wall Detail: Recessed Panels
        for (let i = 0; i < 5; i++) {
            const panelGeo = new THREE.PlaneGeometry(15, 8);
            const panelMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.2, metalness: 0.8 });
            
            const leftPanel = new THREE.Mesh(panelGeo, panelMat);
            leftPanel.position.set(-19.8, 5, -20 + i * 10);
            leftPanel.rotation.y = Math.PI / 2;
            this.group.add(leftPanel);
            
            const rightPanel = new THREE.Mesh(panelGeo, panelMat);
            rightPanel.position.set(19.8, 5, -20 + i * 10);
            rightPanel.rotation.y = -Math.PI / 2;
            this.group.add(rightPanel);

            // Tech Panels on Walls
            const techGeo = new RoundedBoxGeometry(0.1, 2, 3, 2, 0.02);
            const techMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.5, metalness: 0.5 });
            const techPanelL = new THREE.Mesh(techGeo, techMat);
            techPanelL.position.set(-19.7, 5, -20 + i * 10);
            this.group.add(techPanelL);

            const techPanelR = new THREE.Mesh(techGeo, techMat);
            techPanelR.position.set(19.7, 5, -20 + i * 10);
            this.group.add(techPanelR);
        }

        // Neon Strips on Walls
        for (let i = 0; i < 6; i++) {
            const stripGeo = new RoundedBoxGeometry(100, 0.1, 0.1, 2, 0.02);
            const stripMat = new THREE.MeshStandardMaterial({
                color: colors[i % colors.length],
                emissive: colors[i % colors.length],
                emissiveIntensity: 5
            });
            
            const leftStrip = new THREE.Mesh(stripGeo, stripMat);
            leftStrip.position.set(-19.9, 1 + i * 1.5, 0);
            leftStrip.rotation.y = Math.PI / 2;
            this.group.add(leftStrip);
            
            const rightStrip = new THREE.Mesh(stripGeo, stripMat);
            rightStrip.position.set(19.9, 1 + i * 1.5, 0);
            rightStrip.rotation.y = -Math.PI / 2;
            this.group.add(rightStrip);
        }

        // Structural Pillars (Detailed)
        for (let i = 0; i < 8; i++) {
            const pillarGroup = new THREE.Group();
            
            const mainPillarGeo = new RoundedBoxGeometry(0.8, 15, 0.8, 2, 0.05);
            const mainPillarMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.2, metalness: 0.8 });
            const mainPillar = new THREE.Mesh(mainPillarGeo, mainPillarMat);
            pillarGroup.add(mainPillar);
            
            // Vertical Beams attached to pillars
            const vBeamGeo = new RoundedBoxGeometry(0.2, 15, 0.2, 2, 0.02);
            const vBeamMat = new THREE.MeshStandardMaterial({ color: 0x333333, roughness: 0.4, metalness: 0.6 });
            const vBeam = new THREE.Mesh(vBeamGeo, vBeamMat);
            vBeam.position.set(0.5, 0, 0);
            pillarGroup.add(vBeam);

            // Emissive edges
            const edgeGeo = new RoundedBoxGeometry(0.1, 15, 0.1, 2, 0.02);
            const edgeMat = new THREE.MeshStandardMaterial({
                color: colors[i % colors.length],
                emissive: colors[i % colors.length],
                emissiveIntensity: 3
            });
            
            for (let j = 0; j < 4; j++) {
                const edge = new THREE.Mesh(edgeGeo, edgeMat);
                edge.position.set(
                    (j % 2 === 0 ? -1 : 1) * 0.4,
                    0,
                    (j < 2 ? -1 : 1) * 0.4
                );
                pillarGroup.add(edge);
            }
            
            const x = (i - 3.5) * 8;
            const z = -15 - (i % 3) * 5;
            pillarGroup.position.set(x, 5, z);
            this.group.add(pillarGroup);
            
            const light = new THREE.PointLight(colors[i % colors.length], 1, 15);
            light.position.copy(pillarGroup.position);
            this.group.add(light);
        }

        // Tech Crates and Other Props
        const crateColors = [0x112233, 0x331122, 0x223311, 0x332211];
        const propToolboxColors = [0xcc0000, 0x0044cc, 0xffa200, 0x00ffcc, 0x8338ec];
        const propToolMat = new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.8, roughness: 0.2 });
        
        for (let i = 0; i < 8; i++) {
            const x = (i % 2 === 0 ? -15 : 15) + (Math.random() - 0.5) * 8;
            const z = -5 - i * 4;
            
            if (i < 1) {
                // Tech Crate
                const crateGeo = new RoundedBoxGeometry(1.5, 1.5, 1.5, 4, 0.05);
                const crateColor = crateColors[i % crateColors.length];
                const crateMat = new THREE.MeshStandardMaterial({ color: crateColor, roughness: 0.5, metalness: 0.5 });
                const crate = new THREE.Mesh(crateGeo, crateMat);
                
                // Add emissive lines to crate
                const lineGeo = new RoundedBoxGeometry(1.55, 0.1, 0.1, 2, 0.02);
                const lineMat = new THREE.MeshStandardMaterial({ color: colors[i % colors.length], emissive: colors[i % colors.length], emissiveIntensity: 2 });
                const line = new THREE.Mesh(lineGeo, lineMat);
                crate.add(line);
                
                crate.position.set(x, 0.75, z);
                crate.rotation.y = Math.random() * Math.PI;
                this.group.add(crate);
            } else {
                // Randomly choose between Stacked Tires, Open Tool Crate, and Toolbox
                const propType = Math.floor(Math.random() * 3);
                
                if (propType === 0) {
                    // Stacked Tires
                    const tireGroup = new THREE.Group();
                    const stackHeight = 3 + Math.floor(Math.random() * 4);
                    for (let j = 0; j < stackHeight; j++) {
                        const tire = new THREE.Mesh(
                            new THREE.TorusGeometry(0.4, 0.15, 16, 48),
                            new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.8 })
                        );
                        tire.rotation.x = Math.PI / 2;
                        tire.position.y = j * 0.3;
                        tireGroup.add(tire);
                    }
                    tireGroup.position.set(x, 0.15, z);
                    this.group.add(tireGroup);
                } else if (propType === 1) {
                    // Open Tool Crate
                    const crateGroup = new THREE.Group();
                    const crateBaseGeo = new RoundedBoxGeometry(1.5, 0.5, 1.5, 4, 0.05);
                    const crateBase = new THREE.Mesh(crateBaseGeo, new THREE.MeshStandardMaterial({ color: 0x332211 }));
                    crateGroup.add(crateBase);

                    const lidGeo = new RoundedBoxGeometry(1.5, 0.1, 1.5, 4, 0.02);
                    const lid = new THREE.Mesh(lidGeo, new THREE.MeshStandardMaterial({ color: 0x332211 }));
                    lid.position.set(0.8, 0.5, 0);
                    lid.rotation.z = Math.PI / 4;
                    crateGroup.add(lid);

                    for (let j = 0; j < 3; j++) {
                        const toolGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.8, 24);
                        const tool = new THREE.Mesh(toolGeo, propToolMat);
                        tool.position.set((Math.random() - 0.5) * 0.8, 0.3, (Math.random() - 0.5) * 0.8);
                        tool.rotation.x = Math.random() * Math.PI;
                        tool.rotation.z = Math.random() * Math.PI;
                        crateGroup.add(tool);
                    }
                    crateGroup.position.set(x, 0.25, z);
                    crateGroup.rotation.y = Math.random() * Math.PI;
                    this.group.add(crateGroup);
                } else {
                    // Toolbox
                    const toolboxGeo = new RoundedBoxGeometry(1.2, 1.5, 0.6, 4, 0.05);
                    const toolboxMat = new THREE.MeshStandardMaterial({ color: propToolboxColors[i % propToolboxColors.length], roughness: 0.4, metalness: 0.6 });
                    const toolbox = new THREE.Mesh(toolboxGeo, toolboxMat);
                    
                    for (let j = 0; j < 6; j++) {
                        const drawerGeo = new RoundedBoxGeometry(1.1, 0.18, 0.05, 2, 0.01);
                        const drawer = new THREE.Mesh(drawerGeo, new THREE.MeshStandardMaterial({ color: 0x222222 }));
                        drawer.position.set(0, 0.55 - j * 0.22, 0.3);
                        toolbox.add(drawer);
                    }
                    
                    toolbox.position.set(x, 0.75, z);
                    toolbox.rotation.y = (i % 2 === 0 ? 1 : -1) * Math.PI / 2;
                    this.group.add(toolbox);
                }
            }
        }

        // Professional Lighting Setup
        // Main Top Light (follows camera via group)
        const topLight = new THREE.DirectionalLight(0xffffff, 4.0);
        topLight.position.set(0, 10, 0);
        topLight.target.position.set(0, 0, 0);
        this.group.add(topLight);
        this.group.add(topLight.target);

        // Camera-linked light (illuminates from camera direction)
        const cameraLight = new THREE.PointLight(0xffffff, 4.0, 20);
        cameraLight.position.set(0, 2, 5);
        this.group.add(cameraLight);

        // Area Light effect using 4 SpotLights
        const lightPositions = [
            { x: -5, z: -5 },
            { x: 5, z: -5 },
            { x: -5, z: 5 },
            { x: 5, z: 5 }
        ];
        
        lightPositions.forEach(pos => {
            const spotLight = new THREE.SpotLight(0xffffff, 6);
            spotLight.position.set(pos.x, 8, pos.z);
            spotLight.angle = Math.PI / 3;
            spotLight.penumbra = 0.5;
            spotLight.castShadow = true;
            spotLight.shadow.mapSize.width = 2048;
            spotLight.shadow.mapSize.height = 2048;
            this.group.add(spotLight);
        });

        // Rim Light (behind the car)
        const rimLight = new THREE.SpotLight(0xffffff, 8);
        rimLight.position.set(0, 5, -12);
        rimLight.target.position.set(0, 0, 0);
        rimLight.angle = Math.PI / 3;
        rimLight.penumbra = 0.2;
        this.group.add(rimLight);
        this.group.add(rimLight.target);

        // Ambient fill
        const ambient = new THREE.AmbientLight(0xffffff, 0.5);
        this.group.add(ambient);

        // Additional Props: Stacked Tires
        for (let i = 0; i < 6; i++) {
            const tireGroup = new THREE.Group();
            const stackHeight = 3 + Math.floor(Math.random() * 4);
            for (let j = 0; j < stackHeight; j++) {
                const tire = new THREE.Mesh(
                    new THREE.TorusGeometry(0.4, 0.15, 16, 48),
                    new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.8 })
                );
                tire.rotation.x = Math.PI / 2;
                tire.position.y = j * 0.3;
                tireGroup.add(tire);
            }
            const x = (i % 2 === 0 ? -12 : 12) + (Math.random() - 0.5) * 4;
            const z = -8 - i * 6;
            tireGroup.position.set(x, 0.15, z);
            this.group.add(tireGroup);
        }

        // Additional Props: Toolboxes
        const toolboxColors = [0xcc0000, 0x0044cc, 0xffa200, 0x00ffcc, 0x8338ec];
        for (let i = 0; i < 5; i++) {
            const toolboxGeo = new RoundedBoxGeometry(1.2, 1.5, 0.6, 4, 0.05);
            const toolboxMat = new THREE.MeshStandardMaterial({ color: toolboxColors[i % toolboxColors.length], roughness: 0.4, metalness: 0.6 });
            const toolbox = new THREE.Mesh(toolboxGeo, toolboxMat);
            
            // Drawers
            for (let j = 0; j < 6; j++) {
                const drawerGeo = new RoundedBoxGeometry(1.1, 0.18, 0.05, 2, 0.01);
                const drawer = new THREE.Mesh(drawerGeo, new THREE.MeshStandardMaterial({ color: 0x222222 }));
                drawer.position.set(0, 0.55 - j * 0.22, 0.3);
                toolbox.add(drawer);
            }
            
            const x = (i % 2 === 0 ? -18 : 18);
            const z = -2 - i * 10;
            toolbox.position.set(x, 0.75, z);
            toolbox.rotation.y = (i % 2 === 0 ? 1 : -1) * Math.PI / 2;
            this.group.add(toolbox);
        }

        // Structural Beams on Ceiling
        for (let i = 0; i < 10; i++) {
            const beamGeo = new RoundedBoxGeometry(40, 0.4, 0.4, 2, 0.02);
            const beamMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.3, metalness: 0.7 });
            const beam = new THREE.Mesh(beamGeo, beamMat);
            beam.position.set(0, 9.8, -30 + i * 6);
            this.group.add(beam);

            // Vertical support beams
            const vBeamGeo = new RoundedBoxGeometry(0.4, 10, 0.4, 2, 0.02);
            const vBeamL = new THREE.Mesh(vBeamGeo, beamMat);
            vBeamL.position.set(-19.8, 5, -30 + i * 6);
            this.group.add(vBeamL);
            const vBeamR = new THREE.Mesh(vBeamGeo, beamMat);
            vBeamR.position.set(19.8, 5, -30 + i * 6);
            this.group.add(vBeamR);
        }

        // Wall Signs: "GRAVITY RACE"
        const signTexture = this.createWallSignTexture('GRAVITY RACE', '#00d4ff');
        const signGeo = new THREE.PlaneGeometry(12, 3);
        const signMat = new THREE.MeshStandardMaterial({ 
            map: signTexture, 
            transparent: true, 
            emissive: 0x00d4ff, 
            emissiveIntensity: 1.5,
            side: THREE.DoubleSide
        });

        const leftSign = new THREE.Mesh(signGeo, signMat);
        leftSign.position.set(-19.7, 7, 0);
        leftSign.rotation.y = Math.PI / 2;
        this.group.add(leftSign);

        const rightSign = new THREE.Mesh(signGeo, signMat);
        rightSign.position.set(19.7, 7, 0);
        rightSign.rotation.y = -Math.PI / 2;
        this.group.add(rightSign);


        // More Toolboxes and Open Crates with Tools
        const toolMat = new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.8, roughness: 0.2 });
        for (let i = 0; i < 6; i++) {
            const isOpen = Math.random() > 0.5;
            const x = (i % 2 === 0 ? -16 : 16) + (Math.random() - 0.5) * 4;
            const z = -15 - i * 5;

            if (isOpen) {
                // Open Crate
                const crateGroup = new THREE.Group();
                const crateBaseGeo = new RoundedBoxGeometry(1.5, 0.5, 1.5, 4, 0.05);
                const crateBase = new THREE.Mesh(crateBaseGeo, new THREE.MeshStandardMaterial({ color: 0x332211 }));
                crateGroup.add(crateBase);

                // Lid (leaning against the crate)
                const lidGeo = new RoundedBoxGeometry(1.5, 0.1, 1.5, 4, 0.02);
                const lid = new THREE.Mesh(lidGeo, new THREE.MeshStandardMaterial({ color: 0x332211 }));
                lid.position.set(0.8, 0.5, 0);
                lid.rotation.z = Math.PI / 4;
                crateGroup.add(lid);

                // Tools inside
                for (let j = 0; j < 3; j++) {
                    const toolGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.8, 24);
                    const tool = new THREE.Mesh(toolGeo, toolMat);
                    tool.position.set((Math.random() - 0.5) * 0.8, 0.3, (Math.random() - 0.5) * 0.8);
                    tool.rotation.x = Math.random() * Math.PI;
                    tool.rotation.z = Math.random() * Math.PI;
                    crateGroup.add(tool);
                }
                crateGroup.position.set(x, 0.25, z);
                crateGroup.rotation.y = Math.random() * Math.PI;
                this.group.add(crateGroup);
            } else {
                // Additional Toolbox
                const toolboxGeo = new RoundedBoxGeometry(1.0, 0.8, 0.5, 4, 0.05);
                const toolbox = new THREE.Mesh(toolboxGeo, new THREE.MeshStandardMaterial({ color: 0xcc0000 }));
                toolbox.position.set(x, 0.4, z);
                toolbox.rotation.y = Math.random() * Math.PI;
                this.group.add(toolbox);
            }
        }

        // Additional Open Crate in left-lower corner
        const extraCrateGroup = new THREE.Group();
        const extraCrateBaseGeo = new RoundedBoxGeometry(1.5, 0.5, 1.5, 4, 0.05);
        const extraCrateBase = new THREE.Mesh(extraCrateBaseGeo, new THREE.MeshStandardMaterial({ color: 0x332211 }));
        extraCrateGroup.add(extraCrateBase);
        const extraLidGeo = new RoundedBoxGeometry(1.5, 0.1, 1.5, 4, 0.02);
        const extraLid = new THREE.Mesh(extraLidGeo, new THREE.MeshStandardMaterial({ color: 0x332211 }));
        extraLid.position.set(0.8, 0.5, 0);
        extraLid.rotation.z = Math.PI / 4;
        extraCrateGroup.add(extraLid);
        for (let j = 0; j < 3; j++) {
            const toolGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.8, 24);
            const tool = new THREE.Mesh(toolGeo, toolMat);
            tool.position.set((Math.random() - 0.5) * 0.8, 0.3, (Math.random() - 0.5) * 0.8);
            tool.rotation.x = Math.random() * Math.PI;
            tool.rotation.z = Math.random() * Math.PI;
            extraCrateGroup.add(tool);
        }
        extraCrateGroup.position.set(-18, 0.25, 20);
        extraCrateGroup.rotation.y = Math.random() * Math.PI;
        this.group.add(extraCrateGroup);

        // More Stacked Tires
        for (let i = 0; i < 8; i++) {
            const tireGroup = new THREE.Group();
            const stackHeight = 2 + Math.floor(Math.random() * 5);
            for (let j = 0; j < stackHeight; j++) {
                const tire = new THREE.Mesh(
                    new THREE.TorusGeometry(0.4, 0.15, 16, 48),
                    new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.8 })
                );
                tire.rotation.x = Math.PI / 2;
                tire.position.y = j * 0.3;
                tireGroup.add(tire);
            }
            const x = (i % 2 === 0 ? -18 : 18) + (Math.random() - 0.5) * 2;
            const z = 5 - i * 8;
            tireGroup.position.set(x, 0.15, z);
            this.group.add(tireGroup);
        }

        // Refined Props behind side pedestals (Diversity and Spacing) - Alternative Config V3
        const propColors = [0xcc0000, 0x0044cc, 0xffa200, 0x00ffcc, 0x8338ec];
        for (let i = 0; i < 4; i++) {
            const isLeft = i < 2;
            const sideIndex = i % 2; // 0 or 1 for each side
            
            // Controlled positioning to prevent overlap (x: ±8 to ±10, z: -6 to -15)
            // Alternative V3: shift x slightly and change z distribution (start from -8)
            const x = (isLeft ? -1 : 1) * (8.5 + Math.random() * 1.0);
            const z = -8 - sideIndex * 5 - Math.random() * 1.0; // Spaced out: ~ -8 to -9 and -13 to -14

            // Diversity: alternate between Open Crate, Toolbox, and Tire Stack (Alternative sequence V3)
            const propType = ((i + 2) % 3); 
            
            if (propType === 0) {
                // Open Crate
                const crateGroup = new THREE.Group();
                const crateBaseGeo = new RoundedBoxGeometry(1.5, 0.5, 1.5, 4, 0.05);
                const crateBase = new THREE.Mesh(crateBaseGeo, new THREE.MeshStandardMaterial({ color: 0x332211 }));
                crateGroup.add(crateBase);

                const lidGeo = new RoundedBoxGeometry(1.5, 0.1, 1.5, 4, 0.02);
                const lid = new THREE.Mesh(lidGeo, new THREE.MeshStandardMaterial({ color: 0x332211 }));
                lid.position.set(0.8, 0.5, 0);
                lid.rotation.z = Math.PI / 4;
                crateGroup.add(lid);

                for (let j = 0; j < 3; j++) {
                    const toolGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.8, 24);
                    const tool = new THREE.Mesh(toolGeo, toolMat);
                    tool.position.set((Math.random() - 0.5) * 0.8, 0.3, (Math.random() - 0.5) * 0.8);
                    tool.rotation.x = Math.random() * Math.PI;
                    tool.rotation.z = Math.random() * Math.PI;
                    crateGroup.add(tool);
                }
                crateGroup.position.set(x, 0.25, z);
                crateGroup.rotation.y = Math.random() * Math.PI;
                this.group.add(crateGroup);
            } else if (propType === 1) {
                // Toolbox
                const toolboxGeo = new RoundedBoxGeometry(1.2, 1.5, 0.6, 4, 0.05);
                const toolboxMat = new THREE.MeshStandardMaterial({ color: propColors[i % propColors.length], roughness: 0.4, metalness: 0.6 });
                const toolbox = new THREE.Mesh(toolboxGeo, toolboxMat);
                
                for (let j = 0; j < 6; j++) {
                    const drawerGeo = new RoundedBoxGeometry(1.1, 0.18, 0.05, 2, 0.01);
                    const drawer = new THREE.Mesh(drawerGeo, new THREE.MeshStandardMaterial({ color: 0x222222 }));
                    drawer.position.set(0, 0.55 - j * 0.22, 0.3);
                    toolbox.add(drawer);
                }
                
                toolbox.position.set(x, 0.75, z);
                toolbox.rotation.y = (isLeft ? 1 : -1) * Math.PI / 2 + (Math.random() - 0.5) * 0.5;
                this.group.add(toolbox);
            } else {
                // Stacked Tires
                const tireGroup = new THREE.Group();
                const stackHeight = 3 + Math.floor(Math.random() * 3);
                for (let j = 0; j < stackHeight; j++) {
                    const tire = new THREE.Mesh(
                        new THREE.TorusGeometry(0.4, 0.15, 16, 48),
                        new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.8 })
                    );
                    tire.rotation.x = Math.PI / 2;
                    tire.position.y = j * 0.3;
                    tireGroup.add(tire);
                }
                tireGroup.position.set(x, 0.15, z);
                this.group.add(tireGroup);
            }
        }
    }

    createWallSignTexture(text, color = '#ffffff', bgColor = 'rgba(0,0,0,0)') {
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 256;
        const ctx = canvas.getContext('2d');
        
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.font = 'bold 120px Arial';
        ctx.fillStyle = color;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Add a subtle glow to the text
        ctx.shadowColor = color;
        ctx.shadowBlur = 20;
        
        ctx.fillText(text, canvas.width / 2, canvas.height / 2);
        
        const texture = new THREE.CanvasTexture(canvas);
        return texture;
    }

    createGridTexture(color = '#ffffff', size = 512, lines = 16) {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        
        // Background for concrete look
        ctx.fillStyle = '#444444';
        ctx.fillRect(0, 0, size, size);
        
        // Add subtle noise for concrete texture
        for (let i = 0; i < 5000; i++) {
            const x = Math.random() * size;
            const y = Math.random() * size;
            const alpha = Math.random() * 0.05;
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.fillRect(x, y, 1, 1);
        }
        
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        
        const step = size / lines;
        for (let i = 0; i <= size; i += step) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i, size);
            ctx.stroke();
            
            ctx.beginPath();
            ctx.moveTo(0, i);
            ctx.lineTo(size, i);
            ctx.stroke();
        }
        
        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        texture.repeat.set(10, 10);
        return texture;
    }
    
    createShadowTexture() {
        const size = 256;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        
        const gradient = ctx.createRadialGradient(size/2, size/2, 0, size/2, size/2, size/2);
        gradient.addColorStop(0, 'rgba(0, 0, 0, 0.8)');
        gradient.addColorStop(0.5, 'rgba(0, 0, 0, 0.4)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, size, size);
        
        return new THREE.CanvasTexture(canvas);
    }

    createSpotlightModel(color) {
        const group = new THREE.Group();
        
        // Pole
        const poleGeo = new THREE.CylinderGeometry(0.05, 0.05, 3.0, 24);
        const poleMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.5, metalness: 0.5 });
        const pole = new THREE.Mesh(poleGeo, poleMat);
        pole.position.y = 1.5;
        group.add(pole);
        
        // Head
        const headGroup = new THREE.Group();
        headGroup.position.y = 3.0;
        
        const headGeo = new THREE.CylinderGeometry(0.2, 0.15, 0.5, 32);
        const headMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.3, metalness: 0.7 });
        const headMesh = new THREE.Mesh(headGeo, headMat);
        headMesh.rotation.x = Math.PI / 2;
        headGroup.add(headMesh);
        
        // Lens (glowing)
        const lensGeo = new THREE.CircleGeometry(0.16, 16);
        const lensMat = new THREE.MeshStandardMaterial({ 
            color: color, 
            emissive: color, 
            emissiveIntensity: 5 
        });
        const lens = new THREE.Mesh(lensGeo, lensMat);
        lens.position.z = 0.26;
        headGroup.add(lens);
        
        group.add(headGroup);
        group.userData.head = headGroup;
        
        return group;
    }
    
    setupCars() {
        const shadowTexture = this.createShadowTexture();
        const carColors = [0x00d4ff, 0x8338ec, 0xff006e, 0xffd700];
        
        for (let i = 0; i < 4; i++) {
            // Create car mesh WITHOUT underglow for the garage, but with specific color
            const carMesh = this.game.player.createCarMesh(i, { 
                includeUnderglow: false,
                color: carColors[i]
            });
            
            // Increase emissive intensity for showroom
            if (carMesh.userData.neonMaterial) {
                carMesh.userData.neonMaterial.emissiveIntensity = 4;
            }
            
            // Add soft shadow under the car
            const shadowGeo = new THREE.PlaneGeometry(2.5, 4.5);
            const shadowMat = new THREE.MeshBasicMaterial({
                map: shadowTexture,
                transparent: true,
                opacity: 0.6,
                depthWrite: false
            });
            const shadow = new THREE.Mesh(shadowGeo, shadowMat);
            shadow.rotation.x = -Math.PI / 2;
            shadow.position.y = 0.01;
            carMesh.add(shadow);
            
            // --- Advanced Sci-Fi Pedestal ---
            const pedestalGroup = new THREE.Group();
            
            // Base cylinder
            const pedestalGeo = new THREE.CylinderGeometry(3.2, 3.4, 0.15, 64);
            const pedestalMat = new THREE.MeshStandardMaterial({ 
                color: 0x111111,
                roughness: 0.2,
                metalness: 0.9
            });
            const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
            pedestal.position.y = -0.05; 
            pedestalGroup.add(pedestal);

            // Inner glowing pad
            const innerPadGeo = new THREE.CylinderGeometry(2.5, 2.5, 0.16, 64);
            const innerPadMat = new THREE.MeshStandardMaterial({
                color: 0x222222,
                roughness: 0.8,
                metalness: 0.2,
                emissive: carColors[i],
                emissiveIntensity: 0.2
            });
            const innerPad = new THREE.Mesh(innerPadGeo, innerPadMat);
            innerPad.position.y = -0.05;
            pedestalGroup.add(innerPad);
            
            // Pedestal edge ring light
            const ringEdgeGeo = new THREE.TorusGeometry(3.2, 0.02, 16, 64);
            const ringEdgeMat = new THREE.MeshStandardMaterial({ color: carColors[i], emissive: carColors[i], emissiveIntensity: 4 });
            const ringEdge = new THREE.Mesh(ringEdgeGeo, ringEdgeMat);
            ringEdge.rotation.x = Math.PI / 2;
            ringEdge.position.y = 0.03;
            pedestalGroup.add(ringEdge);

            // Rotating tech ring
            const techRing = new THREE.Group();
            for (let j=0; j<8; j++) {
                const segmentGeo = new RoundedBoxGeometry(0.6, 0.05, 0.2, 2, 0.01);
                const segment = new THREE.Mesh(segmentGeo, new THREE.MeshStandardMaterial({color: 0x333333, metalness: 0.8}));
                segment.position.set(Math.cos((j/8)*Math.PI*2)*3.3, -0.02, Math.sin((j/8)*Math.PI*2)*3.3);
                segment.lookAt(0, -0.02, 0);
                techRing.add(segment);
            }
            pedestalGroup.add(techRing);
            pedestalGroup.userData.techRing = techRing; // store for animation

            carMesh.add(pedestalGroup);
            carMesh.userData.pedestalGroup = pedestalGroup;

            // Base rotation: under angle
            const baseAngle = Math.PI / 6;
            this.targetRotations[i] = baseAngle;
            this.currentRotations[i] = baseAngle;
            carMesh.rotation.y = baseAngle;
            
            carMesh.userData.carIndex = i;
            
            // Initialize targets
            this.targetPositions.push(new THREE.Vector3());
            this.targetScales.push(1);
            
            carMesh.visible = true; // All cars are visible in carousel
            
            this.group.add(carMesh);
            this.cars.push(carMesh);
        }
        this.updateCarouselTargets();
        
        // Snap to targets immediately
        for (let i = 0; i < 4; i++) {
            this.cars[i].position.copy(this.targetPositions[i]);
            this.cars[i].scale.setScalar(this.targetScales[i]);
        }
    }
    
    setupInput() {
        window.addEventListener('pointerdown', (e) => {
            if (!this.isActive) return;
            if (e.target.tagName === 'BUTTON' || e.target.closest('button')) return; // Ignore UI clicks
            
            // Raycast for carousel click
            this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
            this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
            this.raycaster.setFromCamera(this.mouse, this.game.camera);
            
            const intersects = this.raycaster.intersectObjects(this.cars, true);
            if (intersects.length > 0) {
                let clickedCar = intersects[0].object;
                while (clickedCar.parent && !this.cars.includes(clickedCar)) {
                    clickedCar = clickedCar.parent;
                }
                
                const index = this.cars.indexOf(clickedCar);
                if (index !== -1 && index !== this.selectedIndex) {
                    this.selectCar(index);
                    return; // Stop drag if we selected another car
                }
            }
            
            this.isDragging = true;
            this.previousMousePosition = { x: e.clientX, y: e.clientY };
        });
        
        window.addEventListener('pointermove', (e) => {
            if (!this.isActive || !this.isDragging) return;
            
            const deltaX = e.clientX - this.previousMousePosition.x;
            
            // Rotate ONLY the selected car
            this.targetRotations[this.selectedIndex] += deltaX * 0.01;
            
            this.previousMousePosition = { x: e.clientX, y: e.clientY };
        });
        
        window.addEventListener('pointerup', () => {
            this.isDragging = false;
        });
    }

    updateCarouselTargets() {
        const numCars = this.cars.length;
        for (let i = 0; i < numCars; i++) {
            if (i === this.selectedIndex) {
                // Selected car
                this.targetPositions[i].set(0, 0.09, 0);
                this.targetScales[i] = 1.0;
            } else if (i === (this.selectedIndex + 1) % numCars) {
                // Right car
                this.targetPositions[i].set(7, 0.09, -4);
                this.targetScales[i] = 0.6;
            } else if (i === (this.selectedIndex - 1 + numCars) % numCars) {
                // Left car
                this.targetPositions[i].set(-7, 0.09, -4);
                this.targetScales[i] = 0.6;
            } else {
                // Back/Hidden car
                this.targetPositions[i].set(0, 0.09, -8);
                this.targetScales[i] = 0.0;
            }
        }
    }

    nextCar() {
        this.selectedIndex = (this.selectedIndex + 1) % this.cars.length;
        this.startTransition();
    }

    prevCar() {
        this.selectedIndex = (this.selectedIndex - 1 + this.cars.length) % this.cars.length;
        this.startTransition();
    }

    startTransition() {
        this.updateCarouselTargets();
        
        // Reset rotation for the new selected car
        this.targetRotations[this.selectedIndex] = Math.PI / 6;
        
        // Update player selection
        this.game.player.setCarType(this.selectedIndex);
    }
    
    selectCar(index) {
        if (this.selectedIndex === index) return;
        this.selectedIndex = index;
        this.startTransition();
    }
    
    show() {
        this.isActive = true;
        this.group.visible = true;
        
        // Place group in front of camera
        this.group.position.set(0, -1.5, -8);
        
        this.updateCarouselTargets();
        for (let i = 0; i < this.cars.length; i++) {
            this.targetRotations[i] = Math.PI / 6;
            this.currentRotations[i] = Math.PI / 6;
        }
    }
    
    hide() {
        this.isActive = false;
        this.group.visible = false;
    }
    
    update(deltaTime) {
        if (!this.isActive) return;
        
        // Smoothly update positions, scales, and rotations
        for (let i = 0; i < this.cars.length; i++) {
            const car = this.cars[i];
            
            car.position.lerp(this.targetPositions[i], 5 * deltaTime);
            
            const currentScale = car.scale.x;
            const newScale = THREE.MathUtils.lerp(currentScale, this.targetScales[i], 5 * deltaTime);
            car.scale.setScalar(newScale);
            
            // Visibility optimization based on scale
            car.visible = (newScale > 0.01);
            
            // Only smoothly rotate the selected car, or return others to base angle
            const targetRot = (i === this.selectedIndex) ? this.targetRotations[i] : Math.PI / 6;
            this.currentRotations[i] = THREE.MathUtils.lerp(this.currentRotations[i], targetRot, 10 * deltaTime);
            car.rotation.y = this.currentRotations[i];
        }

        // Animate Atmosphere
        if (this.dustParticles) {
            const positions = this.dustParticles.geometry.attributes.position.array;
            for (let i = 0; i < positions.length; i += 3) {
                positions[i + 1] -= deltaTime * 0.5; // fall down slowly
                positions[i] += Math.sin(Date.now() * 0.001 + i) * deltaTime * 0.2; // drift x
                if (positions[i + 1] < 0) positions[i + 1] = 15; // reset top
            }
            this.dustParticles.geometry.attributes.position.needsUpdate = true;
        }

        // Animate Fan
        if (this.fanGroup) {
            this.fanGroup.rotation.z += deltaTime * 2.0;
        }

        // Animate Robotic Arms
        if (this.roboticArms) {
            const time = Date.now() * 0.001;
            this.roboticArms.children[0].rotation.y = Math.PI / 4 + Math.sin(time * 0.5) * 0.2;
            this.roboticArms.children[1].rotation.y = -Math.PI / 4 + Math.cos(time * 0.4) * 0.2;
        }

        // Animate Pedestals
        for (let i = 0; i < this.cars.length; i++) {
            if (this.cars[i].userData.pedestalGroup && this.cars[i].userData.pedestalGroup.userData.techRing) {
                // Reverse the car's rotation so pedestal doesn't rotate with the car
                this.cars[i].userData.pedestalGroup.rotation.y = -this.cars[i].rotation.y;
                
                // Add independent rotation to the tech ring
                this.cars[i].userData.pedestalGroup.userData.techRing.rotation.y += deltaTime * 0.5;
            }
        }
    }
}
