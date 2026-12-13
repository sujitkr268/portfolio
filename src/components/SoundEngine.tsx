"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

interface SoundContextValue {
  musicOn: boolean;
  sfxOn: boolean;
  toggleMusic: () => void;
  toggleSfx: () => void;
  playWelcomeSound: () => void;
  playThankYouSound: () => void;
  beginOpeningRamp: () => void;
  finishOutroRamp: () => void;
  resumeFromEnd: () => void;
}

const SoundContext = createContext<SoundContextValue>({
  musicOn: true,
  sfxOn: true,
  toggleMusic: () => {},
  toggleSfx: () => {},
  playWelcomeSound: () => {},
  playThankYouSound: () => {},
  beginOpeningRamp: () => {},
  finishOutroRamp: () => {},
  resumeFromEnd: () => {},
});

export function useSound() {
  return useContext(SoundContext);
}

// Golden Brown (The Stranglers) — Best Part / Slowed + Reverb Baroque Harpsichord Loop
// 13/8 compound waltz (3/4 + 3/4 + 3/4 + 4/4) in Bb minor (Bbm -> Fm -> Gb -> Db/Ab)
interface GoldenBeat {
  bass?: number;
  chord: number[];
  solo?: number[];
  padChord?: number[];
  accent: number;
}

const STEADY_BEAT_MS = 375;
const OPENING_START_BEAT_MS = 560;
const CLOSING_STOP_BEAT_MS = 960;

const GOLDEN_BROWN_BEST_PART: GoldenBeat[] = [
  // --- Cycle 1: Iconic Intro Motif (13 pulses: 3 + 3 + 3 + 4) ---
  {
    bass: 116.54,
    chord: [233.08, 277.18, 349.23],
    solo: [698.46],
    padChord: [233.08, 349.23, 554.37],
    accent: 1.0,
  },
  { chord: [277.18, 349.23, 466.16], solo: [554.37], accent: 0.8 },
  {
    chord: [349.23, 466.16, 554.37],
    solo: [466.16, 554.37],
    accent: 0.88,
  },

  {
    bass: 87.31,
    chord: [174.61, 207.65, 261.63],
    solo: [523.25],
    padChord: [174.61, 261.63, 415.3],
    accent: 0.96,
  },
  { chord: [207.65, 261.63, 349.23], solo: [415.3], accent: 0.78 },
  {
    chord: [261.63, 349.23, 415.3],
    solo: [349.23, 415.3],
    accent: 0.86,
  },

  {
    bass: 92.5,
    chord: [185.0, 233.08, 277.18],
    solo: [554.37],
    padChord: [185.0, 277.18, 466.16],
    accent: 0.96,
  },
  { chord: [233.08, 277.18, 369.99], solo: [466.16], accent: 0.8 },
  {
    chord: [277.18, 369.99, 466.16],
    solo: [369.99, 466.16],
    accent: 0.88,
  },

  {
    bass: 138.59,
    chord: [277.18, 349.23, 415.3],
    solo: [830.61, 698.46],
    padChord: [277.18, 415.3, 554.37],
    accent: 1.0,
  },
  { chord: [349.23, 415.3, 554.37], solo: [554.37], accent: 0.84 },
  {
    bass: 130.81,
    chord: [311.13, 415.3, 523.25],
    solo: [622.25],
    accent: 0.9,
  },
  {
    bass: 103.83,
    chord: [277.18, 349.23, 415.3],
    solo: [523.25, 415.3],
    accent: 0.85,
  },

  // --- Cycle 2: The "Best Part" Baroque Harpsichord Solo & Cascades ---
  {
    bass: 116.54,
    chord: [233.08, 277.18, 349.23],
    solo: [554.37, 622.25, 698.46],
    padChord: [233.08, 349.23, 698.46],
    accent: 1.0,
  },
  {
    chord: [277.18, 349.23, 466.16],
    solo: [739.99, 698.46, 554.37],
    accent: 0.85,
  },
  {
    chord: [349.23, 466.16, 554.37],
    solo: [466.16, 554.37],
    accent: 0.9,
  },

  {
    bass: 87.31,
    chord: [174.61, 207.65, 261.63],
    solo: [523.25, 554.37, 698.46],
    padChord: [174.61, 261.63, 523.25],
    accent: 0.96,
  },
  {
    chord: [207.65, 261.63, 349.23],
    solo: [622.25, 554.37, 523.25],
    accent: 0.84,
  },
  {
    chord: [261.63, 349.23, 415.3],
    solo: [415.3, 523.25],
    accent: 0.88,
  },

  {
    bass: 92.5,
    chord: [185.0, 233.08, 277.18],
    solo: [466.16, 523.25, 554.37],
    padChord: [185.0, 277.18, 554.37],
    accent: 0.96,
  },
  {
    chord: [233.08, 277.18, 369.99],
    solo: [622.25, 554.37, 466.16],
    accent: 0.84,
  },
  {
    chord: [277.18, 369.99, 466.16],
    solo: [369.99, 466.16],
    accent: 0.9,
  },

  {
    bass: 138.59,
    chord: [277.18, 349.23, 415.3],
    solo: [415.3, 554.37, 698.46],
    padChord: [277.18, 415.3, 698.46],
    accent: 1.0,
  },
  {
    chord: [349.23, 415.3, 554.37],
    solo: [830.61, 739.99, 698.46],
    accent: 0.88,
  },
  {
    bass: 103.83,
    chord: [311.13, 415.3, 523.25],
    solo: [622.25, 554.37],
    accent: 0.86,
  },
  {
    bass: 87.31,
    chord: [277.18, 349.23, 415.3],
    solo: [523.25, 415.3],
    accent: 0.84,
  },
];

