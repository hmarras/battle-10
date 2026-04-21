// AudioManager.js - Gestione audio con suoni procedurali

export default class AudioManager {
    constructor(scene) {
        this.scene = scene;
        this.enabled = true;
        this.volume = {
            sfx: 0.5,
            music: 0.3
        };

        // Genera suoni procedurali
        this.createProceduralSounds();
    }

    /**
     * Crea suoni procedurali usando WebAudio API di Phaser
     * (Placeholder fino a quando non carichi file audio veri)
     */
    createProceduralSounds() {
        const audioContext = this.scene.sound.context;

        // Questi saranno "beep" semplici ma funzionanti
        // In futuro sostituisci con: this.scene.load.audio('slash', 'assets/audio/sfx/slash.mp3')

        console.log('Audio procedurali create (placeholder)');
    }

    /**
     * Suono attacco base (slash)
     */
    playBasicAttack() {
        if (!this.enabled) return;

        // Suono "swoosh" - frequenza discendente rapida
        this.playTone(300, 150, 0.15, 'sawtooth');
    }

    /**
     * Suono super attacco (esplosione)
     */
    playSuper() {
        if (!this.enabled) return;

        // Suono esplosione - frequenza bassa con noise
        this.playTone(80, 250, 0.3, 'square');

        // Secondo layer
        this.scene.time.delayedCall(50, () => {
            this.playTone(60, 200, 0.25, 'sawtooth');
        });
    }

    /**
     * Suono hit (colpo a segno)
     */
    playHit() {
        if (!this.enabled) return;

        // Hit breve e secco
        this.playTone(200, 50, 0.2, 'square');
    }

    /**
     * Suono death (morte nemico)
     */
    playDeath() {
        if (!this.enabled) return;

        // Suono discendente (morte)
        this.playTone(400, 300, 0.25, 'triangle', 100);
    }

    /**
     * Suono danno player
     */
    playPlayerHurt() {
        if (!this.enabled) return;

        // Suono più lungo e grave
        this.playTone(150, 120, 0.3, 'sawtooth');
    }

    /**
     * Genera un tono procedurale
     * @param {number} frequency - Frequenza in Hz
     * @param {number} duration - Durata in ms
     * @param {number} volume - Volume 0-1
     * @param {string} type - Tipo onda: 'sine', 'square', 'sawtooth', 'triangle'
     * @param {number} endFrequency - Frequenza finale (per slide)
     */
    playTone(frequency, duration, volume = 0.5, type = 'sine', endFrequency = null) {
        try {
            const audioContext = this.scene.sound.context;
            if (!audioContext || audioContext.state === 'suspended') {
                // AudioContext potrebbe essere sospeso, ignora silenziosamente
                return;
            }

            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.type = type;
            oscillator.frequency.value = frequency;

            // Frequency slide se specificato
            if (endFrequency) {
                oscillator.frequency.exponentialRampToValueAtTime(
                    endFrequency,
                    audioContext.currentTime + duration / 1000
                );
            }

            // Volume envelope (attack-decay)
            const vol = volume * this.volume.sfx;
            gainNode.gain.setValueAtTime(0, audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(vol, audioContext.currentTime + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + duration / 1000);
        } catch (e) {
            console.warn('Audio playback error:', e);
        }
    }

    /**
     * BGM loop (musica di sottofondo)
     * Per ora silenzioso, in futuro carica file audio
     */
    playBGM() {
        // TODO: Quando hai file audio veri:
        // this.bgm = this.scene.sound.add('battle-music', { loop: true, volume: this.volume.music });
        // this.bgm.play();

        console.log('BGM placeholder (silenzioso per ora)');
    }

    stopBGM() {
        if (this.bgm) {
            this.bgm.stop();
        }
    }

    /**
     * Toggle audio on/off
     */
    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }

    /**
     * Set volume
     */
    setVolume(sfx = null, music = null) {
        if (sfx !== null) this.volume.sfx = Phaser.Math.Clamp(sfx, 0, 1);
        if (music !== null) this.volume.music = Phaser.Math.Clamp(music, 0, 1);

        if (this.bgm) {
            this.bgm.setVolume(this.volume.music);
        }
    }

    /**
     * Cleanup
     */
    destroy() {
        this.stopBGM();
    }
}
