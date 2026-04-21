// Player.js - Giocatore (Brawler)
import { PLAYER } from '../utils/Constants.js';
import BasicAttack from '../attacks/BasicAttack.js';
import SuperAttack from '../attacks/SuperAttack.js';

export default class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'player_advanced');

        scene.add.existing(this);
        scene.physics.add.existing(this);

        // Stats (IDENTICI a vanilla)
        this.maxHP = PLAYER.MAX_HP;
        this.currentHP = PLAYER.MAX_HP;
        this.speed = PLAYER.SPEED;
        this.direction = 0; // Radianti

        // Attack state
        this.attacking = false;
        this.currentAttack = null;
        this.basicAttackCooldown = 0;
        this.superCooldown = 0;

        // Visual feedback
        this.damageFlash = 0;
        this.animationTime = 0; // Per animazioni procedurali

        // Physics setup
        this.setCollideWorldBounds(true);
        this.setDepth(10);
        this.setScale(0.6); // Scala sprite 80x80 → ~48x48

        // Hitbox (ridotta rispetto allo sprite)
        this.body.setSize(40, 40);
        this.body.setOffset(20, 20);

        // Health bar graphics
        this.healthBarGraphics = scene.add.graphics();
        this.healthBarGraphics.setDepth(20);

        // Trail effect (scia dietro)
        this.trail = scene.add.particles(0, 0, 'particle-gold', {
            speed: 0,
            lifespan: 200,
            scale: { start: 0.3, end: 0 },
            alpha: { start: 0.6, end: 0 },
            frequency: 50,
            follow: this
        });
        this.trail.stop(); // Attiva solo quando si muove veloce
    }

    update(dt, input) {
        // Animation time
        this.animationTime += dt;

        // Movimento
        this.handleMovement(input.movement, dt);

        // Cooldowns
        if (this.basicAttackCooldown > 0) this.basicAttackCooldown -= dt;
        if (this.superCooldown > 0) this.superCooldown -= dt;

        // Attacchi
        if (input.attack && this.basicAttackCooldown <= 0 && !this.attacking) {
            this.startBasicAttack();
        }

        if (input.super && this.superCooldown <= 0 && !this.attacking) {
            this.startSuper();
        }

        // Update attack corrente
        if (this.attacking && this.currentAttack) {
            if (this.currentAttack.update(dt, this.scene.enemies)) {
                this.attacking = false;
                this.currentAttack = null;
            }
        }

        // Damage flash
        if (this.damageFlash > 0) {
            this.damageFlash -= dt;
            this.setTint(0xFF6B6B);
        } else {
            this.clearTint();
        }

        // Animazioni procedurali
        this.updateAnimations();

        // Health bar
        this.renderHealthBar();
    }

    handleMovement(movementVector, dt) {
        if (movementVector.x !== 0 || movementVector.y !== 0) {
            // Applica velocità
            const velocity = movementVector.clone().scale(this.speed);
            this.setVelocity(velocity.x, velocity.y);

            // Aggiorna direzione
            this.direction = Math.atan2(velocity.y, velocity.x);

            // Ruota sprite verso direzione
            this.rotation = this.direction + Math.PI / 2;

            // Trail effect quando si muove veloce
            if (this.trail) {
                this.trail.start();
            }
        } else {
            this.setVelocity(0, 0);

            // Stop trail quando fermo
            if (this.trail) {
                this.trail.stop();
            }
        }
    }

    updateAnimations() {
        // Bobbing animation (breathing effect)
        const bobAmount = Math.sin(this.animationTime * 4) * 0.03;
        this.setScale(0.6 + bobAmount);

        // Subtle rotation quando fermo (idle sway)
        if (this.body.velocity.length() < 10) {
            const sway = Math.sin(this.animationTime * 2) * 0.05;
            this.rotation = sway;
        }
    }

    renderHealthBar() {
        this.healthBarGraphics.clear();

        const barWidth = 50;
        const barHeight = 5;
        const barX = this.x - barWidth / 2;
        const barY = this.y - 30;

        // Background
        this.healthBarGraphics.fillStyle(0x333333, 1);
        this.healthBarGraphics.fillRect(barX, barY, barWidth, barHeight);

        // HP fill
        const hpPercent = this.currentHP / this.maxHP;
        let color;
        if (hpPercent > 0.5) color = 0x4CAF50;
        else if (hpPercent > 0.25) color = 0xFFA500;
        else color = 0xF44336;

        this.healthBarGraphics.fillStyle(color, 1);
        this.healthBarGraphics.fillRect(barX, barY, barWidth * hpPercent, barHeight);

        // Border
        this.healthBarGraphics.lineStyle(1, 0x000000, 1);
        this.healthBarGraphics.strokeRect(barX, barY, barWidth, barHeight);
    }

    startBasicAttack() {
        try {
            console.log('Starting basic attack...');
            this.attacking = true;
            this.basicAttackCooldown = PLAYER.BASIC_ATTACK.COOLDOWN;
            this.currentAttack = new BasicAttack(this.scene, this);
            console.log('BasicAttack created');

            // Particles slash (temporaneamente disabilitato per fix cache)
            // if (this.scene.particleManager) {
            //     this.scene.particleManager.emitSlash(this.x, this.y, this.direction);
            // }

            // SFX
            if (this.scene.audioManager) {
                this.scene.audioManager.playBasicAttack();
            }

            // Vibrazione mobile
            if (navigator.vibrate) {
                navigator.vibrate([50, 30, 50]);
            }
        } catch (e) {
            console.error('Error in startBasicAttack:', e);
            this.attacking = false;
        }
    }

    startSuper() {
        this.attacking = true;
        this.superCooldown = PLAYER.SUPER_ATTACK.COOLDOWN;
        this.currentAttack = new SuperAttack(this.scene, this);

        // Particles explosion
        if (this.scene.particleManager) {
            this.scene.particleManager.emitExplosion(this.x, this.y);
        }

        // Screen shake
        this.scene.cameras.main.shake(200, 0.008);

        // SFX
        if (this.scene.audioManager) {
            this.scene.audioManager.playSuper();
        }

        // Vibrazione mobile (più intensa)
        if (navigator.vibrate) {
            navigator.vibrate([100, 50, 100, 50, 100]);
        }
    }

    takeDamage(amount) {
        this.currentHP = Math.max(0, this.currentHP - amount);
        this.damageFlash = 0.1;

        // Hit particles (solo ogni 0.5s per non spammare)
        if (!this.lastHitParticle || Date.now() - this.lastHitParticle > 500) {
            if (this.scene.particleManager) {
                this.scene.particleManager.emitHit(this.x, this.y);
            }

            // SFX player hurt
            if (this.scene.audioManager) {
                this.scene.audioManager.playPlayerHurt();
            }

            this.lastHitParticle = Date.now();
        }

        return this.currentHP === 0;
    }

    destroy() {
        if (this.trail) {
            this.trail.destroy();
        }
        if (this.healthBarGraphics) {
            this.healthBarGraphics.destroy();
        }
        super.destroy();
    }
}
