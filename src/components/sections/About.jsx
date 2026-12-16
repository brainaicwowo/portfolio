import { useEffect, useState } from 'react';
import { profile } from '../../data/portfolio';
import { useAudio } from '../../context/AudioContext';
import Reveal from '../ui/Reveal';
import SpiritualPressure from '../ui/SpiritualPressure';

const DOCTRINE_SLIDES = [
  {
    text: 'No one stands on the top of the world. Not you, not me, not even gods.',
    sub: 'No system is unbreakable. Every architecture has a blind spot waiting to be found.',
    frameAccent: '#6D28D9',
  },
  {
    text: 'Every defense rests on an assumption.',
    sub: 'Red teaming is finding the one that is wrong and reporting it before someone else does.',
    frameAccent: '#38BDF8',
  },
  {
    text: 'A log line is a confession.',
    sub: 'Detection is half of security. Linux Log Sentinel reads auth.log so attackers cannot stay quiet.',
    frameAccent: '#5B21B6',
  },
];

const DIAGONAL_SPLIT = 'polygon(60% 0, 100% 0, 100% 100%, 44% 100%)';

const TOP_BLEND_MASK = {
  WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.28) 14%, #000 30%, #000 100%)',
  maskImage: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.28) 14%, #000 30%, #000 100%)',
};

