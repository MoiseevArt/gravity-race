export class UIManager {
    constructor(game) {
        this.game = game;
        
        this.distancePanelElement = document.getElementById('distance-panel');
        this.distanceValueElement = document.getElementById('distance-val');
        
        this.statusPanelElement = document.getElementById('status-panel');
        this.statusValueElement = document.getElementById('status-val');
        
        this.controlsPanelElement = document.getElementById('controls-panel');

        this.splashScreenElement = document.getElementById('splash-screen');
        this.gameOverElement = document.getElementById('game-over');
        this.finalScoreElement = document.getElementById('final-score');
        this.garageScreenElement = document.getElementById('garage-screen');
        this.loadingOverlay = document.getElementById('loading-overlay');
        this.bootScreenElement = document.getElementById('boot-screen');
        
        this.startBtn = document.getElementById('start-btn');
        this.restartBtn = document.getElementById('restart-btn');
        this.garageBtn = document.getElementById('garage-btn');
        this.backToMenuBtn = document.getElementById('back-to-menu-btn');
        this.prevCarBtn = document.getElementById('prev-car-btn');
        this.nextCarBtn = document.getElementById('next-car-btn');

        if (this.bootScreenElement) {
            this.bootScreenElement.addEventListener('click', () => {
                if (this.game.audioManager) {
                    this.game.audioManager.initAudio();
                }
                this.bootScreenElement.style.opacity = '0';
                setTimeout(() => {
                    this.bootScreenElement.style.display = 'none';
                }, 500);
            });
        }

        if (this.startBtn) {
            this.startBtn.addEventListener('click', () => {
                console.log("Start button clicked");
                if (this.game.audioManager) this.game.audioManager.initAudio();
                this.hideSplashScreen();
                
                // Show loading overlay
                if (this.loadingOverlay) {
                    this.loadingOverlay.style.display = 'flex';
                    this.loadingOverlay.style.opacity = '1';
                    
                    // Start game immediately in the background
                    this.game.start();
                    
                    setTimeout(() => {
                        // Start fading out
                        this.loadingOverlay.style.opacity = '0';
                        
                        // Show HUD
                        this.showHUD();
                        
                        // Hide completely after fade
                        setTimeout(() => {
                            this.loadingOverlay.style.display = 'none';
                        }, 1000);
                    }, 8000);
                } else {
                    this.showHUD();
                    this.game.start();
                }
            });
        }
        
        if (this.garageBtn) {
            this.garageBtn.addEventListener('click', () => {
                console.log("Garage button clicked");
                this.hideSplashScreen();
                this.showGarageScreen();
                this.game.setGarageMode(true);
                if (this.game.carSelectionManager) {
                    this.game.carSelectionManager.show();
                    // Hide player mesh during selection
                    if (this.game.player && this.game.player.mesh) {
                        this.game.player.mesh.visible = false;
                    }
                }
            });
        }
        
        if (this.backToMenuBtn) {
            this.backToMenuBtn.addEventListener('click', () => {
                console.log("Back to menu button clicked");
                this.hideGarageScreen();
                this.showSplashScreen();
                this.game.setGarageMode(false);
                if (this.game.carSelectionManager) {
                    this.game.carSelectionManager.hide();
                    // Restore player mesh
                    if (this.game.player && this.game.player.mesh) {
                        this.game.player.mesh.visible = true;
                    }
                }
            });
        }

        if (this.prevCarBtn) {
            this.prevCarBtn.addEventListener('click', () => {
                if (this.game.carSelectionManager) {
                    this.game.carSelectionManager.prevCar();
                }
            });
        }

        if (this.nextCarBtn) {
            this.nextCarBtn.addEventListener('click', () => {
                if (this.game.carSelectionManager) {
                    this.game.carSelectionManager.nextCar();
                }
            });
        }

        if (this.restartBtn) {
            this.restartBtn.addEventListener('click', () => this.game.restart());
        }
        this.score = 0;
        this.setStatus('RACING');

        this.countdownContainer = document.getElementById('countdown-container');
        this.countdownText = document.getElementById('countdown-text');
        
        this.setupAudio();
    }

    setupAudio() {
        const buttons = document.querySelectorAll('button, .nav-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                if (this.game.audioManager) this.game.audioManager.play('click');
            });
            btn.addEventListener('mouseenter', () => {
                if (this.game.audioManager) this.game.audioManager.play('hover');
            });
        });
    }

    showCountdown(value) {
        if (!this.countdownContainer || !this.countdownText) return;
        
        this.countdownContainer.style.display = 'block';
        this.countdownText.innerText = value;
        
        // Reset animation
        this.countdownText.style.animation = 'none';
        this.countdownText.offsetHeight; // Trigger reflow
        this.countdownText.style.animation = 'countdownPulse 1s infinite';
    }

    hideCountdown() {
        if (this.countdownContainer) {
            this.countdownContainer.style.display = 'none';
        }
    }

    updateScore(points) {
        const oldScore = Math.floor(this.score);
        this.score += points;
        const newScore = Math.floor(this.score);
        
        if (this.distanceValueElement && oldScore !== newScore) {
            this.distanceValueElement.innerText = `${newScore}m`;
        }
    }

    setStatus(text) {
        if (this.statusValueElement) {
            this.statusValueElement.innerText = text;
        }
    }

    showHUD() {
        if (this.distancePanelElement) this.distancePanelElement.style.display = 'flex';
        if (this.statusPanelElement) this.statusPanelElement.style.display = 'flex';
        if (this.controlsPanelElement) this.controlsPanelElement.style.display = 'flex';
    }

    hideSplashScreen() {
        this.splashScreenElement.style.display = 'none';
    }

    showSplashScreen() {
        this.splashScreenElement.style.display = 'flex';
    }

    showGarageScreen() {
        this.garageScreenElement.style.display = 'flex';
    }

    hideGarageScreen() {
        this.garageScreenElement.style.display = 'none';
    }

    showGameOver() {
        this.setStatus('CRASHED');
        if (this.statusPanelElement) {
            this.statusPanelElement.classList.add('crashed');
        }
        
        this.gameOverElement.style.display = 'flex';
        this.finalScoreElement.innerText = `${Math.floor(this.score)}m`;
    }
}