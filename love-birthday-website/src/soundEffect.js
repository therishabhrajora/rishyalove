// src/soundEffects.js
class SoundManager {
    constructor() {
        this.ctx = null;
        this.muted = false;
    }

    init() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioCtx();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    toggleMute() {
        this.muted = !this.muted;
        return this.muted;
    }

    // Soft magical sparkle chime (for buttons, stars, reasons, quotes)
    playChime(pitch = 660) {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(pitch, now);
        osc.frequency.exponentialRampToValueAtTime(pitch * 1.5, now + 0.25);

        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.36);
    }

    // Gentle paper slide / envelope open sound
    playPaperRustle() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        const bufferSize = this.ctx.sampleRate * 0.28;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1400, now);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        noise.start(now);
    }

    // Warm double heartbeat thump (for "Send a hug" or unlocking password)
    playHeartbeat() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;

        [0, 0.22].forEach((offset, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(idx === 0 ? 95 : 80, now + offset);
            osc.frequency.exponentialRampToValueAtTime(40, now + offset + 0.18);

            gain.gain.setValueAtTime(idx === 0 ? 0.22 : 0.16, now + offset);
            gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.2);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + offset);
            osc.stop(now + offset + 0.21);
        });
    }

    // Soft wind whoosh (for blowing out birthday candles)
    playBlow() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        const bufferSize = this.ctx.sampleRate * 0.55;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(480, now);
        filter.frequency.exponentialRampToValueAtTime(160, now + 0.55);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        noise.start(now);
    }

    // Cascading celebration arpeggio (for Petal Boom & Finale fireworks)
    playCelebration() {
        if (this.muted) return;
        const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
        notes.forEach((freq, i) => {
            setTimeout(() => this.playChime(freq), i * 95);
        });
    }


    playBirthDay() {
        if (this.muted) return;
        const audio = new Audio('/audio/engyclick-sound-effects-of-fireworks-diwali-celebration-421220.mp3');
        audio.volume = 0.5;
        audio.play().catch(() => { });
    }
    playCelebrationsong() {
        if (this.muted) return;
        const audio = new Audio('/audio/happyBirthday.mp3');
        audio.volume = 0.6;
        audio.play().catch(() => { });
    }
    playBirthdayTune() {
        if (this.muted) return;
        const audio = new Audio('/audio/leberch-happy-birthday-581704.mp3');
        audio.volume = 0.6;
        audio.play().catch(() => { });
    }
    playEnavlope() {
        if (this.muted) return;
        const audio = new Audio('/audio/enavalope.mp3');
        audio.volume = 0.6;
        audio.play().catch(() => { });
    }
    playthemesong() {
        if (this.muted) return;
        const audio = new Audio('/music/Ed Sheeran - Perfect (Lyrics)(MP3_160K).mp3');
        audio.volume = 0.1;
        audio.play().catch(() => { });
    }



}

export const sounds = new SoundManager();
