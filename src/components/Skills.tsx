import { useState } from 'react';
import { Plus } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data';
import DynamicIcon from './DynamicIcon';
import Reveal from './Reveal';

export default function Skills() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="skills" className="relative border-t border-hairline">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-16 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Sticky heading column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="eyebrow text-teal/70">Technical skills</p>
                <h2 className="mt-5 font-display font-light leading-[1.05] text-[clamp(2.4rem,6vw,4.4rem)] text-ink">
                  Tools, languages <em className="italic text-teal">&amp; frameworks.</em>
                </h2>
                <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-text-secondary">
                  Technologies and tools I use to develop robust, production-grade applications — 3+ years working across this stack.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Accordion rows */}
          <div className="lg:col-span-7">
            {SKILL_CATEGORIES.map((category, i) => {
              const open = openIndex === i;
              const panelId = `skills-panel-${i}`;
              return (
                <Reveal key={category.title} delay={i * 70}>
                  <div className={`${i === 0 ? 'border-t' : ''} border-b border-hairline`}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(open ? null : i)}
                      aria-expanded={open}
                      aria-controls={panelId}
                      className="flex w-full items-center gap-4 sm:gap-6 py-6 sm:py-7 text-left cursor-pointer group"
                    >
                      <span aria-hidden="true" className="eyebrow text-teal/60 w-8 shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <DynamicIcon name={category.icon} size={21} className="shrink-0 text-teal" />
                      <span className="flex-1">
                        <span className={`block font-display font-normal leading-tight text-2xl sm:text-[2rem] transition-colors ${open ? 'text-teal italic' : 'text-ink group-hover:text-teal'}`}>
                          {category.title}
                        </span>
                        {category.description && (
                          <span className="mt-1 block text-sm text-text-secondary">{category.description}</span>
                        )}
                      </span>
                      <span aria-hidden="true" className="eyebrow text-text-secondary shrink-0">
                        {category.items.length}
                      </span>
                      <Plus
                        size={20}
                        aria-hidden="true"
                        className={`shrink-0 text-teal transition-transform duration-500 ${open ? 'rotate-45' : ''}`}
                      />
                    </button>

                    <div id={panelId} className={`accordion-panel ${open ? 'open' : ''}`}>
                      <div>
                        <ul className="pb-7 pl-12 sm:pl-[4.5rem] pr-2">
                          {category.items.map((skill) => (
                            <li
                              key={skill.name}
                              className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-hairline py-3.5"
                            >
                              {skill.icon && (
                                <DynamicIcon name={skill.icon} size={15} className="text-teal shrink-0" />
                              )}
                              <span className="text-[0.95rem] font-medium text-ink">{skill.name}</span>
                              {skill.level && (
                                <span className="eyebrow text-text-secondary ml-auto">{skill.level}</span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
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
