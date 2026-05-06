import * as THREE from 'three';
import { CONSTANTS } from '../utils/Constants.js';

export class CameraController {
    constructor(game) {
        this.game = game;
        this.offset = new THREE.Vector3(0, 5, 10);
        this.targetOffset = new THREE.Vector3(0, 5, 10);
        this.currentRotationZ = 0;
        this.baseFOV = 60; // Slightly lower FOV for more cinematic feel
        this.shakeIntensity = 0;
        this.shakeDecay = 0.6; // Very slow decay to last throughout the 10s spin
    }

    shake(intensity = 1.2) { // Increased default intensity
        this.shakeIntensity = intensity;
    }

    update(deltaTime) {
        const player = this.game.player;
        const playerPos = player.mesh.position;
        const gravity = this.game.gravitySystem.currentGravity;

        // Fixed camera at the center of the tunnel (0, 6)
        // Following only the player's Z position
        const tunnelCenter = new THREE.Vector3(0, 6, playerPos.z + 7); // Moved closer (was 10)
        
        // Apply shake
        if (this.shakeIntensity > 0) {
            tunnelCenter.x += (Math.random() - 0.5) * this.shakeIntensity;
            tunnelCenter.y += (Math.random() - 0.5) * this.shakeIntensity;
            this.shakeIntensity = Math.max(0, this.shakeIntensity - this.shakeDecay * deltaTime);
        }

        this.game.camera.position.lerp(tunnelCenter, 5 * deltaTime);

        // Smoothly rotate camera to match gravity
        const targetRotationZ = this.game.gravitySystem.targetRotation.z;
        this.currentRotationZ = THREE.MathUtils.lerp(this.currentRotationZ, targetRotationZ, 5 * deltaTime);
        this.game.camera.rotation.z = this.currentRotationZ;

        // FOV stretching based on speed - reduced to keep distance feel constant
        const speedFactor = (this.game.currentSpeed - CONSTANTS.PLAYER_SPEED) / CONSTANTS.PLAYER_SPEED;
        const targetFOV = this.baseFOV + speedFactor * 8; // Slightly more stretching for speed feel
        
        if (Math.abs(this.game.camera.fov - targetFOV) > 0.01) {
            this.game.camera.fov = targetFOV;
            this.game.camera.updateProjectionMatrix();
        }

        // Look ahead in the tunnel
        const lookAtPos = new THREE.Vector3(0, 6, playerPos.z - 50);
        this.game.camera.lookAt(lookAtPos);
    }
}
