// MobileControls.js - Virtual Joystick + Touch Buttons per mobile

export default class MobileControls {
    constructor(scene) {
        this.scene = scene;
        this.enabled = false;

        // Input state
        this.movement = { x: 0, y: 0 };
        this.attackPressed = false;
        this.superPressed = false;

        // Joystick state
        this.joystickActive = false;
        this.joystickStartX = 0;
        this.joystickStartY = 0;

        // Detect mobile
        this.isMobile = this.detectMobile();

        if (this.isMobile) {
            this.createControls();
            this.enabled = true;
        }
    }

    detectMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
               ('ontouchstart' in window);
    }

    createControls() {
        const width = this.scene.cameras.main.width;
        const height = this.scene.cameras.main.height;

        // Container per controlli (fixed to camera)
        this.controlsContainer = this.scene.add.container(0, 0);
        this.controlsContainer.setScrollFactor(0);
        this.controlsContainer.setDepth(1000);

        // === JOYSTICK VIRTUALE (sinistra) ===
        this.joystickBase = this.scene.add.circle(100, height - 100, 60, 0x333333, 0.3);
        this.joystickBase.setScrollFactor(0);
        this.joystickBase.setDepth(1000);

        this.joystickStick = this.scene.add.circle(100, height - 100, 35, 0xFFFFFF, 0.6);
        this.joystickStick.setScrollFactor(0);
        this.joystickStick.setDepth(1001);

        this.joystickBaseX = 100;
        this.joystickBaseY = height - 100;

        // === BOTTONI ATTACCO (destra) ===

        // Bottone Attacco Base (rosso-arancione)
        this.attackButton = this.scene.add.circle(width - 120, height - 100, 45, 0xFF4500, 0.7);
        this.attackButton.setStrokeStyle(3, 0xFFFFFF, 0.8);
        this.attackButton.setScrollFactor(0);
        this.attackButton.setDepth(1000);
        this.attackButton.setInteractive();

        this.attackButtonText = this.scene.add.text(width - 120, height - 100, 'A', {
            fontFamily: 'Arial',
            fontSize: '32px',
            fontStyle: 'bold',
            color: '#FFFFFF'
        }).setOrigin(0.5).setScrollFactor(0).setDepth(1001);

        // Bottone Super (viola)
        this.superButton = this.scene.add.circle(width - 60, height - 160, 50, 0x9370DB, 0.7);
        this.superButton.setStrokeStyle(3, 0xFFFFFF, 0.8);
        this.superButton.setScrollFactor(0);
        this.superButton.setDepth(1000);
        this.superButton.setInteractive();

        this.superButtonText = this.scene.add.text(width - 60, height - 160, 'S', {
            fontFamily: 'Arial',
            fontSize: '36px',
            fontStyle: 'bold',
            color: '#FFFFFF'
        }).setOrigin(0.5).setScrollFactor(0).setDepth(1001);

        // === EVENTI JOYSTICK ===
        this.scene.input.on('pointerdown', this.onJoystickStart, this);
        this.scene.input.on('pointermove', this.onJoystickMove, this);
        this.scene.input.on('pointerup', this.onJoystickEnd, this);

        // === EVENTI BOTTONI ===
        this.attackButton.on('pointerdown', () => {
            this.attackPressed = true;
            this.attackButton.setFillStyle(0xFF6347, 1);
        });

        this.attackButton.on('pointerup', () => {
            this.attackPressed = false;
            this.attackButton.setFillStyle(0xFF4500, 0.7);
        });

        this.attackButton.on('pointerout', () => {
            this.attackPressed = false;
            this.attackButton.setFillStyle(0xFF4500, 0.7);
        });

        this.superButton.on('pointerdown', () => {
            this.superPressed = true;
            this.superButton.setFillStyle(0xBA55D3, 1);
        });

        this.superButton.on('pointerup', () => {
            this.superPressed = false;
            this.superButton.setFillStyle(0x9370DB, 0.7);
        });

        this.superButton.on('pointerout', () => {
            this.superPressed = false;
            this.superButton.setFillStyle(0x9370DB, 0.7);
        });

        console.log('✓ Mobile controls created');
    }

    onJoystickStart(pointer) {
        // Verifica se il touch è nell'area joystick (sinistra dello schermo)
        if (pointer.x < this.scene.cameras.main.width / 2) {
            this.joystickActive = true;
            this.joystickStartX = pointer.x;
            this.joystickStartY = pointer.y;
        }
    }

    onJoystickMove(pointer) {
        if (this.joystickActive) {
            // Calcola offset dal centro joystick
            const dx = pointer.x - this.joystickBaseX;
            const dy = pointer.y - this.joystickBaseY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            // Limita distanza massima
            const maxDistance = 60;
            const clampedDistance = Math.min(distance, maxDistance);

            // Normalizza direzione
            const angle = Math.atan2(dy, dx);

            // Posiziona stick
            this.joystickStick.x = this.joystickBaseX + Math.cos(angle) * clampedDistance;
            this.joystickStick.y = this.joystickBaseY + Math.sin(angle) * clampedDistance;

            // Calcola input normalizzato
            if (distance > 10) { // Dead zone
                this.movement.x = dx / maxDistance;
                this.movement.y = dy / maxDistance;

                // Clamp a -1, 1
                this.movement.x = Math.max(-1, Math.min(1, this.movement.x));
                this.movement.y = Math.max(-1, Math.min(1, this.movement.y));
            } else {
                this.movement.x = 0;
                this.movement.y = 0;
            }
        }
    }

    onJoystickEnd(pointer) {
        if (this.joystickActive) {
            this.joystickActive = false;

            // Reset stick position
            this.joystickStick.x = this.joystickBaseX;
            this.joystickStick.y = this.joystickBaseY;

            // Reset movement
            this.movement.x = 0;
            this.movement.y = 0;
        }
    }

    getInput() {
        if (!this.enabled) {
            return {
                movement: new Phaser.Math.Vector2(0, 0),
                attack: false,
                super: false
            };
        }

        // Crea vector normalizzato
        const movement = new Phaser.Math.Vector2(this.movement.x, this.movement.y);
        if (movement.length() > 0) {
            movement.normalize();
        }

        // Consuma i press (single shot)
        const attack = this.attackPressed;
        const superAttack = this.superPressed;

        // Reset flags per next frame (simula JustDown)
        if (this.attackPressed) this.attackPressed = false;
        if (this.superPressed) this.superPressed = false;

        return {
            movement: movement,
            attack: attack,
            super: superAttack
        };
    }

    update() {
        // Aggiorna visual feedback bottoni se in cooldown
        // (opzionale, può essere fatto da GameScene)
    }

    destroy() {
        if (this.joystickBase) this.joystickBase.destroy();
        if (this.joystickStick) this.joystickStick.destroy();
        if (this.attackButton) this.attackButton.destroy();
        if (this.attackButtonText) this.attackButtonText.destroy();
        if (this.superButton) this.superButton.destroy();
        if (this.superButtonText) this.superButtonText.destroy();
    }
}
