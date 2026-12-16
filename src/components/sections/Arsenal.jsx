import { useEffect, useState } from 'react';
import { useAudio } from '../../context/AudioContext';
import Reveal from '../ui/Reveal';
import SpiritualPressure from '../ui/SpiritualPressure';

const ARSENAL_DECKS = [
  {
    id: '01',
    code: 'CYBERSEC // OFFENSIVE & DEFENSIVE',
    title: 'CYBERSECURITY ARSENAL',
    accent: '#6D28D9',
    tools: [
      {
        name: 'Burp Suite',
        quote:
          'Intercepting requests, dissecting parameters, and testing auth flows until the hidden logic cracks.',
      },
      {
        name: 'ReconKit',
        quote:
          'Seven modules wired into one CLI—DNS, crt.sh, ports, TLS, HTTP probing, fuzzing, and OSINT in structured reports.',
      },
      {
        name: 'Linux Log Sentinel',
        quote:
          'Tailing auth.log in real time, dropping brute-force IPs via iptables/UFW, and writing clean SIEM JSON alerts.',
      },
      {
        name: 'Nmap',
        quote:
          'Map the open doors and service versions before deciding where to apply pressure.',
      },
      {
        name: 'ffuf',
        quote:
          'Fast content discovery and fuzzing with tight filter tuning so signal cuts through noise.',
      },
      {
        name: 'Gobuster',
        quote:
          'Brisk directory, DNS, and vhost enumeration when mapping hidden paths across a target.',
      },
      {
        name: 'Nikto',
        quote:
          'Quick web server baseline checks for outdated software, risky headers, and known misconfigurations.',
      },
      {
        name: 'SQLMap',
        quote:
          'Verify injection hypotheses cleanly when manual probing points to unsanitized query paths.',
      },
      {
        name: 'Wireshark',
        quote:
          'Packets do not lie—inspect the handshake, flags, and payload when abstractions hide the truth.',
      },
      {
        name: 'Suricata',
        quote:
          'Network IDS rules turn suspicious traffic patterns into actionable telemetry.',
      },
      {
        name: 'Fail2ban',
        quote:
          'Ban abusive repeat offenders automatically from service logs to keep perimeter noise low.',
      },
      {
        name: 'YARA',
        quote:
          'Sharp signatures capture behavioral fingerprints across files and memory.',
      },
    ],
  },
  {
    id: '02',
    code: 'LINUX & DEVOPS // INFRASTRUCTURE',
    title: 'LINUX & DEVOPS ARSENAL',
    accent: '#38BDF8',
    tools: [
      {
        name: 'Linux Admin',
        quote:
          'Five months of remote Linux administration—keep services stable, permissions strict, and uptime predictable.',
      },
      {
        name: 'Bash Scripting',
        quote:
          'Small shell scripts and cron/systemd workflows turn repetitive server checks into muscle memory.',
      },
      {
        name: 'LAMP Stack',
        quote:
          'Linux, Apache, MySQL, and PHP tuned together so production apps stay fast under load.',
      },
      {
        name: 'SSH & Hardening',
        quote:
          'Lock down keys, tighten service exposure, and patch early before minor drift becomes a breach.',
      },
      {
        name: 'iptables / UFW',
        quote:
          'Default-deny discipline and automated DROP rules when an IP crosses the threshold.',
      },
      {
        name: 'Docker',
        quote:
          'Isolated containers keep builds reproducible from local dev to server deployment.',
      },
      {
        name: 'Ansible',
        quote:
          'Idempotent playbooks mean configuration drift has nowhere to hide.',
      },
      {
        name: 'Nginx',
        quote:
          'Clean reverse proxying, TLS termination, and header control at the edge.',
      },
      {
        name: 'systemd',
        quote:
          'Proper service units, journald logs, and restart policies keep daemons resilient.',
      },
      {
        name: 'Prometheus',
        quote:
          'Metrics over guesswork—watch CPU, memory, and latency before saturation hits.',
      },
      {
        name: 'GitHub Actions',
        quote:
          'Automated checks and pipelines on every push so broken changes stay caught early.',
      },
      {
        name: 'TCP/IP & DNS',
        quote:
          'Understand routing, sockets, and name resolution—most network bugs live right there.',
      },
    ],
  },
  {
    id: '03',
    code: 'CORE // LANGUAGES & ENGINEERING',
    title: 'CORE & PROGRAMMING ARSENAL',
    accent: '#6D28D9',
    tools: [
      {
        name: 'Python',
        quote:
          'My go-to language for recon engines, log monitors, automation scripts, and rapid tooling.',
      },
      {
        name: 'C / C++',
        quote:
          'Where memory layout, pointers, and execution cost become completely transparent.',
      },
      {
        name: 'Java',
        quote:
          'Servlets, JSP, and JDBC structured around MVC/DAO—built from scratch for full-stack apps.',
      },
      {
        name: 'SQL / MySQL',
        quote:
          'Schemas, queries, indexing, and least-privilege DB users that keep data reliable.',
      },
      {
        name: 'TypeScript / JS',
        quote:
          'Types catch subtle state mistakes early while keeping interactive UI code clean.',
      },
      {
        name: 'React & Vite',
        quote:
          'Fast feedback loops and modular components for responsive web interfaces.',
      },
      {
        name: 'Tailwind CSS',
        quote:
          'Utility-first precision for dark surfaces, sharp borders, and responsive spacing.',
      },
      {
        name: 'GSAP',
        quote:
          'Controlled motion and scroll choreography that feels deliberate rather than noisy.',
      },
      {
        name: 'Flask',
        quote:
          'Lightweight Python web services when you need a clean backend without ceremony.',
      },
      {
        name: 'Git / GitHub',
        quote:
          'Commits, branches, and clean history—every iteration tracked from first draft to release.',
      },
    ],
  },
];

