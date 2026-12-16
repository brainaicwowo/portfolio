import { useEffect, useState } from 'react';
import { useAudio } from '../../context/AudioContext';

const NAV_ITEMS = [
  { num: '01.', label: 'ABOUT', href: '#about', id: 'about' },
  { num: '02.', label: 'EXPERIENCE', href: '#experience', id: 'experience' },
  { num: '03.', label: 'PROJECTS', href: '#projects', id: 'projects' },
  { num: '04.', label: 'ARSENAL', href: '#arsenal', id: 'arsenal' },
  { num: '05.', label: 'CONTACT', href: '#contact', id: 'contact' },
];

function formatIstClock(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    return date.toTimeString().slice(0, 8);
  }
}

export default function Navbar({ onOpenGate, activeSection }) {
  const { soundOn, toggleSound, unlock } = useAudio();
  const [scrollSection, setScrollSection] = useState('about');
  const [istTime, setIstTime] = useState(() => formatIstClock());
  const [menuOpen, setMenuOpen] = useState(false);

  const currentSection = activeSection || scrollSection;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIstTime(formatIstClock());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const sectionEls = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sectionEls.length) return undefined;

    const handleScroll = () => {
      const scrollMarker = window.scrollY + 180;
      let matched = sectionEls[0].id;
      for (const el of sectionEls) {
        if (el.offsetTop <= scrollMarker) {
          matched = el.id;
        }
      }
      setScrollSection(matched);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    unlock?.();
    setScrollSection(id);
    setMenuOpen(false);
  };

  const handleOpenGate = () => {
    unlock?.();
    setMenuOpen(false);
    onOpenGate?.();
  };

  const handleToggleSound = () => {
    toggleSound?.();
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0B0B0E]/95 backdrop-blur-md border-b border-zinc-800/90 text-[#F5F5F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
        {/* Left: White Brand Box + Navi Mumbai IST Clock */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <a
            href="#top"
            onClick={() => unlock?.()}
            style={{ boxShadow: '4px 4px 0 #6D28D9' }}
            className="inline-flex items-center gap-2 bg-[#F5F5F7] text-[#0B0B0E] border-2 border-[#0B0B0E] px-3 py-1 font-display text-lg sm:text-xl tracking-wider uppercase transition-transform hover:-translate-y-0.5"
          >
            <span className="inline-block w-2.5 h-2.5 bg-[#6D28D9]" />
            <span>{'BRAINAIC'}</span>
          </a>

          <div className="hidden sm:flex items-center gap-2.5 font-mono text-[10px] leading-tight tracking-wider uppercase select-none">
            <span className="w-2 h-2 rounded-full bg-[#38BDF8] shrink-0" />
            <span className="text-zinc-400">
              <strong className="block text-[#F5F5F7] font-bold">{'NAVI'}</strong>
              <span>{'MUMBAI'}</span>
            </span>
            <span className="text-zinc-600 text-xs">{'//'}</span>
            <span className="text-zinc-400">
              <strong className="block text-[#F5F5F7] font-bold">{istTime}</strong>
              <span>{'IST'}</span>
            </span>
          </div>
        </div>

        {/* Center: Numbered Section Tabs */}
        <nav aria-label="Section navigation" className="hidden lg:flex items-center gap-2 xl:gap-3">
          {NAV_ITEMS.map((item) => {
            const isActive = currentSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                style={isActive ? { boxShadow: '3px 3px 0 #38BDF8' } : undefined}
                className={`px-3 py-1.5 font-mono text-xs font-bold tracking-wider uppercase transition-all ${
                  isActive
                    ? 'bg-[#6D28D9] text-[#F5F5F7] border border-[#F5F5F7]'
                    : 'text-zinc-300 hover:text-[#F5F5F7] border border-transparent'
                }`}
              >
                <span className="text-[#38BDF8]">{item.num}</span> <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right: GATE + Audio Toggle (🔊 / 🔇) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleOpenGate}
            className="w-12 h-11 flex flex-col items-center justify-center bg-[#0E0E13] hover:bg-[#161620] text-[#F5F5F7] border border-zinc-700 hover:border-[#38BDF8] font-mono leading-none cursor-pointer transition-colors"
            title="Reopen Gate"
          >
            <span className="text-[9px] font-bold tracking-widest uppercase">{'GATE'}</span>
            <span className="text-xs text-[#38BDF8] mt-0.5">{'↻'}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={soundOn ? 'Mute background audio' : 'Unmute background audio'}
            aria-pressed={!soundOn}
            title={soundOn ? 'Audio On (Click to Mute)' : 'Muted (Click to Unmute)'}
            style={{ boxShadow: '3px 3px 0 #38BDF8' }}
            className={`w-12 h-11 flex items-center justify-center border border-[#38BDF8] text-base cursor-pointer transition-all ${
              soundOn
                ? 'bg-[#6D28D9] hover:bg-[#5B21B6] text-[#F5F5F7]'
                : 'bg-[#16161E] hover:bg-[#222230] text-zinc-400'
            }`}
          >
            {soundOn ? '🔊' : '🔇'}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            className="lg:hidden h-11 px-3 flex items-center justify-center bg-[#F5F5F7] text-[#0B0B0E] border-2 border-[#0B0B0E] font-mono text-xs font-bold cursor-pointer"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Section Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-[#0E0E13] border-t border-zinc-800 px-4 py-3 space-y-2">
          <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400 pb-2 border-b border-zinc-800">
            <span>{'NAVI MUMBAI'}</span>
            <span className="text-[#38BDF8] font-bold">{`${istTime} IST`}</span>
          </div>
          <nav aria-label="Mobile section navigation" className="flex flex-col space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = currentSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 font-mono text-xs font-bold tracking-wider uppercase ${
                    isActive
                      ? 'bg-[#6D28D9] text-[#F5F5F7] border border-[#38BDF8]'
                      : 'text-zinc-300 hover:text-[#38BDF8]'
                  }`}
                >
                  <span className="text-[#38BDF8]">{item.num}</span> <span>{item.label}</span>
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}