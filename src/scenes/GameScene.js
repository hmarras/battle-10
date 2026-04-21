// GameScene.js - Main gameplay scene
import { ARENA, VIEWPORT } from '../utils/Constants.js';
import Player from '../entities/Player.js';
import Enemy from '../entities/Enemy.js';
import Obstacle from '../entities/Obstacle.js';
import ParticleManager from '../systems/ParticleManager.js';
import AudioManager from '../systems/AudioManager.js';
import MobileControls from '../ui/MobileControls.js';

export default class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    create(data) {
        console.log('GameScene create() started');

        // Player name (opzionale)
        this.playerName = data.playerName || 'Player';

        // Arena bounds
        this.physics.world.setBounds(0, 0, ARENA.WIDTH, ARENA.HEIGHT);
        console.log('✓ Physics bounds set');

        // Camera setup
        this.cameras.main.setBounds(0, 0, ARENA.WIDTH, ARENA.HEIGHT);
        this.cameras.main.setZoom(1);

        // Background (gradiente simulato con layer)
        this.add.rectangle(ARENA.WIDTH / 2, ARENA.HEIGHT / 2, ARENA.WIDTH, ARENA.HEIGHT, 0x87CEEB);
        this.add.rectangle(ARENA.WIDTH / 2, ARENA.HEIGHT * 0.7, ARENA.WIDTH, ARENA.HEIGHT * 0.6, 0x9FDFEF, 0.3);

        // Particelle ambient (polvere, foglie)
        this.ambientParticles = this.add.particles(0, 0, 'particle-white', {
            x: { min: 0, max: ARENA.WIDTH },
            y: { min: 0, max: ARENA.HEIGHT },
            speedY: { min: 10, max: 30 },
            speedX: { min: -5, max: 5 },
            lifespan: 8000,
            scale: { start: 0.1, end: 0 },
            alpha: { start: 0.2, end: 0 },
            frequency: 200,
            quantity: 1
        });
        this.ambientParticles.setDepth(5);

        // Grid overlay (meno evidente)
        this.createGrid();

        // Obstacles
        console.log('Creating obstacles...');
        this.obstacles = Obstacle.createArenaObstacles(this);
        console.log('✓ Obstacles created');

        // Player
        console.log('Creating player...');
        this.player = new Player(this, ARENA.WIDTH / 2, ARENA.HEIGHT / 2);
        console.log('✓ Player created');

        // Camera follow player (smooth)
        this.cameras.main.startFollow(this.player, true, 0.1, 0.1);

        // Collisioni
        this.obstacles.forEach(obstacle => {
            this.physics.add.collider(this.player, obstacle);
        });

        // Input setup
        this.setupInput();

        // Mobile controls
        console.log('Creating mobile controls...');
        this.mobileControls = new MobileControls(this);
        console.log('✓ Mobile controls created');

        // Systems
        console.log('Creating ParticleManager...');
        this.particleManager = new ParticleManager(this);
        console.log('✓ ParticleManager created');

        // Audio (con gestione errori)
        console.log('Creating AudioManager...');
        try {
            this.audioManager = new AudioManager(this);
            this.audioManager.playBGM();
            console.log('✓ AudioManager created');
        } catch (e) {
            console.warn('Audio initialization failed, continuing without audio:', e);
            this.audioManager = null;
        }

        // Enemies
        console.log('Spawning enemies...');
        this.enemies = this.physics.add.group();
        this.spawnEnemies();
        console.log('✓ Enemies spawned');

        // Collisioni nemici-ostacoli
        this.obstacles.forEach(obstacle => {
            this.physics.add.collider(this.enemies, obstacle);
        });

        // Collisioni nemici-nemici (si respingono fisicamente)
        this.physics.add.collider(this.enemies, this.enemies);

        // HUD
        console.log('Creating HUD...');
        this.createHUD();
        console.log('✓ HUD created');

        // Game state
        this.gameOver = false;

        // Fade in transition
        this.cameras.main.fadeIn(500);

