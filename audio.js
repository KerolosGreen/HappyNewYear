/**
 * 🎶 Lush Web Audio New Year Music Engine
 * Generates warm celesta, music-box, harp & pad arrangements offline
 * with zero broken external MP3 links.
 */
(() => {
  const NOTE_FREQS = {
    R: 0,
    C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, Fs3: 185.00, G3: 196.00, A3: 220.00, Bb3: 233.08, B3: 246.94,
    C4: 261.63, Cs4: 277.18, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.00, Ab4: 415.30, A4: 440.00, Bb4: 466.16, B4: 493.88,
    C5: 523.25, Cs5: 554.37, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, A5: 880.00, Bb5: 932.33, B5: 987.77,
    C6: 1046.50, D6: 1174.66, E6: 1318.51, Fs6: 1479.98, G6: 1567.98,
  };

  // 4 complete looping festive songs (note, duration in beats)
  const TRACKS = [
    {
      title: "Jingle Bells",
      meta: "Festive Classic • Music Box & Sleigh Bells",
      bpm: 124,
      voice: "sparkle",
      sleighBells: true,
      // Classic chorus in G major (64 beats)
      melody: [
        ["B4", 1], ["B4", 1], ["B4", 2],
        ["B4", 1], ["B4", 1], ["B4", 2],
        ["B4", 1], ["D5", 1], ["G4", 1.5], ["A4", 0.5],
        ["B4", 4],
        ["C5", 1], ["C5", 1], ["C5", 1.5], ["C5", 0.5],
        ["C5", 1], ["B4", 1], ["B4", 1], ["B4", 0.5], ["B4", 0.5],
        ["B4", 1], ["A4", 1], ["A4", 1], ["B4", 1],
        ["A4", 2], ["D5", 2],
        ["B4", 1], ["B4", 1], ["B4", 2],
        ["B4", 1], ["B4", 1], ["B4", 2],
        ["B4", 1], ["D5", 1], ["G4", 1.5], ["A4", 0.5],
        ["B4", 4],
        ["C5", 1], ["C5", 1], ["C5", 1.5], ["C5", 0.5],
        ["C5", 1], ["B4", 1], ["B4", 1], ["B4", 0.5], ["B4", 0.5],
        ["D5", 1], ["D5", 1], ["C5", 1], ["A4", 1],
        ["G4", 3], ["R", 1],
      ],
      chords: [
        { beat: 0, notes: ["G3", "B3", "D4"], dur: 4 },
        { beat: 4, notes: ["G3", "B3", "D4"], dur: 4 },
        { beat: 8, notes: ["G3", "B3", "D4"], dur: 4 },
        { beat: 12, notes: ["G3", "B3", "D4"], dur: 4 },
        { beat: 16, notes: ["C3", "E3", "G3"], dur: 4 },
        { beat: 20, notes: ["G3", "B3", "D4"], dur: 4 },
        { beat: 24, notes: ["A3", "Cs4", "E4"], dur: 4 },
        { beat: 28, notes: ["D3", "Fs3", "A3"], dur: 4 },
        { beat: 32, notes: ["G3", "B3", "D4"], dur: 4 },
        { beat: 36, notes: ["G3", "B3", "D4"], dur: 4 },
        { beat: 40, notes: ["G3", "B3", "D4"], dur: 4 },
        { beat: 44, notes: ["G3", "B3", "D4"], dur: 4 },
        { beat: 48, notes: ["C3", "E3", "G3"], dur: 4 },
        { beat: 52, notes: ["G3", "B3", "D4"], dur: 4 },
        { beat: 56, notes: ["D3", "Fs3", "A3", "C4"], dur: 4 },
        { beat: 60, notes: ["G3", "B3", "D4"], dur: 4 },
      ],
    },
    {
      title: "Auld Lang Syne",
      meta: "Classic New Year • Celesta & Pad",
      bpm: 96,
      voice: "celesta",
      // Traditional melody in F major
      melody: [
        ["C4", 1],
        ["F4", 1.5], ["F4", 0.5], ["F4", 1], ["A4", 1],
        ["G4", 1.5], ["F4", 0.5], ["G4", 1], ["A4", 0.5], ["G4", 0.5],
        ["F4", 1.5], ["F4", 0.5], ["A4", 1], ["C5", 1],
        ["D5", 3], ["D5", 1],
        ["C5", 1.5], ["A4", 0.5], ["A4", 1], ["F4", 1],
        ["G4", 1.5], ["F4", 0.5], ["G4", 1], ["A4", 0.5], ["G4", 0.5],
        ["F4", 1.5], ["D4", 0.5], ["D4", 1], ["C4", 1],
        ["F4", 3], ["D5", 1],
        // Chorus
        ["C5", 1.5], ["A4", 0.5], ["A4", 1], ["F4", 1],
        ["G4", 1.5], ["F4", 0.5], ["G4", 1], ["D5", 1],
        ["C5", 1.5], ["A4", 0.5], ["A4", 1], ["C5", 1],
        ["D5", 3], ["F5", 1],
        ["C5", 1.5], ["A4", 0.5], ["A4", 1], ["F4", 1],
        ["G4", 1.5], ["F4", 0.5], ["G4", 1], ["A4", 0.5], ["G4", 0.5],
        ["F4", 1.5], ["D4", 0.5], ["D4", 1], ["C4", 1],
        ["F4", 3], ["R", 1],
      ],
      chords: [
        { beat: 1, notes: ["F3", "A3", "C4"], dur: 4 },
        { beat: 5, notes: ["C3", "G3", "Bb3"], dur: 4 },
        { beat: 9, notes: ["F3", "A3", "C4"], dur: 4 },
        { beat: 13, notes: ["Bb3", "D4", "F4"], dur: 4 },
        { beat: 17, notes: ["F3", "A3", "C4"], dur: 4 },
        { beat: 21, notes: ["C3", "G3", "Bb3"], dur: 4 },
        { beat: 25, notes: ["D3", "F3", "A3"], dur: 4 },
        { beat: 29, notes: ["F3", "A3", "C4"], dur: 4 },
        { beat: 33, notes: ["F3", "A3", "C4"], dur: 4 },
        { beat: 37, notes: ["C3", "G3", "Bb3"], dur: 4 },
        { beat: 41, notes: ["F3", "A3", "C4"], dur: 4 },
        { beat: 45, notes: ["Bb3", "D4", "F4"], dur: 4 },
        { beat: 49, notes: ["F3", "A3", "C4"], dur: 4 },
        { beat: 53, notes: ["C3", "G3", "Bb3"], dur: 4 },
        { beat: 57, notes: ["D3", "F3", "Bb3"], dur: 4 },
        { beat: 61, notes: ["F3", "A3", "C4"], dur: 4 },
      ],
    },
    {
      title: "Midnight Sparkle",
      meta: "Celebration • Chimes & Keys",
      bpm: 112,
      voice: "sparkle",
      // Uplifting original New Year melody in G major
      melody: [
        ["D5", 0.5], ["G5", 0.5], ["A5", 1], ["B5", 1], ["G5", 1],
        ["A5", 0.5], ["G5", 0.5], ["Fs5", 1], ["D5", 2],
        ["E5", 0.5], ["Fs5", 0.5], ["G5", 1], ["E5", 1], ["C5", 1],
        ["D5", 2], ["B4", 1], ["R", 1],
        ["D5", 0.5], ["G5", 0.5], ["A5", 1], ["B5", 1], ["D6", 1],
        ["C6", 0.5], ["B5", 0.5], ["A5", 1], ["G5", 1], ["E5", 1],
        ["G5", 0.5], ["Fs5", 0.5], ["E5", 1], ["Fs5", 1], ["A5", 1],
        ["G5", 3], ["R", 1],
      ],
      chords: [
        { beat: 0, notes: ["G3", "B3", "D4"], dur: 4 },
        { beat: 4, notes: ["D3", "Fs3", "A3"], dur: 4 },
        { beat: 8, notes: ["E3", "G3", "B3"], dur: 4 },
        { beat: 12, notes: ["C3", "E3", "G3"], dur: 4 },
        { beat: 16, notes: ["G3", "B3", "D4"], dur: 4 },
        { beat: 20, notes: ["C3", "E3", "G3"], dur: 4 },
        { beat: 24, notes: ["D3", "Fs3", "A3"], dur: 4 },
        { beat: 28, notes: ["G3", "B3", "D4"], dur: 4 },
      ],
    },
    {
      title: "Starlight Waltz",
      meta: "Sky Lanterns • Harp & Music Box",
      bpm: 102,
      voice: "harp",
      // Dreamy 3/4 waltz in D major (24 beats per loop)
      melody: [
        ["Fs5", 1.5], ["E5", 0.5], ["D5", 1],
        ["A4", 2], ["Fs5", 1],
        ["G5", 1.5], ["Fs5", 0.5], ["E5", 1],
        ["B4", 2], ["E5", 1],
        ["D5", 1.5], ["Cs5", 0.5], ["D5", 1],
        ["Fs5", 1], ["A5", 1], ["B5", 1],
        ["A5", 2], ["Fs5", 1],
        ["E5", 2], ["R", 1],
        ["D6", 1.5], ["B5", 0.5], ["A5", 1],
        ["Fs5", 2], ["D5", 1],
        ["G5", 1.5], ["Fs5", 0.5], ["E5", 1],
        ["A5", 2], ["E5", 1],
        ["Fs5", 1.5], ["E5", 0.5], ["D5", 1],
        ["B4", 1], ["D5", 1], ["Fs5", 1],
        ["E5", 1.5], ["D5", 0.5], ["Cs5", 1],
        ["D5", 3],
      ],
      chords: [
        { beat: 0, notes: ["D3", "Fs3", "A3"], dur: 6 },
        { beat: 6, notes: ["G3", "B3", "D4"], dur: 6 },
        { beat: 12, notes: ["D3", "Fs3", "A3"], dur: 6 },
        { beat: 18, notes: ["A3", "E4", "A4"], dur: 6 },
        { beat: 24, notes: ["B3", "D4", "Fs4"], dur: 6 },
        { beat: 30, notes: ["G3", "B3", "D4"], dur: 6 },
        { beat: 36, notes: ["A3", "Cs4", "E4"], dur: 6 },
        { beat: 42, notes: ["D3", "Fs3", "A3"], dur: 6 },
      ],
    },
  ];

  class NewYearAudio {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.musicGain = null;
      this.sfxGain = null;
      this.reverb = null;
      this.isPlaying = false;
      this.isMuted = false;
      this.trackIndex = 0;
      this.manualLock = false;
      this.timer = null;
      this.nextNoteIndex = 0;
      this.beatCursor = 0;
      this.chordIndex = 0;
      this.onTrackChange = null;
      this.onStateChange = null;
    }

    init() {
      if (this.ctx) {
        if (this.ctx.state === "suspended") {
          this.ctx.resume().catch(() => {});
        }
        return;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.72;
      this.master.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.56;

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.45;

      // Subtle warm hall reverb
      this.reverb = this.createReverb(2.1, 2.6);
      const reverbSend = this.ctx.createGain();
      reverbSend.gain.value = 0.34;

      this.musicGain.connect(this.master);
      this.musicGain.connect(reverbSend);
      this.sfxGain.connect(this.master);
      this.sfxGain.connect(reverbSend);
      reverbSend.connect(this.reverb);
      this.reverb.connect(this.master);
    }

    createReverb(duration, decay) {
      const rate = this.ctx.sampleRate;
      const length = Math.floor(rate * duration);
      const impulse = this.ctx.createBuffer(2, length, rate);
      for (let ch = 0; ch < 2; ch++) {
        const data = impulse.getChannelData(ch);
        for (let i = 0; i < length; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
        }
      }
      const convolver = this.ctx.createConvolver();
      convolver.buffer = impulse;
      return convolver;
    }

    getTracks() {
      return TRACKS;
    }

    getCurrentTrack() {
      return TRACKS[this.trackIndex];
    }

    start(trackIndex = 0) {
      this.init();
      if (!this.ctx) return;
      this.trackIndex = ((trackIndex % TRACKS.length) + TRACKS.length) % TRACKS.length;
      this.resetCursor();
      this.isPlaying = true;
      this.notifyState();
      this.notifyTrack();
      this.scheduleNext();
    }

    resetCursor() {
      clearTimeout(this.timer);
      this.nextNoteIndex = 0;
      this.beatCursor = 0;
      this.chordIndex = 0;
    }

    togglePlay() {
      this.init();
      if (!this.ctx) return;
      if (this.isPlaying) {
        this.isPlaying = false;
        clearTimeout(this.timer);
      } else {
        this.isPlaying = true;
        this.scheduleNext();
      }
      this.notifyState();
    }

    setMuted(muted) {
      this.isMuted = muted;
      if (this.master && this.ctx) {
        const now = this.ctx.currentTime;
        this.master.gain.cancelScheduledValues(now);
        this.master.gain.linearRampToValueAtTime(muted ? 0 : 0.72, now + 0.12);
      }
      this.notifyState();
    }

    toggleMute() {
      this.setMuted(!this.isMuted);
    }

    switchTrack(index, { isManual = false } = {}) {
      const target = ((index % TRACKS.length) + TRACKS.length) % TRACKS.length;
      if (isManual) this.manualLock = true;
      if (!isManual && this.manualLock) return false;
      if (target === this.trackIndex && this.isPlaying) return false;

      this.trackIndex = target;
      this.resetCursor();
      this.notifyTrack();
      if (this.isPlaying) {
        this.playChime(target + 1);
        this.scheduleNext();
      }
      return true;
    }

    nextTrack() {
      this.switchTrack(this.trackIndex + 1, { isManual: true });
    }

    prevTrack() {
      this.switchTrack(this.trackIndex - 1, { isManual: true });
    }

    scheduleNext() {
      if (!this.isPlaying || !this.ctx) return;
      const track = TRACKS[this.trackIndex];
      const secPerBeat = 60 / track.bpm;
      const now = this.ctx.currentTime + 0.03;

      // Play any chord starting at or before current beat
      while (
        this.chordIndex < track.chords.length &&
        track.chords[this.chordIndex].beat <= this.beatCursor + 0.02
      ) {
        const ch = track.chords[this.chordIndex];
        this.playPadChord(ch.notes, now, ch.dur * secPerBeat);
        this.chordIndex++;
      }

      const [noteName, durBeats] = track.melody[this.nextNoteIndex];
      const freq = NOTE_FREQS[noteName] || 0;
      const durSec = durBeats * secPerBeat;

      if (freq > 0) {
        this.playMelodyNote(freq, now, durSec, track.voice);
      }

      if (track.sleighBells) {
        this.playSleighBell(now, this.beatCursor % 2 < 0.05 ? 0.075 : 0.042);
      }

      this.beatCursor += durBeats;
      this.nextNoteIndex++;

      if (this.nextNoteIndex >= track.melody.length) {
        this.nextNoteIndex = 0;
        this.beatCursor = 0;
        this.chordIndex = 0;
      }

      this.timer = setTimeout(() => this.scheduleNext(), Math.max(40, durSec * 1000));
    }

    playMelodyNote(freq, startTime, duration, voice) {
      if (!this.ctx || !this.musicGain) return;

      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      filter.type = "lowpass";

      if (voice === "celesta") {
        osc1.type = "triangle";
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(freq * 2, startTime);
        filter.frequency.setValueAtTime(3600, startTime);
        gain.gain.setValueAtTime(0.0001, startTime);
        gain.gain.linearRampToValueAtTime(0.24, startTime + 0.022);
        gain.gain.exponentialRampToValueAtTime(0.0008, startTime + Math.max(0.55, duration * 1.6));
      } else if (voice === "sparkle") {
        osc1.type = "sine";
        osc2.type = "triangle";
        osc2.frequency.setValueAtTime(freq * 2, startTime);
        filter.frequency.setValueAtTime(4800, startTime);
        gain.gain.setValueAtTime(0.0001, startTime);
        gain.gain.linearRampToValueAtTime(0.21, startTime + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0008, startTime + Math.max(0.45, duration * 1.45));
      } else {
        // Harp & music box
        osc1.type = "triangle";
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(freq * 1.002, startTime);
        filter.frequency.setValueAtTime(2800, startTime);
        gain.gain.setValueAtTime(0.0001, startTime);
        gain.gain.linearRampToValueAtTime(0.22, startTime + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0008, startTime + Math.max(0.65, duration * 1.8));
      }

      const subGain = this.ctx.createGain();
      subGain.gain.value = 0.28;

      osc1.frequency.setValueAtTime(freq, startTime);
      osc1.connect(filter);
      osc2.connect(subGain);
      subGain.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);

      const stopTime = startTime + Math.max(0.75, duration * 1.9);
      osc1.start(startTime);
      osc2.start(startTime);
      osc1.stop(stopTime);
      osc2.stop(stopTime);
    }

    playPadChord(notes, startTime, duration) {
      if (!this.ctx || !this.musicGain) return;
      notes.forEach((n, idx) => {
        const freq = NOTE_FREQS[n];
        if (!freq) return;
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, startTime);
        osc.detune.value = (idx - 1) * 4;

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(900, startTime);

        gain.gain.setValueAtTime(0.0001, startTime);
        gain.gain.linearRampToValueAtTime(0.07, startTime + 0.35);
        gain.gain.setValueAtTime(0.06, startTime + Math.max(0.5, duration - 0.5));
        gain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration + 0.45);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.musicGain);
        osc.start(startTime);
        osc.stop(startTime + duration + 0.55);
      });
    }

    playFireworkPop(intensity = 0.6) {
      if (!this.ctx || this.isMuted) return;
      const now = this.ctx.currentTime;

      // Soft warm thump
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(115 + Math.random() * 40, now);
      osc.frequency.exponentialRampToValueAtTime(34, now + 0.24);
      gain.gain.setValueAtTime(0.11 * intensity, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.28);

      // Filtered crackle burst
      const len = Math.floor(this.ctx.sampleRate * 0.26);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buf;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1800 + Math.random() * 1400;
      filter.Q.value = 0.9;

      const nGain = this.ctx.createGain();
      nGain.gain.setValueAtTime(0.09 * intensity, now);
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(this.sfxGain);
      noise.start(now);
    }

    playChime(seed = 0) {
      if (!this.ctx || this.isMuted) return;
      const now = this.ctx.currentTime;
      const arps = [
        [523.25, 659.25, 783.99, 1046.5],
        [587.33, 739.99, 880.0, 1174.66],
        [659.25, 783.99, 987.77, 1318.51],
      ];
      const notes = arps[seed % arps.length];
      notes.forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const t = now + i * 0.065;
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.11, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0005, t + 0.9);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.95);
      });
    }

    playChampagneToast() {
      if (!this.ctx || this.isMuted) return;
      const now = this.ctx.currentTime;
      // Crystalline glass clink harmonics
      [2120, 3180, 4290].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.11 / (i + 1), now + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0002, now + 0.72 - i * 0.12);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.8);
      });
      setTimeout(() => this.playChime(2), 140);
    }

    playSleighBell(startTime, volume = 0.055) {
      if (!this.ctx || !this.musicGain || this.isMuted) return;
      const len = Math.floor(this.ctx.sampleRate * 0.09);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buf;

      const hp = this.ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.setValueAtTime(5200, startTime);

      const bp = this.ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(7600 + Math.random() * 1400, startTime);
      bp.Q.setValueAtTime(2.6, startTime);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(volume, startTime + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.088);

      noise.connect(hp);
      hp.connect(bp);
      bp.connect(gain);
      gain.connect(this.musicGain);
      noise.start(startTime);
    }

    notifyTrack() {
      if (typeof this.onTrackChange === "function") {
        this.onTrackChange(TRACKS[this.trackIndex], this.trackIndex);
      }
    }

    notifyState() {
      if (typeof this.onStateChange === "function") {
        this.onStateChange(this.isPlaying, this.isMuted);
      }
    }
  }

  window.NewYearAudio = NewYearAudio;
})();
