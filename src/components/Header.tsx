import React, { useEffect, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';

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
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Transparent with cream text over the teal hero; solid cream bar once scrolled.
  const solid = scrolled || mobileMenuOpen;

  return (
    <header
      id="portfolio-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        solid
          ? 'bg-cream/95 backdrop-blur-md border-b border-hairline py-3 shadow-sm text-ink'
          : 'on-dark bg-transparent py-4 sm:py-5 text-cream'
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 sm:px-10 lg:px-16">
        {/* Brand — left */}
        <a
          href="#overview"
          onClick={(e) => handleNavClick(e, '#overview')}
          className="shrink-0 cursor-pointer py-1"
          aria-label="Usman Abeeb — back to top"
        >
          <span className="font-display text-2xl font-semibold tracking-tight">
            UA<span className={solid ? 'text-teal' : 'text-emerald-300'}>.</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={`text-[0.8rem] font-medium uppercase tracking-[0.14em] transition-opacity hover:opacity-70 ${
                solid ? 'text-ink' : 'text-cream'
              }`}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenResume}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-[0.8rem] font-semibold uppercase tracking-[0.14em] transition-colors ${
              solid
                ? 'bg-teal text-cream hover:bg-teal-deep'
                : 'bg-cream text-teal hover:bg-white'
            }`}
          >
            <FileText size={15} aria-hidden="true" />
            Resume
          </button>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          className={`cursor-pointer rounded-lg p-2 md:hidden ${solid ? 'text-ink' : 'text-cream'}`}
        >
          {mobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <nav id="mobile-nav" className="border-t border-hairline px-5 pb-5 pt-3 md:hidden" aria-label="Mobile">
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <li key={item.href} className="border-b border-hairline last:border-b-0">
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="block py-3.5 font-display text-2xl font-light text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenResume();
            }}
            className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-teal px-4 py-3 text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-cream"
          >
            <FileText size={15} aria-hidden="true" />
            Resume
          </button>
        </nav>
      )}
    </header>
  );
}
