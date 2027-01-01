import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data';
import DynamicIcon from './DynamicIcon';
import Reveal from './Reveal';

interface ServicesProps {
  onOpenContact: () => void;
}

export default function Services({ onOpenContact }: ServicesProps) {
  return (
    <section id="services" className="relative border-t border-hairline" style={{ background: 'rgba(15,61,62,0.045)' }}>
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-16 py-20 sm:py-28">
        <Reveal>
          <p className="eyebrow text-teal/70">What I offer</p>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-8">
            <h2 className="font-display font-light leading-[1.05] text-[clamp(2.4rem,6.5vw,4.8rem)] text-ink">
              Services <em className="italic text-teal">&amp; capabilities.</em>
            </h2>
            <p className="max-w-sm text-[0.95rem] leading-relaxed text-text-secondary">
              End-to-end development services to help you build reliable, performant, and scalable applications.
            </p>
          </div>
        </Reveal>

        <div className="mt-14">
          {SERVICES.map((service, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={service.id}>
                <article className="border-t border-hairline py-12 sm:py-16">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
                    <div className={`lg:col-span-5 ${flip ? 'lg:order-2 lg:text-right' : ''}`}>
                      <p className={`flex items-center gap-4 ${flip ? 'lg:flex-row-reverse' : ''}`}>
                        <span aria-hidden="true" className="font-display font-light leading-none text-6xl text-teal/25 select-none">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <DynamicIcon name={service.icon} size={26} className="text-teal" />
                      </p>
                      <h3 className="mt-6 font-display font-normal leading-[1.12] text-[clamp(1.8rem,3.6vw,2.7rem)] text-ink">
                        {service.title}
                      </h3>
                      <p className={`mt-4 max-w-md text-[0.95rem] leading-relaxed text-text-secondary ${flip ? 'lg:ml-auto' : ''}`}>
                        {service.description}
                      </p>
                      <button
                        type="button"
                        onClick={onOpenContact}
                        className="mt-7 inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-teal underline underline-offset-8 decoration-teal/40 hover:decoration-teal cursor-pointer"
                      >
                        Discuss a project
                        <ArrowRight size={14} aria-hidden="true" />
                      </button>
                    </div>

                    <div className={`lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>
                      <ul>
                        {service.bullets.map((bullet, bIdx) => (
                          <li
                            key={bullet}
                            className="flex gap-4 border-t border-hairline py-4 text-[0.95rem] leading-relaxed text-text-secondary first:border-t-0 lg:first:border-t"
                          >
                            <span aria-hidden="true" className="eyebrow pt-1 text-teal/60 shrink-0">
                              {String(bIdx + 1).padStart(2, '0')}
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
          <div className="border-t border-hairline" />
        </div>
      </div>
    </section>
  );
}
