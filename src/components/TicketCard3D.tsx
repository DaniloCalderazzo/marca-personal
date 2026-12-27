import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, RotateCw, Sparkles } from 'lucide-react';
import { ProjectTicket } from '../data/content';
import { QrArt } from './QrArt';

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
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 8;
    const rotateX = -((y - rect.height / 2) / (rect.height / 2)) * 8;
    setTilt({ rotateX, rotateY, glowX: pctX, glowY: pctY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  };

  // Explicit fixed height prevents row gaps and guarantees both faces align perfectly
  const heightClass = compact ? 'h-[260px]' : 'h-[405px]';

  // Retro variant styling so tickets feel like distinct printed artifacts
  const paperBg =
    ticket.retroStyle === 'cine'
      ? 'bg-[#F8F1DE]'
      : ticket.retroStyle === 'estadio'
      ? 'bg-[#F4F6F0]'
      : ticket.retroStyle === 'festival'
      ? 'bg-[#FBF3E4]'
      : 'bg-[#FFFDF8]';

  return (
    <div
      ref={cardRef}
      className={`perspective-1400 select-none ${heightClass} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        animate={{
          rotateX: tilt.rotateX,
          rotateY: isFlipped ? 180 + tilt.rotateY * 0.35 : tilt.rotateY,
          scale: isHovered ? 1.018 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 240,
          damping: 24,
          mass: 0.75,
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-full h-full cursor-pointer"
        onClick={() => onOpen(ticket)}
      >
        {/* ================= FRONT FACE ================= */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(0deg)',
          }}
          className={`absolute inset-0 w-full h-full rounded-2xl border-2 border-ink ${paperBg} flex flex-col overflow-hidden transition-shadow duration-300 ${
            isHovered ? 'shadow-ticketHover' : 'shadow-ticket'
          }`}
        >
          {/* Inner double-line retro frame */}
          <div className="pointer-events-none absolute inset-[5px] rounded-[11px] border border-ink/20 z-10" />

          {/* Holographic / Foil sheen */}
          <div
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300 mix-blend-soft-light"
            style={{
              opacity: isHovered ? 0.6 : 0,
              background: `radial-gradient(circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.2) 32%, transparent 65%)`,
            }}
          />

          {/* Top Color Strip */}
          <div
            className="relative z-10 px-4 py-2 flex items-center justify-between text-[#FFFDF8] border-b-2 border-ink shrink-0"
            style={{ backgroundColor: ticket.accentHex }}
          >
            <div className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.16em] uppercase">
              <span className="inline-block h-2 w-2 rounded-full bg-[#FFFDF8] ring-2 ring-ink/30" />
              <span>{ticket.edition}</span>
            </div>
            <span className="font-mono text-[10px] font-bold tracking-widest bg-ink/25 px-1.5 py-0.5 rounded tabular-nums">
              Nº {ticket.serial}
            </span>
          </div>

          {/* Main Body */}
          <div className="relative z-10 flex-1 px-4 pt-3 pb-2 flex flex-col justify-between min-h-0">
            <div>
              {/* Mini retro thumbnail + header info */}
              {!compact ? (
                <div className="relative mb-2.5 h-[112px] w-full rounded-lg border-2 border-ink/85 overflow-hidden bg-paperDark">
                  <img
                    src={ticket.imagePath}
                    alt={ticket.eventTitle}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  {/* Subtle vintage vignette & badge */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                  <span
                    className="absolute bottom-1.5 left-2 font-mono text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded border border-ink bg-[#FFFDF8]/95 text-ink"
                  >
                    {ticket.venue} · {ticket.year}
                  </span>
                  <span
                    className="absolute top-1.5 right-2 font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border border-ink text-[#FFFDF8]"
                    style={{ backgroundColor: ticket.accentHex }}
                  >
                    {ticket.badgeText}
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="h-12 w-16 shrink-0 rounded-md border-2 border-ink overflow-hidden bg-paperDark">
                    <img
                      src={ticket.imagePath}
                      alt={ticket.eventTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-inkSoft truncate">
                      {ticket.venue} · {ticket.year}
                    </span>
                    <span
                      className="inline-block mt-1 font-mono text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border border-ink"
                      style={{ backgroundColor: `${ticket.accentHex}26` }}
                    >
                      {ticket.badgeText}
                    </span>
                  </div>
                </div>
              )}

              <h3
                className={`font-display font-bold tracking-tight text-ink leading-[1.05] ${
                  compact ? 'text-[18px]' : 'text-[21px]'
                }`}
              >
                {ticket.eventTitle}
              </h3>

              <p
                className={`mt-1 text-inkSoft leading-snug ${
                  compact ? 'text-[11px] line-clamp-2' : 'text-[12.5px] line-clamp-2'
                }`}
              >
                {ticket.projectSubtitle}
              </p>
            </div>

            {/* Retro circular rubber stamp */}
            {!compact && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-3 bottom-2 w-12 h-12 rounded-full border-2 border-dashed flex items-center justify-center rotate-[-14deg] opacity-35"
                style={{ borderColor: ticket.accentHex, color: ticket.accentHex }}
              >
                <span className="font-mono text-[7px] font-bold uppercase text-center leading-tight tracking-wider">
                  ADMIT
                  <br />
                  ONE
                  <br />
                  {ticket.year}
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-1 pt-1">
              {ticket.tags.slice(0, compact ? 2 : 3).map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[9.5px] font-semibold px-1.5 py-0.5 bg-[#FFFDF8] border border-ink/25 rounded text-ink"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Perforated Tear Line with realistic semicircle punches */}
          <div className="relative h-4 flex items-center shrink-0">
            <span
              aria-hidden="true"
              className="absolute -left-[9px] w-4 h-4 rounded-full bg-paper border-2 border-ink z-20"
            />
            <div className="w-full border-t-2 border-dashed border-ink/40 mx-3" />
            <span
              aria-hidden="true"
              className="absolute -right-[9px] w-4 h-4 rounded-full bg-paper border-2 border-ink z-20"
            />
          </div>

          {/* Bottom Stub */}
          <div className="relative z-10 px-4 pb-3 pt-1 bg-ink/[0.03] flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <QrArt
                seed={ticket.barcodeSeed}
                size={compact ? 42 : 48}
                accent={ticket.accentHex}
                className="shrink-0"
              />
              <div className="min-w-0">
                <div
                  className={`font-display font-bold leading-none text-ink tabular-nums ${
                    compact ? 'text-[15px]' : 'text-[17px]'
                  }`}
                >
                  {ticket.metricHighlight}
                </div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-inkSoft mt-1 truncate">
                  {ticket.metricLabel}
                </div>
                <div className="font-mono text-[8.5px] text-inkSoft/75 mt-0.5 tracking-widest">
                  {ticket.seatCode}
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1.5 shrink-0">
              {!compact && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFlipped(true);
                  }}
                  title="Girar ticket"
                  className="inline-flex items-center gap-1 rounded-full border border-ink/50 bg-[#FFFDF8] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink hover:bg-ink hover:text-paper transition-colors"
                >
                  <RotateCw className="w-2.5 h-2.5" />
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

        {/* ================= BACK FACE ================= */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className="absolute inset-0 w-full h-full rounded-2xl bg-booth text-paper border-2 border-ink flex flex-col justify-between overflow-hidden shadow-ticket"
        >
          <div
            className="px-4 py-2.5 flex items-center justify-between border-b-2 border-ink shrink-0"
            style={{ backgroundColor: ticket.accentHex }}
          >
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#FFFDF8]">
              REVERSO · {ticket.serial}
            </span>
            <span className="font-mono text-[10px] font-bold text-[#FFFDF8]">
              {ticket.seatCode}
            </span>
          </div>

          <div className="flex-1 p-5 flex flex-col justify-between booth-grid min-h-0">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-paper/70 mb-2">
                <Sparkles className="w-3 h-3" style={{ color: ticket.accentHex }} />
                Resumen técnico
              </div>
              <h4 className="font-display text-xl font-bold text-paper mb-2 leading-tight">
                {ticket.eventTitle}
              </h4>
              <p className="text-xs leading-relaxed text-paper/85">
                {ticket.backSummary}
              </p>

              <div className="mt-4 pt-3 border-t border-paper/15 space-y-2">
                {ticket.architecture.slice(0, 3).map((node, idx) => (
                  <div
                    key={node.label}
                    className="flex items-center justify-between gap-2 text-[11px] font-mono"
                  >
                    <span className="text-paper/60 shrink-0">
                      0{idx + 1}. {node.label}
                    </span>
                    <span className="text-paper/95 truncate text-right">
                      {node.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-dashed border-paper/30 flex items-center justify-between">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFlipped(false);
                }}
                className="inline-flex items-center gap-1 rounded-full border border-paper/40 px-3 py-1 font-mono text-[10px] font-semibold text-paper hover:bg-paper hover:text-booth transition-colors"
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
