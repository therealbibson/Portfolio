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
      <div className="relative mx-auto flex min-h-svh max-w-[1400px] flex-col px-5 pb-16 pt-28 sm:px-10 sm:pb-20 sm:pt-36 lg:px-16">
        {/* Eyebrow row */}
        <div className="fade-in relative z-10 flex flex-wrap items-center justify-between gap-3 lg:pr-[400px]">
          <p className="eyebrow text-cream/75">{PERSONAL_INFO.title}</p>
          <p className="eyebrow hidden text-cream/75 sm:block">{PERSONAL_INFO.location}</p>
        </div>

        {/* Monumental name with interlocking arch portrait */}
        <div className="relative mt-6 sm:mt-10">
          <h1 className="relative z-10 font-display font-light leading-[0.92] tracking-[-0.015em] text-[clamp(4.2rem,15.5vw,13.5rem)]">
            <span className="fade-in block" style={{ animationDelay: '80ms' }}>Usman</span>
            <span className="fade-in block italic sm:pl-[12vw]" style={{ animationDelay: '180ms' }}>
              Abeeb
            </span>
          </h1>

          {/* Office portrait — arch frame, overlapping the name on desktop,
              sitting under it with a negative pull on phones */}
          <div
            className="fade-in relative z-0 mx-auto -mt-6 w-60 sm:w-72 lg:absolute lg:right-[2%] lg:top-1/2 lg:mt-0 lg:w-[320px] lg:-translate-y-[58%] xl:w-[360px]"
            style={{ animationDelay: '280ms' }}
          >
            <div className="aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-2xl border border-cream/25">
              <img
                src={avatarImg}
                alt={`Portrait of ${PERSONAL_INFO.name}`}
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Headline + bio + actions */}
        <div className="relative z-10 mt-10 sm:mt-14 lg:max-w-[62%]">
          <p className="fade-in inline-flex items-center gap-2.5 text-[0.78rem] font-medium tracking-wide text-cream/90" style={{ animationDelay: '320ms' }}>
            <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
            Available for new projects &amp; opportunities
          </p>

          <p
            className="fade-in mt-5 font-display font-light leading-[1.12] text-[clamp(1.9rem,5.2vw,3.4rem)]"
            style={{ animationDelay: '400ms' }}
          >
            Full-stack developer.{' '}
            <em className="italic">Founder, Centric Labs.</em>
          </p>

          <p className="fade-in mt-6 max-w-xl text-[0.98rem] leading-relaxed text-cream/85 sm:text-base" style={{ animationDelay: '480ms' }}>
            {PERSONAL_INFO.bio}
          </p>

          <p className="eyebrow fade-in mt-7 leading-loose text-cream/70" style={{ animationDelay: '540ms' }}>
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
              className="cursor-pointer px-2 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-cream underline decoration-cream/50 underline-offset-8 transition-colors hover:decoration-cream"
            >
              Contact
            </button>
          </div>

          <div className="fade-in mt-10 flex items-center gap-6 text-cream/85" style={{ animationDelay: '700ms' }}>
            <span className="eyebrow text-cream/60">Find me on</span>
            <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition-colors hover:text-cream">
              <Github size={19} />
            </a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-cream">
              <Linkedin size={19} />
            </a>
            <a href={PERSONAL_INFO.twitter} target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="transition-colors hover:text-cream">
              <FaXTwitter size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
