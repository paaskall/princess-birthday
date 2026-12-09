/**
 * Dual-Engine Romantic Soundtrack Controller
 * 1) Plays user's custom MP3 per page (`mp3Src`) with smooth volume fade when provided.
 * 2) Falls back seamlessly to 5 distinct gentle romantic Music-Box Web Audio melodies
 *    so every single page plays a unique song out of the box with zero 404s.
 */

// 5 distinct romantic melodies (frequencies in Hz, tempo in ms per step)
const MELODIES = {
  // Page 1: Dreamy F-major waltz (warm & celebratory)
  beranda: {
    stepMs: 520,
    notes: [
      { m: 523.25, b: 174.61 }, // C5 / F3
      { m: 587.33, b: 0 },      // D5
      { m: 659.25, b: 220.0 },  // E5 / A3
      { m: 698.46, b: 0 },      // F5
      { m: 659.25, b: 233.08 }, // E5 / Bb3
      { m: 587.33, b: 0 },      // D5
      { m: 523.25, b: 261.63 }, // C5 / C4
      { m: 440.0, b: 0 },       // A4
      { m: 466.16, b: 233.08 }, // Bb4 / Bb3
      { m: 523.25, b: 0 },      // C5
      { m: 587.33, b: 196.0 },  // D5 / G3
      { m: 523.25, b: 0 },      // C5
      { m: 440.0, b: 174.61 },  // A4 / F3
      { m: 523.25, b: 0 },      // C5
      { m: 698.46, b: 261.63 }, // F5 / C4
      { m: 0, b: 0 },
    ],
  },
  // Page 2: Nostalgic G-major slideshow arpeggio
  kenangan: {
    stepMs: 460,
    notes: [
      { m: 392.0, b: 196.0 },   // G4 / G3
      { m: 493.88, b: 0 },      // B4
      { m: 587.33, b: 0 },      // D5
      { m: 739.99, b: 246.94 }, // F#5 / B3
      { m: 659.25, b: 164.81 }, // E5 / E3
      { m: 587.33, b: 0 },      // D5
      { m: 493.88, b: 0 },      // B4
      { m: 587.33, b: 246.94 }, // D5 / B3
      { m: 523.25, b: 261.63 }, // C5 / C4
      { m: 659.25, b: 0 },      // E5
      { m: 783.99, b: 0 },      // G5
      { m: 659.25, b: 196.0 },  // E5 / G3
      { m: 587.33, b: 293.66 }, // D5 / D4
      { m: 493.88, b: 0 },      // B4
      { m: 440.0, b: 293.66 },  // A4 / D4
      { m: 392.0, b: 0 },       // G4
    ],
  },
  // Page 3: Tender C-major slow love-letter ballad
  surat: {
    stepMs: 620,
    notes: [
      { m: 523.25, b: 261.63 }, // C5 / C4
      { m: 659.25, b: 0 },      // E5
      { m: 783.99, b: 220.0 },  // G5 / A3
      { m: 659.25, b: 0 },      // E5
      { m: 698.46, b: 174.61 }, // F5 / F3
      { m: 659.25, b: 0 },      // E5
      { m: 587.33, b: 196.0 },  // D5 / G3
      { m: 0, b: 0 },
      { m: 440.0, b: 220.0 },   // A4 / A3
      { m: 523.25, b: 0 },      // C5
      { m: 659.25, b: 174.61 }, // E5 / F3
      { m: 587.33, b: 0 },      // D5
      { m: 523.25, b: 196.0 },  // C5 / G3
      { m: 493.88, b: 0 },      // B4
      { m: 523.25, b: 261.63 }, // C5 / C4
      { m: 0, b: 0 },
    ],
  },
  // Page 4: Sweet Birthday Music-Box motif (gentle, dreamy tempo)
  kue: {
    stepMs: 480,
    notes: [
      { m: 392.0, b: 261.63 },  // G4
      { m: 392.0, b: 0 },       // G4
      { m: 440.0, b: 261.63 },  // A4
      { m: 392.0, b: 0 },       // G4
      { m: 523.25, b: 196.0 },  // C5
      { m: 493.88, b: 0 },      // B4
      { m: 0, b: 0 },
      { m: 392.0, b: 196.0 },   // G4
      { m: 392.0, b: 0 },       // G4
      { m: 440.0, b: 196.0 },   // A4
      { m: 392.0, b: 0 },       // G4
      { m: 587.33, b: 261.63 }, // D5
      { m: 523.25, b: 0 },      // C5
      { m: 0, b: 0 },
      { m: 659.25, b: 174.61 }, // E5
      { m: 523.25, b: 261.63 }, // C5
    ],
  },
  // Page 5: Light playful D-major strawberry chime
  kupon: {
    stepMs: 430,
    notes: [
      { m: 587.33, b: 293.66 }, // D5 / D4
      { m: 659.25, b: 0 },      // E5
      { m: 739.99, b: 220.0 },  // F#5 / A3
      { m: 880.0, b: 0 },       // A5
      { m: 739.99, b: 246.94 }, // F#5 / B3
      { m: 659.25, b: 0 },      // E5
      { m: 587.33, b: 196.0 },  // D5 / G3
      { m: 493.88, b: 0 },      // B4
      { m: 587.33, b: 196.0 },  // D5 / G3
      { m: 739.99, b: 0 },      // F#5
      { m: 659.25, b: 220.0 },  // E5 / A3
      { m: 587.33, b: 0 },      // D5
      { m: 554.37, b: 220.0 },  // C#5 / A3
      { m: 659.25, b: 0 },      // E5
      { m: 587.33, b: 293.66 }, // D5 / D4
      { m: 0, b: 0 },
    ],
  },
  // Page 6 (Booth): Cheerful sparkling Eb-major photobooth chime
  booth: {
    stepMs: 400,
    notes: [
      { m: 622.25, b: 311.13 }, // Eb5 / Eb4
      { m: 698.46, b: 0 },      // F5
      { m: 783.99, b: 233.08 }, // G5 / Bb3
      { m: 932.33, b: 0 },      // Bb5
      { m: 783.99, b: 261.63 }, // G5 / C4
      { m: 698.46, b: 0 },      // F5
      { m: 622.25, b: 207.65 }, // Eb5 / Ab3
      { m: 523.25, b: 0 },      // C5
      { m: 622.25, b: 207.65 }, // Eb5 / Ab3
      { m: 783.99, b: 0 },      // G5
      { m: 698.46, b: 233.08 }, // F5 / Bb3
      { m: 622.25, b: 0 },      // Eb5
      { m: 587.33, b: 233.08 }, // D5 / Bb3
      { m: 698.46, b: 0 },      // F5
      { m: 622.25, b: 311.13 }, // Eb5 / Eb4
      { m: 0, b: 0 },
    ],
  },
};

