import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { audio as audioPaths } from '../data/portfolio';

const AudioCtx = createContext(null);
const BGM_SRC = audioPaths?.bgmTreachery || '/assets/audio/Treachery.mp3';

export function AudioProvider({ children }) {
  const [soundOn, setSoundOn] = useState(true);
  const [unlocked, setUnlocked] = useState(false);

  const soundOnRef = useRef(true);
  const webAudioRef = useRef(null);
  const bgmRef = useRef(null);

  useEffect(() => {
    soundOnRef.current = soundOn;
  }, [soundOn]);

  const getCtx = useCallback(() => {
    if (!webAudioRef.current) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) webAudioRef.current = new Ctx();
    }
    if (webAudioRef.current && webAudioRef.current.state === 'suspended') {
      void webAudioRef.current.resume().catch(() => {});
    }
    return webAudioRef.current;
  }, []);

  const ensureBgm = useCallback(() => {
    if (!bgmRef.current && BGM_SRC) {
      const el = new Audio(BGM_SRC);
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0.25;
      el.addEventListener('error', () => {
        console.warn('[AudioContext] Failed to load BGM:', BGM_SRC);
      });
      bgmRef.current = el;
    }
    return bgmRef.current;
  }, []);

  const playBgmIfAllowed = useCallback(() => {
    const bgm = ensureBgm();
    if (!bgm) return;
    bgm.muted = !soundOnRef.current;
    if (soundOnRef.current) {
      void bgm.play().catch(() => {});
    }
  }, [ensureBgm]);

  const unlock = useCallback(() => {
    getCtx();
    setUnlocked(true);
    playBgmIfAllowed();
  }, [getCtx, playBgmIfAllowed]);

  // Create BGM once on mount and clean up only on unmount
  useEffect(() => {
    const bgm = ensureBgm();
    if (!bgm) return undefined;

    bgm.muted = !soundOnRef.current;

    const handleGesture = () => {
      const ctx = getCtx();
      if (ctx && ctx.state === 'suspended') {
        void ctx.resume().catch(() => {});
      }
      setUnlocked(true);
      if (soundOnRef.current && bgmRef.current) {
        bgmRef.current.muted = false;
        void bgmRef.current.play().catch(() => {});
      }
    };

    window.addEventListener('pointerdown', handleGesture, { passive: true });
    window.addEventListener('keydown', handleGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleGesture);
      window.removeEventListener('keydown', handleGesture);
      bgm.pause();
      bgm.removeAttribute('src');
      bgm.load();
      bgmRef.current = null;
    };
  }, [ensureBgm, getCtx]);

  // Sync mute/play state whenever soundOn or unlocked changes
  useEffect(() => {
    const bgm = ensureBgm();
    if (!bgm) return;
    bgm.muted = !soundOn;
    if (soundOn && unlocked) {
      void bgm.play().catch(() => {});
    } else if (!soundOn) {
      bgm.pause();
    }
  }, [ensureBgm, soundOn, unlocked]);

  const playYokoso = useCallback(() => {
    if (!soundOnRef.current) return;
    try {
      const src = audioPaths?.voiceYokoso;
      if (!src) return;

      const audioEl = new Audio(src);
      audioEl.volume = 0.95;
      void audioEl.play().catch(() => {});
    } catch (err) {
      console.warn('Audio playback blocked:', err);
    }
  }, []);

  const playTyping = useCallback(() => {
    if (!soundOnRef.current) return;
    const ctx = getCtx();
    if (!ctx) return;

    const triggerBlip = () => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(780 + Math.random() * 140, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.045);

      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.055);
    };

    if (ctx.state === 'suspended') {
      void ctx.resume().then(triggerBlip).catch(() => {});
    } else {
      triggerBlip();
    }
  }, [getCtx]);

  const playSfx = useCallback(
    (type = 'shatter') => {
      if (!soundOnRef.current) return;
      if (type === 'click') return;

      const ctx = getCtx();
      if (!ctx) return;
      const now = ctx.currentTime;

      if (type === 'shatter' || type === 'release') {
        const bufferSize = ctx.sampleRate * 0.45;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.14));
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.setValueAtTime(1400, now);

        const nGain = ctx.createGain();
        nGain.gain.setValueAtTime(0.28, now);
        nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

        noise.connect(filter);
        filter.connect(nGain);
        nGain.connect(ctx.destination);
        noise.start(now);

        const sub = ctx.createOscillator();
        const sGain = ctx.createGain();
        sub.type = 'sine';
        sub.frequency.setValueAtTime(130, now);
        sub.frequency.exponentialRampToValueAtTime(36, now + 0.5);
        sGain.gain.setValueAtTime(0.32, now);
        sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
        sub.connect(sGain);
        sGain.connect(ctx.destination);
        sub.start(now);
        sub.stop(now + 0.55);
      }
    },
    [getCtx]
  );

  const toggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      const ctx = getCtx();
      if (ctx && ctx.state === 'suspended') {
        void ctx.resume().catch(() => {});
      }
      setUnlocked(true);
      const bgm = ensureBgm();
      if (bgm) {
        bgm.muted = !next;
        if (next) {
          void bgm.play().catch(() => {});
        } else {
          bgm.pause();
        }
      }
      return next;
    });
  }, [ensureBgm, getCtx]);

  return (
    <AudioCtx.Provider
      value={{
        soundOn,
        isMuted: !soundOn,
        setSoundOn,
        unlocked,
        unlock,
        playYokoso,
        playTyping,
        playSfx,
        toggleSound,
        toggleMute: toggleSound,
      }}
    >
      {children}
    </AudioCtx.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAudio() {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error('useAudio must be used inside AudioProvider');
  return ctx;
}