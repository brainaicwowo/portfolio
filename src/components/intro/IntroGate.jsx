import { useCallback, useEffect, useRef, useState } from 'react';
import { intro } from '../../data/portfolio';
import { useAudio } from '../../context/AudioContext';

/* ---------- config ---------- */
const AIZEN_SRC = '/assets/img/aizen.png';
const FALLBACK_SRC = '/assets/img/sword.png';

const DURATION_MS = 4800; // total loading time
const CRACK_MS = 320;     // spider-web cracks propagate across glass
const FALL_MS = 920;      // shard gravity fall + 3D tumble

const INK = '#0B0B0E';
const BONE = '#F5F5F7';
const PURPLE = '#6D28D9';
const DEEP = '#5B21B6';
const CYAN = '#38BDF8';

const PHASES = [
  { from: 0, label: 'DRAWING KYŌKA SUIGETSU' },
  { from: 25, label: 'CALIBRATING REIATSU' },
  { from: 55, label: 'FRACTURING THE ILLUSION' },
  { from: 85, label: 'UNSEALING THE GATE' },
];

function getPhaseIndex(pct) {
  let idx = 0;
  PHASES.forEach((p, i) => {
    if (pct >= p.from) idx = i;
  });
  return idx;
}

function getStatus(pct, phase, ready) {
  if (phase !== 'idle') return 'ILLUSION SHATTERED // YŌKOSO';
  if (ready) return 'GATE UNSEALED // AWAITING ENTRY';
  const i = getPhaseIndex(pct);
  return `0${i + 1} // ${PHASES[i].label}...`;
}

const CURVE = [
  [0, 0],
  [0.22, 24],
  [0.55, 56],
  [0.8, 82],
  [0.93, 92],
  [1, 100],
];
function easeProgress(t) {
  for (let i = 1; i < CURVE.length; i++) {
    const [t1, p1] = CURVE[i];
    const [t0, p0] = CURVE[i - 1];
    if (t <= t1) return p0 + ((t - t0) / (t1 - t0)) * (p1 - p0);
  }
  return 100;
}

function playRealisticGlassShatter() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    ctx.resume?.();
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.value = 0.92;
    master.connect(ctx.destination);

    const crackLen = Math.floor(ctx.sampleRate * 0.8);
    const buf = ctx.createBuffer(1, crackLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < crackLen; i++) {
      const t = i / crackLen;
      const burst = t < 0.08 ? 1 : Math.pow(1 - t, 2.4) * (0.65 + 0.35 * Math.sin(i * 0.04));
      data[i] = (Math.random() * 2 - 1) * burst;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(1800, now);
    hp.frequency.exponentialRampToValueAtTime(3600, now + 0.5);

    const ng = ctx.createGain();
    ng.gain.setValueAtTime(1, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
    noise.connect(hp).connect(ng).connect(master);
    noise.start(now);

    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(135, now);
    sub.frequency.exponentialRampToValueAtTime(28, now + 0.5);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.95, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
    sub.connect(sg).connect(master);
    sub.start(now);
    sub.stop(now + 0.6);

    for (let i = 0; i < 14; i++) {
      const o = ctx.createOscillator();
      o.type = i % 2 === 0 ? 'sine' : 'triangle';
      o.frequency.value = 2600 + Math.random() * 5400;
      const g = ctx.createGain();
      const t0 = now + 0.03 + i * 0.05 + Math.random() * 0.03;
      const peak = 0.07 + Math.random() * 0.1;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(peak, t0 + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.15 + Math.random() * 0.15);
      o.connect(g).connect(master);
      o.start(t0);
      o.stop(t0 + 0.34);
    }

    setTimeout(() => ctx.close?.(), 2200);
  } catch {
    /* audio is optional */
  }
}

