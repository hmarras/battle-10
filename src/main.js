// main.js - Phaser configuration e avvio gioco
import BootScene from './scenes/BootScene.js';
import MenuScene from './scenes/MenuScene.js';
import GameScene from './scenes/GameScene.js';
import GameOverScene from './scenes/GameOverScene.js';
import { VIEWPORT } from './utils/Constants.js';

const config = {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: VIEWPORT.WIDTH,
    height: VIEWPORT.HEIGHT,
    backgroundColor: '#87CEEB',
    physics: {
        default: 'arcade',
        arcade: {
            debug: false, // Cambia a true per debug collisioni
            gravity: { y: 0 } // Top-down, no gravity
        }
    },
    scene: [BootScene, MenuScene, GameScene, GameOverScene],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        // Supporto mobile
        width: VIEWPORT.WIDTH,
        height: VIEWPORT.HEIGHT,
        min: {
            width: 320,
            height: 480
        },
        max: {
            width: VIEWPORT.WIDTH * 2,
            height: VIEWPORT.HEIGHT * 2
        }
    },
    render: {
        pixelArt: false,
        antialias: true
    },
    // Touch input
    input: {
        touch: true
    }
};

// Avvia gioco
const game = new Phaser.Game(config);

// Export per debug (opzionale)
window.game = game;
