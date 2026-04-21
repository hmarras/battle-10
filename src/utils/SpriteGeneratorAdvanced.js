// SpriteGeneratorAdvanced.js - Sprite procedurali di alta qualità

export default class SpriteGeneratorAdvanced {
    /**
     * Genera texture player avanzata con ombre, dettagli, glow
     */
    static createPlayerTexture(scene) {
        const size = 80;
        const graphics = scene.add.graphics();

        // Shadow (sotto)
        graphics.fillStyle(0x000000, 0.3);
        graphics.fillEllipse(size / 2, size * 0.75, 28, 12);

        // Corpo (con gradiente simulato usando multiple ellissi)
        const bodyLayers = [
            { y: 0, color: 0xFFD700, alpha: 1, size: 20 },
            { y: -2, color: 0xFFE55C, alpha: 0.8, size: 18 },
            { y: -4, color: 0xFFF0A0, alpha: 0.6, size: 14 }
        ];

        bodyLayers.forEach(layer => {
            graphics.fillStyle(layer.color, layer.alpha);
            graphics.fillCircle(size / 2, size / 2 + layer.y, layer.size);
        });

        // Testa (skin tone con highlight)
        graphics.fillStyle(0xFFDBAC, 1);
        graphics.fillCircle(size / 2, size / 2 - 10, 14);

        // Highlight testa (luce)
        graphics.fillStyle(0xFFEDD9, 0.7);
        graphics.fillCircle(size / 2 - 3, size / 2 - 13, 6);

        // Cappello di paglia (dettagliato)
        // Base cappello
        graphics.fillStyle(0xD2B48C, 1);
        graphics.fillCircle(size / 2, size / 2 - 20, 16);

        // Ombra cappello
        graphics.fillStyle(0xA0826D, 0.5);
        graphics.fillCircle(size / 2 + 2, size / 2 - 18, 14);

        // Tesa cappello (più realistica)
        graphics.fillStyle(0xC19A6B, 1);
        graphics.fillEllipse(size / 2, size / 2 - 12, 24, 8);

        // Texture cappello (linee)
        graphics.lineStyle(1, 0xB8956A, 0.4);
        for (let i = 0; i < 5; i++) {
            graphics.lineBetween(
                size / 2 - 12 + i * 6,
                size / 2 - 22,
                size / 2 - 12 + i * 6,
                size / 2 - 14
            );
        }

        // Nastro cappello
        graphics.fillStyle(0xFF4444, 1);
        graphics.fillRect(size / 2 - 12, size / 2 - 16, 24, 3);

        // Occhi (più espressivi)
        graphics.fillStyle(0x000000, 1);
        graphics.fillCircle(size / 2 - 5, size / 2 - 12, 2.5);
        graphics.fillCircle(size / 2 + 5, size / 2 - 12, 2.5);

        // Pupille (bianchi per vitalità)
        graphics.fillStyle(0xFFFFFF, 1);
        graphics.fillCircle(size / 2 - 5.5, size / 2 - 12.5, 1);
        graphics.fillCircle(size / 2 + 4.5, size / 2 - 12.5, 1);

        // Bocca sorridente (più definita)
        graphics.lineStyle(2, 0x000000, 1);
        graphics.beginPath();
        graphics.arc(size / 2, size / 2 - 7, 5, 0, Math.PI);
        graphics.strokePath();

        // Lingua (dettaglio)
        graphics.fillStyle(0xFF6B6B, 1);
        graphics.fillEllipse(size / 2, size / 2 - 5, 3, 2);

        // Outline corpo (più definito)
        graphics.lineStyle(3, 0x000000, 1);
        graphics.strokeCircle(size / 2, size / 2, 20);

        // Glow esterno (aura dorata)
        graphics.lineStyle(4, 0xFFD700, 0.2);
        graphics.strokeCircle(size / 2, size / 2, 24);
        graphics.lineStyle(6, 0xFFD700, 0.1);
        graphics.strokeCircle(size / 2, size / 2, 28);

        graphics.generateTexture('player_advanced', size, size);
        graphics.destroy();
    }

