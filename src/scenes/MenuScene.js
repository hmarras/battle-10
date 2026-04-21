// MenuScene.js - Welcome screen

export default class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Background
        this.add.rectangle(width / 2, height / 2, width, height, 0x87CEEB);

        // Title (con animazione)
        const title = this.add.text(width / 2, height / 3, 'BATTLE 10 BRAWLER', {
            fontFamily: 'Arial',
            fontSize: 48,
            fontStyle: 'bold',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 6
        }).setOrigin(0.5);

        // Title animation (bounce in)
        title.setScale(0);
        this.tweens.add({
            targets: title,
            scale: 1,
            duration: 600,
            ease: 'Back.easeOut'
        });

        // Floating animation
        this.tweens.add({
            targets: title,
            y: height / 3 - 10,
            duration: 2000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        const subtitle = this.add.text(width / 2, height / 3 + 60, 'Phaser Edition', {
            fontFamily: 'Arial',
            fontSize: 24,
            color: '#FFD700',
            stroke: '#000000',
            strokeThickness: 4
        }).setOrigin(0.5);

        // Subtitle pulse
        this.tweens.add({
            targets: subtitle,
            scale: 1.1,
            duration: 1000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // Controls info
        const controls = [
            'CONTROLLI:',
            '',
            'Movimento: WASD o Frecce',
            'Attacco Base: SPAZIO o J',
            'Super: K o SHIFT',
            '',
            'Obiettivo: Sconfiggi tutti i nemici!'
        ];

        const controlsY = height / 2 + 20;
        controls.forEach((line, index) => {
            this.add.text(width / 2, controlsY + index * 25, line, {
                fontFamily: 'Arial',
                fontSize: 16,
                color: '#ffffff',
                align: 'center'
            }).setOrigin(0.5);
        });

        // Start button (angolo basso a destra)
        const startButton = this.add.text(width - 20, height - 20, 'INIZIA', {
            fontFamily: 'Arial',
            fontSize: 32,
            fontStyle: 'bold',
            color: '#ffffff',
            backgroundColor: '#4CAF50',
            padding: { x: 30, y: 15 }
        }).setOrigin(1, 1).setInteractive({ useHandCursor: true });

        // Button hover effect (animato)
        startButton.on('pointerover', () => {
            this.tweens.add({
                targets: startButton,
                scale: 1.15,
                duration: 200,
                ease: 'Back.easeOut'
            });
            startButton.setStyle({ backgroundColor: '#5FD95F' });
        });

        startButton.on('pointerout', () => {
            this.tweens.add({
                targets: startButton,
                scale: 1,
                duration: 200,
                ease: 'Back.easeIn'
            });
            startButton.setStyle({ backgroundColor: '#4CAF50' });
        });

        startButton.on('pointerdown', () => {
            // Click animation
            this.tweens.add({
                targets: startButton,
                scale: 0.9,
                duration: 100,
                yoyo: true,
                onComplete: () => {
                    // Fade out transition
                    this.cameras.main.fadeOut(300);
                    this.time.delayedCall(300, () => {
                        this.scene.start('GameScene', { playerName: 'Player' });
                    });
                }
            });
        });

        // Credits
        this.add.text(width / 2, height - 30, 'Creato da Dario Marras © 2026', {
            fontFamily: 'Arial',
            fontSize: 12,
            color: '#ffffff'
        }).setOrigin(0.5);
    }
}