export function createRomanticMusicEngine() {
  let audioCtx = null;
  let masterGain = null;
  let synthTimer = null;
  let stepIndex = 0;
  let currentTrack = null;
  let htmlAudio = null;
  let fadeTimer = null;
  let isPlaying = false;
  let mode = 'idle'; // 'mp3' | 'synth' | 'idle'

  function ensureAudioContext() {
    if (typeof window === 'undefined') return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      try {
        audioCtx = new Ctx();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.22;
        masterGain.connect(audioCtx.destination);
      } catch {
        return null;
      }
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume?.().catch(() => {});
    }
    return audioCtx;
  }

  function playMusicBoxTone(freq, durationSec, volume) {
    if (!audioCtx || !masterGain || !freq) return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const overtone = audioCtx.createOscillator();
      const noteGain = audioCtx.createGain();
      const overtoneGain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      overtoneGain.gain.setValueAtTime(volume * 0.14, now);
      overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.6);

      osc.connect(noteGain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(noteGain);
      noteGain.connect(masterGain);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + durationSec + 0.04);
      overtone.stop(now + durationSec + 0.04);
    } catch {
      // Ignore audio scheduling errors in restricted environments
    }
  }

  function stopSynth() {
    if (synthTimer) {
      window.clearInterval(synthTimer);
      synthTimer = null;
    }
  }

  function stopHtmlAudio() {
    if (fadeTimer) {
      window.clearInterval(fadeTimer);
      fadeTimer = null;
    }
    if (htmlAudio) {
      try {
        htmlAudio.pause();
        htmlAudio.currentTime = 0;
      } catch {
        // Ignore
      }
      htmlAudio = null;
    }
  }

  function startSynth(melodyId) {
    stopHtmlAudio();
    stopSynth();
    const ctx = ensureAudioContext();
    const score = MELODIES[melodyId] || MELODIES.beranda;
    stepIndex = 0;
    mode = 'synth';

    if (!ctx) return;

    const triggerStep = () => {
      if (!isPlaying) return;
      const pair = score.notes[stepIndex % score.notes.length];
      if (pair.m) playMusicBoxTone(pair.m, 1.35, 0.28);
      if (pair.b) playMusicBoxTone(pair.b, 1.9, 0.15);
      stepIndex = (stepIndex + 1) % score.notes.length;
    };

    triggerStep();
    synthTimer = window.setInterval(triggerStep, score.stepMs);
  }

  function startMp3(track, onFallback) {
    stopSynth();
    stopHtmlAudio();

    if (typeof window === 'undefined' || typeof window.Audio === 'undefined') {
      startSynth(track.melodyId);
      onFallback?.();
      return;
    }

    const audio = new window.Audio(track.mp3Src);
    audio.loop = true;
    audio.volume = 0.02;
    htmlAudio = audio;
    mode = 'mp3';

    audio.addEventListener(
      'error',
      () => {
        if (htmlAudio === audio && isPlaying) {
          startSynth(track.melodyId);
          onFallback?.();
        }
      },
      { once: true }
    );

    const playPromise = audio.play?.();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          // Smooth volume fade-in
          fadeTimer = window.setInterval(() => {
            if (!htmlAudio || htmlAudio !== audio || !isPlaying) {
              window.clearInterval(fadeTimer);
              fadeTimer = null;
              return;
            }
            const nextVol = Math.min(0.65, audio.volume + 0.06);
            audio.volume = nextVol;
            if (nextVol >= 0.65) {
              window.clearInterval(fadeTimer);
              fadeTimer = null;
            }
          }, 80);
        })
        .catch(() => {
          if (htmlAudio === audio && isPlaying) {
            startSynth(track.melodyId);
            onFallback?.();
          }
        });
    }
  }

  return {
    playTrack(track, onFallback) {
      currentTrack = track;
      isPlaying = true;
      if (track && track.mp3Src && track.mp3Src.trim() !== '') {
        startMp3(track, onFallback);
      } else {
        startSynth(track?.melodyId || 'beranda');
      }
    },

    pause() {
      isPlaying = false;
      stopSynth();
      stopHtmlAudio();
      mode = 'idle';
    },

    getState() {
      return { isPlaying, mode, currentTrack };
    },

    destroy() {
      isPlaying = false;
      stopSynth();
      stopHtmlAudio();
      if (audioCtx) {
        audioCtx.close?.().catch(() => {});
        audioCtx = null;
      }
    },
  };
}
