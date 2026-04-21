// Obstacle.js - Ostacoli statici (muri, rocce, alberi)

export default class Obstacle {
    /**
     * Factory per creare obstacles in Phaser StaticGroup
     */
    static createWall(scene, x, y, width, height) {
        const wall = scene.add.rectangle(x, y, width, height, 0x808080);
        scene.physics.add.existing(wall, true); // true = static body

        // Outline
        wall.setStrokeStyle(2, 0x000000);

        return wall;
    }

    static createRock(scene, x, y, radius = 25) {
        const rock = scene.add.circle(x, y, radius, 0x8B4513);
        scene.physics.add.existing(rock, true);

        // Outline
        rock.setStrokeStyle(2, 0x654321);

        return rock;
    }

    static createTree(scene, x, y) {
        // Tree container (trunk + foliage)
        const container = scene.add.container(x, y);

        // Trunk (marrone)
        const trunk = scene.add.rectangle(0, 10, 15, 30, 0x8B4513);

        // Foliage (verde scuro)
        const foliage = scene.add.circle(0, -10, 25, 0x228B22);
        foliage.setStrokeStyle(2, 0x006400);

        container.add([trunk, foliage]);

        // Physics body
        scene.physics.add.existing(container, true);
        container.body.setSize(30, 50);
        container.body.setOffset(-15, -25);

        return container;
    }

    /**
     * Crea tutti gli ostacoli dell'arena (MAPPA GRANDE 2000x1500)
     */
    static createArenaObstacles(scene) {
        const obstacles = [];

        // === MURI PERIMETRALI (bordi arena) ===
        // Top
        obstacles.push(Obstacle.createWall(scene, 300, 150, 250, 30));
        obstacles.push(Obstacle.createWall(scene, 800, 150, 250, 30));
        obstacles.push(Obstacle.createWall(scene, 1400, 150, 250, 30));
        obstacles.push(Obstacle.createWall(scene, 1700, 150, 250, 30));

        // Bottom
        obstacles.push(Obstacle.createWall(scene, 300, 1350, 250, 30));
        obstacles.push(Obstacle.createWall(scene, 800, 1350, 250, 30));
        obstacles.push(Obstacle.createWall(scene, 1400, 1350, 250, 30));
        obstacles.push(Obstacle.createWall(scene, 1700, 1350, 250, 30));

        // Left
        obstacles.push(Obstacle.createWall(scene, 150, 400, 30, 200));
        obstacles.push(Obstacle.createWall(scene, 150, 800, 30, 200));
        obstacles.push(Obstacle.createWall(scene, 150, 1100, 30, 200));

        // Right
        obstacles.push(Obstacle.createWall(scene, 1850, 400, 30, 200));
        obstacles.push(Obstacle.createWall(scene, 1850, 800, 30, 200));
        obstacles.push(Obstacle.createWall(scene, 1850, 1100, 30, 200));

        // === MURI CENTRALI (creano stanze e corridoi) ===
        // Orizzontali
        obstacles.push(Obstacle.createWall(scene, 500, 500, 300, 30));
        obstacles.push(Obstacle.createWall(scene, 1200, 500, 300, 30));
        obstacles.push(Obstacle.createWall(scene, 500, 1000, 300, 30));
        obstacles.push(Obstacle.createWall(scene, 1200, 1000, 300, 30));

        // Verticali
        obstacles.push(Obstacle.createWall(scene, 700, 300, 30, 250));
        obstacles.push(Obstacle.createWall(scene, 700, 900, 30, 250));
        obstacles.push(Obstacle.createWall(scene, 1300, 300, 30, 250));
        obstacles.push(Obstacle.createWall(scene, 1300, 900, 30, 250));

        // Muri diagonali/strategici
        obstacles.push(Obstacle.createWall(scene, 1000, 750, 200, 30));
        obstacles.push(Obstacle.createWall(scene, 1000, 400, 30, 180));

        // === ROCCE SPARSE (cover points) ===
        const rockPositions = [
            [350, 350], [650, 350], [950, 350], [1350, 350], [1650, 350],
            [350, 750], [650, 750], [950, 750], [1350, 750], [1650, 750],
            [350, 1150], [650, 1150], [950, 1150], [1350, 1150], [1650, 1150],
            [500, 600], [1500, 600], [500, 900], [1500, 900]
        ];
        rockPositions.forEach(([x, y]) => {
            obstacles.push(Obstacle.createRock(scene, x, y));
        });

        // === ALBERI (decorazione e cover) ===
        const treePositions = [
            [250, 250], [450, 250], [850, 250], [1150, 250], [1550, 250], [1750, 250],
            [250, 650], [1750, 650],
            [250, 1250], [450, 1250], [850, 1250], [1150, 1250], [1550, 1250], [1750, 1250],
            [1000, 200], [1000, 1300]
        ];
        treePositions.forEach(([x, y]) => {
            obstacles.push(Obstacle.createTree(scene, x, y));
        });

        console.log(`✓ Created ${obstacles.length} obstacles`);
        return obstacles;
    }
}
