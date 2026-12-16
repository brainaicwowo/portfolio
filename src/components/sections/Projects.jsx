import { useEffect, useState } from 'react';
import { useAudio } from '../../context/AudioContext';
import Reveal from '../ui/Reveal';
import SpiritualPressure from '../ui/SpiritualPressure';

const LOG_SENTINEL_SLIDES = [
  {
    id: '01',
    label: '01 // INIT',
    caption:
      'Starting sentinel.py — real-time tailing of /var/log/auth.log with 3-attempt threshold & IP whitelist',
    src: '/assets/projects/log-sentinel/log1.jpeg',
  },
  {
    id: '02',
    label: '02 // BAN',
    caption:
      'Regex catches 3 failed SSH logins from 127.0.0.1 and injects an immediate iptables DROP rule',
    src: '/assets/projects/log-sentinel/log2.jpeg',
  },
  {
    id: '03',
    label: '03 // UNBLOCK',
    caption:
      '30-second ban window expires — automated timer revokes iptables block and restores access',
    src: '/assets/projects/log-sentinel/log3.jpeg',
  },
  {
    id: '04',
    label: '04 // SIEM LOG',
    caption:
      'Structured SIEM alert records persisted to alerts.json with @timestamp, event_type & action_taken',
    src: '/assets/projects/log-sentinel/log4.jpeg',
  },
];

const LOG_SENTINEL_POINTS = [
  'Built a Python and Bash host-based intrusion prevention daemon that tails /var/log/auth.log in real time and parses failed SSH authentication attempts using compiled regular expressions.',
  'Engineered sliding-window threshold tracking (e.g., 3 failed logins within 60 seconds) alongside configurable IP whitelisting to eliminate false-positive lockouts on trusted administrative hosts.',
  'Automated active firewall containment via iptables/UFW rule injection (DROP) upon threat confirmation, paired with background auto-unblock timers to purge expired bans cleanly.',
  'Implemented structured SIEM telemetry logging in JSON format (alerts.json) capturing ISO timestamps, source IP, targeted username, attempt counts, and firewall actions for incident response.',
  'Applied core Linux defensive security principles: authentication log auditing, automated threat containment, and repeatable SOC alert triage.',
];

const RECONKIT_POINTS = [
  'Built a plugin-based, CLI-driven reconnaissance framework in Python, with drop-in modules inheriting from a BaseModule and orchestrated by a ReconEngine.',
  'Implemented DNS enumeration (A, AAAA, MX, NS, TXT), passive subdomain discovery via crt.sh Certificate Transparency, and concurrent wordlist bruteforcing with automatic wildcard-DNS filtering.',
  'Developed concurrent TCP port scanning with service identification and banner grabbing, and SSL/TLS inspection (TLS version, cipher, issuer, expiry, SANs).',
  'Added HTTP/HTTPS probing (status codes, redirects, titles, server headers, technology fingerprints), directory fuzzing with soft-404 filtering, and WHOIS/email OSINT harvesting.',
  'Exports unified JSON, flattened CSV and self-contained HTML reports, plus a Rich terminal summary table.',
];

function parseCsvRows(text) {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  return lines.map((line) => {
    const cells = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i += 1;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === ',' && !inQuotes) {
        cells.push(current);
        current = '';
      } else {
        current += ch;
      }
    }
    cells.push(current);
    return cells;
  });
}