const CERTIFICATES = [
  {
    id: 'cert-01',
    code: 'CERT // CYBERSECURITY',
    title: 'Advanced Cybersecurity Concepts',
    issuer: 'DSCI & Kyndryl Foundation',
    date: 'November 2026',
    tag: 'CYBERSEC BOOTCAMP',
    accent: '#6D28D9',
    image: '/assets/certificates/dsci-advanced-cybersecurity.png',
  },
  {
    id: 'cert-02',
    code: 'CERT // SECURITY FOUNDATIONS',
    title: 'Foundations of Cybersecurity',
    issuer: 'Google Career Certificates',
    date: 'Verified Credential',
    tag: 'SECURITY OPS & THREATS',
    accent: '#38BDF8',
    image: '/assets/certificates/google-foundations-cybersecurity.png',
  },
  {
    id: 'cert-03',
    code: 'CERT // DEVOPS WORKSHOP',
    title: 'DevOps Workshop',
    issuer: 'CoreXtech // ID: CERT-16DD61C3',
    date: 'August 3, 2025',
    tag: 'DEVOPS & AUTOMATION',
    accent: '#38BDF8',
    image: '/assets/certificates/corextech-devops-workshop.png',
  },
  {
    id: 'cert-04',
    code: 'CERT // INTERNSHIP RECORD',
    title: 'Linux Admin Internship',
    issuer: 'CoreXtech IT Services Pvt. Ltd',
    date: 'May 29, 2025 – October 10, 2025',
    tag: 'LINUX & INFRASTRUCTURE',
    accent: '#6D28D9',
    image: '/assets/certificates/corextech-linux-internship.png',
  },
];

const ARSENAL_MASK = {
  maskImage: 'linear-gradient(180deg, transparent 0%, #000 14%, #000 90%, transparent 100%)',
  WebkitMaskImage:
    'linear-gradient(180deg, transparent 0%, #000 14%, #000 90%, transparent 100%)',
};