export default function About() {
  const { playSfx } = useAudio();
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);

  useEffect(() => {
    if (paused || DOCTRINE_SLIDES.length <= 1) return undefined;
    const timer = setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % DOCTRINE_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const handleOpenStory = () => setStoryOpen(true);
    window.addEventListener('open-origin-story', handleOpenStory);
    return () => window.removeEventListener('open-origin-story', handleOpenStory);
  }, []);

  useEffect(() => {
    if (!storyOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setStoryOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [storyOpen]);

  const activeQuote = DOCTRINE_SLIDES[quoteIdx];

  const handleQuoteNav = (nextIdx) => {
    playSfx?.('click');
    setQuoteIdx(nextIdx);
  };

  const openModal = () => {
    playSfx?.('click');
    setStoryOpen(true);
  };

  const closeModal = () => {
    playSfx?.('click');
    setStoryOpen(false);
  };

  return (
    <section
      id="about"
      className="relative min-h-[92vh] lg:min-h-screen bg-transparent overflow-hidden flex flex-col justify-between -mt-8 pt-22 sm:pt-28 pb-14 sm:pb-20"
    >
      <style>{`
        @keyframes aboutAizenLevitate {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes quoteTextFade {
          from { opacity: 0; transform: translateY(4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .doctrine-quote-anim {
          animation: quoteTextFade 280ms ease-out both;
        }
        @media (prefers-reduced-motion: reduce) {
          .doctrine-quote-anim { animation: none; }
        }
      `}</style>

      {/* Right Diagonal Reiatsu Purple + Halftone Panel */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          clipPath: DIAGONAL_SPLIT,
          background:
            'linear-gradient(155deg, rgba(91, 33, 182, 0.92) 0%, rgba(109, 40, 217, 0.95) 52%, rgba(76, 29, 149, 0.95) 100%)',
          ...TOP_BLEND_MASK,
        }}
      >
        <div className="absolute inset-0 bg-halftone opacity-35" />
      </div>

      {/* Continuous Vertical Spiritual Pressure */}
      <SpiritualPressure
        prefix="aboutReiatsu"
        intensity={1}
        centerX="50%"
        centerY="52%"
        maskStyle={TOP_BLEND_MASK}
      />

      {/* Diagonal Edge Accent Line */}
      <div
        className="hidden lg:block absolute inset-0 pointer-events-none z-0"
        style={{
          clipPath: 'polygon(59.8% 0, 60.15% 0, 44.15% 100%, 43.8% 100%)',
          background: '#38BDF8',
          opacity: 0.65,
          ...TOP_BLEND_MASK,
        }}
      />

      {/* Base Layer Watermark: Reiatsu Purple over dark void */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none select-none overflow-hidden"
      >
        <span
          className="font-display uppercase text-[#6D28D9] leading-[0.82] tracking-tight text-center opacity-90"
          style={{ fontSize: 'clamp(4.5rem, 15.5vw, 15rem)' }}
        >
          PRATHAMESH
        </span>
        <span
          className="font-display uppercase text-[#6D28D9] leading-[0.82] tracking-tight text-center opacity-90"
          style={{ fontSize: 'clamp(4.5rem, 15.5vw, 15rem)' }}
        >
          SHINGADE
        </span>
      </div>

      {/* Clipped Overlay Watermark: Pure Black inside the purple diagonal section */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none select-none overflow-hidden"
        style={{ clipPath: DIAGONAL_SPLIT }}
      >
        <span
          className="font-display uppercase text-[#0B0B0E] leading-[0.82] tracking-tight text-center"
          style={{ fontSize: 'clamp(4.5rem, 15.5vw, 15rem)' }}
        >
          PRATHAMESH
        </span>
        <span
          className="font-display uppercase text-[#0B0B0E] leading-[0.82] tracking-tight text-center"
          style={{ fontSize: 'clamp(4.5rem, 15.5vw, 15rem)' }}
        >
          SHINGADE
        </span>
      </div>

      {/* Center Full-Height Aizen Artwork (emerging.png) */}
      <div className="relative lg:absolute lg:inset-0 z-20 flex items-end justify-center pointer-events-none order-2 lg:order-none my-4 lg:my-0">
        <div
          className="relative flex items-end justify-center"
          style={{ animation: 'aboutAizenLevitate 4.2s ease-in-out infinite' }}
        >
          <div
            className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl bottom-12"
            style={{
              background:
                'radial-gradient(circle, rgba(237, 233, 254, 0.55) 0%, rgba(139, 92, 246, 0.35) 45%, transparent 72%)',
            }}
          />
          <img
            src="/assets/img/emerging.png"
            alt="Sosuke Aizen"
            draggable={false}
            className="relative z-10 max-h-[460px] sm:max-h-[580px] lg:max-h-[90vh] w-auto object-contain drop-shadow-[0_0_28px_rgba(109,40,217,0.75)] select-none"
          />
        </div>
      </div>

      {/* Foreground Editorial Content Container */}
      <div className="relative z-30 max-w-7xl w-full mx-auto px-4 sm:px-8 flex-1 flex flex-col justify-between gap-10">
        {/* Top Row: Left Issue Tag + Right Compact Clickable Story Box */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8">
          <Reveal variant="slide-up" delay={0} className="space-y-1">
            <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[#F5F5F7]">
              {'ISSUE #04 // ORIGIN STORY'}
            </p>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400">
              {profile.coordinates || '19.03°N, 73.03°E'}
            </p>
          </Reveal>

          <Reveal variant="comic-pop" delay={120} className="w-full lg:max-w-[490px]">
            <div
              role="button"
              tabIndex={0}
              aria-label="Open full origin story"
              onClick={openModal}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openModal();
                }
              }}
              className="group w-full bg-[#F5F5F7] text-[#0B0B0E] border-2 border-[#0B0B0E] shadow-[8px_8px_0_#0B0B0E] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[10px_10px_0_#0B0B0E] transition-all cursor-pointer text-left"
            >
              <div className="flex items-center justify-between bg-[#0B0B0E] text-[#F5F5F7] px-4 py-1.5 font-mono text-[11px] font-bold tracking-widest uppercase">
                <span>{'ABOUT // PRATHAMESH SHINGADE'}</span>
                <span className="text-[#38BDF8] group-hover:translate-x-0.5 transition-transform">
                  {'01 ↗'}
                </span>
              </div>

              <div className="relative p-5 sm:p-6 pb-7 space-y-3 overflow-hidden max-h-[245px]">
                <p className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-[#5B21B6]">
                  WHERE IT ALL BEGAN
                </p>

                <p className="font-sans text-xs sm:text-sm text-[#0B0B0E] leading-relaxed">
                  {'My journey into technology took an unexpected turn after completing my 12th grade, when a relative introduced me to the world of '}
                  <strong className="font-bold">Linux and Cloud Computing</strong>
                  {'. That conversation sparked my curiosity, leading me to enroll in an '}
                  <strong className="font-bold">
                    RHCSA (Red Hat Certified System Administrator)
                  </strong>
                  {' course.'}
                </p>

                <p className="font-sans text-xs sm:text-sm text-zinc-800 leading-relaxed">
                  {"Although I completed the course, I decided to postpone the certification exam until my final year of college, following my relative's advice. But the course opened a much bigger door than I initially expected..."}
                </p>

                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-12 pointer-events-none flex items-end justify-end px-5 pb-2"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(245, 245, 247, 0) 0%, rgba(245, 245, 247, 0.96) 72%, #F5F5F7 100%)',
                  }}
                >
                  <span className="font-mono text-[10px] font-bold tracking-widest uppercase text-[#5B21B6] group-hover:underline">
                    {'CLICK BOX TO CONTINUE READING ↗'}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom Row: Left Philosophy Carousel */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between">
          <Reveal variant="comic-pop" delay={200} className="w-full lg:max-w-[500px]">
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="w-full bg-[#F5F5F7] text-[#0B0B0E] border-2 border-[#0B0B0E] p-4 sm:p-5"
              style={{
                boxShadow: `8px 8px 0 ${activeQuote.frameAccent}`,
                transition: 'box-shadow 300ms ease',
              }}
            >
              <div className="flex items-stretch gap-4">
                <div
                  className="w-24 h-36 sm:w-28 sm:h-40 shrink-0 bg-gradient-to-b from-[#6D28D9] to-[#1E1B4B] border-2 border-[#0B0B0E] overflow-hidden flex items-end justify-center"
                  style={{
                    boxShadow: `3px 3px 0 ${activeQuote.frameAccent}`,
                    transition: 'box-shadow 300ms ease',
                  }}
                >
                  <img
                    src="/assets/img/pfp.png"
                    alt="Sosuke Aizen"
                    draggable={false}
                    className="w-full h-full object-cover object-top select-none"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between py-0.5 min-h-[9rem] sm:min-h-[10rem]">
                  <div key={quoteIdx} className="doctrine-quote-anim space-y-2">
                    <p className="font-sans text-base sm:text-lg font-bold leading-snug text-[#0B0B0E]">
                      {`"${activeQuote.text}"`}
                    </p>
                    <p className="font-mono text-[11px] leading-relaxed text-zinc-700">
                      {activeQuote.sub}
                    </p>
                  </div>

                  <div className="pt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {DOCTRINE_SLIDES.map((slide, idx) => (
                        <button
                          key={idx}
                          type="button"
                          aria-label={`Slide ${idx + 1}`}
                          onClick={() => handleQuoteNav(idx)}
                          className="w-2.5 h-2.5 rounded-full transition-colors cursor-pointer"
                          style={{
                            background: idx === quoteIdx ? slide.frameAccent : '#D4D4D8',
                          }}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold">
                      <button
                        type="button"
                        aria-label="Previous quote"
                        onClick={() =>
                          handleQuoteNav((quoteIdx - 1 + DOCTRINE_SLIDES.length) % DOCTRINE_SLIDES.length)
                        }
                        className="px-2 py-0.5 border border-[#0B0B0E] text-[#0B0B0E] hover:bg-[#0B0B0E] hover:text-[#F5F5F7] transition-colors cursor-pointer"
                      >
                        {'←'}
                      </button>
                      <button
                        type="button"
                        aria-label="Next quote"
                        onClick={() => handleQuoteNav((quoteIdx + 1) % DOCTRINE_SLIDES.length)}
                        className="px-2 py-0.5 border border-[#0B0B0E] text-[#0B0B0E] hover:bg-[#0B0B0E] hover:text-[#F5F5F7] transition-colors cursor-pointer"
                      >
                        {'→'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* FULL ORIGIN STORY POP-UP MODAL */}
      {storyOpen && (
        <div
          className="fixed inset-0 z-[999] bg-[#0B0B0E]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="origin-story-modal-title"
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#0E0E13] text-[#F5F5F7] border-2 border-[#F5F5F7] shadow-[10px_10px_0_#6D28D9]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between bg-[#F5F5F7] text-[#0B0B0E] px-5 py-2.5 font-mono text-xs font-bold tracking-widest uppercase border-b-2 border-[#0B0B0E]">
              <span id="origin-story-modal-title">{'ORIGIN STORY // PRATHAMESH SHINGADE'}</span>
              <button
                type="button"
                onClick={closeModal}
                className="bg-[#0B0B0E] text-[#F5F5F7] hover:bg-[#6D28D9] px-2.5 py-1 text-[11px] cursor-pointer"
              >
                {'CLOSE [ESC] ✕'}
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6 font-sans text-sm sm:text-[15px] text-zinc-300 leading-relaxed">
              <div className="space-y-3.5">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.2em] uppercase text-[#38BDF8]">
                  <span className="w-2 h-2 bg-[#38BDF8]" />
                  <span>WHERE IT ALL BEGAN</span>
                </div>

                <p>
                  {'My journey into technology took an unexpected turn after completing my 12th grade, when a relative introduced me to the world of '}
                  <strong className="text-[#F5F5F7] font-semibold">Linux and Cloud Computing</strong>
                  {'. That conversation sparked my curiosity, leading me to enroll in an '}
                  <strong className="text-[#38BDF8] font-semibold">
                    RHCSA (Red Hat Certified System Administrator)
                  </strong>
                  {' course.'}
                </p>

                <p>
                  {"Although I completed the course, I decided to postpone the certification exam until my final year of college, following my relative's advice. But the course opened a much bigger door than I initially expected."}
                </p>

                <p>
                  {'As I explored Linux beyond the course curriculum, I became increasingly curious about its architecture, capabilities, real-world applications, and the systems running behind the scenes. During this exploration, I discovered how extensively Linux is used in the field of '}
                  <strong className="text-[#C4B5FD] font-semibold">Cybersecurity</strong>
                  {'.'}
                </p>

                <p className="text-[#F5F5F7] font-medium">
                  That discovery caught my attention and eventually changed my direction.
                </p>

                <p>
                  {'What started as an interest in Linux and system administration—and continued through a '}
                  <strong className="text-[#F5F5F7] font-semibold">
                    6-month Linux Administrator Internship
                  </strong>
                  {'—gradually evolved into a deeper fascination with '}
                  <strong className="text-[#38BDF8] font-semibold">
                    Cybersecurity, Penetration Testing, and Red Team Operations
                  </strong>
                  {'. I began exploring security tools, experimenting with practical environments, and building projects to turn my curiosity into hands-on experience.'}
                </p>
              </div>

              <div className="border-t border-zinc-800" />

              <div className="space-y-3.5">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.2em] uppercase text-[#C4B5FD]">
                  <span className="w-2 h-2 bg-[#6D28D9]" />
                  <span>WHERE I STAND TODAY</span>
                </div>

                <p>
                  {"Today, I'm a third-year Computer Engineering student focused on developing my skills in "}
                  <strong className="text-[#F5F5F7] font-semibold">Offensive Security</strong>
                  {' while continuing to explore Linux, networking, and security automation—building tools like '}
                  <span className="font-mono text-xs text-[#38BDF8]">Linux Log Sentinel</span>
                  {' and '}
                  <span className="font-mono text-xs text-[#38BDF8]">ReconKit</span>
                  {' alongside hands-on labs on '}
                  <a
                    href="https://tryhackme.com/p/brainaic"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#38BDF8] underline underline-offset-4 hover:text-[#F5F5F7]"
                  >
                    TryHackMe
                  </a>
                  {'.'}
                </p>

                <p>
                  {'For me, this journey is still unfolding. Every system I explore, every tool I build, and every vulnerability I study adds another piece to the bigger picture.'}
                </p>

                <p className="font-mono text-xs sm:text-sm font-bold text-[#F5F5F7] border-l-2 border-[#38BDF8] pl-3.5 py-1.5 bg-[#38BDF8]/10">
                  {"It started with Linux. It led me to cybersecurity. And there's still much more to explore."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}