        console.log('✓✓✓ GameScene create() completed successfully! ✓✓✓');
    }

    update(time, delta) {
        const dt = delta / 1000; // Converti ms in secondi

        if (this.gameOver) return;

        // Update player
        if (this.player) {
            this.player.update(dt, this.getInput());
        }

        // Update enemies (passando l'array di tutti i nemici per combattimento tra loro)
        this.enemies.getChildren().forEach(enemy => {
            if (enemy.active) {
                enemy.update(dt, this.player, this.enemies);
            }
        });

        // Update HUD
        this.updateHUD();

        // Check win/lose conditions
        this.checkGameOver();
    }

    spawnEnemies() {
        // Posizioni spawn distribuite nella mappa 2000x1500 (9 nemici)
        const positions = [
            // Top row
            [300, 250],
            [1000, 250],
            [1700, 250],
            // Middle row
            [300, 750],
            [1000, 750],
            [1700, 750],
            // Bottom row
            [300, 1250],
            [1000, 1250],
            [1700, 1250]
        ];

        positions.forEach(([x, y]) => {
            const enemy = new Enemy(this, x, y, this.player);
            this.enemies.add(enemy);
        });

        console.log(`Spawned ${positions.length} enemies`);
    }

    checkGameOver() {
        // Lose: Player HP = 0
        if (this.player && this.player.currentHP <= 0) {
            this.endGame(false);
        }

        // Win: Tutti nemici morti
        const enemiesAlive = this.enemies.countActive(true);
        if (enemiesAlive === 0) {
            this.endGame(true);
        }
    }

    endGame(won) {
        this.gameOver = true;

        console.log(won ? 'VICTORY!' : 'GAME OVER');

        // Delay prima di mostrare schermata
        this.time.delayedCall(500, () => {
            this.scene.start('GameOverScene', {
                won: won,
                stats: {
                    hp: this.player ? this.player.currentHP : 0,
                    enemiesKilled: 9 - this.enemies.countActive(true)
                }
            });
        });
    }

    setupInput() {
        // Keyboard input
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = this.input.keyboard.addKeys('W,A,S,D');
        this.attackKey = this.input.keyboard.addKey('SPACE');
        this.attackKeyJ = this.input.keyboard.addKey('J');
        this.superKey = this.input.keyboard.addKey('K');
        this.superKeyShift = this.input.keyboard.addKey('SHIFT');
    }

    getInput() {
        // Se mobile controls attivi, usa quelli
        if (this.mobileControls && this.mobileControls.enabled) {
            return this.mobileControls.getInput();
        }

        // Altrimenti usa keyboard
        return {
            movement: this.getMovementVector(),
            attack: Phaser.Input.Keyboard.JustDown(this.attackKey) ||
                    Phaser.Input.Keyboard.JustDown(this.attackKeyJ),
            super: Phaser.Input.Keyboard.JustDown(this.superKey) ||
                   Phaser.Input.Keyboard.JustDown(this.superKeyShift)
        };
    }

    getMovementVector() {
        const vector = new Phaser.Math.Vector2(0, 0);

        if (this.cursors.up.isDown || this.wasd.W.isDown) vector.y = -1;
        if (this.cursors.down.isDown || this.wasd.S.isDown) vector.y = 1;
        if (this.cursors.left.isDown || this.wasd.A.isDown) vector.x = -1;
        if (this.cursors.right.isDown || this.wasd.D.isDown) vector.x = 1;

        return vector.normalize(); // Normalizza per movimento diagonale
    }

    createHUD() {
        // HP Text
        this.hpText = this.add.text(10, 10, '', {
            fontFamily: 'Arial',
            fontSize: '20px',
            color: '#000000',
            fontStyle: 'bold',
            backgroundColor: '#ffffff',
            padding: { x: 8, y: 4 }
        }).setScrollFactor(0).setDepth(100);

        // Enemy count
        this.enemyText = this.add.text(10, 40, '', {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#000000',
            backgroundColor: '#ffffff',
            padding: { x: 8, y: 4 }
        }).setScrollFactor(0).setDepth(100);

        // Cooldown super
        this.superCooldownText = this.add.text(10, 70, '', {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#000000',
            backgroundColor: '#ffffff',
            padding: { x: 8, y: 4 }
        }).setScrollFactor(0).setDepth(100);
    }

    updateHUD() {
        if (this.player) {
            this.hpText.setText(`HP: ${Math.ceil(this.player.currentHP)}/${this.player.maxHP}`);

            const enemiesAlive = this.enemies.countActive(true);
            this.enemyText.setText(`Nemici: ${enemiesAlive}`);

            if (this.player.superCooldown > 0) {
                this.superCooldownText.setText(`Super: ${this.player.superCooldown.toFixed(1)}s`);
                this.superCooldownText.setColor('#000000');
            } else {
                this.superCooldownText.setText('Super: PRONTO');
                this.superCooldownText.setColor('#4CAF50');
            }
        }
    }

    createGrid() {
        const graphics = this.add.graphics();
        graphics.lineStyle(1, 0xFFFFFF, 0.1); // Più sottile e chiaro

        // Vertical lines (più rade)
        for (let x = 0; x <= ARENA.WIDTH; x += 100) {
            graphics.lineBetween(x, 0, x, ARENA.HEIGHT);
        }

        // Horizontal lines (più rade)
        for (let y = 0; y <= ARENA.HEIGHT; y += 100) {
            graphics.lineBetween(0, y, ARENA.WIDTH, y);
        }
    }
}