const CLICK_SOLO_NOTES = [
  554.37, // Db5
  622.25, // Eb5
  698.46, // F5
  739.99, // Gb5
  698.46, // F5
  554.37, // Db5
  466.16, // Bb4
  415.3,  // Ab4
];

function createTapeNoiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    lastOut = (lastOut + 0.02 * white) / 1.02;
    data[i] = lastOut * 2.2;
  }
  return buffer;
}

function createHallImpulseBuffer(
  ctx: AudioContext,
  durationSec = 2.8,
  decay = 2.6
): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const impulse = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const channelData = impulse.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const n = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
      lp = lp * 0.55 + n * 0.45;
      channelData[i] = lp;
    }
  }
  return impulse;
}

function triggerHarpsichordString(
  ctx: AudioContext,
  dest: AudioNode,
  freq: number,
  t: number,
  gainAmount: number,
  decaySec = 0.62
) {
  const oscBody = ctx.createOscillator();
  const oscHarmonic = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const env = ctx.createGain();

  oscBody.type = "sawtooth";
  oscBody.frequency.setValueAtTime(freq, t);

  oscHarmonic.type = "square";
  oscHarmonic.frequency.setValueAtTime(freq * 2, t);
  oscHarmonic.detune.setValueAtTime(3.5, t);

  const harmGain = ctx.createGain();
  harmGain.gain.setValueAtTime(0.16, t);
  harmGain.gain.exponentialRampToValueAtTime(0.008, t + 0.14);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(Math.min(freq * 7.2, 4000), t);
  filter.frequency.exponentialRampToValueAtTime(
    Math.max(freq * 1.4, 360),
    t + decaySec * 0.68
  );
  filter.Q.setValueAtTime(1.6, t);

  env.gain.setValueAtTime(0.0001, t);
  env.gain.linearRampToValueAtTime(gainAmount, t + 0.005);
  env.gain.exponentialRampToValueAtTime(0.0001, t + decaySec);

  oscBody.connect(filter);
  oscHarmonic.connect(harmGain);
  harmGain.connect(filter);
  filter.connect(env);
  env.connect(dest);

  oscBody.start(t);
  oscHarmonic.start(t);
  oscBody.stop(t + decaySec + 0.05);
  oscHarmonic.stop(t + decaySec + 0.05);
  oscBody.onended = () => {
    oscBody.disconnect();
    oscHarmonic.disconnect();
    harmGain.disconnect();
    filter.disconnect();
    env.disconnect();
  };
}

function triggerHarpsichordChord(
  ctx: AudioContext,
  dest: AudioNode,
  freqs: number[],
  t: number,
  gainAmount: number,
  decaySec = 0.62
) {
  freqs.forEach((f, idx) => {
    triggerHarpsichordString(
      ctx,
      dest,
      f,
      t + idx * 0.018,
      gainAmount * (idx === freqs.length - 1 ? 0.92 : 0.7),
      decaySec
    );
  });
}

