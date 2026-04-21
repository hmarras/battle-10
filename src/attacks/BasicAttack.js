// BasicAttack.js - Attacco base a cono
import { PLAYER } from '../utils/Constants.js';
import CollisionManager from '../systems/CollisionManager.js';

export default class BasicAttack {
    constructor(scene, source) {
        this.scene = scene;
        this.source = source; // Player o Enemy

        // Stats (IDENTICI a vanilla)
        this.range = PLAYER.BASIC_ATTACK.RANGE;
        this.angle = PLAYER.BASIC_ATTACK.ANGLE;
        this.damage = PLAYER.BASIC_ATTACK.DAMAGE; // Danno per secondo
        this.duration = PLAYER.BASIC_ATTACK.DURATION;

        // State
        this.elapsed = 0;
        this.active = true;

        // Graphics per visualizzazione
        this.graphics = scene.add.graphics();
        this.graphics.setDepth(15); // Sopra entities
    }

    update(dt, enemies) {
        this.elapsed += dt;

        // Danno continuo (IDENTICO vanilla)
        if (enemies && enemies.getChildren) {
            enemies.getChildren().forEach(enemy => {
                if (this.isTargetInRange(enemy)) {
                    // Danno applicato ogni frame: damage * deltaTime
                    enemy.takeDamage(this.damage * dt);

                    // Sparkle effect quando colpisci (ogni 0.1s)
                    if (!this.lastSparkle || this.elapsed - this.lastSparkle > 0.1) {
                        if (this.scene.particleManager) {
                            this.scene.particleManager.emitSparkle(enemy.x, enemy.y);
                        }
                        this.lastSparkle = this.elapsed;
                    }
                }
            });
        }

        // Render cone
        this.render();

        // Termina se durata scaduta
        if (this.elapsed >= this.duration) {
            this.destroy();
            return true; // Segnala completamento
        }

        return false;
    }

    isTargetInRange(target) {
        return CollisionManager.entityInCone(
            target,
            { x: this.source.x, y: this.source.y },
            this.source.direction,
            this.range,
            this.angle
        );
    }

    render() {
        this.graphics.clear();

        // Cono semi-trasparente arancione-rosso
        this.graphics.fillStyle(0xFF4500, 0.3);
        this.graphics.beginPath();
        this.graphics.moveTo(this.source.x, this.source.y);
        this.graphics.arc(
            this.source.x,
            this.source.y,
            this.range,
            this.source.direction - this.angle / 2,
            this.source.direction + this.angle / 2
        );
        this.graphics.closePath();
        this.graphics.fillPath();

        // Pulsazione (effetto visivo)
        const pulseAlpha = 0.2 + Math.sin(this.elapsed * 20) * 0.15;
        this.graphics.lineStyle(3, 0xFF4500, pulseAlpha);
        this.graphics.strokePath();

        // Outline cono
        this.graphics.lineStyle(2, 0xFF0000, 0.6);
        this.graphics.beginPath();
        this.graphics.moveTo(this.source.x, this.source.y);

        // Lato sinistro
        const leftAngle = this.source.direction - this.angle / 2;
        this.graphics.lineTo(
            this.source.x + Math.cos(leftAngle) * this.range,
            this.source.y + Math.sin(leftAngle) * this.range
        );

        // Arco
        this.graphics.arc(
            this.source.x,
            this.source.y,
            this.range,
            leftAngle,
            this.source.direction + this.angle / 2
        );

        // Chiudi al centro
        this.graphics.lineTo(this.source.x, this.source.y);
        this.graphics.strokePath();
    }

    destroy() {
        if (this.graphics) {
            this.graphics.destroy();
        }
        this.active = false;
    }
}
