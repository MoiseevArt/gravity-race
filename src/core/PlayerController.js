import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { CONSTANTS } from '../utils/Constants.js';

export class PlayerController {
    constructor(game) {
        this.game = game;
        this.initResources();
        this.mesh = this.createPlayerMesh();
        this.game.worldGroup.add(this.mesh);

        this.currentLane = 1; // 0, 1, 2
        const surfaceOffset = this.currentCarType === 2 ? 0.5 : 0.3;
        this.targetPosition = new THREE.Vector3(0, surfaceOffset - 6, 0);
        this.mesh.position.copy(this.targetPosition);

        this.setupInput();
    }

    initResources() {
        this.geometries = {
            // Sport Car (Type 0)
            chassis: new RoundedBoxGeometry(1.3, 0.25, 2.7, 5, 0.08),
            hood: new RoundedBoxGeometry(1.2, 0.2, 0.9, 4, 0.06),
            roof: new RoundedBoxGeometry(1.0, 0.3, 1.1, 5, 0.1),
            windshield: new RoundedBoxGeometry(0.95, 0.35, 0.6, 4, 0.04),
            rearWindow: new RoundedBoxGeometry(0.95, 0.3, 0.7, 4, 0.04),
            spoilerMain: new RoundedBoxGeometry(1.4, 0.05, 0.4, 4, 0.02),
            spoilerPlate: new RoundedBoxGeometry(0.05, 0.3, 0.5, 3, 0.02),
            spoilerLeg: new RoundedBoxGeometry(0.1, 0.2, 0.1, 3, 0.02),
            sideMirror: new RoundedBoxGeometry(0.15, 0.1, 0.2, 4, 0.04),
            hoodVent: new RoundedBoxGeometry(0.4, 0.02, 0.3, 2, 0.01),
            grille: new RoundedBoxGeometry(1.0, 0.15, 0.05, 2, 0.01),
            
            // Supercar (Type 1) - High Volume
            wedgeBody: new RoundedBoxGeometry(1.35, 0.35, 2.5, 5, 0.12),
            wedgeCabin: new RoundedBoxGeometry(0.95, 0.4, 1.3, 5, 0.2),
            wedgeNose: new RoundedBoxGeometry(1.25, 0.22, 0.9, 4, 0.1),
            wedgeGlass: new RoundedBoxGeometry(0.85, 0.42, 0.9, 4, 0.1),
            wedgeFender: new RoundedBoxGeometry(0.35, 0.45, 0.8, 5, 0.15),
            wedgeSpoiler: new RoundedBoxGeometry(1.4, 0.05, 0.4, 4, 0.02),
            wedgeSpoilerLeg: new RoundedBoxGeometry(0.05, 0.25, 0.2, 3, 0.02),
            wedgeIntake: new RoundedBoxGeometry(0.2, 0.3, 0.6, 4, 0.05),
            
            // Heavy SUV (Type 2)
            suvBody: new RoundedBoxGeometry(1.5, 0.5, 2.6, 5, 0.1),
            suvCabin: new RoundedBoxGeometry(1.4, 0.5, 1.6, 5, 0.1),
            suvBumper: new RoundedBoxGeometry(1.6, 0.3, 0.3, 4, 0.05),
            suvBumperGuard: new RoundedBoxGeometry(1.2, 0.4, 0.1, 4, 0.04),
            suvRackRail: new RoundedBoxGeometry(0.05, 0.05, 1.5, 3, 0.02),
            suvRackCross: new RoundedBoxGeometry(1.2, 0.05, 0.05, 3, 0.02),
            suvWheel: new THREE.CylinderGeometry(0.45, 0.45, 0.4, 32),
            
            // Muscle Car (Type 3)
            muscleBody: new RoundedBoxGeometry(1.4, 0.3, 2.8, 5, 0.08),
            muscleHood: new RoundedBoxGeometry(1.3, 0.15, 1.2, 4, 0.05),
            muscleRoof: new RoundedBoxGeometry(1.1, 0.3, 1.0, 4, 0.06),
            muscleBlower: new RoundedBoxGeometry(0.4, 0.2, 0.4, 3, 0.04),
            muscleSpoiler: new RoundedBoxGeometry(1.4, 0.1, 0.3, 4, 0.03),
            
            // Common
            tailLight: new RoundedBoxGeometry(1.2, 0.08, 0.1, 3, 0.03),
            headLight: new RoundedBoxGeometry(0.35, 0.08, 0.1, 3, 0.02),
            wheel: new THREE.TorusGeometry(0.22, 0.08, 24, 48),
            rimCenter: new THREE.CylinderGeometry(0.15, 0.15, 0.25, 32),
            rimSpoke: new RoundedBoxGeometry(0.02, 0.22, 0.02, 2, 0.01),
            rimOverlay: new THREE.TorusGeometry(0.18, 0.01, 16, 64),
            exhaust: new THREE.CylinderGeometry(0.08, 0.08, 0.2, 24),
            brakeDisc: new THREE.CylinderGeometry(0.18, 0.18, 0.05, 32),
            brakeCaliper: new RoundedBoxGeometry(0.08, 0.12, 0.1, 3, 0.02),
            
            // Interior
            seat: new RoundedBoxGeometry(0.4, 0.5, 0.4, 4, 0.05),
            steeringWheel: new THREE.TorusGeometry(0.1, 0.02, 16, 32),
            
            // Extra Details
            sideSkirt: new RoundedBoxGeometry(0.1, 0.05, 2.0, 3, 0.02),
            diffuser: new RoundedBoxGeometry(1.1, 0.15, 0.3, 4, 0.04),
            hoodScoop: new RoundedBoxGeometry(0.3, 0.08, 0.4, 3, 0.03),
            sideStep: new RoundedBoxGeometry(0.15, 0.05, 2.0, 3, 0.02),
            beveledTrim: new THREE.CylinderGeometry(0.03, 0.03, 2.0, 24),
            beveledTrimLarge: new THREE.CylinderGeometry(0.06, 0.06, 2.0, 24)
        };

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

        this.materials = {
            body: new THREE.MeshPhysicalMaterial({ 
                color: 0x2a2a2a,
                roughness: 0.15,
                metalness: 0.8,
                clearcoat: 1.0,
                clearcoatRoughness: 0.05,
                sheen: 1.0,
                sheenRoughness: 0.2,
                sheenColor: new THREE.Color(0xffffff)
            }),
            window: new THREE.MeshPhysicalMaterial({ 
                color: 0x111111, 
                roughness: 0.1, 
                metalness: 0.8,
                transmission: 0.9,
                thickness: 0.5,
                clearcoat: 1.0,
                clearcoatRoughness: 0.0
            }),
            interior: new THREE.MeshStandardMaterial({
                color: 0x050505,
                roughness: 0.9
            }),
            darkTrim: new THREE.MeshStandardMaterial({ 
                color: 0x111111, 
                roughness: 0.6, 
                metalness: 0.5 
            }),
            tailLight: new THREE.MeshStandardMaterial({
                color: 0xd90429,
                emissive: 0xd90429,
                emissiveIntensity: 3
            }),
            headLight: new THREE.MeshStandardMaterial({
                color: 0xedf2f4,
                emissive: 0xedf2f4,
                emissiveIntensity: 4
            }),
            wheel: new THREE.MeshStandardMaterial({ 
                color: 0x050505,
                roughness: 0.3,
                metalness: 0.8
            }),
            brakeDisc: new THREE.MeshStandardMaterial({
                color: 0x888888,
                roughness: 0.4,
                metalness: 0.9
            }),
            brakeCaliper: new THREE.MeshStandardMaterial({
                color: 0xd90429,
                roughness: 0.3,
                metalness: 0.6
            })
        };
    }

