import { useEffect, useState } from 'react';
import { ArrowDown, Download, Github, Linkedin } from 'lucide-react';
import { FaXTwitter } from 'react-icons/fa6';
import { PERSONAL_INFO } from '../data';
import portraitImg from '../assets/images/IMG-20270101-WA1684.jpg';

interface HeroProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

/**
 * Exact transparent version of the portrait: only the white background
 * becomes transparent. Nothing is cropped, trimmed or eroded — every
 * pixel of the picture stays exactly as shot.
 */
function useTransparent(src: string) {
  const [img, setImg] = useState<string | null>(null);

  useEffect(() => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(image, 0, 0);
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const px = data.data;
      for (let i = 0; i < px.length; i += 4) {
        const min = Math.min(px[i], px[i + 1], px[i + 2]);
        const max = Math.max(px[i], px[i + 1], px[i + 2]);
        if (max - min <= 30) {
          px[i + 3] = Math.max(0, Math.min(255, ((252 - min) * 255) / 22));
        }
      }
      ctx.putImageData(data, 0, 0);
      setImg(canvas.toDataURL('image/png'));
    };
    image.src = src;
  }, [src]);

  return img;
}

export default function Hero({ onOpenContact, onOpenResume }: HeroProps) {
  const transparentImg = useTransparent(portraitImg);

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
        <div className="fade-in relative z-30 flex flex-wrap items-center justify-between gap-3 pt-20 sm:pt-28">
          <p className="eyebrow text-cream/80">{PERSONAL_INFO.title}</p>
          <p className="eyebrow hidden text-cream/80 sm:block">{PERSONAL_INFO.location}</p>
        </div>

        {/* Monumental name behind the portrait, like the reference */}
        <h1
          aria-label={PERSONAL_INFO.name}
          className="fade-in pointer-events-none absolute left-1/2 top-[13%] sm:top-[14%] z-0 w-full -translate-x-1/2 whitespace-nowrap text-center font-display font-light uppercase leading-none tracking-[0.01em] text-cream text-[13.5vw] sm:text-[12.5vw] lg:text-[11.5vw]"
          style={{ animationDelay: '80ms' }}
        >
          Usman <span className="italic normal-case">Abeeb</span>
        </h1>

        {/* Transparent portrait, centred, filling the screen */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center">
          {transparentImg && (
            <img
              src={transparentImg}
              alt={`Portrait of ${PERSONAL_INFO.name}`}
              fetchPriority="high"
              decoding="async"
              className="fade-in h-[66svh] w-auto max-w-none object-contain object-bottom sm:h-[84svh] lg:h-[90svh]"
              style={{ animationDelay: '200ms' }}
            />
          )}
        </div>

        {/* Bottom fade so the headline sits cleanly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[42%]"
          style={{
            background:
              'linear-gradient(0deg, rgba(5,30,31,0.97) 0%, rgba(5,30,31,0.80) 36%, rgba(5,30,31,0) 100%)',
          }}
        />

        {/* Headline + actions, centred at the foot of the hero */}
        <div className="relative z-20 mt-auto pb-6 text-center sm:pb-10">
          <p
            className="fade-in inline-flex items-center gap-2.5 text-[0.78rem] font-medium tracking-wide text-cream/90"
            style={{ animationDelay: '320ms' }}
          >
            <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
            Available for new projects &amp; opportunities
          </p>

          <p
            className="fade-in mx-auto mt-4 max-w-3xl font-display font-light leading-[1.12] text-[clamp(1.55rem,6.5vw,3.2rem)]"
            style={{ animationDelay: '400ms' }}
          >
            Full-stack developer. <em className="italic">Founder, Centric Labs.</em>
          </p>

          <div
            className="fade-in mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-7 sm:gap-4"
            style={{ animationDelay: '500ms' }}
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
            className="fade-in mt-5 flex items-center justify-center gap-6 sm:mt-7 text-cream/85"
            style={{ animationDelay: '580ms' }}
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