export default function Projects() {
  const { playSfx } = useAudio();
  const [logSlideIdx, setLogSlideIdx] = useState(0);
  const [viewer, setViewer] = useState(null);

  const stepLogSlide = (delta) => {
    playSfx?.('click');
    setLogSlideIdx((prev) => (prev + delta + LOG_SENTINEL_SLIDES.length) % LOG_SENTINEL_SLIDES.length);
  };

  useEffect(() => {
    if (!viewer) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setViewer(null);
      } else if (viewer.kind === 'log-gallery' && e.key === 'ArrowLeft') {
        setLogSlideIdx((prev) => (prev - 1 + LOG_SENTINEL_SLIDES.length) % LOG_SENTINEL_SLIDES.length);
      } else if (viewer.kind === 'log-gallery' && e.key === 'ArrowRight') {
        setLogSlideIdx((prev) => (prev + 1) % LOG_SENTINEL_SLIDES.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [viewer]);

  const openSingleImageModal = (title, subtitle, src) => {
    playSfx?.('click');
    setViewer({ kind: 'image', title, subtitle, src });
  };

  const openLogGalleryModal = () => {
    playSfx?.('click');
    setViewer({ kind: 'log-gallery' });
  };

  const openHtmlReport = () => {
    playSfx?.('click');
    setViewer({
      kind: 'html',
      title: 'RECONKIT // HTML RECONNAISSANCE REPORT (vulnweb.com)',
      subtitle: 'Self-contained HTML output • reports/demo.html',
      src: '/assets/projects/reconkit/demo.html',
    });
  };

  const openDataReport = async (kind) => {
    playSfx?.('click');
    const isJson = kind === 'json';
    const src = isJson
      ? '/assets/projects/reconkit/demo.json'
      : '/assets/projects/reconkit/demo.csv';

    setViewer({
      kind,
      title: isJson
        ? 'RECONKIT // UNIFIED JSON REPORT (demo.json)'
        : 'RECONKIT // FLATTENED CSV EXPORT (demo.csv)',
      subtitle: isJson ? 'reports/demo.json' : 'reports/demo.csv',
      src,
      loading: true,
      content: '',
      csvRows: [],
      error: null,
    });

    try {
      const res = await fetch(src);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const raw = await res.text();

      if (isJson) {
        let formatted = raw;
        try {
          formatted = JSON.stringify(JSON.parse(raw), null, 2);
        } catch {
          formatted = raw;
        }
        setViewer((prev) =>
          prev ? { ...prev, loading: false, content: formatted } : null
        );
      } else {
        const rows = parseCsvRows(raw);
        setViewer((prev) =>
          prev ? { ...prev, loading: false, csvRows: rows } : null
        );
      }
    } catch (err) {
      setViewer((prev) =>
        prev
          ? {
              ...prev,
              loading: false,
              error: `Could not load ${src} (${err.message}). Verify the file is placed in public${src}.`,
            }
          : null
      );
    }
  };

  const closeViewer = () => {
    playSfx?.('click');
    setViewer(null);
  };

  const activeLogSlide = LOG_SENTINEL_SLIDES[logSlideIdx];

  return (
    <section
      id="projects"
      className="relative min-h-screen bg-transparent overflow-hidden pt-16 sm:pt-20 pb-24 sm:pb-32"
    >
      {/* Hero-Style Spiritual Pressure (Reiatsu) Overlay — Fades in cleanly from top */}
      <SpiritualPressure
        prefix="projReiatsu"
        intensity={0.75}
        centerX="50%"
        centerY="45%"
        maskStyle={{
          maskImage: 'linear-gradient(180deg, transparent 0%, #000 22%, #000 100%)',
          WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 22%, #000 100%)',
        }}
      />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header with Pop-Up Scroll Animation */}
        <Reveal variant="comic-pop" delay={0} className="mb-12 sm:mb-16 space-y-2">
          <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[#38BDF8]">
            {'03. PROJECTS // SECURITY ENGINEERING LAB'}
          </p>
          <h2
            className="chromatic-title leading-[0.88] text-[#F5F5F7] uppercase"
            style={{ fontSize: 'clamp(3rem, 6.5vw, 5.5rem)' }}
          >
            DEPLOYED
            <br />
            OPERATIONS
          </h2>
        </Reveal>

        {/* 2-Column Security Dossier Grid (ReconKit Left, Linux Log Sentinel Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {/* =========================================================
              LEFT COLUMN — PROJECT 01: RECONKIT – MODULAR WEB RECON & OSINT TOOL
             ========================================================= */}
          <Reveal variant="comic-pop" delay={80} className="flex">
            <article className="w-full flex flex-col justify-between bg-[#0E0E13] text-[#F5F5F7] border-2 border-[#0B0B0E] shadow-[10px_10px_0_#6D28D9]">
              <div>
                <div className="flex items-center justify-between bg-[#F5F5F7] text-[#0B0B0E] px-5 py-2.5 border-b-2 border-[#0B0B0E] font-mono text-[11px] font-bold tracking-widest uppercase">
                  <span>{'PROJECT 01 // OFFENSIVE RECON & OSINT'}</span>
                  <span className="px-2 py-0.5 bg-[#6D28D9] text-[#F5F5F7] text-[10px]">
                    7 MODULES
                  </span>
                </div>

                <div className="p-6 sm:p-7 space-y-4">
                  <div className="space-y-1.5">
                    <h3
                      className="font-display text-3xl sm:text-4xl tracking-wide text-[#F5F5F7] uppercase leading-none"
                      style={{ textShadow: '2px 0 0 #6D28D9' }}
                    >
                      RECONKIT – MODULAR WEB RECONNAISSANCE &amp; OSINT TOOL
                    </h3>
                    <p className="font-mono text-xs font-bold tracking-wider text-[#38BDF8]">
                      {'Python • DNS • TLS • OSINT'}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-1">
                    {RECONKIT_POINTS.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 font-sans text-xs sm:text-sm text-zinc-300 leading-relaxed"
                      >
                        <span className="font-mono text-xs font-bold text-[#38BDF8] mt-0.5 shrink-0">
                          {'▸'}
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                {/* Tags + Repo CTA */}
                <div className="px-6 sm:px-7 py-3.5 border-t border-zinc-800/90 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {['PYTHON', 'DNS / CRT.SH', 'SSL / TLS', 'HTTP FUZZING', 'OSINT'].map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] font-bold tracking-wider uppercase px-2 py-1 bg-[#16161E] text-zinc-200 border border-zinc-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="https://github.com/brainaicwowo/reconkit"
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playSfx?.('click')}
                    className="comic-btn bg-[#F5F5F7] text-[#0B0B0E] font-mono text-[11px] font-bold tracking-wider uppercase px-3.5 py-1.5"
                  >
                    {'GITHUB REPO ↗'}
                  </a>
                </div>

                {/* Clear Break + Framed Compact Terminal Evidence Box */}
                <div className="px-6 sm:px-7 pt-5 pb-6 border-t border-dashed border-zinc-800 space-y-3 bg-[#0B0B0E]/60">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-[#C4B5FD]">
                      {'// TERMINAL EVIDENCE & OUTPUTS'}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500">
                      {'reconkit -d vulnweb.com'}
                    </span>
                  </div>

                  <div className="bg-[#07070A] border border-zinc-700/90 shadow-[4px_4px_0_#0B0B0E]">
                    <div
                      onClick={() =>
                        openSingleImageModal(
                          'RECONKIT // CLI SUMMARY TABLE (vulnweb.com)',
                          'reconkit -d vulnweb.com -m all --out reports/demo',
                          '/assets/projects/reconkit/recon.jpeg'
                        )
                      }
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          openSingleImageModal(
                            'RECONKIT // CLI SUMMARY TABLE (vulnweb.com)',
                            'reconkit -d vulnweb.com -m all --out reports/demo',
                            '/assets/projects/reconkit/recon.jpeg'
                          );
                        }
                      }}
                      className="group relative aspect-[16/8.5] max-h-56 w-full overflow-hidden cursor-zoom-in"
                    >
                      <img
                        src="/assets/projects/reconkit/recon.jpeg"
                        alt="ReconKit terminal execution and Rich summary table on vulnweb.com"
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <span className="absolute top-2.5 right-2.5 bg-[#0B0B0E]/90 border border-[#F5F5F7] text-[#F5F5F7] font-mono text-[10px] font-bold tracking-wider uppercase px-2 py-0.5">
                        {'ZOOM ⤢'}
                      </span>
                    </div>

                    {/* Interactive Sample Output Artifacts Bar (HTML / JSON / CSV) */}
                    <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 bg-[#0B0B0E] border-t border-zinc-800">
                      <span className="font-mono text-[10px] font-bold tracking-widest uppercase text-zinc-400">
                        {'ARTIFACTS:'}
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={openHtmlReport}
                          className="px-2 py-0.5 bg-[#6D28D9] hover:bg-[#5B21B6] text-[#F5F5F7] border border-[#F5F5F7] font-mono text-[10px] font-bold tracking-wider uppercase cursor-pointer transition-colors"
                        >
                          {'HTML ↗'}
                        </button>
                        <button
                          type="button"
                          onClick={() => openDataReport('json')}
                          className="px-2 py-0.5 bg-[#16161E] hover:bg-[#22222E] text-[#38BDF8] border border-[#38BDF8]/60 font-mono text-[10px] font-bold tracking-wider uppercase cursor-pointer transition-colors"
                        >
                          {'JSON ↗'}
                        </button>
                        <button
                          type="button"
                          onClick={() => openDataReport('csv')}
                          className="px-2 py-0.5 bg-[#16161E] hover:bg-[#22222E] text-[#C4B5FD] border border-[#C4B5FD]/60 font-mono text-[10px] font-bold tracking-wider uppercase cursor-pointer transition-colors"
                        >
                          {'CSV ↗'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* =========================================================
              RIGHT COLUMN — PROJECT 02: LINUX LOG SENTINEL & BRUTE-FORCE DETECTOR
             ========================================================= */}
          <Reveal variant="comic-pop" delay={180} className="flex">
            <article className="w-full flex flex-col justify-between bg-[#0E0E13] text-[#F5F5F7] border-2 border-[#0B0B0E] shadow-[10px_10px_0_#6D28D9]">
              <div>
                <div className="flex items-center justify-between bg-[#F5F5F7] text-[#0B0B0E] px-5 py-2.5 border-b-2 border-[#0B0B0E] font-mono text-[11px] font-bold tracking-widest uppercase">
                  <span>{'PROJECT 02 // DEFENSIVE SECURITY'}</span>
                  <span className="px-2 py-0.5 bg-[#0B0B0E] text-[#38BDF8] text-[10px]">
                    ACTIVE IPS
                  </span>
                </div>

                <div className="p-6 sm:p-7 space-y-4">
                  <div className="space-y-1.5">
                    <h3
                      className="font-display text-3xl sm:text-4xl tracking-wide text-[#F5F5F7] uppercase leading-none"
                      style={{ textShadow: '2px 0 0 #6D28D9' }}
                    >
                      LINUX LOG SENTINEL &amp; BRUTE-FORCE DETECTOR
                    </h3>
                    <p className="font-mono text-xs font-bold tracking-wider text-[#38BDF8]">
                      {'Python • Bash • Regex • iptables/UFW'}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-1">
                    {LOG_SENTINEL_POINTS.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 font-sans text-xs sm:text-sm text-zinc-300 leading-relaxed"
                      >
                        <span className="font-mono text-xs font-bold text-[#38BDF8] mt-0.5 shrink-0">
                          {'▸'}
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                {/* Tags + Repo CTA */}
                <div className="px-6 sm:px-7 py-3.5 border-t border-zinc-800/90 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {['PYTHON', 'BASH', 'REGEX', 'IPTABLES / UFW', 'SIEM JSON'].map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] font-bold tracking-wider uppercase px-2 py-1 bg-[#16161E] text-zinc-200 border border-zinc-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="https://github.com/brainaicwowo/Linux-Log-Sentinel"
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playSfx?.('click')}
                    className="comic-btn bg-[#F5F5F7] text-[#0B0B0E] font-mono text-[11px] font-bold tracking-wider uppercase px-3.5 py-1.5"
                  >
                    {'GITHUB REPO ↗'}
                  </a>
                </div>

                {/* Clear Break + Framed Compact 4-Frame Terminal Carousel */}
                <div className="px-6 sm:px-7 pt-5 pb-6 border-t border-dashed border-zinc-800 space-y-3 bg-[#0B0B0E]/60">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-[#C4B5FD]">
                      {'// LIVE CONTAINMENT SEQUENCE'}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500">
                      {`${logSlideIdx + 1} / ${LOG_SENTINEL_SLIDES.length}`}
                    </span>
                  </div>

                  <div className="bg-[#07070A] border border-zinc-700/90 shadow-[4px_4px_0_#0B0B0E]">
                    <div className="group relative aspect-[16/8.5] max-h-56 w-full overflow-hidden">
                      <img
                        src={activeLogSlide.src}
                        alt={activeLogSlide.caption}
                        onClick={openLogGalleryModal}
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02] cursor-zoom-in"
                      />

                      {/* Left Carousel Arrow */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          stepLogSlide(-1);
                        }}
                        aria-label="Previous terminal capture"
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 bg-[#0B0B0E]/90 hover:bg-[#6D28D9] text-[#F5F5F7] border border-[#F5F5F7] w-7 h-7 flex items-center justify-center font-mono text-xs font-bold shadow-[2px_2px_0_#0B0B0E] cursor-pointer transition-colors"
                      >
                        {'←'}
                      </button>

                      {/* Right Carousel Arrow */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          stepLogSlide(1);
                        }}
                        aria-label="Next terminal capture"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 bg-[#0B0B0E]/90 hover:bg-[#6D28D9] text-[#F5F5F7] border border-[#F5F5F7] w-7 h-7 flex items-center justify-center font-mono text-xs font-bold shadow-[2px_2px_0_#0B0B0E] cursor-pointer transition-colors"
                      >
                        {'→'}
                      </button>

                      {/* Zoom Button */}
                      <button
                        type="button"
                        onClick={openLogGalleryModal}
                        className="absolute top-2.5 right-2.5 bg-[#0B0B0E]/90 hover:bg-[#6D28D9] border border-[#F5F5F7] text-[#F5F5F7] font-mono text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 cursor-pointer transition-colors"
                      >
                        {'ZOOM ⤢'}
                      </button>
                    </div>

                    {/* 4-Step Sequence Switcher Tabs */}
                    <div className="grid grid-cols-4 border-t border-zinc-800 bg-[#0B0B0E]">
                      {LOG_SENTINEL_SLIDES.map((slide, idx) => {
                        const isSelected = idx === logSlideIdx;
                        return (
                          <button
                            key={slide.id}
                            type="button"
                            onClick={() => {
                              playSfx?.('click');
                              setLogSlideIdx(idx);
                            }}
                            className={`py-1.5 px-2 font-mono text-[10px] font-bold tracking-wider uppercase border-r last:border-r-0 border-zinc-800 transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#6D28D9] text-[#F5F5F7]'
                                : 'text-zinc-400 hover:text-[#F5F5F7] hover:bg-[#14141C]'
                            }`}
                          >
                            {slide.label}
                          </button>
                        );
                      })}
                    </div>

                    <p className="px-3.5 py-2 bg-[#0B0B0E] border-t border-zinc-800/80 font-mono text-[11px] text-[#38BDF8] truncate">
                      {`▸ ${activeLogSlide.caption}`}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>

      {/* =========================================================
          UNIFIED EVIDENCE & REPORT VIEWER MODAL (IMAGE / GALLERY / HTML / JSON / CSV)
         ========================================================= */}
      {viewer && (
        <div
          className="fixed inset-0 z-[999] bg-[#0B0B0E]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={closeViewer}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-viewer-title"
        >
          <div
            className="relative w-full max-w-5xl max-h-[90vh] flex flex-col bg-[#0E0E13] text-[#F5F5F7] border-2 border-[#F5F5F7] shadow-[10px_10px_0_#6D28D9]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-3 bg-[#F5F5F7] text-[#0B0B0E] px-5 py-2.5 font-mono text-xs font-bold tracking-widest uppercase border-b-2 border-[#0B0B0E]">
              <span id="project-viewer-title" className="truncate">
                {viewer.kind === 'log-gallery'
                  ? `LINUX LOG SENTINEL // ${activeLogSlide.label} (${logSlideIdx + 1}/${LOG_SENTINEL_SLIDES.length})`
                  : viewer.title}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                {viewer.kind !== 'image' && viewer.kind !== 'log-gallery' && (
                  <a
                    href={viewer.src}
                    download
                    className="bg-[#6D28D9] text-[#F5F5F7] hover:bg-[#5B21B6] px-2.5 py-1 text-[11px]"
                  >
                    {'DOWNLOAD ↓'}
                  </a>
                )}
                <button
                  type="button"
                  onClick={closeViewer}
                  className="bg-[#0B0B0E] text-[#F5F5F7] hover:bg-[#6D28D9] px-2.5 py-1 text-[11px] cursor-pointer"
                >
                  {'CLOSE [ESC] ✕'}
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
              {viewer.kind === 'log-gallery' && (
                <div className="relative bg-[#07070A] border-2 border-zinc-800 p-2 flex items-center justify-center">
                  <img
                    src={activeLogSlide.src}
                    alt={activeLogSlide.caption}
                    className="w-full max-h-[68vh] object-contain select-none"
                  />

                  <button
                    type="button"
                    onClick={() => stepLogSlide(-1)}
                    aria-label="Previous screenshot"
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-[#0B0B0E]/90 hover:bg-[#6D28D9] text-[#F5F5F7] border-2 border-[#F5F5F7] w-10 h-10 flex items-center justify-center font-mono text-base font-bold shadow-[3px_3px_0_#6D28D9] cursor-pointer transition-colors"
                  >
                    {'←'}
                  </button>

                  <button
                    type="button"
                    onClick={() => stepLogSlide(1)}
                    aria-label="Next screenshot"
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#0B0B0E]/90 hover:bg-[#6D28D9] text-[#F5F5F7] border-2 border-[#F5F5F7] w-10 h-10 flex items-center justify-center font-mono text-base font-bold shadow-[3px_3px_0_#6D28D9] cursor-pointer transition-colors"
                  >
                    {'→'}
                  </button>
                </div>
              )}

              {viewer.kind === 'image' && (
                <div className="bg-[#07070A] border-2 border-zinc-800 p-2 flex items-center justify-center">
                  <img
                    src={viewer.src}
                    alt={viewer.title}
                    className="w-full max-h-[70vh] object-contain select-none"
                  />
                </div>
              )}

              {viewer.kind === 'html' && (
                <div className="bg-white border-2 border-zinc-800 overflow-hidden">
                  <iframe
                    src={viewer.src}
                    title={viewer.title}
                    sandbox="allow-same-origin"
                    className="w-full h-[68vh] border-0"
                  />
                </div>
              )}

              {viewer.kind === 'json' && (
                <div className="bg-[#07070A] border-2 border-zinc-800 p-4 overflow-x-auto max-h-[68vh]">
                  {viewer.loading ? (
                    <p className="font-mono text-xs text-[#38BDF8]">
                      {'Loading unified JSON output...'}
                    </p>
                  ) : viewer.error ? (
                    <p className="font-mono text-xs text-red-400">{viewer.error}</p>
                  ) : (
                    <pre className="font-mono text-xs text-zinc-200 leading-relaxed whitespace-pre">
                      {viewer.content}
                    </pre>
                  )}
                </div>
              )}

              {viewer.kind === 'csv' && (
                <div className="bg-[#07070A] border-2 border-zinc-800 overflow-auto max-h-[68vh]">
                  {viewer.loading ? (
                    <p className="p-4 font-mono text-xs text-[#38BDF8]">
                      {'Parsing CSV records...'}
                    </p>
                  ) : viewer.error ? (
                    <p className="p-4 font-mono text-xs text-red-400">{viewer.error}</p>
                  ) : viewer.csvRows.length === 0 ? (
                    <p className="p-4 font-mono text-xs text-zinc-400">
                      {'No rows found in CSV file.'}
                    </p>
                  ) : (
                    <table className="w-full border-collapse text-left font-mono text-xs">
                      <thead className="sticky top-0 bg-[#16161E] text-[#38BDF8] border-b border-zinc-700">
                        <tr>
                          {viewer.csvRows[0].map((header, idx) => (
                            <th
                              key={`csv-h-${idx}`}
                              className="py-2.5 px-3.5 font-bold uppercase tracking-wider border-r last:border-r-0 border-zinc-800"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800/80 text-zinc-200">
                        {viewer.csvRows.slice(1).map((row, rIdx) => (
                          <tr key={`csv-r-${rIdx}`} className="hover:bg-[#12121A]">
                            {row.map((cell, cIdx) => (
                              <td
                                key={`csv-c-${rIdx}-${cIdx}`}
                                className="py-2 px-3.5 border-r last:border-r-0 border-zinc-800/70 align-top"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}

              {/* Modal Footer Caption */}
              <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-zinc-300">
                <span className="text-[#38BDF8]">
                  {viewer.kind === 'log-gallery' ? activeLogSlide.caption : viewer.subtitle}
                </span>
                {viewer.kind === 'html' && (
                  <a
                    href={viewer.src}
                    target="_blank"
                    rel="noreferrer"
                    className="comic-btn bg-[#38BDF8] text-[#0B0B0E] font-bold uppercase px-3 py-1 text-[11px]"
                  >
                    {'OPEN FULL REPORT IN NEW TAB ↗'}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}