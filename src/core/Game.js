import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { PlayerController } from './PlayerController.js';
import { RoadManager } from './RoadManager.js';
import { ObstacleManager } from './ObstacleManager.js';
import { CameraController } from './CameraController.js';
import { UIManager } from './UIManager.js';
import { GravitySystem } from './GravitySystem.js';
import { ParticleSystem } from './ParticleSystem.js';
import { CarSelectionManager } from './CarSelectionManager.js';
import { AudioManager } from './AudioManager.js';
import { CONSTANTS } from '../utils/Constants.js';

export class Game {
    constructor() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x444466); // Restored light color
        this.scene.fog = new THREE.FogExp2(0x444466, 0.8); // Restored density

        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.scene.add(this.camera); // Add camera to scene so children attached to it are rendered

        this.renderer = new THREE.WebGLRenderer({ 
            antialias: true,
            powerPreference: "high-performance"
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFShadowMap;
        this.renderer.setClearColor(0x444466); // Match background
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 0.85; // Reduced exposure for less blinding scene
        document.body.appendChild(this.renderer.domElement);

        // Post-processing
        this.composer = new EffectComposer(this.renderer);
        const renderPass = new RenderPass(this.scene, this.camera);
        this.composer.addPass(renderPass);

        const bloomPass = new UnrealBloomPass(
            new THREE.Vector2(window.innerWidth, window.innerHeight),
            0.6, // Reduced strength for more subtle neon
            0.4, // Radius
            0.85 // Threshold
        );
        this.composer.addPass(bloomPass);

        this.clock = new THREE.Clock();
        this.isGameOver = false;
        this.isStarted = false;
        this.currentSpeed = CONSTANTS.PLAYER_SPEED;
        this.speedMultiplier = 1.0;
        this.gameTime = 0;
        this.tunnelRotation = 0;
        this.tunnelRotationSpeed = 0;
        this.targetRotationSpeed = 0.4; // Скорость вращения (рад/сек)
        this.countdownStarted = false;
        this.lastCountdownValue = -1;
        this.fogDissipationTime = 0;
        this.fogDissipationDuration = 10.0; // Extended duration
        this.startZ = 0;

        this.worldGroup = new THREE.Group();
        this.worldGroup.position.y = 6; // Центр туннеля
        this.scene.add(this.worldGroup);

        this.init();
    }

    init() {
        // Lighting
        this.ambientLight = new THREE.AmbientLight(0x444466, 0.4); // Restored ambient
        this.scene.add(this.ambientLight);
        
        this.directionalLight = new THREE.DirectionalLight(0xffffff, 0.8); // Restored intensity
        this.directionalLight.position.set(0, 4, -50); // 10 - 6 = 4
        this.directionalLight.castShadow = true;
        this.directionalLight.shadow.mapSize.width = 512; // Reduced from 1024
        this.directionalLight.shadow.mapSize.height = 512;
        this.worldGroup.add(this.directionalLight);
        this.worldGroup.add(this.directionalLight.target); // Add target to worldGroup

        // Hemisphere light for subtle color variation
        this.hemiLight = new THREE.HemisphereLight(0x00d4ff, 0x8338ec, 0.2); // Muted neon colors
        this.scene.add(this.hemiLight);

        // Player light (headlight effect)
        this.playerLight = new THREE.PointLight(0xffffff, 3, 30); // Increased to 3, 30
        this.playerLight.castShadow = true;
        this.worldGroup.add(this.playerLight);

        // Systems
        this.audioManager = new AudioManager(this);
        this.gravitySystem = new GravitySystem(this);
        this.roadManager = new RoadManager(this);
        this.obstacleManager = new ObstacleManager(this);
        this.particleSystem = new ParticleSystem(this);
        this.player = new PlayerController(this);
        this.cameraController = new CameraController(this);
        this.carSelectionManager = new CarSelectionManager(this);
        
        // UI Manager (after others are initialized)
        this.uiManager = new UIManager(this);

        // Pre-compile shaders to avoid stutters
        this.renderer.compile(this.scene, this.camera);
        
        // Warm up post-processing with a few frames
        for (let i = 0; i < 3; i++) {
            this.composer.render(0.016);
        }

        // Hide pooled objects after warm-up
        this.obstacleManager.hidePooledObjects();
        this.particleSystem.hidePooledObjects();
        this.gravitySystem.arrow.visible = false;

        window.addEventListener('resize', () => this.onWindowResize());
        
        // Start animation loop immediately to show the background
        this.animate();
    }

    start() {
        if (this.isStarted) return;
        this.isStarted = true;
        this.startZ = this.player.mesh.position.z;
        this.clock.start();
        
        // Audio transitions
        this.audioManager.stop('menu_music');
        this.audioManager.play('game_music');
        this.audioManager.play('engine');
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.composer.setSize(window.innerWidth, window.innerHeight);
        if (!this.isStarted) {
            this.composer.render();
        }
    }

    setGarageMode(active) {
        if (active) {
            this.scene.fog = new THREE.Fog(0x333333, 5, 40);
            this.scene.background = new THREE.Color(0x333333);
            this.renderer.setClearColor(0x333333);
        } else {
            this.scene.fog = new THREE.FogExp2(0x444466, 0.8);
            this.scene.background = new THREE.Color(0x444466);
            this.renderer.setClearColor(0x444466);
        }
        
        // Hide/show game world lights
        if (this.ambientLight) this.ambientLight.visible = !active;
        if (this.hemiLight) this.hemiLight.visible = !active;
        
        // Hide/show the tunnel and game world
        if (this.worldGroup) {
            this.worldGroup.visible = !active;
        }
        
        // Force a render to update the background/fog immediately
        if (!this.isStarted) {
            this.composer.render();
        }
    }

    animate() {
        if (this.isGameOver) return;

        requestAnimationFrame(() => this.animate());

        let deltaTime = this.clock.getDelta() || 0.016;
        if (deltaTime > 0.1) deltaTime = 0.1; // Cap delta time to avoid jumps

        // Fog dissipation animation (only if not in garage)
        const inGarage = this.carSelectionManager && this.carSelectionManager.isActive;
        if (!inGarage && this.isStarted && this.fogDissipationTime < this.fogDissipationDuration) {
            this.fogDissipationTime += deltaTime;
            const progress = Math.min(this.fogDissipationTime / this.fogDissipationDuration, 1.0);
            // Animate from 0.8 to 0.02
            this.scene.fog.density = 0.8 - (0.8 - 0.02) * progress;
        }

        if (this.isStarted) {
            this.gameTime += deltaTime;
            
            // Periodic Rotation Logic (30s initial idle, then 5s countdown, 10s spin, 5s stop)
            const INITIAL_DELAY = 35;
            const CYCLE_DURATION = 20;
            const SPIN_DURATION = 10;
            const COUNTDOWN_START = 5;

            let isSpinning = false;
            let nextSpinTime = INITIAL_DELAY;

            if (this.gameTime < INITIAL_DELAY) {
                isSpinning = false;
                nextSpinTime = INITIAL_DELAY;
            } else {
                const cycleTime = (this.gameTime - INITIAL_DELAY) % CYCLE_DURATION;
                if (cycleTime < SPIN_DURATION) {
                    isSpinning = true;
                } else {
                    isSpinning = false;
                    nextSpinTime = this.gameTime + (CYCLE_DURATION - cycleTime);
                }
            }

            // Countdown and Shake Logic
            const timeToNextSpin = nextSpinTime - this.gameTime;
            if (!isSpinning && timeToNextSpin <= COUNTDOWN_START && timeToNextSpin > 0) {
                const countdownValue = Math.ceil(timeToNextSpin);
                if (countdownValue !== this.lastCountdownValue) {
                    this.uiManager.showCountdown(countdownValue);
                    this.audioManager.play('countdown');
                    this.lastCountdownValue = countdownValue;
                }
                
                // Smoothly ramp up camera shake during the 5s countdown
                if (timeToNextSpin <= 5.0) {
                    const shakeRamp = (5.0 - timeToNextSpin) * 1.2; // Ramps from 0 to 6.0
                    this.cameraController.shake(shakeRamp);
                }
            } else if (isSpinning && this.lastCountdownValue !== 0) {
                this.uiManager.hideCountdown();
                this.lastCountdownValue = 0;
                // Initial impact shake when rotation begins
                this.cameraController.shake(6.0);
            } else if (!isSpinning && timeToNextSpin > COUNTDOWN_START) {
                this.lastCountdownValue = -1; // Reset for next cycle
            }

            // Rotation Speed Logic (Smooth ramp up/down)
            if (isSpinning) {
                this.tunnelRotationSpeed = Math.min(
                    this.targetRotationSpeed, 
                    this.tunnelRotationSpeed + 0.4 * deltaTime // 1s to reach full speed
                );
            } else {
                this.tunnelRotationSpeed = Math.max(
                    0, 
                    this.tunnelRotationSpeed - 0.08 * deltaTime // 5s to stop (0.4 / 5 = 0.08)
                );
            }
            this.worldGroup.rotation.z += this.tunnelRotationSpeed * deltaTime;

            // Speed scaling over time
            this.speedMultiplier += 0.02 * deltaTime; // Faster speed growth
            this.currentSpeed = CONSTANTS.PLAYER_SPEED * this.speedMultiplier;
            
            this.obstacleManager.update(deltaTime);
            
            // Update score based on distance
            const score = (this.startZ - this.player.mesh.position.z) / 10;
            this.uiManager.updateScore(score - this.uiManager.score);
        } else {
            // Constant slow speed for the start screen
            this.currentSpeed = CONSTANTS.PLAYER_SPEED * 0.5;
        }

        this.player.update(deltaTime);
        this.playerLight.position.copy(this.player.mesh.position);
        this.playerLight.position.y += 1; // Slightly above the car
        this.playerLight.position.z -= 2; // Slightly in front
        
        // Move directional light ahead of the player to simulate "light at the end"
        this.directionalLight.position.z = this.player.mesh.position.z - 100;
        this.directionalLight.target.position.z = this.player.mesh.position.z - 150;
        this.directionalLight.target.updateMatrixWorld();

        this.roadManager.update(deltaTime);
        this.particleSystem.update(deltaTime);
        this.cameraController.update(deltaTime);
        this.gravitySystem.update(deltaTime);
        if (this.carSelectionManager) {
            this.carSelectionManager.update(deltaTime);
        }

        this.composer.render();
    }

    gameOver() {
        if (this.isGameOver) return;
        this.isGameOver = true;
        this.uiManager.showGameOver();
        
        // Audio transitions
        this.audioManager.stop('game_music');
        this.audioManager.stop('engine');
        this.audioManager.play('explosion');
    }

    restart() {
        window.location.reload();
    }
}
