import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { CONSTANTS } from '../utils/Constants.js';

export class GravitySystem {
    constructor(game) {
        this.game = game;
        this.currentGravity = CONSTANTS.GRAVITY_DIRECTIONS.FLOOR;
        this.targetRotation = new THREE.Euler(0, 0, 0);
        this.isSwitching = false;
        this.switchProgress = 0;
        
        this.startQuaternion = new THREE.Quaternion();
        this.targetQuaternion = new THREE.Quaternion();

        // Cyclic order: Floor -> Right -> Ceiling -> Left -> Floor
        this.gravityCycle = [
            CONSTANTS.GRAVITY_DIRECTIONS.FLOOR,
            CONSTANTS.GRAVITY_DIRECTIONS.RIGHT,
            CONSTANTS.GRAVITY_DIRECTIONS.CEILING,
            CONSTANTS.GRAVITY_DIRECTIONS.LEFT
        ];

        this.arrow = this.createArrow();
        this.game.worldGroup.add(this.arrow);
        this.arrow.visible = true; // Keep visible for warm-up
        this.arrow.position.set(0, 0, -20); // Position for warm-up
    }

    createArrow() {
        const group = new THREE.Group();
        
        const material = new THREE.MeshBasicMaterial({
            color: 0x00d4ff,
            transparent: true,
            opacity: 0.6,
            depthTest: false // Always show on top
        });

        // Arrow head
        const headGeom = new THREE.ConeGeometry(1.6, 3.0, 4); // Doubled size
        const head = new THREE.Mesh(headGeom, material);
        head.position.y = 1.5;
        group.add(head);

        // Arrow shaft
        const shaftGeom = new RoundedBoxGeometry(1.0, 3.0, 1.0, 2, 0.02); // Doubled size
        const shaft = new THREE.Mesh(shaftGeom, material);
        shaft.position.y = -1.5;
        group.add(shaft);

        group.renderOrder = 999;
        return group;
    }

    switchGravity(direction) {
        console.log("TEMP DEBUG: switchGravity called, direction =", direction, "isStarted =", this.game.isStarted);
        if (this.isSwitching) return;

        const currentIndex = this.gravityCycle.indexOf(this.currentGravity);
        let nextIndex;

        if (direction === 'up') {
            nextIndex = (currentIndex + 1) % this.gravityCycle.length;
        } else {
            nextIndex = (currentIndex - 1 + this.gravityCycle.length) % this.gravityCycle.length;
        }

        this.currentGravity = this.gravityCycle[nextIndex];
        this.isSwitching = true;
        this.switchProgress = 0;
        
        // Fix: use this.game.player instead of this.game.playerController
        const playerMesh = this.game.player.mesh;
        this.startQuaternion.copy(playerMesh.quaternion);

        // Set target rotation based on gravity
        let targetZ = 0;
        switch (this.currentGravity) {
            case CONSTANTS.GRAVITY_DIRECTIONS.FLOOR:
                targetZ = 0;
                break;
            case CONSTANTS.GRAVITY_DIRECTIONS.RIGHT:
                targetZ = Math.PI / 2;
                break;
            case CONSTANTS.GRAVITY_DIRECTIONS.CEILING:
                targetZ = Math.PI;
                break;
            case CONSTANTS.GRAVITY_DIRECTIONS.LEFT:
                targetZ = -Math.PI / 2;
                break;
        }
        
        this.targetRotation.set(0, 0, targetZ);
        this.targetQuaternion.setFromEuler(this.targetRotation);

        // Visual Effects - Only during gameplay
        if (this.game.isStarted) {
            this.game.audioManager.play('gravity');
            this.game.particleSystem.spawnGravityStripes(1.5);
            
            // Show Arrow
            this.arrow.visible = true;
            this.arrow.rotation.z = targetZ + Math.PI; // Invert direction by 180°
            this.arrow.position.set(0, 0, this.game.player.mesh.position.z - 15); // Center of screen (tunnel center)
            this.arrow.userData.life = 1.5; // Longer life
        }
    }

    update(deltaTime) {
        if (this.arrow.visible) {
            this.arrow.userData.life -= deltaTime * 1.0; // Slower fade
            this.arrow.position.z = this.game.player.mesh.position.z - 15;
            this.arrow.position.x = 0;
            this.arrow.position.y = 0;
            
            // Update arrow opacity
            this.arrow.children.forEach(child => {
                child.material.opacity = Math.max(0, this.arrow.userData.life * 0.6);
            });

            if (this.arrow.userData.life <= 0) {
                this.arrow.visible = false;
            }
        }

        if (this.isSwitching) {
            this.switchProgress += deltaTime / CONSTANTS.GRAVITY_SWITCH_DURATION;
            
            if (this.switchProgress >= 1) {
                this.switchProgress = 1;
                this.isSwitching = false;
            }

            // Smoothly rotate player mesh using Quaternions to avoid stutter and gimbal lock
            const playerMesh = this.game.player.mesh;
            playerMesh.quaternion.slerpQuaternions(
                this.startQuaternion,
                this.targetQuaternion,
                this.switchProgress
            );
        }
    }
}