    /**
     * Genera texture enemy avanzata (mostro dettagliato)
     */
    static createEnemyTexture(scene) {
        const size = 80;
        const graphics = scene.add.graphics();

        // Shadow
        graphics.fillStyle(0x000000, 0.4);
        graphics.fillEllipse(size / 2, size * 0.75, 26, 10);

        // Corpo rosso scuro (con gradiente)
        const bodyLayers = [
            { y: 0, color: 0x8B0000, alpha: 1, size: 18 },
            { y: -2, color: 0xA00000, alpha: 0.8, size: 16 },
            { y: -4, color: 0xB00000, alpha: 0.6, size: 12 }
        ];

        bodyLayers.forEach(layer => {
            graphics.fillStyle(layer.color, layer.alpha);
            graphics.fillCircle(size / 2, size / 2 + layer.y, layer.size);
        });

        // Testa (rosso più chiaro)
        graphics.fillStyle(0xDC143C, 1);
        graphics.fillCircle(size / 2, size / 2 - 8, 12);

        // Ombre testa
        graphics.fillStyle(0xA00000, 0.4);
        graphics.fillCircle(size / 2 + 3, size / 2 - 6, 10);

        // Corna (più dettagliate)
        const drawHorn = (x, direction) => {
            // Base corno
            graphics.fillStyle(0x1A1A1A, 1);
            graphics.beginPath();
            graphics.moveTo(x, size / 2 - 16);
            graphics.lineTo(x - 3 * direction, size / 2 - 26);
            graphics.lineTo(x + 3 * direction, size / 2 - 16);
            graphics.closePath();
            graphics.fillPath();

            // Highlight corno
            graphics.fillStyle(0x333333, 1);
            graphics.beginPath();
            graphics.moveTo(x - 1 * direction, size / 2 - 16);
            graphics.lineTo(x - 2 * direction, size / 2 - 24);
            graphics.lineTo(x, size / 2 - 16);
            graphics.closePath();
            graphics.fillPath();

            // Punta corno (affilata)
            graphics.fillStyle(0x000000, 1);
            graphics.fillCircle(x - 3 * direction, size / 2 - 26, 1.5);
        };

        drawHorn(size / 2 - 8, -1);
        drawHorn(size / 2 + 8, 1);

        // Occhi malvagi (glow rosso)
        graphics.fillStyle(0xFF0000, 0.6);
        graphics.fillCircle(size / 2 - 5, size / 2 - 10, 5);
        graphics.fillCircle(size / 2 + 5, size / 2 - 10, 5);

        graphics.fillStyle(0xFF3333, 1);
        graphics.fillCircle(size / 2 - 5, size / 2 - 10, 3.5);
        graphics.fillCircle(size / 2 + 5, size / 2 - 10, 3.5);

        // Pupille nere (malvagie)
        graphics.fillStyle(0x000000, 1);
        graphics.fillCircle(size / 2 - 5, size / 2 - 10, 1.5);
        graphics.fillCircle(size / 2 + 5, size / 2 - 10, 1.5);

        // Sopracciglia arrabbiate
        graphics.lineStyle(2, 0x000000, 1);
        graphics.lineBetween(size / 2 - 8, size / 2 - 14, size / 2 - 3, size / 2 - 12);
        graphics.lineBetween(size / 2 + 3, size / 2 - 12, size / 2 + 8, size / 2 - 14);

        // Bocca arrabbiata (denti)
        graphics.lineStyle(2, 0x000000, 1);
        graphics.beginPath();
        graphics.moveTo(size / 2 - 6, size / 2 - 3);
        graphics.lineTo(size / 2 - 2, size / 2 - 5);
        graphics.lineTo(size / 2 + 2, size / 2 - 5);
        graphics.lineTo(size / 2 + 6, size / 2 - 3);
        graphics.strokePath();

        // Denti
        graphics.fillStyle(0xFFFFFF, 1);
        for (let i = 0; i < 4; i++) {
            graphics.fillTriangle(
                size / 2 - 5 + i * 3,
                size / 2 - 4,
                size / 2 - 3.5 + i * 3,
                size / 2 - 1,
                size / 2 - 2 + i * 3,
                size / 2 - 4
            );
        }

        // Outline corpo
        graphics.lineStyle(3, 0x000000, 1);
        graphics.strokeCircle(size / 2, size / 2, 18);

        // Aura rossa malvagia
        graphics.lineStyle(4, 0xFF0000, 0.3);
        graphics.strokeCircle(size / 2, size / 2, 22);
        graphics.lineStyle(6, 0x8B0000, 0.2);
        graphics.strokeCircle(size / 2, size / 2, 26);

        graphics.generateTexture('enemy_advanced', size, size);
        graphics.destroy();
    }

    /**
     * Genera particle texture con glow
     */
    static createParticleTextures(scene) {
        const createGlowParticle = (color, name) => {
            const graphics = scene.add.graphics();

            // Glow esterno
            graphics.fillStyle(color, 0.1);
            graphics.fillCircle(16, 16, 14);
            graphics.fillStyle(color, 0.3);
            graphics.fillCircle(16, 16, 10);
            graphics.fillStyle(color, 0.6);
            graphics.fillCircle(16, 16, 6);

            // Core
            graphics.fillStyle(0xFFFFFF, 0.9);
            graphics.fillCircle(16, 16, 3);

            graphics.generateTexture(name, 32, 32);
            graphics.destroy();
        };

        createGlowParticle(0xFF0000, 'particle-red');
        createGlowParticle(0xFF4500, 'particle-orange');
        createGlowParticle(0x9370DB, 'particle-purple');
        createGlowParticle(0xFFFFFF, 'particle-white');
        createGlowParticle(0xFFD700, 'particle-gold');
    }

    /**
     * Genera tutte le texture avanzate
     */
    static generateAll(scene) {
        this.createPlayerTexture(scene);
        this.createEnemyTexture(scene);
        this.createParticleTextures(scene);

        console.log('✓ Advanced procedural textures generated');
    }
}
