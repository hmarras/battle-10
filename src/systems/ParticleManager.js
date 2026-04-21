// ParticleManager.js - Gestione particle effects

export default class ParticleManager {
    constructor(scene) {
        this.scene = scene;
        this.emitters = {};
        this.createEmitters();
    }

    createEmitters() {
        // Slash particles (BasicAttack)
        this.emitters.slash = this.scene.add.particles(0, 0, 'particle-orange', {
            speed: { min: 100, max: 200 },
            scale: { start: 0.6, end: 0 },
            alpha: { start: 1, end: 0 },
            lifespan: 300,
            frequency: -1, // Manual emit
            quantity: 8
        });
        this.emitters.slash.setDepth(25);

        // Explosion particles (SuperAttack)
        this.emitters.explosion = this.scene.add.particles(0, 0, 'particle-purple', {
            speed: { min: 150, max: 300 },
            angle: { min: 0, max: 360 },
            scale: { start: 1, end: 0 },
            alpha: { start: 1, end: 0 },
            lifespan: 500,
            frequency: -1,
            quantity: 30
        });
        this.emitters.explosion.setDepth(25);

        // Hit sparks (danno ricevuto)
        this.emitters.hit = this.scene.add.particles(0, 0, 'particle-red', {
            speed: { min: 50, max: 150 },
            angle: { min: 0, max: 360 },
            scale: { start: 0.4, end: 0 },
            alpha: { start: 1, end: 0 },
            lifespan: 200,
            frequency: -1,
            quantity: 8
        });
        this.emitters.hit.setDepth(25);

        // Death dissolve
        this.emitters.death = this.scene.add.particles(0, 0, 'particle-red', {
            speed: { min: 20, max: 80 },
            angle: { min: 0, max: 360 },
            scale: { start: 0.5, end: 0 },
            alpha: { start: 0.8, end: 0 },
            lifespan: 800,
            frequency: -1,
            quantity: 25
        });
        this.emitters.death.setDepth(25);

        // Sparkles (bonus effect)
        this.emitters.sparkle = this.scene.add.particles(0, 0, 'particle-white', {
            speed: { min: 30, max: 60 },
            angle: { min: 0, max: 360 },
            scale: { start: 0.3, end: 0 },
            alpha: { start: 0.8, end: 0 },
            lifespan: 400,
            frequency: -1,
            quantity: 5
        });
        this.emitters.sparkle.setDepth(25);
    }

    /**
     * Emit slash particles per BasicAttack
     */
    emitSlash(x, y, angle) {
        // Semplicemente emetti le particelle (esplodono in tutte le direzioni)
        // L'effetto visivo è comunque buono
        this.emitters.slash.explode(8, x, y);
    }

    /**
     * Emit explosion particles per SuperAttack
     */
    emitExplosion(x, y) {
        this.emitters.explosion.explode(30, x, y);

        // Sparkle bonus al centro
        this.emitters.sparkle.explode(10, x, y);
    }

    /**
     * Emit hit particles quando enemy riceve danno
     */
    emitHit(x, y) {
        this.emitters.hit.explode(8, x, y);
    }

    /**
     * Emit death particles quando enemy muore
     */
    emitDeath(x, y) {
        this.emitters.death.explode(25, x, y);

        // Sparkle bonus
        this.emitters.sparkle.explode(8, x, y);
    }

    /**
     * Emit sparkle generico
     */
    emitSparkle(x, y) {
        this.emitters.sparkle.explode(5, x, y);
    }

    /**
     * Cleanup
     */
    destroy() {
        Object.values(this.emitters).forEach(emitter => {
            if (emitter) emitter.destroy();
        });
    }
}