    createCarMesh(type, options = { includeUnderglow: true, color: null }) {
        const group = new THREE.Group();
        const neonColor = options.color || CONSTANTS.NEON_COLORS[Math.floor(Math.random() * (CONSTANTS.NEON_COLORS.length - 1))];

        const bodyMaterial = this.materials.body.clone();
        bodyMaterial.color.setHex(neonColor);

        const neonMaterial = new THREE.MeshStandardMaterial({
            color: neonColor,
            emissive: neonColor,
            emissiveIntensity: 1.5
        });

        // Accent color: complementary or high contrast
        const accentColors = [0xffffff, 0xffd700, 0x00ff00, 0xff00ff];
        const accentColor = accentColors[type % accentColors.length];
        const accentMaterial = new THREE.MeshStandardMaterial({
            color: accentColor,
            roughness: 0.2,
            metalness: 0.8
        });

        const silverMaterial = new THREE.MeshStandardMaterial({
            color: 0xcccccc,
            roughness: 0.1,
            metalness: 1.0
        });

        if (type === 0) {
            // SPORT CAR
            const chassis = new THREE.Mesh(this.geometries.chassis, bodyMaterial);
            chassis.position.y = 0.25;
            chassis.castShadow = true;
            group.add(chassis);

            // Beveled edges for chassis
            const bevelL = new THREE.Mesh(this.geometries.beveledTrim, bodyMaterial);
            bevelL.position.set(-0.65, 0.37, 0);
            bevelL.rotation.x = Math.PI / 2;
            group.add(bevelL);
            const bevelR = new THREE.Mesh(this.geometries.beveledTrim, bodyMaterial);
            bevelR.position.set(0.65, 0.37, 0);
            bevelR.rotation.x = Math.PI / 2;
            group.add(bevelR);

            const hood = new THREE.Mesh(this.geometries.hood, bodyMaterial);
            hood.position.set(0, 0.4, -0.9);
            hood.rotation.x = Math.PI * 0.05;
            hood.castShadow = true;
            group.add(hood);

            // Hood Scoop
            const scoop = new THREE.Mesh(this.geometries.hoodScoop, accentMaterial);
            scoop.position.set(0, 0.5, -0.8);
            scoop.rotation.x = Math.PI * 0.1;
            group.add(scoop);

            // Hood Vents
            const vent1 = new THREE.Mesh(this.geometries.hoodVent, this.materials.darkTrim);
            vent1.position.set(-0.3, 0.48, -0.8);
            group.add(vent1);
            const vent2 = new THREE.Mesh(this.geometries.hoodVent, this.materials.darkTrim);
            vent2.position.set(0.3, 0.48, -0.8);
            group.add(vent2);

            // Front Grille
            const grille = new THREE.Mesh(this.geometries.grille, this.materials.darkTrim);
            grille.position.set(0, 0.25, -1.35);
            group.add(grille);

            const roof = new THREE.Mesh(this.geometries.roof, bodyMaterial);
            roof.position.set(0, 0.55, 0.1);
            roof.castShadow = true;
            group.add(roof);

            const windshield = new THREE.Mesh(this.geometries.windshield, this.materials.window);
            windshield.position.set(0, 0.5, -0.45);
            windshield.rotation.x = Math.PI * 0.2;
            group.add(windshield);

            const rearWindow = new THREE.Mesh(this.geometries.rearWindow, this.materials.window);
            rearWindow.position.set(0, 0.48, 0.65);
            rearWindow.rotation.x = -Math.PI * 0.15;
            group.add(rearWindow);

            // Side Skirts
            const skirtL = new THREE.Mesh(this.geometries.sideSkirt, accentMaterial);
            skirtL.position.set(-0.65, 0.15, 0);
            group.add(skirtL);
            const skirtR = new THREE.Mesh(this.geometries.sideSkirt, accentMaterial);
            skirtR.position.set(0.65, 0.15, 0);
            group.add(skirtR);

            // Rear Diffuser
            const diffuser = new THREE.Mesh(this.geometries.diffuser, this.materials.darkTrim);
            diffuser.position.set(0, 0.15, 1.2);
            group.add(diffuser);

            // Interior
            const seatL = new THREE.Mesh(this.geometries.seat, this.materials.interior);
            seatL.position.set(-0.3, 0.4, 0);
            group.add(seatL);
            const seatR = new THREE.Mesh(this.geometries.seat, this.materials.interior);
            seatR.position.set(0.3, 0.4, 0);
            group.add(seatR);
            const wheel = new THREE.Mesh(this.geometries.steeringWheel, this.materials.interior);
            wheel.position.set(-0.3, 0.5, -0.3);
            wheel.rotation.x = Math.PI * 0.2;
            group.add(wheel);

            // Side Mirrors
            const mirrorL = new THREE.Mesh(this.geometries.sideMirror, accentMaterial);
            mirrorL.position.set(-0.75, 0.5, -0.4);
            group.add(mirrorL);
            const mirrorR = new THREE.Mesh(this.geometries.sideMirror, accentMaterial);
            mirrorR.position.set(0.75, 0.5, -0.4);
            group.add(mirrorR);

            // Multi-part Spoiler
            const spoilerMain = new THREE.Mesh(this.geometries.spoilerMain, bodyMaterial);
            spoilerMain.position.set(0, 0.7, 1.2);
            spoilerMain.rotation.x = -Math.PI * 0.05;
            group.add(spoilerMain);

            const spoilerWing2 = new THREE.Mesh(this.geometries.spoilerMain, neonMaterial);
            spoilerWing2.scale.set(0.8, 1, 0.5);
            spoilerWing2.position.set(0, 0.75, 1.25);
            group.add(spoilerWing2);

            const plateL = new THREE.Mesh(this.geometries.spoilerPlate, accentMaterial);
            plateL.position.set(-0.65, 0.7, 1.2);
            group.add(plateL);
            const plateR = new THREE.Mesh(this.geometries.spoilerPlate, accentMaterial);
            plateR.position.set(0.65, 0.7, 1.2);
            group.add(plateR);

            const leg1 = new THREE.Mesh(this.geometries.spoilerLeg, this.materials.darkTrim);
            leg1.position.set(-0.4, 0.5, 1.15);
            group.add(leg1);
            const leg2 = new THREE.Mesh(this.geometries.spoilerLeg, this.materials.darkTrim);
            leg2.position.set(0.4, 0.5, 1.15);
            group.add(leg2);

            const ex1 = new THREE.Mesh(this.geometries.exhaust, silverMaterial);
            ex1.position.set(-0.3, 0.15, 1.35);
            ex1.rotation.x = Math.PI / 2;
            group.add(ex1);
            const ex2 = new THREE.Mesh(this.geometries.exhaust, silverMaterial);
            ex2.position.set(0.3, 0.15, 1.35);
            ex2.rotation.x = Math.PI / 2;
            group.add(ex2);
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


            // Neon Trim Lines
            const trimGeo = new RoundedBoxGeometry(1.32, 0.02, 2.72, 2, 0.02);
            const trim = new THREE.Mesh(trimGeo, neonMaterial);
            trim.position.y = 0.15;
            group.add(trim);

            // Extra Decorative Details
            const detail1 = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.05, 0.5, 2, 0.01), neonMaterial);
            detail1.position.set(-0.5, 0.4, -1.0);
            group.add(detail1);
            const detail2 = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.05, 0.5, 2, 0.01), neonMaterial);
            detail2.position.set(0.5, 0.4, -1.0);
            group.add(detail2);
        } else if (type === 1) {
            // VOLUMINOUS SUPERCAR
            const body = new THREE.Mesh(this.geometries.wedgeBody, bodyMaterial);
            body.position.y = 0.25;
            body.castShadow = true;
            group.add(body);

            // Aggressive Nose
            const nose = new THREE.Mesh(this.geometries.wedgeNose, bodyMaterial);
            nose.position.set(0, 0.2, -1.1);
            nose.rotation.x = Math.PI * 0.08;
            nose.castShadow = true;
            group.add(nose);

            // Tall Bubble Cabin
            const cabin = new THREE.Mesh(this.geometries.wedgeCabin, bodyMaterial);
            cabin.position.set(0, 0.45, 0.2);
            cabin.rotation.x = -Math.PI * 0.03;
            cabin.castShadow = true;
            group.add(cabin);

            // Curved Windshield
            const glass = new THREE.Mesh(this.geometries.wedgeGlass, this.materials.window);
            glass.position.set(0, 0.48, -0.15);
            glass.rotation.x = Math.PI * 0.15;
            group.add(glass);

            // Voluminous Fenders (Adds width and height to corners)
            const fenderPositions = [
                [-0.6, 0.3, -0.9], [0.6, 0.3, -0.9], // Front
                [-0.6, 0.35, 0.9], [0.6, 0.35, 0.9]  // Rear
            ];
            fenderPositions.forEach((pos, idx) => {
                const fender = new THREE.Mesh(this.geometries.wedgeFender, bodyMaterial);
                fender.position.set(pos[0], pos[1], pos[2]);
                // Slight tilt for aerodynamics
                fender.rotation.x = idx < 2 ? Math.PI * 0.05 : -Math.PI * 0.02;
                fender.castShadow = true;
                group.add(fender);
            });

            // Deep Side Intakes
            const intakeL = new THREE.Mesh(this.geometries.wedgeIntake, this.materials.darkTrim);
            intakeL.position.set(-0.65, 0.25, 0.1);
            group.add(intakeL);
            const intakeR = new THREE.Mesh(this.geometries.wedgeIntake, this.materials.darkTrim);
            intakeR.position.set(0.65, 0.25, 0.1);
            group.add(intakeR);

            // Massive Rear Spoiler
            const spoiler = new THREE.Mesh(this.geometries.wedgeSpoiler, bodyMaterial);
            spoiler.position.set(0, 0.7, 1.25);
            spoiler.rotation.x = -Math.PI * 0.05;
            group.add(spoiler);

            const legL = new THREE.Mesh(this.geometries.wedgeSpoilerLeg, this.materials.darkTrim);
            legL.position.set(-0.4, 0.55, 1.2);
            group.add(legL);
            const legR = new THREE.Mesh(this.geometries.wedgeSpoilerLeg, this.materials.darkTrim);
            legR.position.set(0.4, 0.55, 1.2);
            group.add(legR);

            // Glowing Cyber Accents
            const trimGeo = new RoundedBoxGeometry(1.3, 0.02, 2.6, 2, 0.01);
            const trim = new THREE.Mesh(trimGeo, neonMaterial);
            trim.position.set(0, 0.18, 0);
            group.add(trim);

            const centerStripe = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.02, 2.6, 2, 0.01), neonMaterial);
            centerStripe.position.set(0, 0.45, 0.1);
            group.add(centerStripe);

            // Quad Exhausts
            for (let i = 0; i < 4; i++) {
                const ex = new THREE.Mesh(this.geometries.exhaust, silverMaterial);
                ex.scale.set(0.7, 0.7, 0.7);
                ex.position.set((i - 1.5) * 0.2, 0.25, 1.35);
                ex.rotation.x = Math.PI / 2;
                group.add(ex);
                
                const exGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 16), neonMaterial);
                exGlow.position.set((i - 1.5) * 0.2, 0.25, 1.4);
                exGlow.rotation.x = Math.PI / 2;
                group.add(exGlow);
            }
        } else if (type === 2) {
            // JEEP-LIKE SUV
            const body = new THREE.Mesh(this.geometries.suvBody, bodyMaterial);
            body.position.y = 0.5; // Higher suspension
            body.castShadow = true;
            group.add(body);

            // Beveled edges for SUV - more comprehensive
            const bevelPositions = [
                [-0.75, 0.75, 0, 0], [0.75, 0.75, 0, 0], // Top sides
                [0, 0.75, -1.3, Math.PI / 2], [0, 0.75, 1.3, Math.PI / 2] // Front/Back top
            ];
            bevelPositions.forEach(pos => {
                const bevel = new THREE.Mesh(this.geometries.beveledTrim, bodyMaterial);
                bevel.position.set(pos[0], pos[1], pos[2]);
                bevel.rotation.x = Math.PI / 2;
                bevel.rotation.z = pos[3];
                if (pos[3] !== 0) bevel.scale.set(1, 0.75, 1); // Scale for front/back
                group.add(bevel);
            });

            const cabin = new THREE.Mesh(this.geometries.suvCabin, this.materials.window);
            cabin.position.set(0, 0.9, -0.2);
            cabin.castShadow = true;
            group.add(cabin);

            // Spare Tire on Back (Jeep style)
            const spareTire = new THREE.Mesh(this.geometries.suvWheel, this.materials.wheel);
            spareTire.scale.set(0.8, 0.8, 0.8);
            spareTire.position.set(0, 0.8, 1.45);
            spareTire.rotation.x = Math.PI / 2;
            group.add(spareTire);

            // Side Mirrors
            const mirrorL = new THREE.Mesh(this.geometries.sideMirror, accentMaterial);
            mirrorL.position.set(-0.8, 0.9, -0.6);
            group.add(mirrorL);
            const mirrorR = new THREE.Mesh(this.geometries.sideMirror, accentMaterial);
            mirrorR.position.set(0.8, 0.9, -0.6);
            group.add(mirrorR);

            // Interior
            const seatL = new THREE.Mesh(this.geometries.seat, this.materials.interior);
            seatL.position.set(-0.35, 0.8, -0.2);
            group.add(seatL);
            const seatR = new THREE.Mesh(this.geometries.seat, this.materials.interior);
            seatR.position.set(0.35, 0.8, -0.2);
            group.add(seatR);
            const wheel = new THREE.Mesh(this.geometries.steeringWheel, this.materials.interior);
            wheel.position.set(-0.35, 0.9, -0.6);
            wheel.rotation.x = Math.PI * 0.2;
            group.add(wheel);

            // Aggressive Front Bumper with Chrome
            const frontBumper = new THREE.Mesh(this.geometries.suvBumper, this.materials.darkTrim);
            frontBumper.position.set(0, 0.4, -1.4);
            group.add(frontBumper);

            const bumperGuard = new THREE.Mesh(this.geometries.suvBumperGuard, silverMaterial);
            bumperGuard.position.set(0, 0.5, -1.5);
            group.add(bumperGuard);

            // Chrome Grille Bars (Vertical for Jeep look)
            for (let i = 0; i < 7; i++) {
                const bar = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.4, 0.05, 2, 0.01), silverMaterial);
                bar.position.set((i - 3) * 0.15, 0.5, -1.52);
                group.add(bar);
            }

            // Extra Bumper Detail
            const guardBar = new THREE.Mesh(new RoundedBoxGeometry(1.0, 0.05, 0.05, 2, 0.01), neonMaterial);
            guardBar.position.set(0, 0.65, -1.55);
            group.add(guardBar);

            const backBumper = new THREE.Mesh(this.geometries.suvBumper, this.materials.darkTrim);
            backBumper.position.set(0, 0.4, 1.4);
            group.add(backBumper);

            // Side Steps
            const stepL = new THREE.Mesh(this.geometries.sideStep, accentMaterial);
            stepL.position.set(-0.8, 0.3, 0);
            group.add(stepL);
            const stepR = new THREE.Mesh(this.geometries.sideStep, accentMaterial);
            stepR.position.set(0.8, 0.3, 0);
            group.add(stepR);

            // Multicolored Side Stripe
            const stripeL = new THREE.Mesh(new RoundedBoxGeometry(0.02, 0.1, 2.6, 2, 0.02), accentMaterial);
            stripeL.position.set(-0.76, 0.6, 0);
            group.add(stripeL);
            const stripeR = new THREE.Mesh(new RoundedBoxGeometry(0.02, 0.1, 2.6, 2, 0.02), accentMaterial);
            stripeR.position.set(0.76, 0.6, 0);
            group.add(stripeR);

            // Roof Rack
            const railL = new THREE.Mesh(this.geometries.suvRackRail, this.materials.darkTrim);
            railL.position.set(-0.6, 1.2, -0.2);
            group.add(railL);
            const railR = new THREE.Mesh(this.geometries.suvRackRail, this.materials.darkTrim);
            railR.position.set(0.6, 1.2, -0.2);
            group.add(railR);

            const cross1 = new THREE.Mesh(this.geometries.suvRackCross, this.materials.darkTrim);
            cross1.position.set(0, 1.2, 0.2);
            group.add(cross1);
            const cross2 = new THREE.Mesh(this.geometries.suvRackCross, this.materials.darkTrim);
            cross2.position.set(0, 1.2, -0.6);
            group.add(cross2);

            // Roof Rack Detail (Cargo Box)
            const cargoBox = new THREE.Mesh(new RoundedBoxGeometry(0.8, 0.2, 1.0, 2, 0.01), accentMaterial);
            cargoBox.position.set(0, 1.3, -0.2);
            group.add(cargoBox);

            // Neon Trim
            const suvTrimGeo = new RoundedBoxGeometry(1.52, 0.05, 2.62, 2, 0.02);
            const suvTrim = new THREE.Mesh(suvTrimGeo, neonMaterial);
            suvTrim.position.y = 0.3;
            group.add(suvTrim);

            // Extra Decorative Details
            const detail4 = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.1, 0.1, 2, 0.01), silverMaterial);
            detail4.position.set(0.7, 1.0, -0.8);
            group.add(detail4);

            // Roof Fog Lights
            for (let i = 0; i < 4; i++) {
                const fogLight = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.1, 24), this.materials.headLight);
                fogLight.rotation.x = Math.PI / 2;
                fogLight.position.set((i - 1.5) * 0.25, 1.45, -0.5);
                group.add(fogLight);
                
                // Casing
                const fogCasing = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.2, 0.15, 2, 0.01), this.materials.darkTrim);
                fogCasing.position.set((i - 1.5) * 0.25, 1.45, -0.4);
                group.add(fogCasing);
            }

            // Dual Side Exhausts with Glow
            for (let i = 0; i < 2; i++) {
                const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.3, 24), silverMaterial);
                exhaust.rotation.z = Math.PI / 2;
                exhaust.position.set((i===0 ? -0.85 : 0.85), 0.25, 0.5);
                group.add(exhaust);
                
                const exGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 16), neonMaterial);
                exGlow.rotation.z = Math.PI / 2;
                exGlow.position.set((i===0 ? -1.01 : 1.01), 0.25, 0.5);
                group.add(exGlow);
            }
        } else if (type === 3) {
            // MUSCLE CAR
            const body = new THREE.Mesh(this.geometries.muscleBody, bodyMaterial);
            body.position.y = 0.25;
            body.castShadow = true;
            group.add(body);

            // Beveled edges for Muscle - rounding corners of body pieces
            const bevelPositions = [
                [-0.7, 0.4, 0, 0], [0.7, 0.4, 0, 0], // Side edges
                [-0.7, 0.1, 0, 0], [0.7, 0.1, 0, 0], // Bottom side edges
                [0, 0.4, -1.4, Math.PI / 2], [0, 0.4, 1.4, Math.PI / 2] // Front/Back edges
            ];
            bevelPositions.forEach(pos => {
                const bevel = new THREE.Mesh(this.geometries.beveledTrim, bodyMaterial);
                bevel.position.set(pos[0], pos[1], pos[2]);
                bevel.rotation.x = Math.PI / 2;
                bevel.rotation.z = pos[3];
                if (pos[3] !== 0) bevel.scale.set(1, 0.5, 1); // Shorten front/back trim by 50%
                group.add(bevel);
            });

            const hood = new THREE.Mesh(this.geometries.muscleHood, bodyMaterial);
            hood.position.set(0, 0.4, -0.8);
            group.add(hood);

            const blower = new THREE.Mesh(this.geometries.muscleBlower, silverMaterial);
            blower.position.set(0, 0.5, -0.8);
            group.add(blower);

            // Blower Intake Butterflies (red glowing)
            for(let i=0; i<3; i++) {
                const butterfly = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.02, 16), neonMaterial);
                butterfly.rotation.z = Math.PI / 2;
                butterfly.rotation.x = Math.PI / 8; // Slightly open
                butterfly.position.set(0, 0.61, -0.7 - i * 0.1);
                group.add(butterfly);
            }

            const roof = new THREE.Mesh(this.geometries.muscleRoof, bodyMaterial);
            roof.position.set(0, 0.6, 0.2);
            group.add(roof);

            // Side Mirrors
            const mirrorL = new THREE.Mesh(this.geometries.sideMirror, silverMaterial);
            mirrorL.position.set(-0.75, 0.5, -0.4);
            group.add(mirrorL);
            const mirrorR = new THREE.Mesh(this.geometries.sideMirror, silverMaterial);
            mirrorR.position.set(0.75, 0.5, -0.4);
            group.add(mirrorR);

            // Chrome Bumpers
            const frontBumper = new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.15, 0.1, 2, 0.02), silverMaterial);
            frontBumper.position.set(0, 0.2, -1.45);
            group.add(frontBumper);
            const backBumper = new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.15, 0.1, 2, 0.02), silverMaterial);
            backBumper.position.set(0, 0.2, 1.45);
            group.add(backBumper);

            const spoiler = new THREE.Mesh(this.geometries.muscleSpoiler, accentMaterial);
            spoiler.position.set(0, 0.45, 1.2);
            group.add(spoiler);

            // Racing Stripes
            const stripeL = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.02, 2.8, 2, 0.02), accentMaterial);
            stripeL.position.set(-0.3, 0.41, 0);
            group.add(stripeL);
            const stripeR = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.02, 2.8, 2, 0.02), accentMaterial);
            stripeR.position.set(0.3, 0.41, 0);
            group.add(stripeR);

            // Chrome Window Trim
            const windowTrim = new THREE.Mesh(new RoundedBoxGeometry(1.12, 0.02, 1.02, 2, 0.02), silverMaterial);
            windowTrim.position.set(0, 0.75, 0.2);
            group.add(windowTrim);

            // Extra Decorative Details
            const detail5 = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.05, 0.25, 2, 0.01), neonMaterial);
            detail5.position.set(-0.6, 0.3, 1.0);
            group.add(detail5);
            const detail6 = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.05, 0.25, 2, 0.01), neonMaterial);
            detail6.position.set(0.6, 0.3, 1.0);
            group.add(detail6);

            // Hood Louvers
            for (let i = 0; i < 3; i++) {
                const louver1 = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.02, 0.05, 2, 0.01), this.materials.darkTrim);
                louver1.position.set(-0.35, 0.48, -0.5 - i * 0.15);
                louver1.rotation.x = 0.2;
                group.add(louver1);
                
                const louver2 = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.02, 0.05, 2, 0.01), this.materials.darkTrim);
                louver2.position.set(0.35, 0.48, -0.5 - i * 0.15);
                louver2.rotation.x = 0.2;
                group.add(louver2);
            }

            // Antenna
            const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.6, 4), silverMaterial);
            antenna.position.set(-0.5, 0.7, 0.8);
            antenna.rotation.x = -0.2;
            group.add(antenna);

            // Muscle Dual Exhausts (Side pipes)
            for (let i = 0; i < 2; i++) {
                const ex = new THREE.Mesh(this.geometries.exhaust, silverMaterial);
                ex.scale.set(1.2, 1.2, 2.0);
                ex.rotation.z = Math.PI / 2;
                ex.position.set((i===0 ? -0.8 : 0.8), 0.2, 0.2);
                group.add(ex);
                
                const exGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 16), neonMaterial);
                exGlow.rotation.z = Math.PI / 2;
                exGlow.position.set((i===0 ? -0.95 : 0.95), 0.2, 0.2);
                group.add(exGlow);
            }
        }

        // Common components (Lights)
        const tailLight = new THREE.Mesh(this.geometries.tailLight, this.materials.tailLight);
        tailLight.position.set(0, type === 2 ? 0.6 : 0.32, type === 2 ? 1.31 : (type === 1 ? 1.28 : 1.36));
        group.add(tailLight);

        // Add a secondary glow for tail light
        const tailGlow = new THREE.Mesh(new RoundedBoxGeometry(1.25, 0.1, 0.02, 2, 0.02), neonMaterial);
        tailGlow.position.set(0, type === 2 ? 0.6 : 0.32, type === 2 ? 1.32 : (type === 1 ? 1.29 : 1.37));
        group.add(tailGlow);

        const hl1 = new THREE.Mesh(this.geometries.headLight, this.materials.headLight);
        hl1.position.set(-0.45, type === 2 ? 0.6 : 0.32, type === 2 ? -1.31 : (type === 1 ? -1.28 : -1.36));
        group.add(hl1);
        const hl2 = new THREE.Mesh(this.geometries.headLight, this.materials.headLight);
        hl2.position.set(0.45, type === 2 ? 0.6 : 0.32, type === 2 ? -1.31 : (type === 1 ? -1.28 : -1.36));
        group.add(hl2);

        // Headlight Spotlights for "Wow" effect
        if (options.includeUnderglow) {
            const spotIntensity = 8.0;
            const spotDist = 80;
            
            const hlLight1 = new THREE.SpotLight(0xedf2f4, spotIntensity, spotDist, Math.PI / 6, 0.5, 1);
            hlLight1.position.set(-0.45, type === 2 ? 0.6 : 0.32, type === 2 ? -1.31 : (type === 1 ? -1.28 : -1.36));
            
            // Create an object for the light to target
            const targetObject1 = new THREE.Object3D();
            targetObject1.position.set(-0.45, 0, -20);
            group.add(targetObject1);
            hlLight1.target = targetObject1;
            
            group.add(hlLight1);

            const hlLight2 = new THREE.SpotLight(0xedf2f4, spotIntensity, spotDist, Math.PI / 6, 0.5, 1);
            hlLight2.position.set(0.45, type === 2 ? 0.6 : 0.32, type === 2 ? -1.31 : (type === 1 ? -1.28 : -1.36));
            
            const targetObject2 = new THREE.Object3D();
            targetObject2.position.set(0.45, 0, -20);
            group.add(targetObject2);
            hlLight2.target = targetObject2;
            
            group.add(hlLight2);
        }


        // Add headlight "lenses"
        const lensGeo = new RoundedBoxGeometry(0.3, 0.05, 0.02, 2, 0.01);
        const lens1 = new THREE.Mesh(lensGeo, neonMaterial);
        lens1.position.set(-0.45, type === 2 ? 0.6 : 0.32, type === 2 ? -1.32 : (type === 1 ? -1.29 : -1.37));
        group.add(lens1);
        const lens2 = new THREE.Mesh(lensGeo, neonMaterial);
        lens2.position.set(0.45, type === 2 ? 0.6 : 0.32, type === 2 ? -1.32 : (type === 1 ? -1.29 : -1.37));
        group.add(lens2);

        // Wheels
        const wheelY = type === 2 ? 0.5 : 0.3;
        const wheelGeom = type === 2 ? this.geometries.suvWheel : this.geometries.wheel;
        
        const wheelPositions = [
            [-0.7, wheelY, 0.9], [0.7, wheelY, 0.9],
            [-0.7, wheelY, -0.9], [0.7, wheelY, -0.9]
        ];

        wheelPositions.forEach(pos => {
            const wheelGroup = new THREE.Group();
            
            // Brake System (Disc + Caliper)
            const brakeGroup = new THREE.Group();
            const disc = new THREE.Mesh(this.geometries.brakeDisc, this.materials.brakeDisc);
            disc.rotation.z = Math.PI / 2;
            brakeGroup.add(disc);
            
            const caliper = new THREE.Mesh(this.geometries.brakeCaliper, this.materials.brakeCaliper);
            // Position caliper offset from center
            caliper.position.set(0, 0.12, 0.05);
            caliper.rotation.z = Math.PI / 2;
            brakeGroup.add(caliper);
            
            // Orient brakes same as wheels
            if (type !== 2) brakeGroup.rotation.y = Math.PI / 2;
            else brakeGroup.rotation.z = Math.PI / 2;
            
            // Mirror left/right sides
            if (pos[0] < 0) brakeGroup.rotation.y += Math.PI;
            
            wheelGroup.add(brakeGroup);

            // Tire
            const tire = new THREE.Mesh(wheelGeom, this.materials.wheel);
            if (type !== 2) tire.rotation.y = Math.PI / 2;
            else tire.rotation.z = Math.PI / 2;
            wheelGroup.add(tire);

            // Chrome/Silver Rim Design
            const rimGroup = new THREE.Group();
            // Orient rim to face outward based on side
            rimGroup.scale.x = Math.sign(pos[0]);

            const rimOffset = type === 2 ? 0.22 : 0.13;

            // Rim Center
            const rimCenter = new THREE.Mesh(this.geometries.rimCenter, silverMaterial);
            rimCenter.rotation.z = Math.PI / 2;
            rimCenter.position.x = rimOffset - 0.13;
            rimGroup.add(rimCenter);

            // Circular Rim Overlay (The "Ring")
            const overlay = new THREE.Mesh(this.geometries.rimOverlay, silverMaterial);
            overlay.position.x = rimOffset;
            overlay.rotation.y = Math.PI / 2;
            rimGroup.add(overlay);

            // Radial Lines (Spokes)
            const spokeCount = type === 2 ? 12 : (type === 1 ? 16 : 10);
            for (let i = 0; i < spokeCount; i++) {
                const spoke = new THREE.Mesh(this.geometries.rimSpoke, silverMaterial);
                spoke.rotation.x = (i / spokeCount) * Math.PI * 2;
                spoke.position.x = rimOffset - 0.03; // Positioned on the face
                rimGroup.add(spoke);
            }

            // Add some neon detail to rims for Cyber
            if (type === 1) {
                const glowRing = new THREE.Mesh(
                    new THREE.TorusGeometry(0.1, 0.01, 8, 16),
                    neonMaterial
                );
                glowRing.position.x = rimOffset + 0.01;
                glowRing.rotation.y = Math.PI / 2;
                rimGroup.add(glowRing);
            }

            wheelGroup.add(rimGroup);
            wheelGroup.position.set(...pos);
            group.add(wheelGroup);
        });

        // Underglow
        if (options.includeUnderglow) {
            const underglowLight = new THREE.PointLight(neonColor, 2, 6);
            underglowLight.position.set(0, 0.1, 0);
            underglowLight.castShadow = false;
            group.add(underglowLight);

            const underglowPlaneGeom = new THREE.PlaneGeometry(2.6, 4.8);
            const underglowPlaneMat = new THREE.MeshBasicMaterial({
                color: neonColor,
                transparent: true,
                opacity: 0.5,
                map: this.underglowTexture,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
                side: THREE.DoubleSide
            });
            const underglowPlane = new THREE.Mesh(underglowPlaneGeom, underglowPlaneMat);
            underglowPlane.rotation.x = Math.PI / 2;
            underglowPlane.position.y = 0.02;
            group.add(underglowPlane);
        }

        // Store reference to colors so we can update them in selection menu
        group.userData.neonColor = neonColor;
        group.userData.bodyMaterial = bodyMaterial;
        group.userData.neonMaterial = neonMaterial;

        return group;
    }

    createPlayerMesh() {
        // Load saved car type
        const savedType = localStorage.getItem('selectedCarType');
        this.currentCarType = savedType !== null ? parseInt(savedType) : 0;
        return this.createCarMesh(this.currentCarType);
    }

    setCarType(type) {
        if (this.currentCarType === type) return;
        
        this.currentCarType = type;
        localStorage.setItem('selectedCarType', type);
        
        // Save current properties
        const pos = this.mesh.position.clone();
        const rot = this.mesh.rotation.clone();
        const wasVisible = this.mesh.visible;
        
        // Remove old mesh
        this.game.worldGroup.remove(this.mesh);
        
        // Create new mesh
        this.mesh = this.createCarMesh(type);
        this.mesh.position.copy(pos);
        this.mesh.rotation.copy(rot);
        this.mesh.visible = wasVisible;
        
        // Add new mesh
        this.game.worldGroup.add(this.mesh);
    }

    setupInput() {
        window.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A' || e.key === 'ф' || e.key === 'Ф') this.switchLane(-1);
            if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D' || e.key === 'в' || e.key === 'В') this.switchLane(1);
            if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === 'ц' || e.key === 'Ц') this.game.gravitySystem.switchGravity('up');
            if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S' || e.key === 'ы' || e.key === 'Ы') this.game.gravitySystem.switchGravity('down');
        });
    }

    switchLane(direction) {
        // Invert steering on walls and ceiling
        const gravity = this.game.gravitySystem.currentGravity;
        if (gravity !== CONSTANTS.GRAVITY_DIRECTIONS.FLOOR) {
            direction *= -1;
        }

        this.currentLane = THREE.MathUtils.clamp(this.currentLane + direction, 0, 2);
        this.updateTargetPosition();
    }

    updateTargetPosition() {
        const laneOffset = (this.currentLane - 1) * CONSTANTS.LANE_WIDTH;
        const gravity = this.game.gravitySystem.currentGravity;

        // Align car perfectly with the road surface (wheels on road)
        // Tunnel is 12x12, center is (0, 6)
        // Car height is 0.4, wheels are at 0.3 radius. 
        // We want the bottom of the wheels to touch the surface.
        const surfaceOffset = this.currentCarType === 2 ? 0.5 : 0.3; 

        switch (gravity) {
            case CONSTANTS.GRAVITY_DIRECTIONS.FLOOR:
                this.targetPosition.x = laneOffset;
                this.targetPosition.y = surfaceOffset - 6;
                break;
            case CONSTANTS.GRAVITY_DIRECTIONS.RIGHT:
                this.targetPosition.x = 6 - surfaceOffset;
                this.targetPosition.y = -laneOffset; // 6 - 6 - laneOffset
                break;
            case CONSTANTS.GRAVITY_DIRECTIONS.CEILING:
                this.targetPosition.x = -laneOffset;
                this.targetPosition.y = 6 - surfaceOffset; // 12 - 6 - surfaceOffset
                break;
            case CONSTANTS.GRAVITY_DIRECTIONS.LEFT:
                this.targetPosition.x = -6 + surfaceOffset;
                this.targetPosition.y = laneOffset; // 6 - 6 + laneOffset
                break;
        }
    }

    update(deltaTime) {
        if (this.mesh && this.mesh.isLOD) {
            this.mesh.update(this.game.camera);
        }

        // Forward movement
        this.mesh.position.z -= this.game.currentSpeed * deltaTime;
        this.targetPosition.z = this.mesh.position.z;

        // Update target position based on gravity
        this.updateTargetPosition();

        // Smooth lane switching and gravity transition
        // Use faster lerp during gravity switch to avoid "driving across" look
        const lerpSpeed = this.game.gravitySystem.isSwitching ? 15 : CONSTANTS.LANE_SWITCH_SPEED;

        this.mesh.position.x = THREE.MathUtils.lerp(
            this.mesh.position.x,
            this.targetPosition.x,
            lerpSpeed * deltaTime
        );
        this.mesh.position.y = THREE.MathUtils.lerp(
            this.mesh.position.y,
            this.targetPosition.y,


            lerpSpeed * deltaTime
        );

        // Check collisions
        this.checkCollisions();
    }

    checkCollisions() {
        const playerBox = new THREE.Box3().setFromObject(this.mesh);
        const obstacles = this.game.obstacleManager.obstacles;

        for (let i = 0; i < obstacles.length; i++) {
            const obstacle = obstacles[i];
            const obstacleBox = new THREE.Box3().setFromObject(obstacle.mesh);

            if (playerBox.intersectsBox(obstacleBox)) {
                this.game.gameOver();
                break;
            }
        }
    }
}