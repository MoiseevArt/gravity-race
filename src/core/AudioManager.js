import * as THREE from 'three';

export class AudioManager {
    constructor(game) {
        this.game = game;
        
        // Initialize Three.js audio listener
        this.listener = new THREE.AudioListener();
        if (this.game.camera) {
            this.game.camera.add(this.listener);
        }
        
        // Sound buffers and objects
        this.sounds = {};
        this.audioLoader = new THREE.AudioLoader();
        
        // Load sounds
        this.loadSound('game_music', 'assets/sounds/game_music.mp3', { loop: true, volume: 0.3 });
        this.loadSound('menu_music', 'assets/sounds/menu_theme.mp3', { loop: true, volume: 0.3 });
        this.loadSound('click', 'assets/sounds/click.wav', { volume: 0.6 });
        this.loadSound('hover', 'assets/sounds/ui_hover.wav', { volume: 0.3 });
        this.loadSound('explosion', 'assets/sounds/collision_explosion.wav', { volume: 0.8 });
        this.loadSound('gravity', 'assets/sounds/gravity_switch.wav', { volume: 0.5 });
        this.loadSound('countdown', 'assets/sounds/countdown_tick.wav', { volume: 0.7 });
        this.loadSound('engine', 'assets/sounds/engine_loop.wav', { loop: true, volume: 0.15 });
        
        // User interaction requirement for audio playback
        this.isAudioInitialized = false;
        this.playQueue = new Set();
        
        this.initAudio = () => {
            console.log(`[Audio] initAudio triggered`);
            if (this.isAudioInitialized) return;

            if (this.listener.context.state === 'suspended') {
                this.listener.context.resume().then(() => {
                    console.log(`[Audio] Context resumed successfully`);
                });
            }
            
            console.log(`[Audio] Initializing audio...`);
            this.isAudioInitialized = true;
            
            // Play queued sounds
            this.playQueue.forEach(name => {
                console.log(`[Audio] Playing from queue: ${name}`);
                this.play(name);
            });
            this.playQueue.clear();
            
            if (!this.game.isStarted && !this.sounds['game_music']?.isPlaying) {
                console.log(`[Audio] Playing menu music`);
                this.play('menu_music');
            }
            
            window.removeEventListener('click', this.initAudio);
            window.removeEventListener('keydown', this.initAudio);
            window.removeEventListener('touchstart', this.initAudio);
        };
        
        window.addEventListener('click', this.initAudio);
        window.addEventListener('keydown', this.initAudio);
        window.addEventListener('touchstart', this.initAudio);
    }
    
    loadSound(name, path, options = {}) {
        const sound = new THREE.Audio(this.listener);
        this.audioLoader.load(path, (buffer) => {
            sound.setBuffer(buffer);
            if (options.loop !== undefined) sound.setLoop(options.loop);
            if (options.volume !== undefined) sound.setVolume(options.volume);
            this.sounds[name] = sound;
            
            // Play if it was queued
            if (this.playQueue.has(name) && this.isAudioInitialized) {
                this.play(name);
                this.playQueue.delete(name);
            }
            
            // Auto-play menu music if audio is initialized and it's the right time
            if (name === 'menu_music' && this.isAudioInitialized && !this.game.isStarted) {
                this.play('menu_music');
            }
        });
    }
    
    play(name, restart = true) {
        console.log(`[Audio] Requested to play: ${name}`);
        if (!this.isAudioInitialized) {
            console.log(`[Audio] Not initialized, queuing: ${name}`);
            this.playQueue.add(name);
            return;
        }
        
        const sound = this.sounds[name];
        if (sound) {
            console.log(`[Audio] Found sound: ${name}, isPlaying: ${sound.isPlaying}`);
            if (sound.isPlaying && restart) {
                sound.stop();
                sound.play();
                console.log(`[Audio] Restarted: ${name}`);
            } else if (!sound.isPlaying) {
                sound.play();
                console.log(`[Audio] Started: ${name}`);
            }
        } else {
            console.log(`[Audio] Sound not loaded yet, queuing: ${name}`);
            this.playQueue.add(name);
        }
    }
    
    stop(name) {
        this.playQueue.delete(name);
        const sound = this.sounds[name];
        if (sound && sound.isPlaying) {
            sound.stop();
        }
    }
    
    stopAll() {
        Object.values(this.sounds).forEach(sound => {
            if (sound.isPlaying) sound.stop();
        });
    }
}
