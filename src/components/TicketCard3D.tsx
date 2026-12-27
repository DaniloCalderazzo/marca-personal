import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, RotateCw, Sparkles } from 'lucide-react';
import { ProjectTicket } from '../data/content';
import { Barcode } from './Barcode';

interface TicketCard3DProps {
  ticket: ProjectTicket;
  onOpen: (ticket: ProjectTicket) => void;
  compact?: boolean;
  className?: string;
}

export const TicketCard3D: React.FC<TicketCard3DProps> = ({
  ticket,
  onOpen,
  compact = false,
  className = '',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const pctX = (x / rect.width) * 100;
    const pctY = (y / rect.height) * 100;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 9;
    const rotateX = -((y - rect.height / 2) / (rect.height / 2)) * 9;
    setTilt({ rotateX, rotateY, glowX: pctX, glowY: pctY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  };

  const cardHeight = compact ? 'min-h-[300px]' : 'min-h-[370px]';

  return (
    <div
      ref={cardRef}
      className={`perspective-1400 select-none ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        animate={{
          rotateX: tilt.rotateX,
          rotateY: isFlipped ? 180 + tilt.rotateY * 0.4 : tilt.rotateY,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 240,
          damping: 22,
          mass: 0.7,
        }}
        className={`relative w-full ${cardHeight} preserve-3d cursor-pointer`}
        onClick={() => onOpen(ticket)}
      >
        {/* FRONT FACE */}
        <div
          className={`absolute inset-0 backface-hidden ticket-surface rounded-2xl bg-[#FFFDF8] border-2 border-ink flex flex-col justify-between overflow-hidden transition-shadow duration-300 ${
            isHovered ? 'shadow-ticketHover' : 'shadow-ticket'
          }`}
        >
          {/* Holographic / Foil sheen */}
          <div
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300 mix-blend-soft-light"
            style={{
              opacity: isHovered ? 0.65 : 0,
              background: `radial-gradient(circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.2) 32%, transparent 65%)`,
            }}
          />

          {/* Top Color Strip */}
          <div
            className="relative px-4 pt-3 pb-2.5 flex items-center justify-between text-[#FFFDF8] border-b-2 border-ink"
            style={{ backgroundColor: ticket.accentHex }}
          >
            <div className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.16em] uppercase">
              <span className="inline-block h-2 w-2 rounded-full bg-[#FFFDF8] ring-2 ring-ink/25" />
              <span>{ticket.edition}</span>
            </div>
            <span className="font-mono text-[10px] font-bold tracking-widest bg-ink/20 px-1.5 py-0.5 rounded">
              {ticket.serial}
            </span>
          </div>

          {/* Main Body (Top 68%) */}
          <div className="relative flex-1 px-5 pt-4 pb-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-inkSoft">
                  {ticket.venue} · {ticket.year}
                </span>
                <span
                  className="font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border border-ink"
                  style={{ backgroundColor: `${ticket.accentHex}22` }}
                >
                  {ticket.badgeText}
                </span>
              </div>

              <h3
                className={`font-display font-bold tracking-tight text-ink leading-[1.06] ${
                  compact ? 'text-xl' : 'text-[23px]'
                }`}
              >
                {ticket.eventTitle}
              </h3>

              <p
                className={`mt-2 text-inkSoft leading-snug ${
                  compact ? 'text-xs line-clamp-2' : 'text-[13px]'
                }`}
              >
                {ticket.projectSubtitle}
              </p>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {ticket.tags.slice(0, compact ? 2 : 3).map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] font-medium px-2 py-0.5 bg-paper border border-ink/20 rounded text-ink"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Perforated Tear Line */}
          <div className="relative border-t-2 border-dashed border-ink/40 mx-3" />

          {/* Bottom Stub (32%) */}
          <div className="px-5 py-3 bg-[#F7F2E6] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="font-display text-lg font-bold leading-none text-ink tabular-nums">
                {ticket.metricHighlight}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-inkSoft mt-1 truncate">
                {ticket.metricLabel}
              </div>
              <div className="mt-2 w-28 sm:w-32">
                <Barcode seed={ticket.barcodeSeed} height={18} className="w-full" />
              </div>
            </div>

            <div className="flex flex-col items-end gap-2 shrink-0">
              {!compact && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFlipped((v) => !v);
                  }}
                  title="Girar ticket"
                  className="inline-flex items-center gap-1 rounded-full border border-ink/40 bg-[#FFFDF8] px-2.5 py-1 font-mono text-[10px] font-semibold text-ink hover:bg-ink hover:text-paper transition-colors"
                >
                  <RotateCw className="w-3 h-3" />
                  Dorso
                </button>
              )}
              <span
                className="inline-flex items-center gap-1 rounded-lg border-2 border-ink px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FFFDF8] shadow-[2px_2px_0px_#151517]"
                style={{ backgroundColor: ticket.accentHex }}
              >
                Abrir
                <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>

        {/* BACK FACE */}
        <div
          className="absolute inset-0 backface-hidden rotate-y-180 ticket-surface rounded-2xl bg-booth text-paper border-2 border-ink flex flex-col justify-between overflow-hidden shadow-ticket"
        >
          <div
            className="px-4 py-2.5 flex items-center justify-between border-b border-paper/20"
            style={{ backgroundColor: ticket.accentHex }}
          >
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#FFFDF8]">
              REVERSO · {ticket.serial}
            </span>
            <span className="font-mono text-[10px] font-bold text-[#FFFDF8]">
              {ticket.seatCode}
            </span>
          </div>

          <div className="flex-1 p-5 flex flex-col justify-between booth-grid">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-paper/70 mb-2">
                <Sparkles className="w-3 h-3" style={{ color: ticket.accentHex }} />
                Resumen rápido
              </div>
              <h4 className="font-display text-lg font-bold text-paper mb-2">
                {ticket.eventTitle}
              </h4>
              <p className="text-xs leading-relaxed text-paper/85">
                {ticket.backSummary}
              </p>

              <div className="mt-4 pt-3 border-t border-paper/15 space-y-1.5">
                {ticket.architecture.slice(0, 3).map((node, idx) => (
                  <div
                    key={node.label}
                    className="flex items-center justify-between text-[11px] font-mono"
                  >
                    <span className="text-paper/60">
                      0{idx + 1}. {node.label}
                    </span>
                    <span className="text-paper/95 truncate max-w-[140px]">
                      {node.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-dashed border-paper/30 flex items-center justify-between">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFlipped(false);
                }}
                className="inline-flex items-center gap-1 rounded-full border border-paper/40 px-2.5 py-1 font-mono text-[10px] font-semibold text-paper hover:bg-paper hover:text-booth transition-colors"
              >
                <RotateCw className="w-3 h-3" />
                Frente
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpen(ticket);
                }}
                className="inline-flex items-center gap-1 rounded-lg px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-ink bg-paper hover:bg-white transition-colors"
              >
                Ver caso
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
