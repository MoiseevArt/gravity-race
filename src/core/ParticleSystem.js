import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { CONSTANTS } from '../utils/Constants.js';

export class ParticleSystem {
    constructor(game) {
        this.game = game;
        this.maxParticles = 500;
        this.activeCount = 0;
        
        this.geometry = new RoundedBoxGeometry(0.4, 0.1, 15, 2, 0.02); // Reduced width and height
        this.material = new THREE.MeshBasicMaterial({
            transparent: true,
            opacity: 0.6, // Reduced opacity
            side: THREE.DoubleSide,
            fog: false,
            depthTest: true
        });

        this.instancedMesh = new THREE.InstancedMesh(this.geometry, this.material, this.maxParticles);
        this.instancedMesh.frustumCulled = false;
        this.instancedMesh.renderOrder = 999;
        this.instancedMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        // Restore instanceColor
        this.instancedMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(this.maxParticles * 3), 3);
        this.instancedMesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
        
        this.game.worldGroup.add(this.instancedMesh);

        this.particles = [];
        for (let i = 0; i < this.maxParticles; i++) {
            this.particles.push({
                active: false,
                position: new THREE.Vector3(),
                velocity: new THREE.Vector3(),
                life: 0,
                maxLife: 0,
                color: new THREE.Color()
            });
        }

        this.dummy = new THREE.Object3D();
    }

    hidePooledObjects() {
        this.instancedMesh.visible = false;
    }

    spawnGravityStripes(lifetime = 1.5) {
        const playerZ = this.game.player.mesh.position.z;
        console.log("TEMP DEBUG: spawnGravityStripes called, playerZ =", playerZ);
        this.instancedMesh.visible = true;
        const countPerSurface = 10; // Reduced from 15

        const surfaces = [
            { name: 'floor',   xRange: [-5.8, 5.8], yRange: [-5.9, -5.9], rotZ: 0 },
            { name: 'ceiling', xRange: [-5.8, 5.8], yRange: [5.9, 5.9],   rotZ: 0 },
            { name: 'left',    xRange: [-5.9, -5.9], yRange: [-5.8, 5.8], rotZ: Math.PI / 2 },
            { name: 'right',   xRange: [5.9, 5.9],  yRange: [-5.8, 5.8], rotZ: Math.PI / 2 }
        ];

        surfaces.forEach(surface => {
            for (let i = 0; i < countPerSurface; i++) {
                const p = this.particles.find(p => !p.active);
                if (!p) return;

                p.active = true;
                const colorHex = CONSTANTS.NEON_COLORS[Math.floor(Math.random() * CONSTANTS.NEON_COLORS.length)];
                p.color.setHex(colorHex);

                const x = surface.xRange[0] + Math.random() * (surface.xRange[1] - surface.xRange[0]);
                const y = surface.yRange[0] + Math.random() * (surface.yRange[1] - surface.yRange[0]);
                // Spawn right at player and ahead
                const z = playerZ - Math.random() * 100; 
                
                p.position.set(x, y, z);
                p.rotationZ = surface.rotZ;
                // Move slower to stay in view longer
                p.velocity.set(0, 0, this.game.currentSpeed * 0.5);
                p.life = lifetime;
                p.maxLife = lifetime;
            }
        });
    }

    update(deltaTime) {
        let activeIdx = 0;
        for (let i = 0; i < this.maxParticles; i++) {
            const p = this.particles[i];
            if (!p.active) continue;

            p.position.addScaledVector(p.velocity, deltaTime);
            // Move with player in Z
            p.position.z -= this.game.currentSpeed * deltaTime;
            p.life -= deltaTime;

            if (p.life <= 0) {
                p.active = false;
                continue;
            }

            const lifeRatio = p.life / p.maxLife;
            
            this.dummy.position.copy(p.position);
            this.dummy.rotation.z = p.rotationZ;
            this.dummy.scale.set(1, 1, 1);
            this.dummy.updateMatrix();
            
            this.instancedMesh.setMatrixAt(activeIdx, this.dummy.matrix);
            
            // Boost color for bloom effect (HDR-like)
            // Reduced multiplier from 8 to 2.5 for much subtler glow
            const tempColor = p.color.clone().multiplyScalar(lifeRatio * 2.5); 
            this.instancedMesh.setColorAt(activeIdx, tempColor);
            
            activeIdx++;
        }

        if (activeIdx > 0) {
            console.log("TEMP DEBUG: activeIdx =", activeIdx);
        }

        this.instancedMesh.count = activeIdx;
        this.instancedMesh.instanceMatrix.needsUpdate = true;
        if (this.instancedMesh.instanceColor) {
            this.instancedMesh.instanceColor.needsUpdate = true;
        }
    }
}
