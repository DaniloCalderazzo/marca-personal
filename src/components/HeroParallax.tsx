import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Sparkles, Ticket } from 'lucide-react';
import { PROFILE, PROJECT_TICKETS, ProjectTicket } from '../data/content';
import { TicketCard3D } from './TicketCard3D';

interface HeroParallaxProps {
  onOpenTicket: (ticket: ProjectTicket) => void;
}

export const HeroParallax: React.FC<HeroParallaxProps> = ({ onOpenTicket }) => {
  const heroRef = useRef<HTMLElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Parallax vertical offsets at different depths
  const yLayer1 = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const yLayer2 = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const yLayer3 = useTransform(scrollYProgress, [0, 1], [0, -45]);
  const yLayer4 = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const rotLayer1 = useTransform(scrollYProgress, [0, 1], [-8, -14]);
  const rotLayer2 = useTransform(scrollYProgress, [0, 1], [6, 12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouse({ x, y });
  };

  const featured = PROJECT_TICKETS.filter((t) => t.featuredInHero);

  const marqueeItems = [
    'TECNOLOGÍA',
    'IA APLICADA',
    'PRODUCTO DIGITAL',
    'MARKETING ANALYTICS',
    'BUSINESS INTELLIGENCE',
    '+300K TICKETS EN POS',
    'FISERV × BOLETERÍAS',
    'AUF CARNETS 2025',
    'COSQUÍN ROCK · AWS',
    'SIN HUMO',
  ];

  return (
    <section
      id="inicio"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden border-b-2 border-ink"
    >
      {/* Subtle grain */}
      <div className="grain-overlay absolute inset-0 z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT: Copy & Positioning */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-[#FFFDF8] px-3.5 py-1.5 shadow-[3px_3px_0px_#151517]">
              <Sparkles className="w-3.5 h-3.5 text-stamp-orange" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-ink">
                {PROFILE.name} · Ed. 2026
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl xl:text-[66px] font-bold tracking-[-0.03em] leading-[0.98] text-ink">
              Puente{' '}
              <span className="relative inline-block">
                <span className="relative z-10">Técnico</span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 right-0 h-3 sm:h-4 bg-stamp-gold/80 -rotate-1 z-0"
                />
              </span>
              -Negocio en tickets reales.
            </h1>

            <p className="text-base sm:text-lg text-inkSoft leading-relaxed max-w-xl">
              {PROFILE.tagline}
            </p>

            {/* Discipline chips */}
            <div className="flex flex-wrap gap-2">
              {PROFILE.disciplines.map((d, i) => (
                <span
                  key={d}
                  className="font-mono text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-lg border border-ink/30 bg-[#FFFDF8] text-ink"
                >
                  <span className="text-stamp-orange mr-1.5">0{i + 1}</span>
                  {d}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#tickets"
                className="inline-flex items-center gap-2 rounded-xl bg-ink text-paper border-2 border-ink px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider shadow-[4px_4px_0px_#FF4D1C] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#FF4D1C] transition-all"
              >
                <Ticket className="w-4 h-4 text-stamp-orange" />
                Explorar los 7 Tickets
              </a>
              <a
                href="#blog"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFFDF8] text-ink border-2 border-ink px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-wider shadow-[4px_4px_0px_#151517] hover:bg-paperDark transition-colors"
              >
                Leer notas
                <ArrowDownRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* RIGHT: Interactive 3D Parallax Ticket Stack */}
          <div className="lg:col-span-6 relative">
            {/* Desktop interactive floating composition */}
            <div className="hidden sm:block relative h-[520px] xl:h-[560px] w-full">
              {/* Decorative retro stamp ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                className="absolute right-6 top-2 w-28 h-28 rounded-full border-2 border-dashed border-ink/25 flex items-center justify-center pointer-events-none"
              >
                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-inkSoft text-center leading-tight">
                  ADMIT ONE
                  <br />★ PROOF ★<br />
                  OF WORK
                </span>
              </motion.div>

              {/* Ticket 1 - Top Left */}
              {featured[0] && (
                <motion.div
                  style={{ y: yLayer1, rotate: rotLayer1 }}
                  animate={{ x: mouse.x * -18, translateY: mouse.y * -14 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  className="absolute left-0 top-4 w-[275px] xl:w-[300px] z-30 hover:z-40"
                >
                  <TicketCard3D ticket={featured[0]} onOpen={onOpenTicket} compact />
                </motion.div>
              )}

              {/* Ticket 2 - Top Right */}
              {featured[1] && (
                <motion.div
                  style={{ y: yLayer2, rotate: rotLayer2 }}
                  animate={{ x: mouse.x * 22, translateY: mouse.y * -10 }}
                  transition={{ type: 'spring', stiffness: 110, damping: 20 }}
                  className="absolute right-0 top-16 w-[265px] xl:w-[290px] z-20 hover:z-40"
                >
                  <TicketCard3D ticket={featured[1]} onOpen={onOpenTicket} compact />
                </motion.div>
              )}

              {/* Ticket 3 - Bottom Left */}
              {featured[2] && (
                <motion.div
                  style={{ y: yLayer3 }}
                  animate={{ x: mouse.x * -12, translateY: mouse.y * 16, rotate: 4 }}
                  transition={{ type: 'spring', stiffness: 100, damping: 22 }}
                  className="absolute left-8 bottom-0 w-[260px] xl:w-[285px] z-10 hover:z-40"
                >
                  <TicketCard3D ticket={featured[2]} onOpen={onOpenTicket} compact />
                </motion.div>
              )}

              {/* Ticket 4 - Bottom Right */}
              {featured[3] && (
                <motion.div
                  style={{ y: yLayer4 }}
                  animate={{ x: mouse.x * 16, translateY: mouse.y * 14, rotate: -5 }}
                  transition={{ type: 'spring', stiffness: 105, damping: 22 }}
                  className="absolute right-2 bottom-2 w-[260px] xl:w-[285px] z-20 hover:z-40"
                >
                  <TicketCard3D ticket={featured[3]} onOpen={onOpenTicket} compact />
                </motion.div>
              )}
            </div>

            {/* Mobile stacked carousel feel */}
            <div className="sm:hidden grid grid-cols-1 gap-4">
              {featured.slice(0, 2).map((ticket) => (
                <TicketCard3D
                  key={ticket.id}
                  ticket={ticket}
                  onOpen={onOpenTicket}
                  compact
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Retro Ticker / Marquee Ribbon */}
      <div className="relative z-20 bg-booth text-paper border-t-2 border-ink py-3 overflow-hidden">
        <div className="flex w-max animate-marquee">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="mx-5 font-mono text-xs font-bold uppercase tracking-[0.2em] inline-flex items-center gap-5 whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="text-stamp-orange">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
