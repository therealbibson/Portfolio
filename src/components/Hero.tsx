import { ArrowDown, Download, Github, Linkedin } from 'lucide-react';
import { FaXTwitter } from 'react-icons/fa6';
import { PERSONAL_INFO } from '../data';
import avatarImg from '../assets/images/portfolio_pic.jpg';

interface HeroProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export default function Hero({ onOpenContact, onOpenResume }: HeroProps) {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="overview"
      data-dark-section
      className="on-dark relative overflow-hidden text-cream"
      style={{
        background:
          'linear-gradient(180deg, #15514f 0%, #0f3d3e 42%, #082a2b 78%, #051e1f 100%)',
      }}
    >
      {/* Full-screen portrait — fills the whole hero, fading into the teal */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Phones: picture fills the screen, face at the top */}
        <img
          src={avatarImg}
          alt=""
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[center_12%] lg:hidden"
        />
        {/* Desktop: full-height portrait anchored right, fading into the teal */}
        <img
          src={avatarImg}
          alt=""
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute right-0 top-0 hidden h-full w-auto max-w-none lg:block"
          style={{
            maskImage: 'linear-gradient(90deg, transparent 0%, black 38%)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 38%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(5,30,31,0.96) 0%, rgba(8,42,43,0.88) 34%, rgba(15,61,62,0.45) 58%, rgba(15,61,62,0.08) 82%, rgba(5,30,31,0.25) 100%), linear-gradient(0deg, rgba(5,30,31,0.92) 0%, rgba(5,30,31,0) 42%), linear-gradient(180deg, rgba(5,30,31,0.55) 0%, rgba(5,30,31,0) 26%)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-16 pt-28 sm:pt-36 pb-16 sm:pb-20 min-h-svh flex flex-col">
        {/* Eyebrow row */}
        <div className="fade-in relative z-10 flex flex-wrap items-center justify-between gap-3">
          <p className="eyebrow text-cream/75">{PERSONAL_INFO.title}</p>
          <p className="eyebrow hidden sm:block text-cream/75">{PERSONAL_INFO.location}</p>
        </div>

        {/* Monumental name with interlocking portrait */}
        <div className="relative mt-10 sm:mt-16" style={{ textShadow: '0 2px 30px rgba(5,30,31,0.55)' }}>
          <h1 className="relative z-10 font-display font-light leading-[0.92] tracking-[-0.015em] text-[clamp(4.2rem,13vw,11rem)]">
            <span className="fade-in block" style={{ animationDelay: '80ms' }}>Usman</span>
            <span className="fade-in block italic sm:pl-[12vw]" style={{ animationDelay: '180ms' }}>
              Abeeb
            </span>
          </h1>

        </div>

        {/* Headline + bio + actions */}
        <div className="relative z-10 mt-10 sm:mt-14 lg:max-w-[62%]">
          <p className="fade-in inline-flex items-center gap-2.5 text-[0.78rem] font-medium tracking-wide text-cream/90" style={{ animationDelay: '320ms' }}>
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-300 animate-pulse" />
            Available for new projects &amp; opportunities
          </p>

          <p
            className="fade-in mt-5 font-display font-light leading-[1.12] text-[clamp(1.9rem,5.2vw,3.4rem)]"
            style={{ animationDelay: '400ms' }}
          >
            Full-stack developer.{' '}
            <em className="italic">Founder, Centric Labs.</em>
          </p>

          <p className="fade-in mt-6 max-w-xl text-[0.98rem] sm:text-base leading-relaxed text-cream/85" style={{ animationDelay: '480ms' }}>
            {PERSONAL_INFO.bio}
          </p>

          <p className="fade-in eyebrow mt-7 text-cream/70 leading-loose" style={{ animationDelay: '540ms' }}>
            {PERSONAL_INFO.roles.join('  ·  ')}
          </p>

          <div className="fade-in mt-9 flex flex-wrap items-center gap-3 sm:gap-4" style={{ animationDelay: '620ms' }}>
            <button type="button" id="hero-view-projects" onClick={() => scrollTo('#projects')} className="btn btn-cream">
              <span className="btn-label">View work</span>
              <ArrowDown size={15} aria-hidden="true" />
            </button>
            <button type="button" id="hero-download-resume" onClick={onOpenResume} className="btn btn-outline-cream">
              <Download size={15} aria-hidden="true" />
              <span className="btn-label">Resume</span>
            </button>
            <button
              type="button"
              id="hero-contact-me"
              onClick={onOpenContact}
              className="px-2 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-cream underline underline-offset-8 decoration-cream/50 hover:decoration-cream transition-colors cursor-pointer"
            >
              Contact
            </button>
          </div>

          <div className="fade-in mt-10 flex items-center gap-6 text-cream/85" style={{ animationDelay: '700ms' }}>
            <span className="eyebrow text-cream/60">Find me on</span>
            <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-cream transition-colors">
              <Github size={19} />
            </a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-cream transition-colors">
              <Linkedin size={19} />
            </a>
            <a href={PERSONAL_INFO.twitter} target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="hover:text-cream transition-colors">
              <FaXTwitter size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
