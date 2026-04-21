// SuperAttack.js - Super attacco AOE circolare
import { PLAYER } from '../utils/Constants.js';
import CollisionManager from '../systems/CollisionManager.js';

export default class SuperAttack {
    constructor(scene, source) {
        this.scene = scene;
        this.source = source;

        // Stats (IDENTICI a vanilla)
        this.radius = PLAYER.SUPER_ATTACK.RADIUS;
        this.damage = PLAYER.SUPER_ATTACK.DAMAGE; // Danno per secondo
        this.duration = PLAYER.SUPER_ATTACK.DURATION;

        // State
        this.elapsed = 0;
        this.active = true;

        // Graphics per visualizzazione
        this.graphics = scene.add.graphics();
        this.graphics.setDepth(15);
    }

    update(dt, enemies) {
        this.elapsed += dt;

        // Danno continuo (IDENTICO vanilla)
        if (enemies && enemies.getChildren) {
            enemies.getChildren().forEach(enemy => {
                if (this.isTargetInRange(enemy)) {
                    // Danno applicato ogni frame: damage * deltaTime
                    enemy.takeDamage(this.damage * dt);

                    // Sparkle effect continuo
                    if (!this.lastSparkle || this.elapsed - this.lastSparkle > 0.08) {
                        if (this.scene.particleManager) {
                            this.scene.particleManager.emitSparkle(enemy.x, enemy.y);
                        }
                        this.lastSparkle = this.elapsed;
                    }
                }
            });
        }

        // Render circle
        this.render();

        // Termina se durata scaduta
        if (this.elapsed >= this.duration) {
            this.destroy();
            return true;
        }

        return false;
    }

    isTargetInRange(target) {
        return CollisionManager.entityInCircle(
            target,
            { x: this.source.x, y: this.source.y },
            this.radius
        );
    }

    render() {
        this.graphics.clear();

        // Cerchio viola semi-trasparente
        this.graphics.fillStyle(0x9370DB, 0.4);
        this.graphics.fillCircle(this.source.x, this.source.y, this.radius);

        // Anello in espansione (effetto visivo)
        const progress = this.elapsed / this.duration;
        const expandRadius = this.radius * (0.8 + progress * 0.3);
        const fadeAlpha = 0.8 * (1 - progress);

        this.graphics.lineStyle(5, 0x9370DB, fadeAlpha);
        this.graphics.strokeCircle(this.source.x, this.source.y, expandRadius);

        // Outline principale
        this.graphics.lineStyle(3, 0x8A2BE2, 0.7);
        this.graphics.strokeCircle(this.source.x, this.source.y, this.radius);

        // Pulsazione centrale
        const pulseAlpha = 0.3 + Math.sin(this.elapsed * 30) * 0.2;
        this.graphics.fillStyle(0xFFFFFF, pulseAlpha);
        this.graphics.fillCircle(this.source.x, this.source.y, this.radius * 0.3);
    }

    destroy() {
        if (this.graphics) {
            this.graphics.destroy();
        }
        this.active = false;
    }
}
