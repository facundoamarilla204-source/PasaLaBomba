/**
 * Procedural Audio Synthesizers using the Web Audio API
 * This allows us to generate dynamic, zero-latency, high-fidelity sound effects
 * in real-time without relying on external .mp3/.wav assets which are prone to loading errors.
 */

// Procedural synthesizer for ticking sound
export const playTickSound = (pitch = 440, duration = 0.05, enabled = true) => {
  if (!enabled) return;
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, ctx.currentTime);
    
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {
    console.error("Web Audio API blocked or not supported", e);
  }
};

// Procedural synthesizer for a high-tech "pass/whoosh" sound when players pass the bomb
export const playPassSound = (enabled = true) => {
  if (!enabled) return;
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(960, ctx.currentTime + 0.12);
    
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch (e) {
    console.error("Web Audio API blocked or not supported", e);
  }
};

// Procedural synthesizer for a cinematic bass-heavy explosion sound
export const playExplosionSound = (enabled = true) => {
  if (!enabled) return;
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    
    // 1. Noise buffer for the main thermobaric explosion blast
    const sampleRate = ctx.sampleRate;
    const bufferSize = sampleRate * 2.5; // 2.5 seconds
    const buffer = ctx.createBuffer(1, bufferSize, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.setValueAtTime(800, ctx.currentTime);
    noiseFilter.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 1.8);
    
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.35, ctx.currentTime);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.5);
    
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    
    // 2. Deep sub-bass boom (using sawtooth + lowpass to simulate pressure)
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(110, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(25, ctx.currentTime + 1.2);
    
    const subFilter = ctx.createBiquadFilter();
    subFilter.type = 'lowpass';
    subFilter.frequency.setValueAtTime(120, ctx.currentTime);
    
    oscGain.gain.setValueAtTime(0.55, ctx.currentTime);
    oscGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.0);
    
    osc.connect(subFilter);
    subFilter.connect(oscGain);
    oscGain.connect(ctx.destination);
    
    // Start both components simultaneously
    noise.start();
    osc.start();
    
    // Cleanup scheduled stops
    noise.stop(ctx.currentTime + 2.5);
    osc.stop(ctx.currentTime + 2.5);
  } catch (e) {
    console.error("Web Audio API blocked or not supported", e);
  }
};
