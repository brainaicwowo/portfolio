import { useEffect, useState } from 'react';
import { useAudio } from '../../context/AudioContext';
import Reveal from '../ui/Reveal';
import ScrollSlide from '../ui/ScrollSlide';
import SpiritualPressure from '../ui/SpiritualPressure';

const EDUCATION_ITEMS = [
  {
    period: '2024 – 2028',
    degree: 'B.E. in Computer Engineering',
    institutionLines: ['Saraswati College of Engineering, Kharghar'],
    badge: 'CGPA 7.78 // SEM 6',
    active: true,
  },
  {
    period: '2022 – 2024',
    degree: 'Higher Secondary Certificate (HSC)',
    institutionLines: ['St. Joseph High School & Jr. College,', 'Kalamboli'],
    badge: '75.83%',
    active: false,
  },
  {
    period: '2022',
    degree: 'Secondary School Certificate (SSC)',
    institutionLines: ['St. Joseph High School & Jr. College,', 'Kalamboli'],
    badge: '77.20%',
    active: false,
  },
];

const EXPERIENCE_ITEMS = [
  {
    index: '01',
    period: 'MAY 29, 2025 – OCT 10, 2025 // REMOTE',
    role: 'LINUX ADMIN INTERN',
    company: 'CoreXtech IT Services Pvt. Ltd',
    type: 'Production Linux & Infrastructure Operations',
    description:
      'Completed a 5-month remote systems administration internship managing production Linux infrastructure, deploying full-stack web environments, and enforcing server-side security protocols across engineering workflows.',
    highlights: [
      'Provisioned, configured, and maintained LAMP (Linux, Apache, MySQL, PHP) stacks for production web deployments.',
      'Applied OS security patches, hardened SSH & service permissions, and enforced baseline server security protocols.',
      'Diagnosed and resolved Linux system bottlenecks, service failures, and network connectivity issues under strict deadlines.',
      'Administered MySQL databases—executing structured backups, query optimizations, and role-based user access controls.',
      'Streamlined website deployment pipelines, runtime maintenance, and server resource performance tuning.',
    ],
    tags: [
      'LINUX ADMIN',
      'LAMP STACK',
      'SECURITY HARDENING',
      'MYSQL',
      'APACHE',
      'NETWORKING',
      'TROUBLESHOOTING',
    ],
    certificate: {
      title: 'CERTIFICATE OF INTERNSHIP // LINUX ADMIN INTERN',
      issuer: 'CoreXtech IT Services Pvt. Ltd',
      date: 'May 29, 2025 – October 10, 2025',
      image: '/assets/certificates/corextech-linux-internship.png',
    },
  },
];

const DIAGONAL_SPLIT = 'polygon(44% 0, 100% 0, 100% 100%, 60% 100%)';

