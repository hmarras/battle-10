// GameOverScene.js - Victory/Defeat screen

export default class GameOverScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameOverScene' });
    }

    create(data) {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;
        const won = data.won || false;
        const stats = data.stats || {};

        // Background
        this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.7);

        // Title
        const title = won ? 'VITTORIA!' : 'GAME OVER';
        const titleColor = won ? '#4CAF50' : '#F44336';

        this.add.text(width / 2, height / 3, title, {
            fontFamily: 'Arial',
            fontSize: 64,
            fontStyle: 'bold',
            color: titleColor,
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5);

        // Stats
        const statsY = height / 2;
        const statsText = [
            '',
            `HP Rimanenti: ${Math.ceil(stats.hp || 0)}`,
            `Nemici Sconfitti: ${stats.enemiesKilled || 0}`,
            ''
        ];

        statsText.forEach((line, index) => {
            this.add.text(width / 2, statsY + index * 30, line, {
                fontFamily: 'Arial',
                fontSize: 20,
                color: '#ffffff',
                align: 'center'
            }).setOrigin(0.5);
        });

        // Buttons
        const restartButton = this.add.text(width / 2 - 100, height - 120, 'RIPROVA', {
            fontFamily: 'Arial',
            fontSize: 24,
            fontStyle: 'bold',
            color: '#ffffff',
            backgroundColor: '#2196F3',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        const menuButton = this.add.text(width / 2 + 100, height - 120, 'MENU', {
            fontFamily: 'Arial',
            fontSize: 24,
            fontStyle: 'bold',
            color: '#ffffff',
            backgroundColor: '#757575',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        // Button interactions
        restartButton.on('pointerover', () => restartButton.setScale(1.1));
        restartButton.on('pointerout', () => restartButton.setScale(1));
        restartButton.on('pointerdown', () => {
            this.scene.start('GameScene', { playerName: 'Player' });
        });

        menuButton.on('pointerover', () => menuButton.setScale(1.1));
        menuButton.on('pointerout', () => menuButton.setScale(1));
        menuButton.on('pointerdown', () => {
            this.scene.start('MenuScene');
        });
    }
}
