import { useEffect, useState } from 'react';
import { ArrowDown, Download, Github, Linkedin } from 'lucide-react';
import { FaXTwitter } from 'react-icons/fa6';
import { PERSONAL_INFO } from '../data';
import portraitImg from '../assets/images/IMG-20270101-WA1684.jpg';

/**
 * The portrait was shot on a white background. Key the white out in a
 * canvas (with a soft edge) so it sits on the teal as a clean cut-out,
 * exactly like the reference hero.
 */
function useCutout(src: string) {
  const [cutout, setCutout] = useState<string | null>(null);

  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      const maxH = 1100;
      const scale = Math.min(1, maxH / img.naturalHeight);
      const w = Math.round(img.naturalWidth * scale);
      const h = Math.round(img.naturalHeight * scale);
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, w, h);
      const data = ctx.getImageData(0, 0, w, h);
      const px = data.data;
      for (let i = 0; i < px.length; i += 4) {
        const r = px[i];
        const g = px[i + 1];
        const b = px[i + 2];
        const min = Math.min(r, g, b);
        const max = Math.max(r, g, b);
        // Near-white, low-saturation pixels are background.
        if (min > 185 && max - min < 34) {
          const alpha = Math.max(0, Math.min(1, (232 - min) / 47));
          px[i + 3] = Math.round(px[i + 3] * alpha);
          // Despill: pull fringe pixels toward the teal so no white halo remains
          px[i] = Math.round(px[i] * alpha + 15 * (1 - alpha));
          px[i + 1] = Math.round(px[i + 1] * alpha + 61 * (1 - alpha));
          px[i + 2] = Math.round(px[i + 2] * alpha + 62 * (1 - alpha));
        }
      }
      ctx.putImageData(data, 0, 0);
      setCutout(canvas.toDataURL('image/png'));
    };
    img.src = src;
  }, [src]);

  return cutout;
}

interface HeroProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export default function Hero({ onOpenContact, onOpenResume }: HeroProps) {
  const cutoutImg = useCutout(portraitImg);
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
          'linear-gradient(180deg, #1a5a58 0%, #0f3d3e 38%, #082a2b 76%, #051e1f 100%)',
      }}
    >
      <div className="relative mx-auto flex h-svh min-h-[620px] max-w-[1500px] flex-col px-5 sm:px-10 lg:px-16">
        {/* Eyebrow row */}
        <div className="fade-in relative z-30 flex flex-wrap items-center justify-between gap-3 pt-24 sm:pt-28">
          <p className="eyebrow text-cream/80">{PERSONAL_INFO.title}</p>
          <p className="eyebrow hidden text-cream/80 sm:block">{PERSONAL_INFO.location}</p>
        </div>

        {/* Monumental name behind the portrait, like the reference */}
        <h1
          aria-label={PERSONAL_INFO.name}
          className="fade-in pointer-events-none absolute left-1/2 top-[14%] z-0 w-full -translate-x-1/2 whitespace-nowrap text-center font-display font-light uppercase leading-none tracking-[0.01em] text-cream text-[12.5vw] lg:text-[11.5vw]"
          style={{ animationDelay: '80ms' }}
        >
          Usman <span className="italic normal-case">Abeeb</span>
        </h1>

        {/* Cut-out portrait, centred, filling the screen height */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center">
          {cutoutImg && (
            <img
              src={cutoutImg}
            alt={`Portrait of ${PERSONAL_INFO.name}`}
            fetchPriority="high"
            decoding="async"
            className="fade-in h-[72svh] w-auto max-w-none object-contain object-bottom sm:h-[82svh] lg:h-[88svh]"
            style={{
              animationDelay: '200ms',
              maskImage:
                'linear-gradient(180deg, black 82%, transparent 99%), linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(180deg, black 82%, transparent 99%), linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)',
              maskComposite: 'intersect',
              WebkitMaskComposite: 'source-in',
            }}
            />
          )}
        </div>

        {/* Bottom fade so the headline sits cleanly over the portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[46%]"
          style={{
            background:
              'linear-gradient(0deg, rgba(5,30,31,0.97) 0%, rgba(5,30,31,0.82) 34%, rgba(5,30,31,0) 100%)',
          }}
        />

        {/* Headline + actions, centred at the foot of the hero */}
        <div className="relative z-20 mt-auto pb-8 text-center sm:pb-10">
          <p
            className="fade-in inline-flex items-center gap-2.5 text-[0.78rem] font-medium tracking-wide text-cream/90"
            style={{ animationDelay: '320ms' }}
          >
            <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
            Available for new projects &amp; opportunities
          </p>

          <p
            className="fade-in mx-auto mt-4 max-w-3xl font-display font-light leading-[1.12] text-[clamp(1.9rem,4.6vw,3.2rem)]"
            style={{ animationDelay: '400ms' }}
          >
            Full-stack developer. <em className="italic">Founder, Centric Labs.</em>
          </p>


          <div
            className="fade-in mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
            style={{ animationDelay: '560ms' }}
          >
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

          <div
            className="fade-in mt-7 flex items-center justify-center gap-6 text-cream/85"
            style={{ animationDelay: '640ms' }}
          >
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
