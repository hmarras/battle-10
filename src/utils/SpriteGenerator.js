// SpriteGenerator.js - Genera sprite procedurali migliorati

export default class SpriteGenerator {
    /**
     * Genera texture per il player (brawler con cappello di paglia)
     */
    static createPlayerTexture(scene) {
        const size = 64;
        const graphics = scene.add.graphics();

        // Render to texture
        graphics.fillStyle(0xFFD700, 1); // Corpo dorato
        graphics.fillCircle(size / 2, size / 2, 16);

        // Testa (skin tone)
        graphics.fillStyle(0xFFDBAC, 1);
        graphics.fillCircle(size / 2, size / 2 - 8, 12);

        // Cappello di paglia (marrone chiaro)
        graphics.fillStyle(0xD2B48C, 1);
        graphics.fillCircle(size / 2, size / 2 - 16, 14);

        // Bordo cappello
        graphics.fillStyle(0xC19A6B, 1);
        graphics.fillEllipse(size / 2, size / 2 - 10, 20, 6);

        // Occhi
        graphics.fillStyle(0x000000, 1);
        graphics.fillCircle(size / 2 - 4, size / 2 - 10, 2);
        graphics.fillCircle(size / 2 + 4, size / 2 - 10, 2);

        // Bocca (sorriso)
        graphics.lineStyle(2, 0x000000, 1);
        graphics.beginPath();
        graphics.arc(size / 2, size / 2 - 6, 4, 0, Math.PI);
        graphics.strokePath();

        // Outline corpo
        graphics.lineStyle(3, 0x000000, 1);
        graphics.strokeCircle(size / 2, size / 2, 16);

        // Genera texture
        graphics.generateTexture('player_sprite', size, size);
        graphics.destroy();
    }

    /**
     * Genera texture per enemy (mostro rosso)
     */
    static createEnemyTexture(scene) {
        const size = 64;
        const graphics = scene.add.graphics();

        // Corpo rosso scuro
        graphics.fillStyle(0x8B0000, 1);
        graphics.fillCircle(size / 2, size / 2, 14);

        // Testa (rosso più chiaro)
        graphics.fillStyle(0xDC143C, 1);
        graphics.fillCircle(size / 2, size / 2 - 6, 10);

        // Corna (nere)
        graphics.fillStyle(0x000000, 1);
        graphics.fillTriangle(
            size / 2 - 8, size / 2 - 14,
            size / 2 - 6, size / 2 - 22,
            size / 2 - 4, size / 2 - 14
        );
        graphics.fillTriangle(
            size / 2 + 4, size / 2 - 14,
            size / 2 + 6, size / 2 - 22,
            size / 2 + 8, size / 2 - 14
        );

        // Occhi (rosso brillante)
        graphics.fillStyle(0xFF0000, 1);
        graphics.fillCircle(size / 2 - 4, size / 2 - 8, 3);
        graphics.fillCircle(size / 2 + 4, size / 2 - 8, 3);

        // Pupille
        graphics.fillStyle(0x000000, 1);
        graphics.fillCircle(size / 2 - 4, size / 2 - 8, 1.5);
        graphics.fillCircle(size / 2 + 4, size / 2 - 8, 1.5);

        // Bocca arrabbiata
        graphics.lineStyle(2, 0x000000, 1);
        graphics.beginPath();
        graphics.moveTo(size / 2 - 5, size / 2 - 2);
        graphics.lineTo(size / 2, size / 2 - 4);
        graphics.lineTo(size / 2 + 5, size / 2 - 2);
        graphics.strokePath();

        // Outline
        graphics.lineStyle(3, 0x000000, 1);
        graphics.strokeCircle(size / 2, size / 2, 14);

        graphics.generateTexture('enemy_sprite', size, size);
        graphics.destroy();
    }

    /**
     * Genera particle texture (cerchietti colorati)
     */
    static createParticleTextures(scene) {
        // Particle rossa (hit/death)
        const redGraphics = scene.add.graphics();
        redGraphics.fillStyle(0xFF0000, 1);
        redGraphics.fillCircle(16, 16, 8);
        redGraphics.generateTexture('particle-red', 32, 32);
        redGraphics.destroy();

        // Particle arancione (slash)
        const orangeGraphics = scene.add.graphics();
        orangeGraphics.fillStyle(0xFF4500, 1);
        orangeGraphics.fillCircle(16, 16, 8);
        orangeGraphics.generateTexture('particle-orange', 32, 32);
        orangeGraphics.destroy();

        // Particle viola (super)
        const purpleGraphics = scene.add.graphics();
        purpleGraphics.fillStyle(0x9370DB, 1);
        purpleGraphics.fillCircle(16, 16, 8);
        purpleGraphics.generateTexture('particle-purple', 32, 32);
        purpleGraphics.destroy();

        // Particle bianca (generica)
        const whiteGraphics = scene.add.graphics();
        whiteGraphics.fillStyle(0xFFFFFF, 1);
        whiteGraphics.fillCircle(16, 16, 8);
        whiteGraphics.generateTexture('particle-white', 32, 32);
        whiteGraphics.destroy();
    }

    /**
     * Genera tutte le texture procedurali
     */
    static generateAll(scene) {
        this.createPlayerTexture(scene);
        this.createEnemyTexture(scene);
        this.createParticleTextures(scene);

        console.log('Generated procedural sprite textures');
    }
}
