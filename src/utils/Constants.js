// Constants.js - Costanti gameplay centralizzate
// Valori IDENTICI a vanilla per preservare gameplay validato

export const PLAYER = {
    MAX_HP: 5000,
    SPEED: 200, // px/s
    SIZE: 40,
    BASIC_ATTACK: {
        RANGE: 60,
        ANGLE: Math.PI / 3, // 60 gradi
        DAMAGE: 100, // danno per secondo
        DURATION: 0.5, // secondi
        COOLDOWN: 0.7
    },
    SUPER_ATTACK: {
        RADIUS: 100,
        DAMAGE: 150, // danno per secondo
        DURATION: 0.5,
        COOLDOWN: 5.0
    }
};

export const ENEMY = {
    MAX_HP: 1000,
    SPEED: 80, // px/s
    SIZE: 35,
    AGGRO_RANGE: 500, // Aumentato da 300 per permettere combattimenti tra nemici
    ATTACK_RANGE: 50,
    ATTACK_DAMAGE: 50 // danno per secondo
};

export const ARENA = {
    WIDTH: 2000,  // Raddoppiata quasi (era 1200)
    HEIGHT: 1500  // Raddoppiata quasi (era 900)
};

export const VIEWPORT = {
    WIDTH: 800,
    HEIGHT: 600
};

export const COLORS = {
    PLAYER: 0xFFD700, // Gold
    ENEMY: 0x8B0000, // Dark red
    BASIC_ATTACK: 0xFF4500, // Orange-red
    SUPER_ATTACK: 0x9370DB, // Purple
    BACKGROUND: 0x87CEEB // Sky blue
};
