/**
 * Ambient Audio Synthesis Engine for Maria's Universe
 * Uses Web Audio API to create a lush, cinematic, and emotional soundtrack on-the-fly.
 * No external MP3 files required!
 */

class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterVolume: GainNode | null = null;
  private musicVolume: GainNode | null = null;
  private sfxVolume: GainNode | null = null;
  
  // Nodes for ambient synth
  private oscs: { osc: OscillatorNode; gain: GainNode }[] = [];
  private padGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private feedbackNode: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  
  // State
  private isPlaying = false;
  private volumeLevel = 0.6;
  private activeChordsTimeout: number | null = null;
  private twinklingInterval: number | null = null;
  private currentChordIndex = 0;

  // Cinematic Chord Progression (Chords built with rich extensions)
  private chords = [
    // Am9
    { roots: [55.00, 110.00], notes: [220.00, 329.63, 440.00, 493.88, 523.25, 783.99] }, // A1, A2, A3, E4, A4, B4, C5, G5
    // Fmaj9
    { roots: [43.65, 87.31], notes: [174.61, 261.63, 349.23, 440.00, 523.25, 659.25] },  // F1, F2, F3, C4, F4, A4, C5, E5
    // Cmaj9
    { roots: [65.41, 130.81], notes: [261.63, 392.00, 493.88, 523.25, 587.33, 659.25] }, // C2, C3, C4, G4, B4, C5, D5, E5
    // G6/add9
    { roots: [49.00, 98.00], notes: [196.00, 293.66, 392.00, 440.00, 493.88, 587.33] }   // G1, G2, G3, D4, G4, A4, B4, D5
  ];

  constructor() {
    // Initialized lazily on user interaction
  }

  init() {
    if (this.ctx) return;

    try {
      // @ts-ignore
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      
      // Setup main gain stages
      this.masterVolume = this.ctx.createGain();
      this.masterVolume.gain.setValueAtTime(this.volumeLevel, this.ctx.currentTime);
      this.masterVolume.connect(this.ctx.destination);

      // Music vs SFX volume
      this.musicVolume = this.ctx.createGain();
      this.musicVolume.gain.setValueAtTime(0.7, this.ctx.currentTime);
      this.musicVolume.connect(this.masterVolume);

      this.sfxVolume = this.ctx.createGain();
      this.sfxVolume.gain.setValueAtTime(0.8, this.ctx.currentTime);
      this.sfxVolume.connect(this.masterVolume);

      // Create Delay & Feedback circuit for lush reverb-like space
      this.delayNode = this.ctx.createDelay(2.0);
      this.delayNode.delayTime.setValueAtTime(0.6, this.ctx.currentTime); // 600ms echo
      
      this.feedbackNode = this.ctx.createGain();
      this.feedbackNode.gain.setValueAtTime(0.5, this.ctx.currentTime); // 50% feedback

      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.setValueAtTime(600, this.ctx.currentTime); // Warm cutoff

      // Connect delay loop
      this.delayNode.connect(this.filterNode);
      this.filterNode.connect(this.feedbackNode);
      this.feedbackNode.connect(this.delayNode); // feedback loop

      // Connect delay to output
      this.feedbackNode.connect(this.musicVolume);

      // Create Pad gain
      this.padGain = this.ctx.createGain();
      this.padGain.gain.setValueAtTime(0, this.ctx.currentTime);
      this.padGain.connect(this.musicVolume);
      this.padGain.connect(this.delayNode); // Send to delay too for airiness
      
    } catch (e) {
      console.error("Failed to initialize AudioContext", e);
    }
  }

  async startMusic() {
    this.init();
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    if (this.isPlaying) return;
    this.isPlaying = true;

    // Fade in Pad gain
    const now = this.ctx.currentTime;
    this.padGain?.gain.cancelScheduledValues(now);
    this.padGain?.gain.setValueAtTime(0, now);
    this.padGain?.gain.linearRampToValueAtTime(0.18, now + 3); // Slow warm fade-in

    // Start chord cycle
    this.currentChordIndex = 0;
    this.playNextChord();

    // Start high twinkling stars soundscape
    this.startTwinkles();
  }

  stopMusic() {
    this.isPlaying = false;
    
    if (this.activeChordsTimeout) {
      clearTimeout(this.activeChordsTimeout);
      this.activeChordsTimeout = null;
    }

    if (this.twinklingInterval) {
      clearInterval(this.twinklingInterval);
      this.twinklingInterval = null;
    }

    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    // Fade out smoothly
    this.padGain?.gain.cancelScheduledValues(now);
    this.padGain?.gain.linearRampToValueAtTime(0, now + 1.5);

    // Stop active oscillators after fade out
    setTimeout(() => {
      this.oscs.forEach(({ osc }) => {
        try {
          osc.stop();
        } catch (e) {}
      });
      this.oscs = [];
    }, 1600);
  }

  setVolume(val: number) {
    this.volumeLevel = val;
    if (this.masterVolume && this.ctx) {
      this.masterVolume.gain.setValueAtTime(val, this.ctx.currentTime);
    }
  }

  getVolume() {
    return this.volumeLevel;
  }

  getIsPlaying() {
    return this.isPlaying;
  }

  private playNextChord() {
    if (!this.isPlaying || !this.ctx || !this.padGain) return;

    const now = this.ctx.currentTime;
    const chord = this.chords[this.currentChordIndex];
    const duration = 7.0; // 7 seconds per chord
    const fadeTime = 2.5; // 2.5s crossfade transition

    // Stop old oscillators after fading them out
    const oldOscs = [...this.oscs];
    this.oscs = [];

    // Fade out old notes
    oldOscs.forEach(({ osc, gain }) => {
      try {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(gain.gain.value, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + fadeTime);
        setTimeout(() => {
          try {
            osc.stop();
          } catch (e) {}
        }, fadeTime * 1000 + 100);
      } catch (e) {}
    });

    // Spawn roots (Deep low end, using Sine or Triangle)
    chord.roots.forEach(freq => {
      if (!this.ctx || !this.padGain) return;
      
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.03, now + fadeTime); // Deep background warmth
      
      osc.connect(gainNode);
      gainNode.connect(this.padGain);
      
      osc.start(now);
      this.oscs.push({ osc, gain: gainNode });
    });

    // Spawn extensions (Lush high elements, using soft Triangle)
    chord.notes.forEach((freq, idx) => {
      if (!this.ctx || !this.padGain) return;

      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();

      osc.type = 'triangle';
      // Add very subtle detune for a chorus effect
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((Math.random() - 0.5) * 8, now);

      gainNode.gain.setValueAtTime(0, now);
      // Stagger notes slightly for organic feel
      gainNode.gain.linearRampToValueAtTime(0.025, now + fadeTime + (idx * 0.1));

      osc.connect(gainNode);
      gainNode.connect(this.padGain);

      osc.start(now);
      this.oscs.push({ osc, gain: gainNode });
    });

    // Advance to next chord index
    this.currentChordIndex = (this.currentChordIndex + 1) % this.chords.length;

    // Schedule next chord change
    this.activeChordsTimeout = window.setTimeout(() => {
      this.playNextChord();
    }, (duration - fadeTime) * 1000);
  }

  private startTwinkles() {
    if (this.twinklingInterval) {
      clearInterval(this.twinklingInterval);
    }

    // Schedule a twinkling sound every 3 to 5 seconds
    const triggerTwinkle = () => {
      if (!this.isPlaying || !this.ctx || !this.delayNode) return;
      
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();

      // High sparkling frequency (pentatonic scale)
      const scale = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50, 1174.66, 1318.51]; // C5 to E6
      const randomFreq = scale[Math.floor(Math.random() * scale.length)];

      osc.type = 'sine';
      osc.frequency.setValueAtTime(randomFreq, now);

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.012, now + 0.1); // Quick attack
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 2.0); // Gentle bell ring

      osc.connect(gainNode);
      // Route twinkle through delay for echoing beauty
      gainNode.connect(this.delayNode);
      gainNode.connect(this.musicVolume!);

      osc.start(now);
      osc.stop(now + 2.2);

      // Re-schedule with variable delay
      this.twinklingInterval = window.setTimeout(triggerTwinkle, 3500 + Math.random() * 3000);
    };

    this.twinklingInterval = window.setTimeout(triggerTwinkle, 4000);
  }

  /**
   * Play magical chime sweep when the gift opens
   */
  triggerSparkle() {
    this.init();
    if (!this.ctx || !this.sfxVolume) return;

    const now = this.ctx.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98, 2093.00]; // Beautiful C Major / Cmaj7 sweep
    
    notes.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + (idx * 0.08)); // Staggered arpeggio
      
      gain.gain.setValueAtTime(0, now + (idx * 0.08));
      gain.gain.linearRampToValueAtTime(0.06, now + (idx * 0.08) + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (idx * 0.08) + 1.2);
      
      osc.connect(gain);
      gain.connect(this.sfxVolume!);
      
      // Send SFX to delay for floating spatial effect
      if (this.delayNode) {
        gain.connect(this.delayNode);
      }
      
      osc.start(now + (idx * 0.08));
      osc.stop(now + (idx * 0.08) + 1.5);
    });
  }

  /**
   * Resonant warm bell note when user touches a constellation node
   */
  triggerConstellationNode(index: number) {
    this.init();
    if (!this.ctx || !this.sfxVolume) return;

    const now = this.ctx.currentTime;
    // Sweet major pentatonic notes based on step
    const pentatonic = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99, 880.00];
    const freq = pentatonic[index % pentatonic.length];

    // Bell body
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 1.5, now); // Perfect fifth fifth harmonic for sparkle

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.02); // Sharp clean attack
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.5); // Rich lingering ring

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.sfxVolume);

    if (this.delayNode) {
      gain.connect(this.delayNode);
    }

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 2.6);
    osc2.stop(now + 2.6);
  }

  /**
   * Soft, peaceful low-frequency thud with a sparkling high hiss to simulate an ambient, emotional firework
   */
  triggerFirework() {
    this.init();
    if (!this.ctx || !this.sfxVolume) return;

    const now = this.ctx.currentTime;

    // 1. Soft low-end pop
    const lowOsc = this.ctx.createOscillator();
    const lowGain = this.ctx.createGain();
    
    lowOsc.type = 'sine';
    lowOsc.frequency.setValueAtTime(100, now);
    lowOsc.frequency.exponentialRampToValueAtTime(30, now + 0.3); // Pitch sweep downwards
    
    lowGain.gain.setValueAtTime(0, now);
    lowGain.gain.linearRampToValueAtTime(0.12, now + 0.02);
    lowGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    
    lowOsc.connect(lowGain);
    lowGain.connect(this.sfxVolume);
    
    lowOsc.start(now);
    lowOsc.stop(now + 0.5);

    // 2. High-frequency crackle/sparkle
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1200, now);
    filter.Q.setValueAtTime(3.0, now);

    const crackleOsc = this.ctx.createOscillator();
    const crackleGain = this.ctx.createGain();
    
    // Simulate white noise with detuned waveforms
    crackleOsc.type = 'sawtooth';
    crackleOsc.frequency.setValueAtTime(200, now);
    crackleOsc.detune.setValueAtTime(10000, now); // extreme detuning for noisiness

    crackleGain.gain.setValueAtTime(0, now);
    crackleGain.gain.linearRampToValueAtTime(0.015, now + 0.05);
    crackleGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

    crackleOsc.connect(filter);
    filter.connect(crackleGain);
    crackleGain.connect(this.sfxVolume);

    if (this.delayNode) {
      crackleGain.connect(this.delayNode);
    }

    crackleOsc.start(now);
    crackleOsc.stop(now + 1.3);
  }
}

export const audioEngine = new AudioEngine();
