import { useEffect, useState } from 'react';
import { links, profile } from '../../data/portfolio';
import { useAudio } from '../../context/AudioContext';
import Reveal from '../ui/Reveal';
import SpiritualPressure from '../ui/SpiritualPressure';

const FALLBACK_STATS = [
  { label: 'YEAR', value: '3RD' },
  { label: 'MAJOR', value: 'COMP ENG' },
  { label: 'BASE', value: 'NAVI MUMBAI' },
  { label: 'FOCUS', value: 'OFFENSIVE SEC' },
];

const PANEL_CUT = 'polygon(0 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%)';

function StatValue({ value }) {
  const isNum = typeof value === 'number';
  const [n, setN] = useState(() => (isNum ? 0 : value));

  useEffect(() => {
    if (!isNum) return undefined;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / 1400);
      setN(Math.round(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isNum, value]);

  return <span>{isNum ? n : value}</span>;
}

export default function Hero() {
  const { playSfx } = useAudio();
  const [headlineIdx, setHeadlineIdx] = useState(0);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const list = profile.headlines || [];
    if (list.length <= 1) return undefined;
    const timer = setInterval(() => {
      setHeadlineIdx((p) => (p + 1) % list.length);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = (e) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    setCursor({
      x: Math.max(-1, Math.min(1, Number(nx.toFixed(3)))),
      y: Math.max(-1, Math.min(1, Number(ny.toFixed(3)))),
    });
  };

  const handleMouseLeave = () => {
    setCursor({ x: 0, y: 0 });
  };

  const currentHeadline = profile.headlines?.[headlineIdx] || profile.role;

  const scrollToSection = (e, id) => {
    e.preventDefault();
    playSfx?.('click');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleReveal = (next) => {
    setRevealed((prev) => {
      const v = typeof next === 'boolean' ? next : !prev;
      if (v && !prev) playSfx?.('click');
      return v;
    });
  };

  const bodyShiftX = (cursor.x * 18).toFixed(1);
  const bodyShiftY = (cursor.y * 12).toFixed(1);
  const bodyRollZ = (cursor.x * 3.8).toFixed(2);
  const bodyTiltX = (-cursor.y * 5).toFixed(2);
  const bodyTiltY = (cursor.x * 7).toFixed(2);
  const bgShiftX = (cursor.x * -24).toFixed(1);
  const bgShiftY = (cursor.y * -16).toFixed(1);

  const tags = profile.heroTags || [];
  const stats = profile.stats?.length ? profile.stats : FALLBACK_STATS;
  const nameParts = (profile.name || 'PRATHAMESH SHINGADE').trim().split(/\s+/);

  const termLines = [
    { t: '$ whoami', c: '#38BDF8' },
    { t: '> brainaic', c: '#F5F5F7' },
    { t: '$ nmap -sV --script human.nse target', c: '#38BDF8' },
    { t: '> name ....... Prathamesh Shingade', c: '#C4B5FD' },
    { t: `> stack ...... ${tags.join(', ').toLowerCase() || 'python, linux, osint'}`, c: '#C4B5FD' },
    { t: '> base ....... navi mumbai, india', c: '#C4B5FD' },
    { t: '> illusion ... BROKEN', c: '#F5F5F7' },
  ];

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative bg-transparent"
      style={{ overflow: 'clip' }}
    >
      <style>{`
        @keyframes reiatsuShockwave {
          0% { transform: translate(-50%, -50%) scale(0.35); opacity: 0.85; }
          100% { transform: translate(-50%, -50%) scale(2.15); opacity: 0; }
        }
        @keyframes aizenLevitate {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes aizenGlitch {
          0%   { transform: translate(0,0); filter: none; }
          15%  { transform: translate(-6px, 1px) skewX(3deg); filter: hue-rotate(70deg) saturate(2.2); }
          30%  { transform: translate(7px, -2px) skewX(-4deg); filter: hue-rotate(-60deg) saturate(2.5) contrast(1.4); }
          45%  { transform: translate(-3px, 2px); filter: invert(.15) hue-rotate(120deg); }
          60%  { transform: translate(4px, 0) skewX(2deg); filter: hue-rotate(40deg) saturate(1.8); }
          100% { transform: translate(0,0); filter: hue-rotate(-18deg) saturate(1.35) contrast(1.1); }
        }
        @keyframes termIn {
          from { opacity: 0; clip-path: inset(0 100% 0 0); transform: translateX(-6px); }
          to   { opacity: 1; clip-path: inset(0 0 0 0); transform: translateX(0); }
        }
        @keyframes scanBar {
          from { transform: translateY(-10%); }
          to   { transform: translateY(110%); }
        }
        .hero-term-line { animation: termIn 380ms ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .hero-term-line { animation: none; }
        }
      `}</style>

      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
        style={{
          WebkitMaskImage: 'linear-gradient(180deg, #000 0%, #000 74%, transparent 100%)',
          maskImage: 'linear-gradient(180deg, #000 0%, #000 74%, transparent 100%)',
        }}
      >
        <div
          className="absolute -inset-12"
          style={{
            transform: `translate3d(${bgShiftX}px, ${bgShiftY}px, 0)`,
            transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <SpiritualPressure prefix="heroReiatsu" intensity={1} centerX="73%" centerY="48%" />

          <div className="absolute inset-0 pointer-events-none" style={{ left: '73%', top: '46%', width: 0, height: 0 }}>
            {[0, 0.8, 1.6].map((delay) => (
              <div
                key={delay}
                className="absolute rounded-full"
                style={{
                  width: '440px',
                  height: '440px',
                  border: '2px solid rgba(167, 139, 250, 0.45)',
                  boxShadow: '0 0 24px rgba(109, 40, 217, 0.55), inset 0 0 24px rgba(56, 189, 248, 0.35)',
                  animation: `reiatsuShockwave 2.4s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s infinite`,
                }}
              />
            ))}
          </div>

          <div className="absolute inset-0 bg-halftone opacity-20" />
        </div>
      </div>

      {/* Circular emblem badge */}
      <div className="absolute top-5 right-4 sm:top-7 sm:right-8 z-30 w-28 h-28 sm:w-40 sm:h-40 rounded-full bg-[#0B0B0E] border-2 border-[#F5F5F7] shadow-[0_0_28px_rgba(109,40,217,0.75)] flex items-center justify-center select-none pointer-events-none">
        <svg viewBox="0 0 160 160" className="w-full h-full animate-[spin_20s_linear_infinite]" aria-hidden="true">
          <defs>
            <path id="heroBadgeRing" d="M 80, 80 m -61, 0 a 61,61 0 1,1 122,0 a 61,61 0 1,1 -122,0" />
          </defs>
          <circle cx="80" cy="80" r="43" fill="none" stroke="#27272A" strokeWidth="1.2" />
          <text fill="#F5F5F7" fontSize="8.2" fontWeight="700" className="font-mono uppercase">
            <textPath href="#heroBadgeRing" startOffset="0%" textLength="380" lengthAdjust="spacing">
              {'• OFFENSIVE SECURITY • PENTESTER • RED TEAM '}
            </textPath>
          </text>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center p-7 sm:p-10">
          <img
            src="/assets/img/logo.png"
            alt="Brand Emblem"
            className="w-full h-full object-contain drop-shadow-[0_0_10px_rgba(109,40,217,0.9)]"
          />
        </div>
      </div>

      {/* Body */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        {/* Aizen column */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-[52%] z-10 pointer-events-none">
          <div className="relative h-[calc(100vh-4rem)] flex items-end justify-center">
            <div
              className="absolute w-[340px] h-[440px] sm:w-[420px] sm:h-[520px] rounded-full blur-2xl bottom-[10%]"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(237,233,254,0.65) 0%, rgba(139,92,246,0.38) 45%, transparent 72%)',
                opacity: 0.75,
                transform: `translate3d(${(cursor.x * -10).toFixed(1)}px, ${(cursor.y * -8).toFixed(1)}px, 0)`,
                transition: 'transform 500ms ease-out',
              }}
            />

            <div
              className="relative z-10 w-full flex items-end justify-center opacity-30 lg:opacity-100"
              style={{ animation: 'aizenLevitate 4.2s ease-in-out infinite' }}
            >
              <div
                className="w-full flex items-end justify-center"
                style={{
                  transform: `perspective(950px) translate3d(${bodyShiftX}px, ${bodyShiftY}px, 0) rotateX(${bodyTiltX}deg) rotateY(${bodyTiltY}deg) rotateZ(${bodyRollZ}deg) scale(1.05)`,
                  transformOrigin: '50% 88%',
                  transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <div
                  className="relative pointer-events-none lg:pointer-events-auto cursor-crosshair"
                  onMouseEnter={() => toggleReveal(true)}
                  onMouseLeave={() => toggleReveal(false)}
                  onClick={() => toggleReveal()}
                >
                  <img
                    src="/assets/img/seal.png"
                    alt="Sosuke Aizen"
                    draggable={false}
                    style={{
                      clipPath: 'polygon(0 0, 100% 0, 100% 88%, 82% 100%, 0 100%)',
                      animation: revealed ? 'aizenGlitch .7s steps(2) 1 both' : 'none',
                    }}
                    className="max-h-[430px] sm:max-h-[520px] lg:max-h-[calc(100vh-7rem)] w-auto object-contain drop-shadow-[0_0_28px_rgba(109,40,217,0.65)] select-none"
                  />
                  {revealed && (
                    <div
                      className="absolute inset-0 overflow-hidden pointer-events-none"
                      style={{ clipPath: 'polygon(0 0, 100% 0, 100% 88%, 82% 100%, 0 100%)' }}
                    >
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundImage:
                            'repeating-linear-gradient(0deg, transparent 0 3px, rgba(56,189,248,.22) 3px 4px)',
                        }}
                      />
                      <div
                        className="absolute left-0 right-0 h-16"
                        style={{
                          background: 'linear-gradient(180deg, transparent, rgba(56,189,248,.35), transparent)',
                          animation: 'scanBar 1.6s linear infinite',
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {revealed && (
              <div
                className="hidden lg:block absolute z-30 left-1/2 -translate-x-1/2 bottom-[16%] w-[84%] max-w-[430px] pointer-events-none"
                role="status"
                aria-label="Illusion broken: profile terminal"
              >
                <div
                  className="bg-[#07070A]/95 border-2 border-[#38BDF8] shadow-[6px_6px_0_#6D28D9] font-mono text-[11px] sm:text-xs leading-relaxed"
                  style={{ clipPath: PANEL_CUT }}
                >
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#38BDF8] text-[#0B0B0E] font-bold tracking-widest">
                    <span className="w-2 h-2 rounded-full bg-[#0B0B0E]" />
                    <span>{'KYŌKA SUIGETSU // ILLUSION BROKEN'}</span>
                  </div>
                  <div className="p-3 space-y-0.5">
                    {termLines.map((l, i) => (
                      <p
                        key={i}
                        className="hero-term-line whitespace-pre-wrap break-words"
                        style={{ color: l.c, animationDelay: `${i * 140}ms` }}
                      >
                        {l.t}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="hidden lg:flex absolute z-20 bottom-3 left-1/2 -translate-x-1/2 flex-col items-center">
              <span className="font-mono text-[10px] tracking-[.25em] uppercase text-[#38BDF8]/80">
                {revealed ? 'ILLUSION BROKEN' : 'HOVER AIZEN TO BREAK THE ILLUSION'}
              </span>
            </div>
          </div>
        </div>

        {/* Personal Introduction */}
        <div className="relative z-20 lg:w-[58%]">
          <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-center py-10 lg:py-12 gap-5">
            <Reveal variant="slide-up" delay={0}>
              <div className="inline-flex flex-wrap items-center gap-2.5 self-start bg-[#0B0B0E]/90 border-2 border-[#F5F5F7] px-3.5 py-1.5 shadow-[4px_4px_0px_#6D28D9]">
                <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-ping" />
                <span className="font-mono text-xs tracking-widest uppercase text-[#F5F5F7]">
                  B.E. COMPUTER ENGINEERING
                </span>
                <span className="text-zinc-600">{'//'}</span>
                <span className="font-mono text-xs tracking-widest uppercase text-[#38BDF8]">
                  {profile.coordinates || '19.03°N, 73.03°E'}
                </span>
              </div>
            </Reveal>

            <Reveal variant="slide-up" delay={80} className="relative z-30">
              <p className="font-mono text-xs sm:text-sm tracking-[0.2em] uppercase text-[#38BDF8] mb-2">
                {`${profile.shortRole} // ${currentHeadline}`}
              </p>
              <h1
                className="chromatic-title leading-[0.92] text-[#F5F5F7]"
                style={{ fontSize: 'clamp(3.25rem, 6.8vw, 5.75rem)' }}
              >
                {nameParts.map((part, idx) => (
                  <span key={idx} className="block">
                    {part}
                  </span>
                ))}
              </h1>
            </Reveal>

            {/* ABOUT ME CARD */}
            <Reveal variant="comic-pop" delay={160} className="max-w-xl">
              <div style={{ filter: 'drop-shadow(6px 6px 0 #6D28D9)' }}>
                <div className="bg-[#0B0B0E]/92 border-2 border-[#F5F5F7]" style={{ clipPath: PANEL_CUT }}>
                  <div className="flex items-center justify-between bg-[#F5F5F7] text-[#0B0B0E] px-3.5 py-1.5 font-mono text-[10px] sm:text-xs font-bold tracking-widest">
                    <span>{'ABOUT ME // PROFILE DOSSIER'}</span>
                    <span>01</span>
                  </div>
                  <div className="p-5 sm:p-6 space-y-3.5 text-sm sm:text-base leading-relaxed">
                    <p className="font-sans text-[#F5F5F7]">
                      {"Hey! I'm "}
                      <strong className="text-[#38BDF8] font-semibold">Prathamesh Shingade</strong>
                      {', a third-year Computer Engineering student passionate about '}
                      <strong className="text-[#C4B5FD] font-semibold">
                        Cybersecurity and Offensive Security
                      </strong>
                      {'.'}
                    </p>
                    <p className="font-sans text-zinc-300">
                      {"I enjoy exploring how systems work, discovering their weaknesses, and building tools that make security testing smarter. From web application security to Linux-based automation, I'm always experimenting, building, and learning."}
                    </p>
                    <p className="font-mono text-xs sm:text-sm font-bold text-[#F5F5F7] border-l-2 border-[#38BDF8] pl-3 py-1 bg-[#38BDF8]/5">
                      Admiration is the furthest thing from understanding.
                    </p>
                    <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800 font-mono text-[11px] text-zinc-400">
                      <span>SARASWATI COLLEGE OF ENGINEERING</span>
                      <button
                        type="button"
                        onClick={() => {
                          playSfx?.('click');
                          window.dispatchEvent(new CustomEvent('open-origin-story'));
                        }}
                        className="font-mono text-[11px] text-[#38BDF8] uppercase tracking-wider underline underline-offset-4 hover:text-[#F5F5F7] cursor-pointer"
                      >
                        {'Read full story ↗'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* CTAs */}
            <Reveal variant="slide-up" delay={240}>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="#projects"
                  onClick={(e) => scrollToSection(e, 'projects')}
                  className="comic-btn bg-[#F5F5F7] text-[#0B0B0E] font-mono text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3.5 cursor-pointer"
                >
                  {'INSPECT ARSENAL ↗'}
                </a>
                <a
                  href="#contact"
                  onClick={(e) => scrollToSection(e, 'contact')}
                  className="comic-btn bg-[#6D28D9] text-white border-[#F5F5F7] font-mono text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3.5 cursor-pointer"
                >
                  INITIATE CONTACT
                </a>
                <a
                  href={links.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playSfx?.('click')}
                  className="font-mono text-xs uppercase tracking-wider text-zinc-300 hover:text-[#38BDF8] underline underline-offset-4 px-2 py-2"
                >
                  {'GITHUB ↗'}
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Stats strip */}
        <Reveal variant="comic-pop" delay={280} className="relative z-30 pb-10">
          <div style={{ filter: 'drop-shadow(6px 6px 0 #6D28D9)' }}>
            <div
              className="grid grid-cols-2 sm:grid-cols-4 bg-[#0B0B0E] border-2 border-[#F5F5F7]"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 18px 100%, 0 calc(100% - 18px))' }}
            >
              {stats.map((st, i) => (
                <div
                  key={st.label}
                  className={`px-4 py-4 sm:py-5 ${i > 0 ? 'sm:border-l-2 border-[#F5F5F7]/25' : ''} ${
                    i % 2 === 1 ? 'border-l-2 sm:border-l-2' : ''
                  }`}
                >
                  <p
                    className="font-display text-3xl sm:text-5xl leading-none text-[#F5F5F7]"
                    style={{ textShadow: '2px 0 0 #6D28D9' }}
                  >
                    <StatValue value={st.value} />
                    {st.suffix && <span className="text-[#38BDF8] text-xl sm:text-2xl">{st.suffix}</span>}
                  </p>
                  <p className="font-mono text-[10px] sm:text-xs tracking-[.25em] uppercase text-[#38BDF8] mt-2">
                    {st.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}