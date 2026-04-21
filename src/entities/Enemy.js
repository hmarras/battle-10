// Enemy.js - Nemico con AI state machine
import { ENEMY } from '../utils/Constants.js';

export default class Enemy extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, player) {
        super(scene, x, y, 'enemy_advanced');

        scene.add.existing(this);
        scene.physics.add.existing(this);

        // Stats (IDENTICI a vanilla)
        this.maxHP = ENEMY.MAX_HP;
        this.currentHP = ENEMY.MAX_HP;
        this.speed = ENEMY.SPEED;
        this.aggroRange = ENEMY.AGGRO_RANGE;
        this.attackRange = ENEMY.ATTACK_RANGE;
        this.attackDamage = ENEMY.ATTACK_DAMAGE;

        // AI state machine
        this.state = 'idle';
        this.wanderDirection = Math.random() * Math.PI * 2;
        this.player = player;

        // Visual feedback
        this.damageFlash = 0;
        this.isAttacking = false;
        this.animationTime = 0;

        // Physics
        this.setCollideWorldBounds(true);
        this.setDepth(10);
        this.setScale(0.5);

        // Hitbox
        this.body.setSize(36, 36);
        this.body.setOffset(22, 22);

        // Health bar + attack glow graphics
        this.graphics = scene.add.graphics();
        this.graphics.setDepth(20);

        // Aura malvagia (particle emitter)
        this.aura = scene.add.particles(0, 0, 'particle-red', {
            speed: 10,
            lifespan: 400,
            scale: { start: 0.2, end: 0 },
            alpha: { start: 0.4, end: 0 },
            frequency: 150,
            follow: this,
            quantity: 1
        });
    }

    update(dt, player, allEnemies) {
        if (this.currentHP <= 0) return; // Morto

        this.animationTime += dt;

        // Trova TUTTI i possibili target (player + altri nemici)
        let possibleTargets = [player];

        if (allEnemies) {
            allEnemies.getChildren().forEach(enemy => {
                if (enemy !== this && enemy.active && enemy.currentHP > 0) {
                    possibleTargets.push(enemy);
                }
            });
        }

        // Trova il target più vicino ENTRO aggro range
        let closestTarget = null;
        let closestDistance = Infinity;

        possibleTargets.forEach(target => {
            const dist = Phaser.Math.Distance.Between(
                this.x, this.y,
                target.x, target.y
            );

            // Solo considera target entro aggro range
            if (dist <= this.aggroRange && dist < closestDistance) {
                closestDistance = dist;
                closestTarget = target;
            }
        });

        // State machine con target dinamico
        if (closestTarget) {
            if (closestDistance <= this.attackRange) {
                this.state = 'attack';
                // Debug: log quando attacca un nemico
                if (closestTarget !== player && Math.random() < 0.01) {
                    console.log('Enemy attacking another enemy!');
                }
                this.attackTarget(closestTarget, dt);
            } else {
                this.state = 'chase';
                this.chaseTarget(closestTarget, dt);
            }
        } else {
            this.state = 'idle';
            this.wander(dt);
        }

        // Damage flash
        if (this.damageFlash > 0) {
            this.damageFlash -= dt;
        }

        // Render
        this.render();
    }

    attackTarget(target, dt) {
        this.setVelocity(0, 0);
        this.isAttacking = true;

        // Danno continuo (identico vanilla)
        target.takeDamage(this.attackDamage * dt);

        // TODO: Fase 6 - SFX attack
    }

    chaseTarget(target, dt) {
        this.isAttacking = false;

        // Pathfinding diretto al target (player o nemico)
        const angle = Phaser.Math.Angle.Between(this.x, this.y, target.x, target.y);
        const velocity = new Phaser.Math.Vector2(
            Math.cos(angle) * this.speed,
            Math.sin(angle) * this.speed
        );
        this.setVelocity(velocity.x, velocity.y);

        // TODO: Fase 5 - play walk animation
    }

    wander(dt) {
        this.isAttacking = false;

        // Random walk più esplorativo (cambia direzione più spesso)
        if (Math.random() < 0.05) {
            this.wanderDirection = Math.random() * Math.PI * 2;
        }

        // Velocità maggiore per movimento libero
        const velocity = new Phaser.Math.Vector2(
            Math.cos(this.wanderDirection) * this.speed * 0.6,
            Math.sin(this.wanderDirection) * this.speed * 0.6
        );
        this.setVelocity(velocity.x, velocity.y);

        // TODO: Fase 5 - play idle animation
    }

    render() {
        this.graphics.clear();

        // Damage flash tint
        if (this.damageFlash > 0) {
            this.setTint(0xFF0000);
        } else {
            this.clearTint();
        }

        // Attack glow (alone arancione quando attacca)
        if (this.isAttacking) {
            this.graphics.fillStyle(0xFFA500, 0.4);
            this.graphics.fillCircle(this.x, this.y, 50);

            // Pulse effect
            const pulse = Math.sin(this.animationTime * 10) * 0.2 + 0.3;
            this.graphics.fillStyle(0xFF0000, pulse);
            this.graphics.fillCircle(this.x, this.y, 40);
        }

        // Animazione bobbing (meno pronunciata del player)
        const bobAmount = Math.sin(this.animationTime * 3) * 0.02;
        this.setScale(0.5 + bobAmount);

        // Health bar
        this.renderHealthBar();
    }

    renderHealthBar() {
        const barWidth = 40;
        const barHeight = 4;
        const barX = this.x - barWidth / 2;
        const barY = this.y - ENEMY.SIZE / 2 - 8;

        // Background
        this.graphics.fillStyle(0x333333, 1);
        this.graphics.fillRect(barX, barY, barWidth, barHeight);

        // HP fill
        const hpPercent = this.currentHP / this.maxHP;
        let color;
        if (hpPercent > 0.5) color = 0x4CAF50;
        else if (hpPercent > 0.25) color = 0xFFA500;
        else color = 0xF44336;

        this.graphics.fillStyle(color, 1);
        this.graphics.fillRect(barX, barY, barWidth * hpPercent, barHeight);

        // Border
        this.graphics.lineStyle(1, 0x000000, 1);
        this.graphics.strokeRect(barX, barY, barWidth, barHeight);
    }

    takeDamage(amount) {
        this.currentHP = Math.max(0, this.currentHP - amount);
        this.damageFlash = 0.1;

        // Hit particles + SFX (throttled per non spammare)
        if (!this.lastHitParticle || Date.now() - this.lastHitParticle > 200) {
            if (this.scene.particleManager) {
                this.scene.particleManager.emitHit(this.x, this.y);
            }

            // SFX hit
            if (this.scene.audioManager) {
                this.scene.audioManager.playHit();
            }

            this.lastHitParticle = Date.now();
        }

        if (this.currentHP === 0) {
            this.die();
        }

        return this.currentHP === 0;
    }

    die() {
        console.log('Enemy killed!');

        // Death particles
        if (this.scene.particleManager) {
            this.scene.particleManager.emitDeath(this.x, this.y);
        }

        // SFX death
        if (this.scene.audioManager) {
            this.scene.audioManager.playDeath();
        }

        // Disabilita e rimuovi
        this.setActive(false);
        this.setVisible(false);
        this.body.enable = false;

        if (this.graphics) {
            this.graphics.destroy();
        }

        // Rimuovi dalla scene dopo un breve delay
        this.scene.time.delayedCall(100, () => {
            this.destroy();
        });
    }

    destroy() {
        if (this.graphics) {
            this.graphics.destroy();
        }
        super.destroy();
    }
}