function triggerDreamyPadChord(
  ctx: AudioContext,
  dest: AudioNode,
  freqs: number[],
  t: number,
  gainAmount: number,
  durationSec = 1.25
) {
  freqs.forEach((freq) => {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, t);
    osc.detune.setValueAtTime(-5, t);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(980, t);
    filter.frequency.exponentialRampToValueAtTime(420, t + durationSec);

    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(gainAmount, t + 0.14);
    env.gain.exponentialRampToValueAtTime(0.0001, t + durationSec);

    osc.connect(filter);
    filter.connect(env);
    env.connect(dest);

    osc.start(t);
    osc.stop(t + durationSec + 0.05);
    osc.onended = () => {
      osc.disconnect();
      filter.disconnect();
      env.disconnect();
    };
  });
}

function triggerPickedBass(
  ctx: AudioContext,
  dest: AudioNode,
  freq: number,
  t: number,
  gainAmount: number,
  durationSec = 1.05
) {
  const osc = ctx.createOscillator();
  const sub = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const env = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, t);

  sub.type = "sine";
  sub.frequency.setValueAtTime(freq * 0.5, t);

  const subGain = ctx.createGain();
  subGain.gain.setValueAtTime(0.45, t);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(400, t);
  filter.frequency.exponentialRampToValueAtTime(135, t + durationSec * 0.78);

  env.gain.setValueAtTime(0.0001, t);
  env.gain.linearRampToValueAtTime(gainAmount, t + 0.014);
  env.gain.exponentialRampToValueAtTime(0.0001, t + durationSec);

  osc.connect(filter);
  sub.connect(subGain);
  subGain.connect(filter);
  filter.connect(env);
  env.connect(dest);

  osc.start(t);
  sub.start(t);
  osc.stop(t + durationSec + 0.05);
  sub.stop(t + durationSec + 0.05);
  osc.onended = () => {
    osc.disconnect();
    sub.disconnect();
    subGain.disconnect();
    filter.disconnect();
    env.disconnect();
  };
}

