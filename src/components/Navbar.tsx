import React, { useState } from 'react';
import { Menu, Ticket, X } from 'lucide-react';
import { PROFILE } from '../data/content';

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { href: '#tickets', label: 'Tickets' },
    { href: '#metodo', label: 'Cómo trabajo' },
    { href: '#blog', label: 'Blog' },
    { href: '#contacto', label: 'Contacto' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#inicio"
          className="inline-flex items-center gap-2.5 font-display font-bold text-base sm:text-lg tracking-tight text-ink group whitespace-nowrap"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-ink text-paper border-2 border-ink group-hover:bg-stamp-orange transition-colors">
            <Ticket className="w-4 h-4 -rotate-12" />
          </span>
          <span>{PROFILE.name}</span>
        </a>

        {/* Live status badge */}
        <div className="hidden lg:inline-flex items-center gap-2 rounded-full border border-ink/25 bg-[#FFFDF8] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-inkSoft">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-stamp-green opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-stamp-green" />
          </span>
          {PROFILE.location} · Tech × IA × Producto × BI
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs font-semibold uppercase tracking-wider text-inkSoft hover:text-ink transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacto"
            className="inline-flex items-center gap-1.5 rounded-xl bg-stamp-orange text-[#FFFDF8] border-2 border-ink px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0px_#151517] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#151517] transition-all"
          >
            Emitir Ticket
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menú"
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border-2 border-ink bg-[#FFFDF8]"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden border-t-2 border-ink bg-[#FFFDF8] px-4 py-4 space-y-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink hover:bg-paper"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
