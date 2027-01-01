import React, { useEffect, useRef, useState } from 'react';
import { Github, Linkedin } from 'lucide-react';
import { FaXTwitter } from 'react-icons/fa6';
import { PERSONAL_INFO } from '../data';

interface HeaderProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  // Experience hidden for now — { label: 'Experience', href: '#timeline' },
  { label: 'Contact', href: '#contact' },
];

export default function Header({ onOpenContact, onOpenResume }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [overDark, setOverDark] = useState(true);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Adapt the fixed MENU pill / brand colour to the section behind it.
  useEffect(() => {
    const update = () => {
      const darkSections = document.querySelectorAll<HTMLElement>('[data-dark-section]');
      let dark = false;
      darkSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 44 && rect.bottom >= 44) dark = true;
      });
      setOverDark(dark);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (href === '#contact') {
      // Let the overlay close before scrolling.
      window.setTimeout(onOpenContact, 60);
      return;
    }
    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const pillClasses = menuOpen || overDark
    ? 'bg-cream text-teal hover:bg-white'
    : 'bg-teal text-cream hover:bg-teal-deep';

  return (
    <header id="portfolio-header">
      {/* Fixed MENU pill — top left, adapts to light/dark sections */}
      <div className="fixed top-4 left-4 sm:top-6 sm:left-8 z-[60] flex items-center gap-4">
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className={`inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 cursor-pointer ${pillClasses}`}
        >
          <span aria-hidden="true" className="grid grid-cols-2 gap-[3px]">
            <span className="h-[5px] w-[5px] rounded-full bg-current" />
            <span className="h-[5px] w-[5px] rounded-full bg-current" />
            <span className="h-[5px] w-[5px] rounded-full bg-current" />
            <span className="h-[5px] w-[5px] rounded-full bg-current" />
          </span>
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        <span
          aria-hidden="true"
          className={`eyebrow hidden md:block transition-colors duration-300 ${
            menuOpen || overDark ? 'text-cream/80' : 'text-teal/70'
          }`}
        >
          Portfolio — 2027
        </span>
      </div>

      {/* Brand — top right */}
      <a
        href="#overview"
        onClick={(e) => goTo(e, '#overview')}
        aria-label="Usman Abeeb — back to top"
        className={`fixed top-4 right-4 sm:top-5 sm:right-8 z-[60] font-display text-2xl font-semibold tracking-tight transition-colors duration-300 ${
          menuOpen || overDark ? 'text-cream' : 'text-teal'
        }`}
      >
        UA<span aria-hidden="true" className={menuOpen || overDark ? 'text-cream/60' : 'text-teal/50'}>.</span>
      </a>

      {/* Full-screen overlay menu */}
      {menuOpen && (
        <div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="on-dark fixed inset-0 z-50 bg-teal-ink text-cream flex flex-col justify-end overflow-y-auto"
        >
          {/* Hidden focus target so keyboard users land inside the overlay */}
          <button ref={closeRef} type="button" className="sr-only" onClick={() => setMenuOpen(false)}>
            Close menu
          </button>
          <nav aria-label="Primary" className="px-6 sm:px-12 lg:px-20 pb-8 pt-28">
            <p className="eyebrow text-cream/60 mb-6">Usman Abeeb — Full-Stack Developer</p>
            <ul className="flex flex-col">
              {NAV_ITEMS.map((item, i) => (
                <li key={item.href} className="menu-link border-t border-cream/15" style={{ animationDelay: `${i * 70}ms` }}>
                  <a
                    href={item.href}
                    onClick={(e) => goTo(e, item.href)}
                    className="group flex items-baseline gap-5 py-2 sm:py-3"
                  >
                    <span aria-hidden="true" className="eyebrow text-cream/50 w-8 shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className="menu-link-text font-display font-light leading-[1.05] text-[clamp(2.6rem,9vw,5.5rem)]"
                      style={{ color: `rgba(247,245,240,${1 - i * 0.11})` }}
                    >
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
              <li className="menu-link border-t border-b border-cream/15" style={{ animationDelay: `${NAV_ITEMS.length * 70}ms` }}>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    window.setTimeout(onOpenResume, 60);
                  }}
                  className="group flex items-baseline gap-5 py-2 sm:py-3 text-left cursor-pointer"
                >
                  <span aria-hidden="true" className="eyebrow text-cream/50 w-8 shrink-0">
                    {String(NAV_ITEMS.length + 1).padStart(2, '0')}
                  </span>
                  <span className="menu-link-text font-display font-light italic leading-[1.05] text-[clamp(2.6rem,9vw,5.5rem)] text-cream/45">
                    Resume
                  </span>
                </button>
              </li>
            </ul>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sm text-cream/85 underline underline-offset-4 hover:text-cream">
                {PERSONAL_INFO.email}
              </a>
              <div className="flex items-center gap-5 text-cream/85">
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
          </nav>
        </div>
      )}
    </header>
  );
}
