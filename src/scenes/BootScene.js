// BootScene.js - Preload assets e setup iniziale
import SpriteGeneratorAdvanced from '../utils/SpriteGeneratorAdvanced.js';

export default class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload() {
        // Progress bar
        this.createLoadingBar();

        // TODO: In futuro, qui caricheremo sprite atlases da file
        // this.load.atlas('player', 'assets/sprites/player/atlas.png', 'assets/sprites/player/atlas.json');

        console.log('BootScene preload() completed');
    }

    createLoadingBar() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        const progressBar = this.add.graphics();
        const progressBox = this.add.graphics();
        progressBox.fillStyle(0x222222, 0.8);
        progressBox.fillRect(width / 2 - 160, height / 2 - 25, 320, 50);

        const loadingText = this.add.text(width / 2, height / 2 - 50, 'Caricamento...', {
            fontFamily: 'Arial',
            fontSize: 24,
            color: '#ffffff'
        }).setOrigin(0.5);

        const percentText = this.add.text(width / 2, height / 2, '0%', {
            fontFamily: 'Arial',
            fontSize: 18,
            color: '#ffffff'
        }).setOrigin(0.5);

        this.load.on('progress', (value) => {
            percentText.setText(Math.floor(value * 100) + '%');
            progressBar.clear();
            progressBar.fillStyle(0xffffff, 1);
            progressBar.fillRect(width / 2 - 150, height / 2 - 15, 300 * value, 30);
        });

        this.load.on('complete', () => {
            progressBar.destroy();
            progressBox.destroy();
            loadingText.destroy();
            percentText.destroy();
        });
    }

    create() {
        console.log('BootScene create() started');

        try {
            SpriteGeneratorAdvanced.generateAll(this);
            console.log('✓ Advanced textures generated successfully');
        } catch (e) {
            console.error('✗ Texture generation error:', e);
        }

        // Registra animazioni (placeholder per ora)
        this.createAnimations();

        console.log('Starting MenuScene...');
        // Passa a MenuScene
        this.scene.start('MenuScene');
    }

    createAnimations() {
        // TODO: Animazioni sprite saranno registrate nella Fase 5 (Assets Integration)
        // Per ora: vuoto (usiamo Graphics)
    }
}
