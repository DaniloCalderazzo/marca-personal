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

  // Gentle parallax offsets so tickets never clip the top bar
  const yLayer1 = useTransform(scrollYProgress, [0, 1], [0, -26]);
  const yLayer2 = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const yLayer3 = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const yLayer4 = useTransform(scrollYProgress, [0, 1], [0, -38]);
  const rotLayer1 = useTransform(scrollYProgress, [0, 1], [-6, -10]);
  const rotLayer2 = useTransform(scrollYProgress, [0, 1], [5, 9]);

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
      <div className="grain-overlay absolute inset-0 z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-10 lg:pt-10 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* LEFT: Copy, Tags & CTAs all comfortably visible above the fold */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-[#FFFDF8] px-3.5 py-1 shadow-[3px_3px_0px_#151517]">
              <Sparkles className="w-3.5 h-3.5 text-stamp-orange" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-ink">
                {PROFILE.name} · Ed. 2026
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl xl:text-[56px] font-bold tracking-[-0.03em] leading-[1.0] text-ink">
              Puente{' '}
              <span className="relative inline-block">
                <span className="relative z-10">Técnico</span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 right-0 h-3 bg-stamp-gold/85 -rotate-1 z-0"
                />
              </span>
              -Negocio en tickets reales.
            </h1>

            <p className="text-[15px] sm:text-base text-inkSoft leading-relaxed max-w-lg">
              {PROFILE.tagline}
            </p>

            {/* Discipline chips lifted cleanly inside the viewport */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {PROFILE.disciplines.map((d, i) => (
                <span
                  key={d}
                  className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-lg border border-ink/30 bg-[#FFFDF8] text-ink"
                >
                  <span className="text-stamp-orange mr-1">0{i + 1}</span>
                  {d}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href="#tickets"
                className="inline-flex items-center gap-2 rounded-xl bg-ink text-paper border-2 border-ink px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider shadow-[4px_4px_0px_#FF4D1C] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#FF4D1C] transition-all"
              >
                <Ticket className="w-4 h-4 text-stamp-orange" />
                Explorar los 7 Tickets
              </a>
              <a
                href="#blog"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFFDF8] text-ink border-2 border-ink px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider shadow-[4px_4px_0px_#151517] hover:bg-paperDark transition-colors"
              >
                Leer notas
                <ArrowDownRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* RIGHT: Balanced, lower 3D Parallax Ticket Stack */}
          <div className="lg:col-span-6 relative">
            <div className="hidden sm:block relative h-[480px] xl:h-[505px] w-full pt-4">
              {/* Ticket 3 - Back Left */}
              {featured[2] && (
                <motion.div
                  style={{ y: yLayer3 }}
                  animate={{ x: mouse.x * -10, translateY: mouse.y * 8, rotate: -3 }}
                  transition={{ type: 'spring', stiffness: 110, damping: 22 }}
                  className="absolute left-2 top-8 w-[265px] xl:w-[280px] z-10 hover:z-40"
                >
                  <TicketCard3D ticket={featured[2]} onOpen={onOpenTicket} compact />
                </motion.div>
              )}

              {/* Ticket 4 - Back Right */}
              {featured[3] && (
                <motion.div
                  style={{ y: yLayer4 }}
                  animate={{ x: mouse.x * 14, translateY: mouse.y * 10, rotate: 4 }}
                  transition={{ type: 'spring', stiffness: 110, damping: 22 }}
                  className="absolute right-0 top-12 w-[260px] xl:w-[275px] z-20 hover:z-40"
                >
                  <TicketCard3D ticket={featured[3]} onOpen={onOpenTicket} compact />
                </motion.div>
              )}

              {/* Ticket 1 - Front Left */}
              {featured[0] && (
                <motion.div
                  style={{ y: yLayer1, rotate: rotLayer1 }}
                  animate={{ x: mouse.x * -16, translateY: mouse.y * -10 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  className="absolute left-0 bottom-3 w-[275px] xl:w-[290px] z-30 hover:z-40"
                >
                  <TicketCard3D ticket={featured[0]} onOpen={onOpenTicket} compact />
                </motion.div>
              )}

              {/* Ticket 2 - Front Right */}
              {featured[1] && (
                <motion.div
                  style={{ y: yLayer2, rotate: rotLayer2 }}
                  animate={{ x: mouse.x * 18, translateY: mouse.y * -8 }}
                  transition={{ type: 'spring', stiffness: 115, damping: 20 }}
                  className="absolute right-2 bottom-2 w-[265px] xl:w-[280px] z-25 hover:z-40"
                >
                  <TicketCard3D ticket={featured[1]} onOpen={onOpenTicket} compact />
                </motion.div>
              )}
            </div>

            {/* Mobile stack */}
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

      {/* Retro Marquee Ribbon */}
      <div className="relative z-20 bg-booth text-paper border-t-2 border-ink py-2.5 overflow-hidden">
        <div className="flex w-max animate-marquee">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="mx-5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] inline-flex items-center gap-5 whitespace-nowrap"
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