export default function Arsenal() {
  const { playSfx } = useAudio();
  const [selectedTool, setSelectedTool] = useState(null);
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    if (!activeCert) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeCert]);

  const handleSelectTool = (tool) => {
    playSfx?.('click');
    setSelectedTool(tool);
  };

  const handleCloseDialog = () => {
    playSfx?.('click');
    setSelectedTool(null);
  };

  const openCertModal = (cert) => {
    playSfx?.('click');
    setActiveCert(cert);
  };

  const closeCertModal = () => {
    playSfx?.('click');
    setActiveCert(null);
  };

  return (
    <section
      id="arsenal"
      className="relative min-h-screen bg-transparent overflow-x-clip pt-16 sm:pt-20 pb-24 sm:pb-32"
    >
      <style>{`
        @keyframes arsenalPoseFloat {
          0%, 100% {
            transform: translate3d(0px, 0px, 0) rotate(0deg);
          }
          25% {
            transform: translate3d(-4px, -5px, 0) rotate(-1.5deg);
          }
          50% {
            transform: translate3d(0px, -2px, 0) rotate(0deg);
          }
          75% {
            transform: translate3d(4px, -6px, 0) rotate(1.5deg);
          }
        }
        @keyframes dialogPopIn {
          from {
            opacity: 0;
            transform: translateY(8px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .arsenal-pose-motion {
          transform-origin: 50% 90%;
          animation: arsenalPoseFloat 3.1s ease-in-out infinite;
          will-change: transform;
        }
        .arsenal-dialog-enter {
          animation: dialogPopIn 220ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .arsenal-pose-motion,
          .arsenal-dialog-enter {
            animation: none;
          }
        }
      `}</style>

      {/* Distinct Arsenal Background: Asymmetric Violet Wash + Subtle Tactical Grid + Dual Spiritual Pressure */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={ARSENAL_MASK}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 58% at 18% 28%, rgba(109, 40, 217, 0.24) 0%, rgba(76, 29, 149, 0.1) 52%, transparent 78%), radial-gradient(ellipse 60% 65% at 82% 66%, rgba(56, 189, 248, 0.11) 0%, rgba(109, 40, 217, 0.18) 48%, transparent 76%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(196, 181, 253, 0.11) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.08) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      {/* Primary Spiritual Pressure Anchored Toward Right Character Stage */}
      <SpiritualPressure
        prefix="arsenalReiatsuRight"
        intensity={0.78}
        centerX="78%"
        centerY="58%"
        maskStyle={ARSENAL_MASK}
      />

      {/* Secondary Subtle Spiritual Pressure Pulse on Upper-Left Arsenal Zone */}
      <SpiritualPressure
        prefix="arsenalReiatsuLeft"
        intensity={0.38}
        centerX="26%"
        centerY="32%"
        maskStyle={ARSENAL_MASK}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <Reveal variant="comic-pop" delay={0} className="mb-10 sm:mb-12 space-y-2">
          <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[#38BDF8]">
            {'04. ARSENAL // CLICK ANY TOOL TO TRIGGER DIALOG'}
          </p>
          <h2
            className="chromatic-title leading-[0.88] text-[#F5F5F7] uppercase"
            style={{ fontSize: 'clamp(3rem, 6.5vw, 5.5rem)' }}
          >
            TECH STACK
            <br />
            &amp; ARSENAL
          </h2>
          <p className="font-mono text-xs text-zinc-400 pt-1">
            {'▸ Select any module on the left to inspect Aizen’s field note.'}
          </p>
        </Reveal>

        {/* Main Split: 3 Arsenal Cards on Left (7 cols), Larger Aizen + Dialog on Right (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN: 3 ARSENAL BOXES */}
          <div className="lg:col-span-7 space-y-7">
            {ARSENAL_DECKS.map((deck, idx) => (
              <Reveal key={deck.id} variant="comic-pop" delay={idx * 90}>
                <article
                  className="bg-[#0E0E13] text-[#F5F5F7] border-2 border-[#0B0B0E]"
                  style={{ boxShadow: `8px 8px 0 ${deck.accent}` }}
                >
                  {/* Top Bar */}
                  <div className="flex items-center justify-between bg-[#F5F5F7] text-[#0B0B0E] px-5 py-2 border-b-2 border-[#0B0B0E] font-mono text-[11px] font-bold tracking-widest uppercase">
                    <span>{`${deck.id} // ${deck.code}`}</span>
                    <span
                      className="px-2 py-0.5 text-[10px] font-bold"
                      style={{
                        backgroundColor: deck.accent,
                        color: deck.accent === '#38BDF8' ? '#0B0B0E' : '#F5F5F7',
                      }}
                    >
                      {`${deck.tools.length} TOOLS`}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 space-y-4">
                    <h3
                      className="font-display text-2xl sm:text-3xl tracking-wide text-[#F5F5F7] uppercase leading-none"
                      style={{ textShadow: `2px 0 0 ${deck.accent}` }}
                    >
                      {deck.title}
                    </h3>

                    <div className="flex flex-wrap gap-2.5 pt-1">
                      {deck.tools.map((tool) => {
                        const isSelected = selectedTool?.name === tool.name;
                        return (
                          <button
                            key={tool.name}
                            type="button"
                            onClick={() => handleSelectTool(tool)}
                            aria-pressed={isSelected}
                            className={`font-mono text-xs font-bold tracking-wide px-3.5 py-2 border-2 transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#6D28D9] text-[#F5F5F7] border-[#38BDF8] shadow-[3px_3px_0_#38BDF8] -translate-y-0.5'
                                : 'bg-[#16161E] text-zinc-200 border-zinc-700 hover:border-[#F5F5F7] hover:text-[#F5F5F7] hover:bg-[#1F1F2B]'
                            }`}
                          >
                            {tool.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* RIGHT COLUMN: BIGGER AIZEN IMAGE + DYNAMIC DIALOG BOX */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="relative flex flex-col items-center justify-end min-h-[440px] sm:min-h-[540px] pt-4">
              {/* Speech / Dialog Box (Updates when any skill chip is clicked) */}
              {selectedTool && (
                <div
                  key={selectedTool.name}
                  role="status"
                  aria-live="polite"
                  className="arsenal-dialog-enter relative z-20 w-full max-w-md mb-4 bg-[#F5F5F7] text-[#0B0B0E] border-2 border-[#0B0B0E] shadow-[8px_8px_0_#6D28D9] p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs font-extrabold tracking-widest uppercase text-[#5B21B6]">
                      {`// ${selectedTool.name.toUpperCase()}`}
                    </span>
                    <button
                      type="button"
                      onClick={handleCloseDialog}
                      aria-label="Close dialog box"
                      className="w-6 h-6 flex items-center justify-center rounded-full bg-[#0B0B0E] text-[#F5F5F7] hover:bg-[#6D28D9] font-mono text-xs font-bold cursor-pointer transition-colors"
                    >
                      {'×'}
                    </button>
                  </div>

                  <p className="font-sans text-sm sm:text-[15px] font-medium leading-relaxed text-[#0B0B0E]">
                    {selectedTool.quote}
                  </p>

                  {/* Bottom Speech Tail */}
                  <span
                    aria-hidden="true"
                    className="hidden lg:block absolute -bottom-3 right-14 w-0 h-0 border-x-[10px] border-x-transparent border-t-[12px] border-t-[#0B0B0E]"
                  />
                </div>
              )}

              {/* Reiatsu Aura Behind Bigger Pose Image */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 w-72 h-72 sm:w-88 sm:h-88 rounded-full blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(109, 40, 217, 0.55) 0%, rgba(56, 189, 248, 0.2) 55%, transparent 75%)',
                }}
              />

              {/* Bigger Aizen Character Image */}
              <img
                src="/assets/img/pose.png"
                alt="Sosuke Aizen"
                draggable={false}
                className="arsenal-pose-motion relative z-10 w-64 sm:w-80 lg:w-[360px] h-auto object-contain drop-shadow-[0_0_26px_rgba(109,40,217,0.8)] select-none"
              />
            </div>
          </div>
        </div>

        {/* CERTIFICATES & VERIFIED CREDENTIALS SUB-SECTION */}
        <div className="mt-16 sm:mt-20 pt-10 border-t border-zinc-800/90 space-y-7">
          <Reveal variant="slide-up" delay={0} className="space-y-1.5">
            <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[#C4B5FD]">
              {'CREDENTIALS // VERIFIED CERTIFICATES'}
            </p>
            <h3
              className="font-display text-3xl sm:text-4xl tracking-wide text-[#F5F5F7] uppercase leading-none"
              style={{ textShadow: '2px 0 0 #6D28D9' }}
            >
              CERTIFICATES &amp; TRAINING
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CERTIFICATES.map((cert, idx) => (
              <Reveal key={cert.id} variant="comic-pop" delay={idx * 80} className="flex">
                <article
                  className="w-full flex flex-col justify-between bg-[#0E0E13] text-[#F5F5F7] border-2 border-[#0B0B0E]"
                  style={{ boxShadow: `6px 6px 0 ${cert.accent}` }}
                >
                  <div>
                    <div className="flex items-center justify-between bg-[#F5F5F7] text-[#0B0B0E] px-4 py-1.5 border-b-2 border-[#0B0B0E] font-mono text-[10px] font-bold tracking-widest uppercase">
                      <span>{cert.code}</span>
                      <span className="text-[#5B21B6]">{cert.date}</span>
                    </div>

                    <div className="p-5 space-y-2.5">
                      <span className="inline-block font-mono text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 bg-[#16161E] text-[#38BDF8] border border-zinc-700">
                        {cert.tag}
                      </span>
                      <h4 className="font-sans text-sm sm:text-base font-bold text-[#F5F5F7] leading-snug">
                        {cert.title}
                      </h4>
                      <p className="font-mono text-xs text-zinc-400 leading-relaxed">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2">
                    <button
                      type="button"
                      onClick={() => openCertModal(cert)}
                      className="comic-btn w-full bg-[#6D28D9] hover:bg-[#5B21B6] text-[#F5F5F7] border border-[#F5F5F7] font-mono text-[10px] font-bold tracking-wider uppercase px-3 py-2 cursor-pointer"
                    >
                      {'INSPECT CERTIFICATE ↗'}
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* CERTIFICATE PREVIEW MODAL */}
      {activeCert && (
        <div
          className="fixed inset-0 z-[999] bg-[#0B0B0E]/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={closeCertModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="arsenal-cert-modal-title"
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0E0E13] text-[#F5F5F7] border-2 border-[#F5F5F7] shadow-[10px_10px_0_#6D28D9]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-[#F5F5F7] text-[#0B0B0E] px-5 py-2.5 font-mono text-xs font-bold tracking-widest uppercase border-b-2 border-[#0B0B0E]">
              <span id="arsenal-cert-modal-title" className="truncate">
                {`${activeCert.title.toUpperCase()} // ${activeCert.issuer}`}
              </span>
              <button
                type="button"
                onClick={closeCertModal}
                className="shrink-0 bg-[#0B0B0E] text-[#F5F5F7] hover:bg-[#6D28D9] px-2.5 py-1 text-[11px] cursor-pointer"
              >
                {'CLOSE [ESC] ✕'}
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-4">
              <div className="bg-[#07070A] border-2 border-zinc-800 p-2 flex items-center justify-center">
                <img
                  src={activeCert.image}
                  alt={activeCert.title}
                  className="w-full max-h-[68vh] object-contain select-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-zinc-300">
                <div>
                  <span className="text-[#38BDF8] font-bold">{activeCert.issuer}</span>
                  <span className="text-zinc-500">{` // ${activeCert.date}`}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}