import React from 'react';
import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { FaXTwitter } from 'react-icons/fa6';
import { PERSONAL_INFO } from '../data';

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  // Experience hidden for now — { label: 'Experience', href: '#timeline' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer data-dark-section className="on-dark relative overflow-hidden bg-teal-ink text-cream">
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-16 pt-14">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 border-t border-cream/20 pt-10">
          <div>
            <a
              href="#overview"
              onClick={(e) => handleNavClick(e, '#overview')}
              aria-label="Usman Abeeb — back to top"
              className="font-display text-3xl font-semibold tracking-tight"
            >
              UA<span aria-hidden="true" className="text-cream/50">.</span>
            </a>
            <p className="mt-2 text-sm text-cream/75">{PERSONAL_INFO.title}</p>
            <p className="mt-1 text-sm text-cream/60">{PERSONAL_INFO.name}</p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="eyebrow text-cream/80 hover:text-cream hover:italic transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-6 text-cream/85">
            <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-cream transition-colors">
              <Github size={18} />
            </a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-cream transition-colors">
              <Linkedin size={18} />
            </a>
            <a href={PERSONAL_INFO.twitter} target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="hover:text-cream transition-colors">
              <FaXTwitter size={17} />
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="rounded-full border border-cream/35 p-2.5 text-cream/85 hover:bg-cream hover:text-teal transition-colors cursor-pointer"
            >
              <ArrowUp size={15} />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-cream/60">
          <span>&copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.</span>
          <span>Built with React, TypeScript &amp; Tailwind CSS</span>
        </div>
      </div>

      {/* Giant cropped watermark, like the reference footer */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <p className="font-display font-light leading-[0.78] text-center text-[clamp(9rem,32vw,30rem)] text-cream/[0.07] translate-y-[24%]">
          UA.
        </p>
      </div>
    </footer>
  );
}
