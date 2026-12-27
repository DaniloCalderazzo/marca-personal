import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Clock, Layers, Ticket } from 'lucide-react';
import {
  BLOG_POSTS,
  BlogPost,
  PILLARS,
  PROFILE,
  PROJECT_TICKETS,
  ProjectTicket,
  TICKET_CATEGORIES,
  TicketCategory,
} from './data/content';
import { Navbar } from './components/Navbar';
import { HeroParallax } from './components/HeroParallax';
import { TicketCard3D } from './components/TicketCard3D';
import { TicketModal } from './components/TicketModal';
import { BlogModal } from './components/BlogModal';
import { ContactBooth } from './components/ContactBooth';

export const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<TicketCategory>('Todos');
  const [activeTicket, setActiveTicket] = useState<ProjectTicket | null>(null);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const filteredTickets = useMemo(() => {
    if (selectedCategory === 'Todos') return PROJECT_TICKETS;
    return PROJECT_TICKETS.filter((t) => t.category === selectedCategory);
  }, [selectedCategory]);

  const navigateTicket = (direction: 1 | -1) => {
    if (!activeTicket) return;
    const idx = PROJECT_TICKETS.findIndex((t) => t.id === activeTicket.id);
    const nextIdx = (idx + direction + PROJECT_TICKETS.length) % PROJECT_TICKETS.length;
    setActiveTicket(PROJECT_TICKETS[nextIdx]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <Navbar />

      <main className="flex-1">
        {/* HERO PARALLAX 3D */}
        <HeroParallax onOpenTicket={setActiveTicket} />

        {/* TICKET VAULT / PROOF OF WORK */}
        <section
          id="tickets"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-28"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-stamp-orange mb-2">
                <Ticket className="w-4 h-4" />
                Taquilla de Proof of Work · 2023–2025
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink leading-[1.04]">
                Eventos y proyectos reales.
              </h2>
              <p className="text-base text-inkSoft mt-3 max-w-2xl">
                Cada ticket es un proyecto real en producción. Pasá el mouse para
                moverlo en 3D, tocá <strong className="text-ink">Dorso</strong> para
                darlo vuelta o abrilo para ver el problema, la arquitectura y el impacto.
              </p>
            </div>

            <div className="font-mono text-xs font-bold uppercase tracking-widest text-inkSoft bg-[#FFFDF8] border-2 border-ink rounded-xl px-4 py-2.5 shadow-[3px_3px_0px_#151517] shrink-0">
              Mostrando {filteredTickets.length} / {PROJECT_TICKETS.length} tickets
            </div>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2 mb-10">
            {TICKET_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count =
                category === 'Todos'
                  ? PROJECT_TICKETS.length
                  : PROJECT_TICKETS.filter((t) => t.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-2 rounded-xl border-2 border-ink px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-all ${
                    active
                      ? 'bg-ink text-paper shadow-[3px_3px_0px_#FF4D1C]'
                      : 'bg-[#FFFDF8] text-ink hover:bg-paperDark'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                      active ? 'bg-stamp-orange text-[#FFFDF8]' : 'bg-paper text-inkSoft'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Tickets Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8"
          >
            {filteredTickets.map((ticket, index) => (
              <motion.div
                key={ticket.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
              >
                <TicketCard3D ticket={ticket} onOpen={setActiveTicket} />
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* HOW I WORK / DARK TECHNICAL BOOTH */}
        <section
          id="metodo"
          className="relative bg-booth text-paper border-y-2 border-ink overflow-hidden"
        >
          <div className="absolute inset-0 booth-grid opacity-80" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-28">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-stamp-gold mb-2">
                  <Layers className="w-4 h-4" />
                  Cabina Técnica · Enfoque
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.05]">
                  Menos humo, más criterio
                  <br />
                  que aguanta producción.
                </h2>
              </div>

              {/* Impact Counters */}
              <div className="grid grid-cols-3 gap-3 sm:gap-5 shrink-0">
                <div className="rounded-2xl bg-boothCard border border-paper/20 px-4 py-3 text-center">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-stamp-orange tabular-nums">
                    +300K
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-paper/65 mt-0.5">
                    Tickets App/POS
                  </div>
                </div>
                <div className="rounded-2xl bg-boothCard border border-paper/20 px-4 py-3 text-center">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-stamp-gold tabular-nums">
                    07
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-paper/65 mt-0.5">
                    Hitos Clave
                  </div>
                </div>
                <div className="rounded-2xl bg-boothCard border border-paper/20 px-4 py-3 text-center">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-stamp-green tabular-nums">
                    05
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-paper/65 mt-0.5">
                    Disciplinas
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="rounded-3xl bg-boothCard border-2 border-paper/20 p-6 sm:p-7 flex flex-col justify-between hover:border-paper/50 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span
                        className="font-mono text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg text-ink"
                        style={{ backgroundColor: pillar.accent }}
                      >
                        BLOQUE {pillar.number}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-paper">
                      {pillar.title}
                    </h3>
                    <p className="font-mono text-xs text-paper/65 mt-1 mb-5">
                      {pillar.subtitle}
                    </p>
                    <ul className="space-y-3">
                      {pillar.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-paper/85 leading-relaxed"
                        >
                          <span
                            className="inline-block w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                            style={{ backgroundColor: pillar.accent }}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* BLOG / CUADERNO DE CAMPO */}
        <section
          id="blog"
          className="border-b-2 border-ink bg-[#EFE8D8]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-28">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-stamp-blue mb-2">
                  <BookOpen className="w-4 h-4" />
                  Cuaderno de Campo · Blog
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink leading-[1.04]">
                  Notas pragmáticas, claras y didácticas.
                </h2>
              </div>
              <p className="text-sm text-inkSoft max-w-sm">
                Aprendizajes reales sobre IA aplicada, Business Intelligence,
                producto y operación de eventos masivos.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {BLOG_POSTS.map((post, idx) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  onClick={() => setActivePost(post)}
                  className="group cursor-pointer rounded-3xl bg-[#FFFDF8] border-2 border-ink p-6 sm:p-7 shadow-[5px_5px_0px_#151517] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_#151517] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className="font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md border border-ink text-[#FFFDF8]"
                        style={{ backgroundColor: post.accentHex }}
                      >
                        {post.issue} · {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-inkSoft">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-ink leading-snug group-hover:text-stamp-orange transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-sm text-inkSoft leading-relaxed mt-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t-2 border-dashed border-ink/20 flex items-center justify-between font-mono text-xs font-bold uppercase tracking-wider text-ink">
                    <span className="text-inkSoft">{post.date}</span>
                    <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      Leer nota
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT BOOTH */}
        <ContactBooth />
      </main>

      {/* FOOTER */}
      <footer className="border-t-2 border-ink bg-booth text-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
          <div className="flex items-center gap-3">
            <span className="font-bold text-paper">{PROFILE.name}</span>
            <span className="text-paper/40">|</span>
            <span className="text-paper/65">Puente Técnico-Negocio</span>
          </div>
          <div className="flex items-center gap-5 text-paper/65">
            <a href="#tickets" className="hover:text-stamp-orange transition-colors">
              Tickets
            </a>
            <a href="#blog" className="hover:text-stamp-orange transition-colors">
              Blog
            </a>
            <a href="#contacto" className="hover:text-stamp-orange transition-colors">
              Contacto
            </a>
            <span className="text-paper/40">v1.0</span>
          </div>
        </div>
      </footer>

      {/* MODALS */}
      <TicketModal
        ticket={activeTicket}
        onClose={() => setActiveTicket(null)}
        onPrev={() => navigateTicket(-1)}
        onNext={() => navigateTicket(1)}
      />
      <BlogModal post={activePost} onClose={() => setActivePost(null)} />
    </div>
  );
};

export default App;