export default function SoundEngine({
  children,
}: {
  children: React.ReactNode;
}) {
  const [musicOn, setMusicOn] = useState(true);
  const [sfxOn, setSfxOn] = useState(true);
  const musicWantedRef = useRef(true);
  const autoStoppedAtEndRef = useRef(false);
  const clickIndexRef = useRef(0);

  // Dynamic tempo state: "opening" speeds up from slow -> steady; "closing" slows down -> stops
  const paceModeRef = useRef<"opening" | "steady" | "closing">("opening");
  const beatDelayMsRef = useRef<number>(OPENING_START_BEAT_MS);
  const beatStepRef = useRef<number>(0);

  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const reverbInputRef = useRef<GainNode | null>(null);
  const noiseBufferRef = useRef<AudioBuffer | null>(null);
  const scheduleNextRef = useRef<(() => void) | null>(null);
  const startedPlayingRef = useRef(false);

  const padNodesRef = useRef<{
    noiseSource: AudioBufferSourceNode;
    beatTimer: number | null;
  } | null>(null);

  const ensureContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      const ctx = new AudioCtx();
      ctxRef.current = ctx;

      const reverbSend = ctx.createGain();
      reverbSend.gain.setValueAtTime(0.45, ctx.currentTime);

      const convolver = ctx.createConvolver();
      convolver.buffer = createHallImpulseBuffer(ctx, 2.8, 2.5);

      const reverbReturn = ctx.createGain();
      reverbReturn.gain.setValueAtTime(0.58, ctx.currentTime);

      reverbSend.connect(convolver);
      convolver.connect(reverbReturn);
      reverbReturn.connect(ctx.destination);
      reverbInputRef.current = reverbSend;
    }
    if (!noiseBufferRef.current && ctxRef.current) {
      noiseBufferRef.current = createTapeNoiseBuffer(ctxRef.current, 3);
    }
    if (ctxRef.current.state === "suspended") {
      void ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, []);

  const stopAmbientMusic = useCallback(() => {
    const ctx = ctxRef.current;
    const nodes = padNodesRef.current;
    const master = masterGainRef.current;
    if (ctx && master) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0.0001, now + 0.55);
    }
    if (nodes) {
      if (nodes.beatTimer !== null) {
        window.clearTimeout(nodes.beatTimer);
      }
      scheduleNextRef.current = null;
      startedPlayingRef.current = false;
      setTimeout(() => {
        try {
          nodes.noiseSource.stop();
        } catch {
          // Already stopped
        }
      }, 600);
      padNodesRef.current = null;
    }
  }, []);

  const startAmbientMusic = useCallback(
    (initialPace: "opening" | "steady" = "opening") => {
      const ctx = ensureContext();
      if (!ctx || padNodesRef.current || !noiseBufferRef.current) return;

      paceModeRef.current = initialPace;
      beatDelayMsRef.current =
        initialPace === "opening" ? OPENING_START_BEAT_MS : STEADY_BEAT_MS;

      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.linearRampToValueAtTime(
        0.145,
        now + (initialPace === "opening" ? 1.8 : 0.9)
      );
      master.connect(ctx.destination);
      if (reverbInputRef.current) {
        master.connect(reverbInputRef.current);
      }
      masterGainRef.current = master;

      const delay = ctx.createDelay(1.0);
      delay.delayTime.setValueAtTime(0.26, now);

      const delayFeedback = ctx.createGain();
      delayFeedback.gain.setValueAtTime(0.28, now);

      const delayFilter = ctx.createBiquadFilter();
      delayFilter.type = "lowpass";
      delayFilter.frequency.setValueAtTime(1350, now);

      delay.connect(delayFilter);
      delayFilter.connect(delayFeedback);
      delayFeedback.connect(delay);

      const wetGain = ctx.createGain();
      wetGain.gain.setValueAtTime(0.26, now);
      delayFilter.connect(wetGain);
      wetGain.connect(master);

      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = noiseBufferRef.current;
      noiseSource.loop = true;

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = "lowpass";
      noiseFilter.frequency.setValueAtTime(200, now);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.025, now);
      noiseSource.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(master);
      noiseSource.start(now);

      const harpBus = ctx.createGain();
      harpBus.gain.setValueAtTime(1.0, now);
      harpBus.connect(master);
      harpBus.connect(delay);

      const scheduleNextBeat = () => {
        if (!padNodesRef.current) return;
        const audioCtx = ctxRef.current;
        const activeMaster = masterGainRef.current;

        if (audioCtx && activeMaster && audioCtx.state === "running") {
          startedPlayingRef.current = true;
          const t = audioCtx.currentTime;
          const beat =
            GOLDEN_BROWN_BEST_PART[
              beatStepRef.current % GOLDEN_BROWN_BEST_PART.length
            ];
          beatStepRef.current += 1;

          // Stretch note decays gently when slowing down at the end
          const slowScale = beatDelayMsRef.current / STEADY_BEAT_MS;

          // Progressive gain attenuation during closing ritardando
          const closingFade =
            paceModeRef.current === "closing"
              ? Math.max(
                  0.18,
                  1 -
                    (beatDelayMsRef.current - STEADY_BEAT_MS) /
                      (CLOSING_STOP_BEAT_MS - STEADY_BEAT_MS)
                )
              : 1;

          triggerHarpsichordChord(
            audioCtx,
            harpBus,
            beat.chord,
            t,
            0.115 * beat.accent * closingFade,
            0.64 * slowScale
          );

          if (beat.solo && beat.solo.length > 0) {
            const subStep =
              beat.solo.length === 1
                ? 0
                : (beatDelayMsRef.current / 1000) / beat.solo.length;
            beat.solo.forEach((freq, idx) => {
              triggerHarpsichordString(
                audioCtx,
                harpBus,
                freq,
                t + idx * subStep,
                0.092 * beat.accent * closingFade,
                0.55 * slowScale
              );
            });
          }

          if (beat.padChord) {
            triggerDreamyPadChord(
              audioCtx,
              harpBus,
              beat.padChord,
              t,
              0.036 * closingFade,
              1.25 * slowScale
            );
          }

          if (beat.bass) {
            triggerPickedBass(
              audioCtx,
              harpBus,
              beat.bass,
              t,
              0.24 * closingFade,
              1.0 * slowScale
            );
          }

          // Smooth tempo curves: accelerando on opening, ritardando -> stop on finish
          if (paceModeRef.current === "opening") {
            const nextMs = beatDelayMsRef.current * 0.9;
            if (nextMs <= STEADY_BEAT_MS) {
              beatDelayMsRef.current = STEADY_BEAT_MS;
              paceModeRef.current = "steady";
            } else {
              beatDelayMsRef.current = nextMs;
            }
          } else if (paceModeRef.current === "closing") {
            const nextMs = beatDelayMsRef.current * 1.19;
            if (nextMs >= CLOSING_STOP_BEAT_MS) {
              // Final lingering closing chord before switching completely OFF
              triggerPickedBass(audioCtx, harpBus, 116.54, t + 0.12, 0.2, 2.0);
              triggerHarpsichordChord(
                audioCtx,
                harpBus,
                [233.08, 277.18, 349.23, 554.37],
                t + 0.12,
                0.095,
                1.8
              );
              window.setTimeout(() => {
                if (paceModeRef.current === "closing") {
                  autoStoppedAtEndRef.current = true;
                  stopAmbientMusic();
                  setMusicOn(false);
                }
              }, 1150);
              return;
            }
            beatDelayMsRef.current = nextMs;
          }
        }

        const nextDelay = Math.round(beatDelayMsRef.current);
        padNodesRef.current.beatTimer = window.setTimeout(
          scheduleNextBeat,
          nextDelay
        );
      };

      scheduleNextRef.current = scheduleNextBeat;
      const timerId = window.setTimeout(scheduleNextBeat, 120);
      padNodesRef.current = { noiseSource, beatTimer: timerId };
    },
    [ensureContext, stopAmbientMusic]
  );

  // Opening Ramp: speeds up from slow -> steady and fades ON
  const beginOpeningRamp = useCallback(() => {
    autoStoppedAtEndRef.current = false;
    if (!musicWantedRef.current) return;
    if (padNodesRef.current) {
      paceModeRef.current = "opening";
      beatDelayMsRef.current = OPENING_START_BEAT_MS;
      if (ctxRef.current && masterGainRef.current) {
        const now = ctxRef.current.currentTime;
        masterGainRef.current.gain.cancelScheduledValues(now);
        masterGainRef.current.gain.setValueAtTime(0.0001, now);
        masterGainRef.current.gain.linearRampToValueAtTime(0.145, now + 1.8);
      }
    } else {
      setMusicOn(true);
      startAmbientMusic("opening");
    }
  }, [startAmbientMusic]);

  // Hall-reverbed baroque solo note pluck on every UI click
  const playClickSound = useCallback(() => {
    if (!sfxOn) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const fireClick = () => {
      if (ctx.state !== "running") return;
      const now = ctx.currentTime;
      const note =
        CLICK_SOLO_NOTES[clickIndexRef.current % CLICK_SOLO_NOTES.length];
      clickIndexRef.current += 1;

      triggerHarpsichordString(ctx, ctx.destination, note, now, 0.052, 0.28);
      if (reverbInputRef.current) {
        triggerHarpsichordString(
          ctx,
          reverbInputRef.current,
          note,
          now,
          0.042,
          0.34
        );
      }
    };

    if (ctx.state === "running") {
      fireClick();
    } else {
      void ctx.resume().then(fireClick).catch(() => {});
    }
  }, [sfxOn, ensureContext]);

  // Welcome Collision SFX: Starts slow & builds faster (accelerando) into the 1.45s collision & Golden Brown solo
  const playWelcomeSound = useCallback(() => {
    beginOpeningRamp();
    if (!sfxOn) return;
    const ctx = ensureContext();
    if (!ctx) return;
    const requestedAt = performance.now();

    const trigger = () => {
      if (performance.now() - requestedAt > 2500) return;
      if (ctx.state !== "running" || !noiseBufferRef.current) return;
      const now = ctx.currentTime;

      const noise = ctx.createBufferSource();
      noise.buffer = noiseBufferRef.current;
      noise.loop = true;

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = "lowpass";
      noiseFilter.frequency.setValueAtTime(160, now);
      noiseFilter.frequency.exponentialRampToValueAtTime(600, now + 1.45);
      noiseFilter.frequency.exponentialRampToValueAtTime(220, now + 2.8);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.0001, now);
      noiseGain.gain.linearRampToValueAtTime(0.055, now + 1.4);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.9);

      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 2.95);

      // Slow -> accelerating buildup notes right up to impact at 1.45s
      const buildupOffsets = [0.12, 0.62, 1.02, 1.28]; // gaps: 0.50s -> 0.40s -> 0.26s -> 0.17s
      const buildupNotes = [233.08, 277.18, 349.23, 466.16];
      buildupNotes.forEach((freq, idx) => {
        triggerHarpsichordString(
          ctx,
          reverbInputRef.current ?? ctx.destination,
          freq,
          now + buildupOffsets[idx],
          0.032 + idx * 0.008,
          0.45
        );
      });

      // Collision impact synced at 1.45s + rapid Golden Brown solo cascade
      const impactTime = now + 1.45;
      triggerPickedBass(ctx, ctx.destination, 116.54, impactTime, 0.28, 1.4);
      triggerDreamyPadChord(
        ctx,
        reverbInputRef.current ?? ctx.destination,
        [233.08, 349.23, 554.37],
        impactTime,
        0.045,
        2.2
      );

      const soloRun = [
        554.37,
        622.25,
        698.46,
        739.99,
        698.46,
        554.37,
        466.16,
        698.46,
        554.37,
      ];
      soloRun.forEach((freq, idx) => {
        const t = impactTime + idx * 0.115;
        triggerHarpsichordString(ctx, ctx.destination, freq, t, 0.065, 0.72);
        if (reverbInputRef.current) {
          triggerHarpsichordString(
            ctx,
            reverbInputRef.current,
            freq,
            t,
            0.06,
            0.85
          );
        }
      });
    };

    if (ctx.state === "running") {
      trigger();
    } else {
      void ctx.resume().then(trigger).catch(() => {});
    }
  }, [sfxOn, ensureContext, beginOpeningRamp]);

  // Triggered when visitor finishes looking through the portfolio (reaches bottom / outro):
  // Smoothly slows tempo down (ritardando) and fades sound OFF completely
  const finishOutroRamp = useCallback(() => {
    if (paceModeRef.current === "closing") return;
    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    if (padNodesRef.current) {
      paceModeRef.current = "closing";
      beatDelayMsRef.current = Math.max(beatDelayMsRef.current, STEADY_BEAT_MS);
      if (ctx && master) {
        const now = ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(master.gain.value, now);
        master.gain.exponentialRampToValueAtTime(0.015, now + 3.2);
      }
      return;
    }
    autoStoppedAtEndRef.current = true;
    setMusicOn(false);
  }, []);

  // Re-engage audio from slow -> steady pace when visitor scrolls back up from the finished bottom
  const resumeFromEnd = useCallback(() => {
    if (!autoStoppedAtEndRef.current || !musicWantedRef.current) return;
    autoStoppedAtEndRef.current = false;
    setMusicOn(true);
    startAmbientMusic("opening");
  }, [startAmbientMusic]);

  // Thank You SFX: slows down progressively (ritardando) + dims ambient music off cleanly
  const playThankYouSound = useCallback(() => {
    const musicWasRunning = Boolean(padNodesRef.current && musicOn);
    if (musicWasRunning) {
      finishOutroRamp();
    }
    if (!sfxOn) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const trigger = () => {
      if (ctx.state !== "running") return;
      const now = ctx.currentTime;
      const hallDest = reverbInputRef.current ?? ctx.destination;

      // Expanding gaps (0.40s -> 0.56s -> 0.74s -> 0.98s) so even standalone SFX audibly slows down & fades off
      const outroBeats: {
        bass: number;
        chord: number[];
        solo: number[];
        delay: number;
        gainScale: number;
      }[] = [
        {
          bass: 92.5,
          chord: [185.0, 277.18, 369.99],
          solo: [622.25, 554.37, 466.16],
          delay: 0.08,
          gainScale: 1.0,
        },
        {
          bass: 138.59,
          chord: [277.18, 349.23, 554.37],
          solo: [830.61, 739.99, 698.46],
          delay: 0.48,
          gainScale: 0.88,
        },
        {
          bass: 103.83,
          chord: [261.63, 349.23, 415.3],
          solo: [622.25, 523.25],
          delay: 1.04,
          gainScale: 0.74,
        },
        {
          bass: 116.54,
          chord: [233.08, 277.18, 349.23, 554.37],
          solo: [698.46, 554.37],
          delay: 1.78,
          gainScale: 0.58,
        },
      ];

      outroBeats.forEach((b, idx) => {
        const t = now + b.delay;
        const isFinal = idx === outroBeats.length - 1;
        triggerPickedBass(
          ctx,
          ctx.destination,
          b.bass,
          t,
          0.16 * b.gainScale,
          isFinal ? 2.1 : 0.85
        );
        triggerHarpsichordChord(
          ctx,
          ctx.destination,
          b.chord,
          t,
          0.048 * b.gainScale,
          isFinal ? 1.85 : 0.72
        );
        triggerHarpsichordChord(
          ctx,
          hallDest,
          b.chord,
          t,
          0.044 * b.gainScale,
          isFinal ? 2.0 : 0.85
        );
        b.solo.forEach((freq, sIdx) => {
          triggerHarpsichordString(
            ctx,
            hallDest,
            freq,
            t + sIdx * (0.14 + idx * 0.04),
            0.046 * b.gainScale,
            isFinal ? 1.8 : 0.72
          );
        });
      });

      triggerDreamyPadChord(
        ctx,
        hallDest,
        [233.08, 349.23, 554.37],
        now + 1.78,
        0.04,
        2.6
      );
    };

    if (ctx.state === "running") {
      trigger();
    } else {
      void ctx.resume().then(trigger).catch(() => {});
    }
  }, [musicOn, sfxOn, ensureContext, finishOutroRamp]);

  const toggleMusic = useCallback(() => {
    setMusicOn((prev) => {
      const next = !prev;
      musicWantedRef.current = next;
      autoStoppedAtEndRef.current = false;
      if (next) {
        startAmbientMusic("opening");
      } else {
        stopAmbientMusic();
      }
      return next;
    });
  }, [startAmbientMusic, stopAmbientMusic]);

  const toggleSfx = useCallback(() => {
    setSfxOn((prev) => !prev);
  }, []);

  // Automatically bring Golden Brown pace back up & ON if visitor scrolls back up from finished outro
  useEffect(() => {
    const handleScrollResume = () => {
      if (!autoStoppedAtEndRef.current || !musicWantedRef.current) return;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight <= 0) return;
      const viewportBottom = window.scrollY + window.innerHeight;
      if (viewportBottom < docHeight * 0.76) {
        resumeFromEnd();
      }
    };

    window.addEventListener("scroll", handleScrollResume, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollResume);
  }, [resumeFromEnd]);

  useEffect(() => {
    startAmbientMusic("opening");

    const unlockAudio = () => {
      if (!musicWantedRef.current || autoStoppedAtEndRef.current) return;
      const ctx = ensureContext();
      if (ctx && ctx.state === "suspended") {
        void ctx.resume().then(() => {
          if (musicWantedRef.current && !padNodesRef.current) {
            startAmbientMusic("opening");
          }
          if (
            musicWantedRef.current &&
            !startedPlayingRef.current &&
            padNodesRef.current
          ) {
            if (padNodesRef.current.beatTimer !== null) {
              window.clearTimeout(padNodesRef.current.beatTimer);
            }
            scheduleNextRef.current?.();
          }
        }).catch(() => {});
      } else {
        if (!padNodesRef.current && musicWantedRef.current) {
          startAmbientMusic("opening");
        }
        if (
          !startedPlayingRef.current &&
          musicWantedRef.current &&
          padNodesRef.current
        ) {
          if (padNodesRef.current.beatTimer !== null) {
            window.clearTimeout(padNodesRef.current.beatTimer);
          }
          scheduleNextRef.current?.();
        }
      }
    };

    window.addEventListener("pointerdown", unlockAudio, { passive: true });
    window.addEventListener("keydown", unlockAudio, { passive: true });
    window.addEventListener("touchstart", unlockAudio, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
    };
  }, [ensureContext, startAmbientMusic]);

  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('button, a, [role="button"]')) {
        playClickSound();
      }
    };
    window.addEventListener("mousedown", handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener("mousedown", handlePointerDown);
    };
  }, [playClickSound]);

  useEffect(() => {
    return () => {
      stopAmbientMusic();
      if (ctxRef.current) {
        void ctxRef.current.close();
        ctxRef.current = null;
      }
    };
  }, [stopAmbientMusic]);

  return (
    <SoundContext.Provider
      value={{
        musicOn,
        sfxOn,
        toggleMusic,
        toggleSfx,
        playWelcomeSound,
        playThankYouSound,
        beginOpeningRamp,
        finishOutroRamp,
        resumeFromEnd,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
}