function TypedLine({ text, speed = 38, startDelay = 450, onType }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let i = 0;
    let iv;
    const t = setTimeout(() => {
      iv = setInterval(() => {
        i += 1;
        setN(i);
        if (i % 2 === 1) {
          onType?.();
        }
        if (i >= text.length) clearInterval(iv);
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(t);
      clearInterval(iv);
    };
  }, [text, speed, startDelay, onType]);
  return (
    <span>
      {text.slice(0, n)}
      <span className="bl-caret" aria-hidden="true">▌</span>
    </span>
  );
}

const LINES = [
  { d: 'M-50 520 L1050 90', c: BONE, o: 0.22 },
  { d: 'M-50 380 L1050 -40', c: CYAN, o: 0.7 },
  { d: 'M120 640 L900 -60', c: BONE, o: 0.14 },
  { d: 'M-50 640 L1050 330', c: BONE, o: 0.18 },
  { d: 'M300 640 L1050 470', c: PURPLE, o: 0.9 },
  { d: 'M-50 160 L620 640', c: BONE, o: 0.12 },
];

/* ---------- High-FPS Canvas Spider-Web Glass Shatter ---------- */
function buildGlassSimulation(W, H) {
  const cx0 = W * 0.5;
  const cy0 = H * 0.46;
  const maxR = Math.hypot(Math.max(cx0, W - cx0), Math.max(cy0, H - cy0)) * 1.15;

  const spokes = 16;
  const rings = 5;

  const angles = Array.from({ length: spokes }, (_, s) => {
    const base = (s / spokes) * Math.PI * 2;
    return base + (Math.random() - 0.5) * (Math.PI / spokes) * 0.65;
  }).sort((a, b) => a - b);

  const ringRadii = [0];
  for (let r = 1; r <= rings; r++) {
    ringRadii.push(Math.pow(r / rings, 1.28) * maxR);
  }

  const mesh = [];
  for (let r = 0; r <= rings; r++) {
    const row = [];
    for (let s = 0; s < spokes; s++) {
      if (r === 0) {
        row.push([cx0, cy0]);
      } else {
        const radJitter = ringRadii[r] * (0.86 + Math.random() * 0.28);
        const angJitter = angles[s] + (Math.random() - 0.5) * 0.09;
        row.push([cx0 + Math.cos(angJitter) * radJitter, cy0 + Math.sin(angJitter) * radJitter]);
      }
    }
    mesh.push(row);
  }

  const shards = [];
  const addShard = (pts) => {
    const cx = pts.reduce((acc, p) => acc + p[0], 0) / pts.length;
    const cy = pts.reduce((acc, p) => acc + p[1], 0) / pts.length;
    const localPts = pts.map(([x, y]) => [x - cx, y - cy]);
    const dx = cx - cx0;
    const dy = cy - cy0;
    const distNorm = Math.min(1, Math.hypot(dx, dy) / maxR);
    const angle = Math.atan2(dy, dx);

    const burst = 140 + (1 - distNorm) * 320 + Math.random() * 140;
    const glint = Math.random();
    const fillStyle =
      glint > 0.76
        ? 'rgba(224, 242, 254, 0.72)'
        : glint > 0.42
        ? 'rgba(49, 16, 104, 0.84)'
        : 'rgba(11, 11, 18, 0.92)';

    shards.push({
      cx,
      cy,
      localPts,
      vx: Math.cos(angle) * burst + (Math.random() - 0.5) * 140,
      vy: Math.sin(angle) * (burst * 0.5) - (80 + (1 - distNorm) * 160),
      vz: (1 - distNorm) * 0.45 + Math.random() * 0.2,
      rotZ: 0,
      vRotZ: (Math.random() - 0.5) * 5.2,
      tiltPhase: Math.random() * Math.PI * 2,
      vTilt: (Math.random() - 0.5) * 8.5,
      delay: distNorm * 0.16 + Math.random() * 0.04,
      fillStyle,
    });
  };

  for (let r = 0; r < rings; r++) {
    for (let s = 0; s < spokes; s++) {
      const sNext = (s + 1) % spokes;
      if (r === 0) {
        addShard([mesh[0][s], mesh[1][s], mesh[1][sNext]]);
      } else {
        const a = mesh[r][s];
        const b = mesh[r][sNext];
        const c = mesh[r + 1][sNext];
        const d = mesh[r + 1][s];
        if (Math.random() > 0.45) {
          addShard([a, b, c]);
          addShard([a, c, d]);
        } else {
          addShard([a, b, d]);
          addShard([b, c, d]);
        }
      }
    }
  }

  const splinters = Array.from({ length: 24 }, () => {
    const ang = Math.random() * Math.PI * 2;
    const spd = 280 + Math.random() * 520;
    return {
      x: cx0 + (Math.random() - 0.5) * 30,
      y: cy0 + (Math.random() - 0.5) * 30,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 120,
      size: 3 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 14,
    };
  });

  return { shards, splinters, cx0, cy0 };
}

function GlassShatterCanvas({ phase, onFinished }) {
  const canvasRef = useRef(null);
  const phaseRef = useRef(phase);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const { shards, splinters, cx0, cy0 } = buildGlassSimulation(W, H);
    let fallStart = null;
    const crackStart = performance.now();
    let rafId;

    const render = (now) => {
      ctx.clearRect(0, 0, W, H);
      const currentPhase = phaseRef.current;

      if (currentPhase === 'crack') {
        const t = Math.min(1, (now - crackStart) / CRACK_MS);
        const ease = 1 - Math.pow(1 - t, 3);

        const flashAlpha = (1 - t) * 0.78;
        if (flashAlpha > 0.01) {
          const grad = ctx.createRadialGradient(cx0, cy0, 0, cx0, cy0, Math.max(W, H) * 0.65);
          grad.addColorStop(0, `rgba(255, 255, 255, ${flashAlpha})`);
          grad.addColorStop(0.35, `rgba(186, 230, 253, ${flashAlpha * 0.55})`);
          grad.addColorStop(1, 'rgba(245, 245, 247, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, W, H);
        }

        ctx.save();
        ctx.strokeStyle = `rgba(245, 245, 247, ${0.4 + ease * 0.55})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (let i = 0; i < shards.length; i++) {
          const s = shards[i];
          if (s.delay * 5 > ease) continue;
          const pts = s.localPts;
          ctx.moveTo(s.cx + pts[0][0], s.cy + pts[0][1]);
          for (let j = 1; j < pts.length; j++) {
            ctx.lineTo(s.cx + pts[j][0], s.cy + pts[j][1]);
          }
          ctx.closePath();
        }
        ctx.stroke();
        ctx.restore();
      } else if (currentPhase === 'fall') {
        if (!fallStart) fallStart = now;
        const elapsed = (now - fallStart) / 1000;
        const totalSec = FALL_MS / 1000;
        const gravity = 2450;

        for (let i = 0; i < shards.length; i++) {
          const s = shards[i];
          const dt = Math.max(0, elapsed - s.delay);
          const progress = Math.min(1, dt / totalSec);
          if (progress >= 1) continue;

          const x = s.cx + s.vx * dt;
          const y = s.cy + s.vy * dt + 0.5 * gravity * dt * dt;
          const rot = s.rotZ + s.vRotZ * dt;
          const tumble = Math.cos(s.tiltPhase + s.vTilt * dt);
          const scaleX = 0.45 + 0.55 * Math.abs(tumble);
          const scale = 1 + s.vz * Math.sin(Math.min(1, dt * 4) * Math.PI * 0.5) * (1 - progress);
          const alpha = progress > 0.65 ? 1 - (progress - 0.65) / 0.35 : 1;

          ctx.save();
          ctx.globalAlpha = Math.max(0, alpha);
          ctx.translate(x, y);
          ctx.rotate(rot);
          ctx.scale(scale * scaleX, scale);

          const pts = s.localPts;
          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          for (let j = 1; j < pts.length; j++) {
            ctx.lineTo(pts[j][0], pts[j][1]);
          }
          ctx.closePath();

          ctx.fillStyle = Math.abs(tumble) < 0.28 ? 'rgba(255, 255, 255, 0.88)' : s.fillStyle;
          ctx.fill();
          ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
          ctx.lineWidth = 1.3;
          ctx.stroke();
          ctx.restore();
        }

        ctx.fillStyle = 'rgba(224, 242, 254, 0.9)';
        for (let i = 0; i < splinters.length; i++) {
          const sp = splinters[i];
          const progress = Math.min(1, elapsed / (totalSec * 0.85));
          if (progress >= 1) continue;
          const x = sp.x + sp.vx * elapsed;
          const y = sp.y + sp.vy * elapsed + 0.5 * (gravity * 0.8) * elapsed * elapsed;
          ctx.save();
          ctx.globalAlpha = 1 - progress;
          ctx.translate(x, y);
          ctx.rotate(sp.rot + sp.vRot * elapsed);
          ctx.fillRect(-sp.size * 0.5, -sp.size * 0.25, sp.size, sp.size * 0.5);
          ctx.restore();
        }

        if (elapsed >= totalSec + 0.18) {
          onFinished?.();
          return;
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [onFinished]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-40 pointer-events-none"
      aria-hidden="true"
    />
  );
}

/* ---------- component ---------- */
export default function IntroGate({ open = true, onComplete }) {
  const { setSoundOn, unlock, playYokoso, playSfx, playTyping } = useAudio();
  const completedRef = useRef(false);
  const sfxPlayedRef = useRef(false);
  const voicePlayedRef = useRef(false);
  const timersRef = useRef([]);

  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [progress, setProgress] = useState(reduced ? 100 : 1);
  const [ready, setReady] = useState(reduced);
  const [phase, setPhase] = useState('idle'); // idle -> crack -> fall
  const [imgSrc, setImgSrc] = useState(AIZEN_SRC);

  const handleEnter = useCallback(
    (e) => {
      e?.stopPropagation?.();
      if (completedRef.current) return;
      completedRef.current = true;
      unlock();
      setSoundOn(true);
      playRealisticGlassShatter();
      setPhase('crack');

      if (reduced) {
        timersRef.current.push(setTimeout(() => onComplete?.(), 300));
        return;
      }
      timersRef.current.push(setTimeout(() => setPhase('fall'), CRACK_MS));
    },
    [onComplete, reduced, setSoundOn, unlock]
  );

  useEffect(() => {
    if (phase === 'crack' && !sfxPlayedRef.current) {
      sfxPlayedRef.current = true;
      playSfx('shatter');
      if (reduced && !voicePlayedRef.current) {
        voicePlayedRef.current = true;
        playYokoso();
      }
    }
    if (phase === 'fall' && !voicePlayedRef.current) {
      voicePlayedRef.current = true;
      playYokoso();
    }
  }, [phase, reduced, playSfx, playYokoso]);

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    completedRef.current = false;
    sfxPlayedRef.current = false;
    voicePlayedRef.current = false;
    const timers = timersRef.current;

    if (reduced) {
      return () => {
        document.body.style.overflow = '';
        timers.forEach(clearTimeout);
      };
    }

    let rafId;
    const startTime = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / DURATION_MS);
      const pct = Math.min(100, Math.max(1, Math.round(easeProgress(t))));
      setProgress(pct);
      if (pct >= 100) {
        setReady(true);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = '';
      timers.forEach(clearTimeout);
    };
  }, [open, reduced]);

  useEffect(() => {
    if (!open || !ready) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleEnter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, ready, handleEnter]);

  if (!open && phase === 'idle') return null;

  const falling = phase === 'fall';
  const cracking = phase === 'crack';
  const entering = phase !== 'idle';

  return (
    <div
      className="bl-root fixed inset-0 z-[9999] overflow-hidden select-none"
      style={{
        background: falling ? 'transparent' : INK,
        color: BONE,
        pointerEvents: falling ? 'none' : 'auto',
      }}
      aria-label="Soul Society intro"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Space+Mono:wght@400;700&family=Noto+Serif+JP:wght@900&display=swap');
        .bl-root { font-family: 'Space Mono', ui-monospace, monospace; }
        .bl-display { font-family: var(--font-display, 'Anton'), Impact, 'Arial Narrow Bold', sans-serif; }

        @keyframes bl-slash { from { clip-path: inset(100% 0 0 0); } to { clip-path: inset(0 0 0 0); } }
        @keyframes bl-draw { to { stroke-dashoffset: 0; } }
        @keyframes bl-ring { 0% { transform: scale(.6); opacity: 0; } 30% { opacity: .9; } 100% { transform: scale(1.6); opacity: 0; } }
        @keyframes bl-cut-top { from { transform: translate(-9%, -6%); opacity: 0; } to { transform: translate(0,0); opacity: 1; } }
        @keyframes bl-cut-bottom { from { transform: translate(9%, 6%); opacity: 0; } to { transform: translate(0,0); opacity: 1; } }
        @keyframes bl-flash { 0%,100% { opacity: 1; } 50% { opacity: .25; } }
        @keyframes bl-pop { from { transform: scale(.85) rotate(-2deg); opacity: 0; } to { transform: scale(1) rotate(0); opacity: 1; } }
        @keyframes bl-fade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes bl-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        @keyframes bl-shake {
          0%,100% { transform: translate3d(0,0,0); }
          20% { transform: translate3d(-8px, 4px, 0); }
          40% { transform: translate3d(7px, -5px, 0); }
          60% { transform: translate3d(-5px, -3px, 0); }
          80% { transform: translate3d(5px, 3px, 0); }
        }
        @keyframes bl-caret { 50% { opacity: 0; } }
        .bl-caret { animation: bl-caret .8s steps(1) infinite; color: ${CYAN}; margin-left: 2px; }
        @keyframes bl-glitch {
          0%, 86%, 100% { text-shadow: none; transform: none; }
          88% { text-shadow: -4px 0 ${CYAN}, 4px 0 ${PURPLE}; transform: translate(2px, -1px) skewX(-6deg); }
          92% { text-shadow: 4px 0 ${CYAN}, -4px 0 ${PURPLE}; transform: translate(-3px, 1px) skewX(5deg); }
          96% { text-shadow: -2px 0 ${PURPLE}, 2px 0 ${CYAN}; transform: translate(1px, 0); }
        }
        .bl-glitch { animation: bl-glitch 2.8s infinite; text-shadow: 3px 0 0 ${PURPLE}; }
        .bl-slash { animation: bl-slash 650ms cubic-bezier(.7,0,.2,1) both; }
        .bl-line  { stroke-dasharray: 1400; stroke-dashoffset: 1400; animation: bl-draw 1100ms cubic-bezier(.5,0,.2,1) forwards; }
        .bl-ring  { animation: bl-ring 2200ms ease-out infinite; }
        .bl-top    { animation: bl-cut-top 260ms cubic-bezier(.2,.9,.2,1) both; clip-path: polygon(0 0, 100% 0, 100% 38%, 0 62%); }
        .bl-bottom { animation: bl-cut-bottom 260ms cubic-bezier(.2,.9,.2,1) both; clip-path: polygon(0 62%, 100% 38%, 100% 100%, 0 100%); }
        .bl-pop { animation: bl-pop 320ms cubic-bezier(.2,.9,.2,1) both; }
        .bl-backdrop { animation: bl-fade 250ms ease-out both; }
        .bl-blink { animation: bl-flash 1s steps(2) infinite; }
        .bl-float { animation: bl-float 4s ease-in-out infinite; }
        .bl-shake { animation: bl-shake ${CRACK_MS}ms linear both; }

        .bl-dots {
          background-image: radial-gradient(rgba(245,245,247,.14) 1px, transparent 1.2px);
          background-size: 14px 14px;
          -webkit-mask-image: linear-gradient(115deg, transparent 45%, #000 100%);
                  mask-image: linear-gradient(115deg, transparent 45%, #000 100%);
        }
        @media (prefers-reduced-motion: reduce) {
          .bl-slash, .bl-line, .bl-ring, .bl-top, .bl-bottom, .bl-blink, .bl-pop, .bl-backdrop,
          .bl-float, .bl-shake, .bl-caret, .bl-glitch { animation: none; stroke-dashoffset: 0; }
        }
      `}</style>

      {/* ---------- stage ---------- */}
      <div className={`absolute inset-0 ${cracking ? 'bl-shake' : ''}`} style={{ visibility: falling ? 'hidden' : 'visible' }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(109,40,217,.34) 0%, rgba(56,189,248,.10) 32%, rgba(11,11,14,.96) 75%)',
          }}
        />
        <div className="bl-dots absolute inset-0 pointer-events-none" />

        <svg
          viewBox="0 0 1000 600"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          {LINES.map((l, i) => (
            <path
              key={i}
              d={l.d}
              stroke={l.c}
              strokeOpacity={l.o}
              strokeWidth={l.c === BONE ? 1 : 1.6}
              fill="none"
              className="bl-line"
              style={{ animationDelay: `${i * 110}ms` }}
            />
          ))}
        </svg>

        <div
          className="bl-slash absolute pointer-events-none"
          style={{
            left: '36%',
            top: '-25%',
            height: '150%',
            width: 'clamp(16px, 3.6vw, 52px)',
            background: `linear-gradient(180deg, ${CYAN}, ${PURPLE} 55%, ${DEEP})`,
            transform: 'rotate(23deg)',
            boxShadow: `0 0 44px ${PURPLE}aa`,
          }}
        />
        <div
          className="bl-slash absolute pointer-events-none"
          style={{
            left: 'calc(36% + clamp(26px, 5vw, 76px))',
            top: '-25%',
            height: '150%',
            width: '2px',
            background: BONE,
            opacity: 0.5,
            transform: 'rotate(23deg)',
            animationDelay: '120ms',
          }}
        />

        <div className="absolute pointer-events-none" style={{ left: '50%', top: '42%', width: 0, height: 0 }}>
          {[0, 1100].map((delay) => (
            <div
              key={delay}
              className="bl-ring absolute rounded-full"
              style={{
                width: 'min(46vh, 420px)',
                height: 'min(46vh, 420px)',
                left: 'calc(min(46vh, 420px) / -2)',
                top: 'calc(min(46vh, 420px) / -2)',
                border: `1px solid ${delay ? BONE : CYAN}`,
                animationDelay: `${delay}ms`,
              }}
            />
          ))}
        </div>

        {/* ---------- Aizen ---------- */}
        <div
          className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
          style={{ top: '12%', height: '62vh' }}
        >
          <div className="bl-float relative h-full">
            <img
              src={imgSrc}
              onError={() => imgSrc !== FALLBACK_SRC && setImgSrc(FALLBACK_SRC)}
              alt=""
              draggable={false}
              className="block h-full w-auto object-contain"
              style={{
                filter: `brightness(0) drop-shadow(0 0 1.5px ${CYAN}) drop-shadow(0 0 18px rgba(109,40,217,.8))`,
              }}
            />
            <img
              src={imgSrc}
              alt="Sōsuke Aizen"
              draggable={false}
              className="absolute inset-0 w-full h-full object-contain"
              style={{
                clipPath: `inset(${100 - progress}% 0 0 0)`,
                filter: 'drop-shadow(0 0 22px rgba(109,40,217,.7))',
              }}
            />
            {progress < 100 && (
              <div
                className="absolute left-[-12%] right-[-12%]"
                style={{
                  top: `${100 - progress}%`,
                  height: 2,
                  background: CYAN,
                  boxShadow: `0 0 14px 2px ${CYAN}`,
                }}
              />
            )}
          </div>
        </div>

        {/* emblem */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[3.5%] pointer-events-none">
          <svg viewBox="0 0 100 100" className="w-11 sm:w-14 h-auto" aria-hidden="true">
            <circle cx="50" cy="50" r="44" fill="none" stroke={CYAN} strokeWidth="2.5" />
            <path d="M66 16 A38 38 0 1 0 66 84 A30 30 0 1 1 66 16 Z" fill={BONE} stroke={INK} strokeWidth="1" />
            <path d="M20 80 L84 22" stroke={PURPLE} strokeWidth="5" strokeLinecap="square" />
          </svg>
        </div>

        {/* corner HUD */}
        <div className="absolute top-4 left-5 sm:left-8 text-[10px] sm:text-xs tracking-[.2em] text-zinc-400">
          {intro?.label ?? 'SEIREITEI-001'}
        </div>
        <div className="absolute top-4 right-5 sm:right-8 text-[10px] sm:text-xs tracking-[.2em] text-zinc-500">
          KYŌKA SUIGETSU
        </div>

        {/* title card */}
        <div className="absolute inset-x-0 flex justify-center px-4 pointer-events-none" style={{ bottom: '24%' }}>
          {progress > 4 && (
            <div className="relative" style={{ transform: 'rotate(-4deg)' }}>
              {['bl-top', 'bl-bottom'].map((cls, i) => (
                <div key={cls} className={`${cls} ${i === 1 ? 'absolute inset-0' : ''}`} aria-hidden={i === 1}>
                  <div
                    style={{
                      background: BONE,
                      color: INK,
                      boxShadow: `clamp(5px, .8vw, 10px) clamp(5px, .8vw, 10px) 0 ${PURPLE}`,
                      border: `3px solid ${INK}`,
                      outline: `3px solid ${BONE}`,
                    }}
                  >
                    <div
                      className="px-5 sm:px-8 pt-1 leading-none whitespace-nowrap text-center"
                      style={{
                        fontFamily: "'Noto Serif JP', serif",
                        fontWeight: 900,
                        fontSize: 'clamp(40px, 9vw, 104px)',
                        letterSpacing: '.08em',
                      }}
                    >
                      鏡花水月
                    </div>
                    <div
                      className="text-center font-bold whitespace-nowrap px-3 py-1"
                      style={{
                        background: PURPLE,
                        color: BONE,
                        fontSize: 'clamp(9px, 1.3vw, 15px)',
                        letterSpacing: '.3em',
                      }}
                    >
                      BRAINAIC // KYŌKA SUIGETSU
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* status, bottom-left */}
        <div className="absolute left-5 sm:left-8 bottom-8 sm:bottom-10 max-w-[60%]">
          <p className="text-[10px] sm:text-xs tracking-[.2em]" style={{ color: CYAN }}>
            <span className="bl-blink inline-block w-1.5 h-1.5 mr-2 align-middle" style={{ background: CYAN }} />
            {getStatus(progress, phase, ready)}
          </p>
          <div className="mt-3 flex items-center gap-1.5" aria-hidden="true">
            {PHASES.map((p, i) => {
              const done = ready || phase !== 'idle' || i <= getPhaseIndex(progress);
              return (
                <span
                  key={p.label}
                  className="text-[9px] sm:text-[10px] font-bold tracking-[.15em] px-1.5 py-0.5 transition-colors duration-300"
                  style={{
                    background: done ? PURPLE : 'transparent',
                    color: done ? BONE : '#71717a',
                    border: `1px solid ${done ? PURPLE : '#3f3f46'}`,
                  }}
                >
                  0{i + 1}
                </span>
              );
            })}
          </div>
          <p className="mt-2 text-[10px] sm:text-xs tracking-[.2em] text-zinc-400">PRATHAMESH SHINGADE // RED TEAM</p>
        </div>

        {/* counter, bottom-right */}
        <div
          className="bl-display absolute right-5 sm:right-8 bottom-6 sm:bottom-8 leading-none tabular-nums"
          style={{
            fontSize: 'clamp(56px, 11vw, 140px)',
            color: BONE,
            textShadow: `3px 0 0 ${PURPLE}`,
          }}
        >
          {String(progress).padStart(3, '0')}
          <span style={{ color: CYAN, fontSize: '.45em' }}>%</span>
        </div>

        {/* progress bar */}
        <div className="absolute left-0 right-0 bottom-0 h-1.5" style={{ background: 'rgba(245,245,247,.12)' }}>
          <div
            className="h-full"
            style={{
              width: `${progress}%`,
              background: `linear-gradient(90deg, ${DEEP}, ${PURPLE}, ${CYAN})`,
              transition: 'width 75ms linear',
            }}
          />
          {PHASES.slice(1).map((p) => (
            <span key={p.label} className="absolute top-0 h-full w-0.5" style={{ left: `${p.from}%`, background: INK }} />
          ))}
        </div>

        {/* popup */}
        {ready && !entering && (
          <div
            className="bl-backdrop absolute inset-0 z-20 flex items-center justify-center px-4"
            style={{ background: 'rgba(11,11,14,.72)', backdropFilter: 'blur(3px)' }}
          >
            <div
              className="bl-pop text-center px-6 sm:px-10 py-7 sm:py-9"
              style={{ background: INK, border: `2px solid ${BONE}`, boxShadow: `8px 8px 0 ${PURPLE}` }}
              role="dialog"
              aria-label="Enter Soul Society"
            >
              <p className="text-[10px] sm:text-xs tracking-[.25em] mb-3" style={{ color: CYAN }}>
                THE GATE IS OPEN
              </p>
              <h2
                className="bl-display bl-glitch uppercase leading-none mb-4"
                data-text="YŌKOSO"
                style={{ fontSize: 'clamp(44px, 9vw, 84px)', color: BONE, letterSpacing: '.04em' }}
              >
                YŌKOSO
              </h2>
              <p
                className="text-xs sm:text-sm mx-auto mb-7 min-h-[2.6em]"
                style={{ color: '#C4B5FD', maxWidth: '30ch', letterSpacing: '.04em' }}
              >
                <TypedLine
                  text="Since when did you believe this gate was real?"
                  onType={playTyping}
                />
              </p>
              <button
                type="button"
                autoFocus
                onClick={handleEnter}
                className="bl-display uppercase cursor-pointer transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                style={{
                  background: BONE,
                  color: INK,
                  fontSize: 'clamp(22px, 4.6vw, 40px)',
                  letterSpacing: '.06em',
                  padding: '.55em 1.2em',
                  border: `3px solid ${INK}`,
                  outline: `3px solid ${BONE}`,
                  boxShadow: `6px 6px 0 ${PURPLE}`,
                }}
              >
                Enter to Soul Society
              </button>
              <p className="mt-6 text-[10px] sm:text-xs tracking-[.2em] text-zinc-400">
                SOUND ON · CLICK OR PRESS ENTER
              </p>
            </div>
          </div>
        )}
      </div>

      {/* ---------- Zero-Lag 60fps Canvas Glass Shatter ---------- */}
      {entering && !reduced && (
        <GlassShatterCanvas phase={phase} onFinished={onComplete} />
      )}
    </div>
  );
}