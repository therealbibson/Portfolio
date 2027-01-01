import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Code, Globe, Laptop } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data';
import Reveal from './Reveal';

const HIGHLIGHTS = [
  {
    icon: Code,
    title: 'Clean Code & Architecture',
    desc: 'Writing maintainable, well-structured, and readable code with TypeScript and modern best practices.',
  },
  {
    icon: Laptop,
    title: 'Full-Stack Proficiency',
    desc: 'Bridging modern React frontend interfaces with fast, resilient Node.js backends and databases.',
  },
  {
    icon: Globe,
    title: 'Cross-Platform Delivery',
    desc: 'Deploying responsive web applications and cross-platform mobile apps for iOS and Android.',
  },
  {
    icon: CheckCircle2,
    title: 'Practical AI Solutions',
    desc: 'Integrating generative AI and LLM APIs to build useful automated workflows and smart features.',
  },
];

/**
 * Large serif statement whose words darken from pale to ink as the reader
 * scrolls through it (the reference site's signature effect).
 */
function ScrollStatement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(0);
  const words = useMemo(() => text.split(' '), [text]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1);
      return;
    }
    let raf = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the paragraph enters at 85% of the viewport,
      // 1 when its top reaches 30% of the viewport.
      const start = vh * 0.85;
      const end = vh * 0.3;
      const p = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      setProgress(p);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const litCount = Math.round(progress * words.length);

  return (
    <p
      ref={ref}
      className="font-display font-light leading-[1.28] text-[clamp(1.65rem,4.4vw,3.1rem)] text-ink"
    >
      {words.map((word, i) => (
        <span
          key={i}
          className="statement-word"
          style={{ color: i < litCount ? '#1c2a28' : 'rgba(28,42,40,0.28)' }}
        >
          {word}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </p>
  );
}

export default function About() {
  const stats = [
    { value: `${PERSONAL_INFO.experienceYears}+`, label: 'Years of experience' },
    { value: String(PERSONAL_INFO.projectsCompleted), label: 'Projects completed' },
    { value: String(PROJECTS.length), label: 'Featured projects' },
    { value: '4', label: 'Core disciplines' },
  ];

  return (
    <section id="about" className="relative">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-16 py-20 sm:py-28">
        <Reveal>
          <p className="eyebrow text-teal/70">About me</p>
          <h2 className="mt-5 font-display font-light leading-[1.05] text-[clamp(2.4rem,6.5vw,4.8rem)] text-ink">
            Who I am. <em className="italic text-teal">What I do.</em>
          </h2>
        </Reveal>

        {/* Scroll-darkening statement */}
        <div className="mt-12 sm:mt-16 max-w-5xl">
          <ScrollStatement text={PERSONAL_INFO.summary} />
        </div>

        {/* Stats — giant serif numerals over hairlines */}
        <Reveal className="mt-16 sm:mt-24">
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="border-t border-hairline pt-5 pb-2 pr-6">
                <dd className="font-display font-light leading-none text-[clamp(3rem,7vw,5.5rem)] text-teal">
                  {stat.value}
                </dd>
                <dt className="eyebrow mt-4 text-text-secondary">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Narrative + highlights */}
        <div className="mt-16 sm:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <div className="space-y-5 text-[0.98rem] sm:text-base leading-relaxed text-text-secondary">
              <p>
                I am a full-stack developer passionate about building clean, efficient, and user-centric software. I specialize in the TypeScript ecosystem—building web frontends with React &amp; Next.js, robust backends with Node.js &amp; Express, and mobile applications with React Native.
              </p>
              <p>
                Whether I'm designing database schemas, architecting RESTful APIs, or optimizing client-side performance, my focus is always on creating maintainable systems that solve real problems.
              </p>
              <p>
                I also actively integrate generative AI capabilities—leveraging LLM APIs like Gemini and OpenAI to automate complex workflows, extract structured data, and deliver intuitive assistant experiences.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-hairline pt-8">
              <div>
                <p className="eyebrow text-text-secondary">Location</p>
                <p className="mt-2.5 font-medium text-ink">{PERSONAL_INFO.location}</p>
              </div>
              <div>
                <p className="eyebrow text-text-secondary">Email</p>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="mt-2.5 inline-block font-medium text-teal underline underline-offset-4 decoration-teal/40 hover:decoration-teal break-all"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            {HIGHLIGHTS.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={i * 80}>
                  <div className={`flex gap-5 py-6 ${i === 0 ? 'border-t' : ''} border-b border-hairline`}>
                    <span aria-hidden="true" className="eyebrow pt-1.5 text-teal/60 w-8 shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <Icon size={20} className="mt-1 shrink-0 text-teal" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-normal text-ink">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
