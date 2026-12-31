// Generative Web Audio Engine: deterministic Hangul/Latin -> melody, chord, bass
// Inspired by the gallery's procedural sound architecture (zero external audio files required)

const PENTATONIC = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0];
const CHORDS = [
  [261.63, 329.63, 392.0], // C
  [220.0, 261.63, 329.63], // Am
  [174.61, 220.0, 261.63], // F
  [196.0, 246.94, 293.66], // G
  [293.66, 349.23, 440.0], // Dm
  [246.94, 293.66, 369.99], // Bm-ish
  [164.81, 196.0, 246.94], // Em
];
const BASS = [130.81, 110.0, 87.31, 98.0, 146.83, 123.47, 82.41];

const NOTE_NAMES = ['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5', 'E5', 'G5', 'A5'];

export function textToSequence(text) {
  const clean = (text || '더 주세요').trim();
  const events = [];
  for (const ch of clean) {
    if (ch === ' ') {
      events.push({ char: '␣', rest: true, label: '쉼표' });
      continue;
    }
    const code = ch.charCodeAt(0);
    if (code >= 0xac00 && code <= 0xd7a3) {
      const s = code - 0xac00;
      const cho = Math.floor(s / 588);
      const jung = Math.floor((s % 588) / 28);
      const jong = s % 28;
      const noteIdx = cho % PENTATONIC.length;
      const chordIdx = jung % CHORDS.length;
      const bassIdx = jong > 0 ? jong % BASS.length : -1;
      events.push({
        char: ch,
        rest: false,
        freq: PENTATONIC[noteIdx],
        chord: CHORDS[chordIdx],
        bass: bassIdx >= 0 ? BASS[bassIdx] : null,
        label: NOTE_NAMES[noteIdx],
      });
    } else {
      const noteIdx = code % PENTATONIC.length;
      const chordIdx = (code * 3) % CHORDS.length;
      const bassIdx = code % 2 === 0 ? code % BASS.length : -1;
      events.push({
        char: ch,
        rest: false,
        freq: PENTATONIC[noteIdx],
        chord: CHORDS[chordIdx],
        bass: bassIdx >= 0 ? BASS[bassIdx] : null,
        label: NOTE_NAMES[noteIdx],
      });
    }
  }
  return events;
}

export class GallerySoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.enabled = false;
    this.ambientTimer = null;
    this.currentRoom = 'lobby';
    this.stepIdx = 0;
    this.roomThemes = {
      lobby: '올리버 트위스트',
      hall: '활자의 부피',
      chairs: '더 주세요',
      stacks: '거리의 시편',
      crowd: '런던의 얼굴들',
      works: '남겨진 물건',
      tunnel: '안개 낀 골목',
      ocean: '템스강의 밤',
      songs: '가까이 가면 한 장면',
      lamps: '켜 둔 등불',
      journal: '세 편의 길이',
      next: '더 주세요',
    };
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.18;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.ensureContext();
      this.startAmbient();
    } else {
      this.stopAmbient();
    }
    return this.enabled;
  }

  setRoom(roomId) {
    if (this.currentRoom !== roomId) {
      this.currentRoom = roomId;
      this.stepIdx = 0;
    }
  }

  setNextRoomWord(word) {
    if (word && word.trim()) {
      this.roomThemes.next = word.trim();
    }
  }

  startAmbient() {
    this.stopAmbient();
    const tick = () => {
      if (!this.enabled) return;
      const phrase = this.roomThemes[this.currentRoom] || '올리버 트위스트';
      const seq = textToSequence(phrase);
      if (seq.length > 0) {
        const ev = seq[this.stepIdx % seq.length];
        if (!ev.rest) {
          const isUnresolved = this.currentRoom === 'next';
          this.playTone(ev.freq, 0.9, 'sine', 0.16);
          if (this.stepIdx % 2 === 0 && ev.chord) {
            ev.chord.forEach((f) => this.playTone(f * 0.5, 1.8, 'triangle', 0.05));
          }
          if (ev.bass) {
            this.playTone(ev.bass, 1.4, 'sine', 0.08);
          }
          if (isUnresolved && this.stepIdx % seq.length === seq.length - 1) {
            // Subtle suspended 9th feel in the future room
            this.playTone(293.66, 2.1, 'sine', 0.07);
          }
        }
        this.stepIdx++;
      }
      this.ambientTimer = setTimeout(tick, 720);
    };
    tick();
  }

  stopAmbient() {
    if (this.ambientTimer) {
      clearTimeout(this.ambientTimer);
      this.ambientTimer = null;
    }
  }

  playTone(freq, duration = 0.8, type = 'sine', volume = 0.15, delay = 0) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  playWord(text) {
    this.ensureContext();
    const seq = textToSequence(text);
    seq.forEach((ev, idx) => {
      if (ev.rest) return;
      const t = idx * 0.34;
      this.playTone(ev.freq, 0.75, 'sine', 0.22, t);
      if (ev.chord) {
        ev.chord.forEach((f) => this.playTone(f * 0.5, 1.1, 'triangle', 0.06, t));
      }
      if (ev.bass) {
        this.playTone(ev.bass, 0.9, 'sine', 0.1, t);
      }
    });
    return seq;
  }

  playClick() {
    if (!this.enabled) return;
    this.ensureContext();
    this.playTone(523.25, 0.12, 'sine', 0.08);
  }
}
