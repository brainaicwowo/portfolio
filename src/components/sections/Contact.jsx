import { useState } from 'react';
import { useAudio } from '../../context/AudioContext';
import Reveal from '../ui/Reveal';
import SpiritualPressure from '../ui/SpiritualPressure';

const EMAIL = 'prathameshshingade2094@gmail.com';
const RESUME_PATH = '/assets/Prathamesh_Shingade_Resume.pdf';

const SOCIAL_LINKS = [
  {
    id: 'tryhackme',
    label: 'TryHackMe',
    href: 'https://tryhackme.com/p/brainaic',
    accent: '#6D28D9',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/prathameshshingade',
    accent: '#38BDF8',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/brainaicwowo',
    accent: '#6D28D9',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/https_prathamesh_',
    accent: '#38BDF8',
  },
];

const CONTACT_MASK = {
  maskImage: 'linear-gradient(180deg, transparent 0%, #000 16%, #000 100%)',
  WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 16%, #000 100%)',
};

export default function Contact() {
  const { playSfx } = useAudio();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    playSfx?.('click');
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = EMAIL;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="contact"
      className="relative bg-transparent overflow-x-clip pt-16 sm:pt-20 pb-24 sm:pb-32"
    >
      <SpiritualPressure
        prefix="contactReiatsu"
        intensity={0.72}
        centerX="50%"
        centerY="55%"
        maskStyle={CONTACT_MASK}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        <Reveal variant="comic-pop" delay={0}>
          <div className="bg-[#0E0E13] text-[#F5F5F7] border-2 border-[#0B0B0E] shadow-[10px_10px_0_#6D28D9] overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#F5F5F7] text-[#0B0B0E] px-5 py-2 border-b-2 border-[#0B0B0E] font-mono text-[11px] font-bold tracking-widest uppercase">
              <span>{'05. CONTACT // STATIC TRANSMISSION CHANNEL'}</span>
              <span className="text-[#5B21B6]">{EMAIL}</span>
            </div>

            <div className="p-6 sm:p-10 space-y-7">
              <div className="max-w-2xl space-y-3">
                <h2
                  className="chromatic-title leading-[0.9] text-[#F5F5F7] uppercase"
                  style={{ fontSize: 'clamp(2.6rem, 6vw, 4.8rem)' }}
                >
                  INITIATE CONTACT
                </h2>
                <p className="font-sans text-sm sm:text-base text-zinc-300 leading-relaxed">
                  Open to cybersecurity internships, VAPT / offensive security roles, Linux &amp; SOC collaborations, and engineering projects. Reach out directly through any channel below.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-3.5 pt-1">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    style={{ boxShadow: `4px 4px 0 ${item.accent}` }}
                    className="comic-btn inline-flex items-center gap-1.5 bg-[#14141C] hover:bg-[#1C1C28] text-[#F5F5F7] border-2 border-[#F5F5F7] font-mono text-xs sm:text-sm font-bold tracking-wide px-5 py-3 transition-transform hover:-translate-y-0.5"
                  >
                    <span>{item.label}</span>
                    <span className="text-[#38BDF8]">{'↗'}</span>
                  </a>
                ))}

                <a
                  href={RESUME_PATH}
                  download="Prathamesh_Shingade_Resume.pdf"
                  style={{ boxShadow: '4px 4px 0 #6D28D9' }}
                  className="comic-btn inline-flex items-center gap-1.5 bg-[#F5F5F7] hover:bg-white text-[#0B0B0E] border-2 border-[#0B0B0E] font-mono text-xs sm:text-sm font-bold tracking-wide px-5 py-3 transition-transform hover:-translate-y-0.5"
                >
                  <span>Download Resume</span>
                  <span>{'↓'}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className={`inline-flex items-center gap-2 rounded-full border-2 font-mono text-xs sm:text-sm font-bold tracking-wide px-5 py-3 cursor-pointer transition-all ${
                    copied
                      ? 'bg-[#38BDF8] text-[#0B0B0E] border-[#F5F5F7]'
                      : 'bg-[#0B0B0E]/90 hover:bg-[#38BDF8]/15 text-[#38BDF8] border-[#38BDF8]'
                  }`}
                >
                  <span>{copied ? 'Copied Email ✓' : 'Copy Email'}</span>
                </button>
              </div>

              <div className="pt-4 border-t border-zinc-800/90 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-zinc-400">
                <span>
                  {'DIRECT MAIL: '}
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-[#38BDF8] hover:underline underline-offset-4"
                  >
                    {EMAIL}
                  </a>
                </span>
                <span className="text-[#C4B5FD]">
                  {copied ? '▸ Copied prathameshshingade2094@gmail.com to clipboard' : '▸ Static build — instant client copy'}
                </span>
              </div>

              {/* Back to Top Button at the Bottom of Contact */}
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleBackToTop}
                  style={{ boxShadow: '4px 4px 0 #38BDF8' }}
                  className="comic-btn inline-flex items-center gap-2 bg-[#6D28D9] hover:bg-[#5B21B6] text-[#F5F5F7] border-2 border-[#F5F5F7] font-mono text-xs font-bold tracking-wider uppercase px-5 py-2.5 cursor-pointer transition-transform hover:-translate-y-0.5"
                >
                  <span>{'BACK TO TOP'}</span>
                  <span>{'↑'}</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}