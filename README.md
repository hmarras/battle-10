# Battle 10 Brawler - Phaser Edition

Versione riprogettata del gioco Battle 10 Brawler utilizzando Phaser 3 per grafica e effetti avanzati.

## Tech Stack

- **Phaser 3.80+** - Game framework
- **Vanilla ES6 modules** - No build tools (per ora)
- **Arcade Physics** - Sistema fisica 2D
- **HTML5 Canvas** - Rendering

## Stato Sviluppo

### ✅ Fase 1: Setup Base (COMPLETATA)
- [x] Struttura progetto
- [x] Phaser CDN integration
- [x] Scene skeleton (Boot, Menu, Game, GameOver)
- [x] Costanti gameplay centralizzate
- [x] Menu funzionante

### 🚧 Prossimi Step
- [ ] Fase 2: Core Gameplay (Player, input, camera, collisioni)
- [ ] Fase 3: Combat System
- [ ] Fase 4: Enemy AI
- [ ] Fase 5: Assets Integration
- [ ] Fase 6: Visual Polish
- [ ] Fase 7: Audio
- [ ] Fase 8: Testing

## Come Eseguire

### Opzione 1: Python HTTP Server
```bash
cd battle-10-phaser
python3 -m http.server 8000
```

Poi apri `http://localhost:8000`

### Opzione 2: Node.js HTTP Server
```bash
npx http-server -p 8000
```

### Opzione 3: VS Code Live Server
1. Installa estensione "Live Server"
2. Apri progetto in VS Code
3. Click destro su `index.html` → "Open with Live Server"

## Controlli (da implementare)

- **Movimento**: WASD o Frecce direzionali
- **Attacco Base**: Spazio o J
- **Super**: K o Shift

## Gameplay Identity (preservato da vanilla)

- Player: 5000 HP, velocità 200 px/s
- BasicAttack: Cono 60px, 500 danno, cooldown 0.7s
- SuperAttack: Cerchio 100px, 750 danno, cooldown 5s
- Enemy: 1000 HP, velocità 80 px/s, AI state machine
- Danno continuo (non istantaneo)

## Struttura Progetto

```
battle-10-phaser/
├── index.html
├── assets/              # Assets grafici e audio (da popolare)
├── src/
│   ├── main.js         # Phaser config
│   ├── scenes/         # Scene del gioco
│   ├── entities/       # Player, Enemy, Obstacle (da implementare)
│   ├── attacks/        # BasicAttack, SuperAttack (da implementare)
│   ├── systems/        # CollisionManager, ParticleManager (da implementare)
│   ├── ui/             # HUD (da implementare)
│   └── utils/          # Constants
└── README.md
```

## Credits

- **Original Vanilla Version**: Dario Marras
- **Phaser Migration**: In corso
- **Framework**: Phaser 3 (https://phaser.io)

## Licenza

MIT
