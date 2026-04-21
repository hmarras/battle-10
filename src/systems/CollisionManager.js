// CollisionManager.js - Collision detection custom
// Logica IDENTICA a vanilla engine/CollisionSystem.js

export default class CollisionManager {
    /**
     * Verifica se un'entità è dentro un cono
     * @param {Object} entity - Entità da testare (deve avere x, y)
     * @param {Object} origin - Origine cono {x, y}
     * @param {number} direction - Direzione cono in radianti
     * @param {number} range - Distanza massima cono
     * @param {number} angle - Angolo totale cono in radianti
     */
    static entityInCone(entity, origin, direction, range, angle) {
        // Calcola distanza
        const dx = entity.x - origin.x;
        const dy = entity.y - origin.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Check range
        if (distance > range) {
            return false;
        }

        // Calcola angolo verso target
        const targetAngle = Math.atan2(dy, dx);

        // Calcola differenza angolare
        let angleDiff = Math.abs(targetAngle - direction);

        // Normalizza angolo (gestisce wrap 2π)
        if (angleDiff > Math.PI) {
            angleDiff = 2 * Math.PI - angleDiff;
        }

        // Verifica se dentro semi-angolo cono
        return angleDiff <= angle / 2;
    }

    /**
     * Verifica se un punto è dentro un cerchio
     * @param {number} px - Punto X
     * @param {number} py - Punto Y
     * @param {number} cx - Centro cerchio X
     * @param {number} cy - Centro cerchio Y
     * @param {number} radius - Raggio cerchio
     */
    static pointInCircle(px, py, cx, cy, radius) {
        const dx = px - cx;
        const dy = py - cy;
        return (dx * dx + dy * dy) <= (radius * radius);
    }

    /**
     * Verifica se un'entità è dentro un cerchio
     */
    static entityInCircle(entity, center, radius) {
        return CollisionManager.pointInCircle(entity.x, entity.y, center.x, center.y, radius);
    }
}