export default function Experience() {
  const { playSfx } = useAudio();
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
      id="experience"
      className="relative min-h-screen bg-transparent overflow-x-clip pt-16 sm:pt-20 pb-20 sm:pb-28"
    >
      <style>{`
        @keyframes expPoseSway {
          0%, 100% {
            transform: translate3d(0px, 0px, 0) rotate(0deg);
          }
          25% {
            transform: translate3d(-3px, -3px, 0) rotate(-1.5deg);
          }
          50% {
            transform: translate3d(0px, -2px, 0) rotate(0deg);
          }
          75% {
            transform: translate3d(3px, -4px, 0) rotate(1.5deg);
          }
        }
        .exp-pose-motion {
          transform-origin: 50% 90%;
          animation: expPoseSway 2.8s ease-in-out infinite;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .exp-pose-motion { animation: none; }
        }
      `}</style>

      {/* Right Diagonal Reiatsu Purple + Halftone Panel */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          clipPath: DIAGONAL_SPLIT,
          background:
            'linear-gradient(180deg, rgba(91, 33, 182, 0.92) 0%, rgba(91, 33, 182, 0.92) 72%, rgba(91, 33, 182, 0) 100%)',
        }}
      >
        <div
          className="absolute inset-0 bg-halftone opacity-35"
          style={{
            maskImage: 'linear-gradient(180deg, #000 0%, #000 68%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(180deg, #000 0%, #000 68%, transparent 100%)',
          }}
        />
      </div>

      {/* Upward Spiritual Pressure Flow */}
      <SpiritualPressure
        prefix="expReiatsu"
        intensity={0.9}
        centerX="52%"
        centerY="50%"
        maskStyle={{
          maskImage: 'linear-gradient(180deg, #000 0%, #000 72%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(180deg, #000 0%, #000 72%, transparent 100%)',
        }}
      />

      {/* Continuous Diagonal Cyan Accent Line */}
      <div
        className="hidden lg:block absolute inset-0 pointer-events-none z-0"
        style={{
          clipPath: 'polygon(43.8% 0, 44.15% 0, 60.15% 100%, 59.8% 100%)',
          background:
            'linear-gradient(180deg, rgba(56, 189, 248, 0.65) 0%, rgba(56, 189, 248, 0.55) 70%, rgba(56, 189, 248, 0) 100%)',
        }}
      />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        {/* Top Section Header (Crosses from Left Black Zone -> Right Purple Zone on scroll) */}
        <ScrollSlide className="mb-10 sm:mb-12">
          <div className="space-y-2">
            <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[#38BDF8]">
              {'02. EXPERIENCE // ORIGIN & TRACK RECORD'}
            </p>
            <h2
              className="chromatic-title leading-[0.88] text-[#F5F5F7] uppercase"
              style={{ fontSize: 'clamp(3rem, 6.5vw, 5.5rem)' }}
            >
              EXPERIENCE
              <br />
              &amp; EDUCATION
            </h2>
          </div>
        </ScrollSlide>

        {/* 12-Column Staggered Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT 4 COLUMNS: EDUCATION // TIMELINE CARD (Lifted into upper-left space) */}
          <Reveal variant="comic-pop" delay={80} className="lg:col-span-4 lg:-mt-28">
            <div className="relative bg-[#F5F5F7] text-[#0B0B0E] border-2 border-[#0B0B0E] shadow-[8px_8px_0_#0B0B0E] overflow-hidden">
              {/* Black Card Header */}
              <div className="flex items-center justify-between bg-[#0B0B0E] text-[#F5F5F7] px-4 py-2 font-mono text-[11px] font-bold tracking-widest uppercase">
                <span>{'EDUCATION // TIMELINE'}</span>
                <span className="text-[#38BDF8]">EDU</span>
              </div>

              {/* Vertical Timeline Items */}
              <div className="p-5 sm:p-6 pb-16 sm:pb-20">
                <div className="relative pl-7 space-y-6 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-zinc-300">
                  {EDUCATION_ITEMS.map((item, idx) => (
                    <Reveal
                      key={item.degree}
                      variant="slide-up"
                      delay={idx * 100}
                      threshold={0.08}
                      className="relative space-y-1.5"
                    >
                      {/* Timeline Node Dot */}
                      <span
                        className={`absolute -left-7 top-1 w-6 h-6 border-2 border-[#0B0B0E] flex items-center justify-center font-mono text-[10px] font-bold ${
                          item.active
                            ? 'bg-[#0B0B0E] text-[#38BDF8]'
                            : 'bg-[#6D28D9] text-[#F5F5F7]'
                        }`}
                      >
                        {item.active ? '●' : '◆'}
                      </span>

                      <p
                        className={`font-mono text-[11px] font-bold tracking-wider uppercase ${
                          item.active ? 'text-[#5B21B6]' : 'text-zinc-600'
                        }`}
                      >
                        {item.period}
                      </p>

                      <h3 className="font-sans text-sm sm:text-[15px] font-bold text-[#0B0B0E] leading-snug">
                        {item.degree}
                      </h3>

                      <p className="font-sans text-xs italic text-zinc-700 leading-relaxed">
                        {item.institutionLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </p>

                      <div className="pt-1">
                        <span className="inline-block font-mono text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full border border-[#0B0B0E] bg-white text-[#0B0B0E]">
                          {item.badge}
                        </span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              {/* Shifted-Up Character Cutout */}
              <img
                src="/assets/img/sitting.png"
                alt="Sosuke Aizen"
                draggable={false}
                className="exp-pose-motion pointer-events-none select-none absolute bottom-2 sm:bottom-3 right-1 w-32 sm:w-36 h-auto object-contain drop-shadow-[0_0_14px_rgba(109,40,217,0.45)]"
              />
            </div>
          </Reveal>

          {/* RIGHT 8 COLUMNS: EXPERIENCE PANEL */}
          <div className="lg:col-span-8 space-y-6">
            {EXPERIENCE_ITEMS.map((exp, idx) => (
              <Reveal key={exp.index} variant="comic-pop" delay={140 + idx * 120}>
                <article className="bg-[#0E0E13] text-[#F5F5F7] border-2 border-[#0B0B0E] shadow-[8px_8px_0_#0B0B0E]">
                  {/* Top Off-White Editorial Bar */}
                  <div className="flex items-center justify-between bg-[#F5F5F7] text-[#0B0B0E] px-5 py-2 border-b-2 border-[#0B0B0E] font-mono text-[11px] font-bold tracking-widest uppercase">
                    <span>{`${exp.index} // ${exp.period}`}</span>
                    <span className="w-2 h-2 rounded-full bg-[#6D28D9]" />
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-8 space-y-5">
                    <div className="space-y-1.5">
                      <h3
                        className="font-display text-3xl sm:text-4xl tracking-wide text-[#F5F5F7] uppercase leading-none"
                        style={{ textShadow: '2px 0 0 #6D28D9' }}
                      >
                        {exp.role}
                      </h3>
                      <p className="font-mono text-xs sm:text-sm font-bold text-[#38BDF8]">
                        {`@ ${exp.company} `}
                        <span className="text-zinc-400 font-normal">{`(${exp.type})`}</span>
                      </p>
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Key Responsibilities & Deliverables */}
                    <div className="border-t border-zinc-800/90 pt-4 space-y-2.5">
                      <p className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-[#C4B5FD]">
                        {'KEY OPERATIONS & DELIVERABLES'}
                      </p>
                      <ul className="space-y-2">
                        {exp.highlights.map((point) => (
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

                    {/* Footer: Tech Tags + View Certificate CTA */}
                    <div className="pt-3 border-t border-zinc-800/90 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 bg-[#16161E] text-zinc-200 border border-zinc-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {exp.certificate && (
                        <button
                          type="button"
                          onClick={() => openCertModal(exp.certificate)}
                          className="comic-btn bg-[#6D28D9] hover:bg-[#5B21B6] text-[#F5F5F7] border border-[#F5F5F7] font-mono text-[11px] font-bold tracking-wider uppercase px-4 py-2 cursor-pointer"
                        >
                          {'VIEW CERTIFICATE ↗'}
                        </button>
                      )}
                    </div>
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
          aria-labelledby="cert-modal-title"
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0E0E13] text-[#F5F5F7] border-2 border-[#F5F5F7] shadow-[10px_10px_0_#6D28D9]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-[#F5F5F7] text-[#0B0B0E] px-5 py-2.5 font-mono text-xs font-bold tracking-widest uppercase border-b-2 border-[#0B0B0E]">
              <span id="cert-modal-title" className="truncate">
                {activeCert.title}
              </span>
              <button
                type="button"
                onClick={closeCertModal}
                className="shrink-0 bg-[#0B0B0E] text-[#F5F5F7] hover:bg-[#6D28D9] px-2.5 py-1 text-[11px] cursor-pointer"
              >
                {'CLOSE [ESC] ✕'}
              </button>
            </div>

            {/* Certificate Image Preview */}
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