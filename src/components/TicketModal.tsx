import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers,
  X,
} from 'lucide-react';
import { ProjectTicket } from '../data/content';
import { QrArt } from './QrArt';

interface TicketModalProps {
  ticket: ProjectTicket | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const TicketModal: React.FC<TicketModalProps> = ({
  ticket,
  onClose,
  onPrev,
  onNext,
}) => {
  useEffect(() => {
    if (!ticket) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [ticket, onClose, onNext, onPrev]);

  return (
    <AnimatePresence>
      {ticket && (
        <motion.div
          key="ticket-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-booth/80 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            key={ticket.id}
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            className="relative w-full max-w-4xl my-auto rounded-3xl bg-[#FFFDF8] border-2 border-ink shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header ribbon */}
            <div
              className="px-6 py-4 text-[#FFFDF8] flex items-center justify-between gap-4 border-b-2 border-ink"
              style={{ backgroundColor: ticket.accentHex }}
            >
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.14em]">
                <span className="bg-ink/25 px-2.5 py-1 rounded">
                  {ticket.serial}
                </span>
                <span>{ticket.edition}</span>
                <span className="hidden sm:inline opacity-80">·</span>
                <span className="hidden sm:inline">{ticket.venue}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar ticket"
                className="rounded-full bg-ink/20 hover:bg-ink/40 p-2 text-[#FFFDF8] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="max-h-[76vh] overflow-y-auto p-6 sm:p-8 space-y-7">
              {/* Top summary */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b-2 border-dashed border-ink/25">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-inkSoft">
                    {ticket.category} · {ticket.year}
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight mt-1">
                    {ticket.eventTitle}
                  </h2>
                  <p className="text-base sm:text-lg text-inkSoft mt-2 max-w-2xl">
                    {ticket.projectSubtitle}
                  </p>
                </div>

                <div className="shrink-0 bg-paper border-2 border-ink rounded-2xl px-5 py-3.5 shadow-[4px_4px_0px_#151517]">
                  <div
                    className="font-display text-2xl sm:text-3xl font-bold leading-none tabular-nums"
                    style={{ color: ticket.accentHex }}
                  >
                    {ticket.metricHighlight}
                  </div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-inkSoft mt-1">
                    {ticket.metricLabel}
                  </div>
                </div>
              </div>

              {/* Context & Challenge */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-2xl bg-paper/70 border border-ink/20 p-5">
                  <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-inkSoft mb-2">
                    01 / Contexto
                  </div>
                  <p className="text-sm leading-relaxed text-ink">{ticket.context}</p>
                </div>
                <div className="rounded-2xl bg-paper/70 border border-ink/20 p-5">
                  <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-inkSoft mb-2">
                    02 / El Desafío Real
                  </div>
                  <p className="text-sm leading-relaxed text-ink">{ticket.challenge}</p>
                </div>
              </div>

              {/* Architecture Flow */}
              <div className="rounded-2xl bg-booth text-paper p-5 sm:p-6 booth-grid border-2 border-ink">
                <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-paper/70 mb-4">
                  <Layers className="w-4 h-4" style={{ color: ticket.accentHex }} />
                  Flujo / Arquitectura Conceptual
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {ticket.architecture.map((node, i) => (
                    <div
                      key={node.label}
                      className="relative rounded-xl bg-boothCard border border-paper/20 p-3.5"
                    >
                      <div
                        className="font-mono text-[10px] font-bold uppercase tracking-widest mb-1"
                        style={{ color: ticket.accentHex }}
                      >
                        PASO 0{i + 1}
                      </div>
                      <div className="font-display font-bold text-sm text-paper">
                        {node.label}
                      </div>
                      <div className="text-xs text-paper/70 mt-1 leading-snug">
                        {node.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Decisions & Impact */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                <div className="md:col-span-3">
                  <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-inkSoft mb-3">
                    03 / Qué construimos y decisiones clave
                  </div>
                  <ul className="space-y-2.5">
                    {ticket.solution.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: ticket.accentHex }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-2 flex flex-col justify-between rounded-2xl border-2 border-ink bg-[#F7F2E6] p-5">
                  <div>
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-inkSoft mb-2">
                      04 / Impacto
                    </div>
                    <p className="text-sm font-medium leading-relaxed text-ink">
                      {ticket.impact}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-dashed border-ink/30 flex items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {ticket.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-[#FFFDF8] border border-ink/25 text-ink"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <QrArt seed={ticket.barcodeSeed} size={56} accent={ticket.accentHex} className="shrink-0" />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Navigation */}
            <div className="px-6 py-3.5 bg-paper border-t-2 border-ink flex items-center justify-between">
              <button
                type="button"
                onClick={onPrev}
                className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-ink hover:text-stamp-orange transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Ticket anterior
              </button>
              <span className="hidden sm:inline font-mono text-[11px] text-inkSoft">
                Usá ← → o Esc para navegar
              </span>
              <button
                type="button"
                onClick={onNext}
                className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-ink hover:text-stamp-orange transition-colors"
              >
                Siguiente ticket
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
