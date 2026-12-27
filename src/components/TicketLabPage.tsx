import React, { useState } from 'react';
import { ArrowLeft, Check, Copy, Sparkles } from 'lucide-react';
import { PROJECT_TICKETS } from '../data/content';
import { QrArt } from './QrArt';

const LAB_STYLES = [
  { id: 1, name: 'Cine Clásico 1970s', desc: 'Papel crema cálido, doble marco ornamental, esquinas mordidas y talón lateral.' },
  { id: 2, name: 'Boleto de Ómnibus / Térmico', desc: 'Papel pastel rosado, estética de impresora matricial, fuente mono y sello azul.' },
  { id: 3, name: 'Recital / Zine Serigrafía 80s', desc: 'Alto contraste, sombra brutalista sólida, franjas diagonales y sticker girado.' },
  { id: 4, name: 'Boarding Pass 1985', desc: 'Estructura de pasaje aéreo retro con ruta, grilla de campos y talón separable.' },
  { id: 5, name: 'Teatro Art Decó Dorado', desc: 'Fondo oscuro carbón, filetes dorados geométricos y estética VIP de colección.' },
  { id: 6, name: 'Entrada de Estadio 90s', desc: 'Bandas deportivas diagonales, número de puerta gigante y sello ovalado.' },
  { id: 7, name: 'Polaroid Festival / Y2K Retro', desc: 'Marco de foto instantánea, cinta adhesiva arriba y fondo cuadriculado.' },
];

export const TicketLabPage: React.FC = () => {
  const [selectedProjectIdx, setSelectedProjectIdx] = useState(0);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const ticket = PROJECT_TICKETS[selectedProjectIdx];

  const handleCopy = (id: number, name: string) => {
    const label = `Opción ${id} — ${name}`;
    navigator.clipboard.writeText(label).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="./index.html"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-ink hover:text-stamp-orange transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a la web
          </a>
          <span className="font-display font-bold text-base sm:text-lg tracking-tight">
            Laboratorio de Tickets Retro
          </span>
          <span className="hidden sm:inline-flex font-mono text-[10px] font-bold uppercase tracking-widest bg-ink text-paper px-2.5 py-1 rounded">
            7 Opciones
          </span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-12">
        {/* Intro & Project Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b-2 border-dashed border-ink/25 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-stamp-orange mb-2">
              <Sparkles className="w-4 h-4" />
              Comparador de estilos
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
              7 opciones de tickets retro
            </h1>
            <p className="text-sm sm:text-base text-inkSoft mt-2 max-w-2xl">
              Cambiá el proyecto de ejemplo abajo para ver cómo se comporta cada diseño.
              Cuando te guste uno (o quieras mezclar dos), tocá <strong>Elegir este estilo</strong> y pasame el número.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 max-w-lg lg:justify-end">
            {PROJECT_TICKETS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedProjectIdx(idx)}
                className={`rounded-lg border-2 border-ink px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-all ${
                  idx === selectedProjectIdx
                    ? 'bg-ink text-paper shadow-[2px_2px_0px_#FF4D1C]'
                    : 'bg-[#FFFDF8] text-ink hover:bg-paperDark'
                }`}
              >
                {p.serial}
              </button>
            ))}
          </div>
        </div>

        {/* 7 Style Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* ==================== OPCIÓN 1: CINE CLÁSICO 1970s ==================== */}
          <StyleBlock
            meta={LAB_STYLES[0]}
            copied={copiedId === 1}
            onCopy={() => handleCopy(1, LAB_STYLES[0].name)}
          >
            <div className="relative mx-auto w-full max-w-[500px] min-h-[210px] bg-[#EED9A5] border-2 border-[#3A2718] rounded-sm p-2 shadow-[6px_6px_0px_#3A2718] flex items-stretch transition-transform hover:-rotate-1">
              {/* Concave corner dots */}
              <span className="absolute -top-2.5 -left-2.5 w-5 h-5 rounded-full bg-paper border-2 border-[#3A2718]" />
              <span className="absolute -top-2.5 -right-2.5 w-5 h-5 rounded-full bg-paper border-2 border-[#3A2718]" />
              <span className="absolute -bottom-2.5 -left-2.5 w-5 h-5 rounded-full bg-paper border-2 border-[#3A2718]" />
              <span className="absolute -bottom-2.5 -right-2.5 w-5 h-5 rounded-full bg-paper border-2 border-[#3A2718]" />

              <div className="flex-1 border-2 border-[#8B1E1E] p-4 flex flex-col justify-between text-center bg-[#F6E6BE]">
                <div className="font-mono text-[9px] font-bold tracking-[0.28em] uppercase text-[#8B1E1E] border-b border-[#8B1E1E]/40 pb-1">
                  ★ ADMIT ONE · {ticket.venue} · {ticket.year} ★
                </div>
                <div className="py-2">
                  <div className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#2A1B10] leading-none">
                    {ticket.eventTitle}
                  </div>
                  <div className="text-[11px] font-medium text-[#5A3F2B] mt-1.5 line-clamp-2">
                    {ticket.projectSubtitle}
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[#8B1E1E]/40 font-mono text-[10px] font-bold text-[#8B1E1E]">
                  <span>{ticket.metricHighlight} {ticket.metricLabel}</span>
                  <span>Nº {ticket.serial}</span>
                </div>
              </div>

              {/* Side stub */}
              <div className="w-24 border-y-2 border-r-2 border-l-2 border-dashed border-[#8B1E1E] bg-[#EBD296] p-2 flex flex-col items-center justify-between shrink-0">
                <span className="font-mono text-[8px] font-bold uppercase tracking-widest text-[#8B1E1E]">
                  TALÓN
                </span>
                <QrArt seed={ticket.barcodeSeed} size={46} color="#3A2718" accent="#8B1E1E" />
                <span className="font-mono text-[9px] font-bold text-[#3A2718] rotate-0">
                  {ticket.year}
                </span>
              </div>
            </div>
          </StyleBlock>

          {/* ==================== OPCIÓN 2: ÓMNIBUS / TÉRMICO ==================== */}
          <StyleBlock
            meta={LAB_STYLES[1]}
            copied={copiedId === 2}
            onCopy={() => handleCopy(2, LAB_STYLES[1].name)}
          >
            <div className="relative mx-auto w-full max-w-[460px] bg-[#FADADD] border-2 border-[#23395D] px-5 py-5 shadow-[5px_5px_0px_#23395D] font-mono text-[#23395D] transition-transform hover:rotate-1">
              {/* Top & bottom sprocket dots */}
              <div className="flex justify-between mb-3 px-1">
                {Array.from({ length: 12 }).map((_, i) => (
                  <span key={i} className="w-2 h-2 rounded-full bg-paper border border-[#23395D]/50" />
                ))}
              </div>

              <div className="flex items-start justify-between gap-3 border-b-2 border-dashed border-[#23395D]/50 pb-3">
                <div>
                  <div className="text-[10px] font-bold tracking-[0.2em] uppercase">
                    BOLETO · {ticket.edition}
                  </div>
                  <div className="text-xl font-bold uppercase mt-1 leading-tight">
                    {ticket.eventTitle}
                  </div>
                  <div className="text-[11px] opacity-85 mt-1">{ticket.projectSubtitle}</div>
                </div>
                <div className="w-16 h-12 rounded border border-[#23395D] overflow-hidden shrink-0">
                  <img src={ticket.imagePath} alt="" className="w-full h-full object-cover" />
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 text-[9px] font-bold uppercase">
                <div className="border border-[#23395D]/50 p-1.5 text-center">
                  <div className="opacity-65">IMPACTO</div>
                  <div className="text-xs mt-0.5">{ticket.metricHighlight}</div>
                </div>
                <div className="border border-[#23395D]/50 p-1.5 text-center">
                  <div className="opacity-65">FOLIO</div>
                  <div className="text-xs mt-0.5">{ticket.serial}</div>
                </div>
                <div className="border border-[#23395D]/50 p-1.5 text-center bg-[#23395D] text-[#FADADD]">
                  <div className="opacity-80">AÑO</div>
                  <div className="text-xs mt-0.5">{ticket.year}</div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between pt-2 border-t border-[#23395D]/30">
                <div className="inline-block border-2 border-[#1B499B] text-[#1B499B] rounded-full px-3 py-1 text-[9px] font-bold -rotate-6 uppercase">
                  VALIDADO ✓ {ticket.year}
                </div>
                <QrArt seed={ticket.barcodeSeed} size={42} color="#23395D" accent="#B83B5E" />
              </div>

              <div className="flex justify-between mt-3 px-1">
                {Array.from({ length: 12 }).map((_, i) => (
                  <span key={i} className="w-2 h-2 rounded-full bg-paper border border-[#23395D]/50" />
                ))}
              </div>
            </div>
          </StyleBlock>

          {/* ==================== OPCIÓN 3: ZINE / SERIGRAFÍA 80s ==================== */}
          <StyleBlock
            meta={LAB_STYLES[2]}
            copied={copiedId === 3}
            onCopy={() => handleCopy(3, LAB_STYLES[2].name)}
          >
            <div className="relative mx-auto w-full max-w-[490px] bg-[#151517] text-[#F4EFE4] border-2 border-[#151517] shadow-[8px_8px_0px_#FF4D1C] overflow-hidden transition-transform hover:-translate-y-1">
              {/* Hazard diagonal ribbon */}
              <div
                className="h-4 w-full border-b-2 border-[#F4EFE4]"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(-45deg, #FF4D1C, #FF4D1C 10px, #151517 10px, #151517 20px)',
                }}
              />

              <div className="p-5 flex gap-4 items-center">
                <div className="flex-1 min-w-0">
                  <span className="inline-block bg-[#F0B400] text-[#151517] font-mono text-[10px] font-bold uppercase px-2 py-0.5 -rotate-2 mb-2">
                    {ticket.badgeText} · {ticket.serial}
                  </span>
                  <h3 className="font-display text-3xl font-bold uppercase tracking-tighter leading-[0.95] text-[#F4EFE4]">
                    {ticket.eventTitle}
                  </h3>
                  <p className="text-xs text-[#F4EFE4]/75 mt-2 leading-snug">
                    {ticket.projectSubtitle}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {ticket.tags.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[9px] font-bold uppercase border border-[#F4EFE4]/40 px-1.5 py-0.5"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-center gap-2 shrink-0">
                  <div className="w-24 h-20 border-2 border-[#F4EFE4] overflow-hidden rotate-2">
                    <img src={ticket.imagePath} alt="" className="w-full h-full object-cover" />
                  </div>
                  <QrArt seed={ticket.barcodeSeed} size={44} color="#151517" accent="#FF4D1C" />
                </div>
              </div>

              <div className="bg-[#F4EFE4] text-[#151517] px-5 py-2 flex items-center justify-between font-mono text-[10px] font-bold uppercase">
                <span>{ticket.venue}</span>
                <span className="text-[#FF4D1C]">{ticket.metricHighlight} {ticket.metricLabel}</span>
              </div>
            </div>
          </StyleBlock>

          {/* ==================== OPCIÓN 4: BOARDING PASS 1985 ==================== */}
          <StyleBlock
            meta={LAB_STYLES[3]}
            copied={copiedId === 4}
            onCopy={() => handleCopy(4, LAB_STYLES[3].name)}
          >
            <div className="relative mx-auto w-full max-w-[520px] bg-[#FAF9F5] border-2 border-[#151517] rounded-xl overflow-hidden shadow-[6px_6px_0px_#151517] flex flex-col sm:flex-row transition-transform hover:rotate-1">
              <div className="flex-1 flex flex-col justify-between">
                {/* Airline top strip */}
                <div className="bg-[#1B4B9B] text-white px-4 py-2 flex items-center justify-between border-b-4 border-[#E03C31]">
                  <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase">
                    BOARDING PASS · {ticket.edition}
                  </span>
                  <span className="font-mono text-[10px] font-bold">{ticket.serial}</span>
                </div>

                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between font-display">
                    <div>
                      <div className="text-2xl font-bold text-[#1B4B9B] leading-none">MVD</div>
                      <div className="font-mono text-[8px] uppercase text-inkSoft">Origen</div>
                    </div>
                    <div className="flex-1 mx-3 border-t-2 border-dashed border-[#151517]/40 relative">
                      <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-[#FAF9F5] px-1 text-xs">
                        ✈
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-[#E03C31] leading-none">{ticket.year}</div>
                      <div className="font-mono text-[8px] uppercase text-inkSoft">Evento</div>
                    </div>
                  </div>

                  <div>
                    <div className="font-display text-lg font-bold text-ink leading-tight">
                      {ticket.eventTitle}
                    </div>
                    <div className="text-[11px] text-inkSoft mt-0.5 line-clamp-1">
                      {ticket.projectSubtitle}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 font-mono text-[9px] pt-2 border-t border-ink/20">
                    <div>
                      <span className="block text-inkSoft">IMPACTO</span>
                      <strong className="text-ink text-[11px]">{ticket.metricHighlight}</strong>
                    </div>
                    <div>
                      <span className="block text-inkSoft">PUERTA</span>
                      <strong className="text-ink text-[11px]">{ticket.seatCode.split(' ')[0]}</strong>
                    </div>
                    <div>
                      <span className="block text-inkSoft">CLASE</span>
                      <strong className="text-ink text-[11px]">{ticket.category.split(' ')[0]}</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Tear Stub */}
              <div className="sm:w-28 border-t-2 sm:border-t-0 sm:border-l-2 border-dashed border-ink/40 bg-[#F0EEE6] p-3 flex sm:flex-col items-center justify-between gap-2 shrink-0">
                <div className="w-16 h-12 rounded border border-ink overflow-hidden">
                  <img src={ticket.imagePath} alt="" className="w-full h-full object-cover" />
                </div>
                <QrArt seed={ticket.barcodeSeed} size={46} color="#1B4B9B" accent="#E03C31" />
                <div className="font-mono text-[8px] font-bold uppercase text-inkSoft text-center">
                  {ticket.serial}
                </div>
              </div>
            </div>
          </StyleBlock>

          {/* ==================== OPCIÓN 5: TEATRO ART DECÓ DORADO ==================== */}
          <StyleBlock
            meta={LAB_STYLES[4]}
            copied={copiedId === 5}
            onCopy={() => handleCopy(5, LAB_STYLES[4].name)}
          >
            <div className="relative mx-auto w-full max-w-[490px] bg-[#14161F] text-[#F2D27A] border-2 border-[#D4AF37] p-2.5 shadow-[6px_6px_0px_#D4AF37] transition-transform hover:-rotate-1">
              <div className="border border-[#D4AF37]/70 p-4 flex flex-col justify-between min-h-[210px] relative">
                {/* Art deco corner diamonds */}
                <span className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-[#D4AF37] rotate-45" />
                <span className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-[#D4AF37] rotate-45" />
                <span className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-[#D4AF37] rotate-45" />
                <span className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-[#D4AF37] rotate-45" />

                <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.25em] border-b border-[#D4AF37]/35 pb-2">
                  <span>◆ {ticket.edition} ◆</span>
                  <span>{ticket.serial} · {ticket.year}</span>
                </div>

                <div className="py-3 flex items-center gap-4">
                  <div className="flex-1">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-wide text-[#FFF3C8] uppercase leading-tight">
                      {ticket.eventTitle}
                    </h3>
                    <p className="text-xs text-[#F2D27A]/80 mt-1.5 leading-snug">
                      {ticket.projectSubtitle}
                    </p>
                  </div>
                  <div className="w-20 h-20 border border-[#D4AF37] p-1 shrink-0 bg-[#1E2130]">
                    <img src={ticket.imagePath} alt="" className="w-full h-full object-cover" />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#D4AF37]/35">
                  <div>
                    <div className="font-display text-xl font-bold text-[#FFF3C8]">
                      {ticket.metricHighlight}
                    </div>
                    <div className="font-mono text-[9px] uppercase tracking-widest text-[#D4AF37]/80">
                      {ticket.metricLabel}
                    </div>
                  </div>
                  <QrArt seed={ticket.barcodeSeed} size={44} color="#14161F" accent="#B8860B" />
                </div>
              </div>
            </div>
          </StyleBlock>

          {/* ==================== OPCIÓN 6: ENTRADA DE ESTADIO 90s ==================== */}
          <StyleBlock
            meta={LAB_STYLES[5]}
            copied={copiedId === 6}
            onCopy={() => handleCopy(6, LAB_STYLES[5].name)}
          >
            <div className="relative mx-auto w-full max-w-[500px] bg-[#FFFFFF] border-2 border-ink rounded-lg overflow-hidden shadow-[6px_6px_0px_#00A876] transition-transform hover:rotate-1">
              {/* Diagonal stadium stripes header */}
              <div className="relative h-14 bg-[#00A876] border-b-2 border-ink overflow-hidden flex items-center justify-between px-4 text-white">
                <div
                  className="absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(125deg, #151517 0, #151517 16px, transparent 16px, transparent 32px)',
                  }}
                />
                <div className="relative z-10">
                  <div className="font-mono text-[9px] font-bold uppercase tracking-[0.2em]">
                    {ticket.venue}
                  </div>
                  <div className="font-display text-xl font-bold leading-tight">
                    {ticket.eventTitle}
                  </div>
                </div>
                <div className="relative z-10 bg-ink text-[#F0B400] font-display font-bold text-lg px-3 py-1 rounded border-2 border-white">
                  {ticket.year}
                </div>
              </div>

              <div className="p-4 flex items-center justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <div className="font-display text-sm font-bold text-ink leading-snug">
                    {ticket.projectSubtitle}
                  </div>
                  <div className="flex items-center gap-3 font-mono text-[10px]">
                    <span className="border-2 border-ink rounded-full px-2.5 py-0.5 font-bold uppercase bg-[#E8F8F2]">
                      {ticket.badgeText}
                    </span>
                    <span className="text-inkSoft font-bold">{ticket.seatCode}</span>
                  </div>
                  <div className="pt-1 font-display text-2xl font-bold text-[#00A876] leading-none">
                    {ticket.metricHighlight}{' '}
                    <span className="font-mono text-[10px] font-semibold uppercase text-inkSoft">
                      {ticket.metricLabel}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-2 shrink-0">
                  <QrArt seed={ticket.barcodeSeed} size={50} color="#151517" accent="#00A876" />
                  <span className="font-mono text-[9px] font-bold text-inkSoft">{ticket.serial}</span>
                </div>
              </div>

              <div className="bg-ink text-white px-4 py-1.5 flex items-center justify-between font-mono text-[9px] uppercase tracking-widest">
                <span>★ TRIBUNA OFICIAL · {ticket.edition} ★</span>
                <span>NO TRANSFERIBLE</span>
              </div>
            </div>
          </StyleBlock>

          {/* ==================== OPCIÓN 7: POLAROID FESTIVAL / Y2K RETRO ==================== */}
          <StyleBlock
            meta={LAB_STYLES[6]}
            copied={copiedId === 7}
            onCopy={() => handleCopy(7, LAB_STYLES[6].name)}
            className="lg:col-span-2 max-w-2xl mx-auto w-full"
          >
            <div className="relative mx-auto w-full max-w-[380px] bg-[#FFFFFF] border-2 border-ink p-3.5 pb-5 shadow-[8px_8px_0px_#151517] -rotate-1 hover:rotate-0 transition-transform">
              {/* Washi tape */}
              <div
                aria-hidden="true"
                className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-24 h-7 bg-[#F0B400]/80 border border-ink/40 rotate-2"
              />

              <div className="relative h-40 w-full border-2 border-ink overflow-hidden bg-paperDark">
                <img
                  src={ticket.imagePath}
                  alt={ticket.eventTitle}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 left-2 font-mono text-[9px] font-bold uppercase bg-ink text-paper px-2 py-0.5">
                  {ticket.serial} · {ticket.year}
                </span>
                <span
                  className="absolute bottom-2 right-2 font-mono text-[9px] font-bold uppercase text-white border border-ink px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: ticket.accentHex }}
                >
                  {ticket.badgeText}
                </span>
              </div>

              <div className="mt-3.5 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl font-bold text-ink leading-tight">
                    {ticket.eventTitle}
                  </h3>
                  <p className="text-xs text-inkSoft mt-1 leading-snug">
                    {ticket.projectSubtitle}
                  </p>
                  <div className="mt-3 font-mono text-xs font-bold text-ink">
                    {ticket.metricHighlight}{' '}
                    <span className="text-inkSoft font-normal uppercase text-[10px]">
                      {ticket.metricLabel}
                    </span>
                  </div>
                </div>
                <QrArt seed={ticket.barcodeSeed} size={50} accent={ticket.accentHex} className="shrink-0" />
              </div>
            </div>
          </StyleBlock>
        </div>
      </main>
    </div>
  );
};

interface StyleBlockProps {
  meta: { id: number; name: string; desc: string };
  copied: boolean;
  onCopy: () => void;
  className?: string;
  children: React.ReactNode;
}

const StyleBlock: React.FC<StyleBlockProps> = ({
  meta,
  copied,
  onCopy,
  className = '',
  children,
}) => (
  <div
    className={`rounded-3xl border-2 border-ink/20 bg-paperDark/45 p-5 sm:p-7 flex flex-col justify-between gap-6 ${className}`}
  >
    <div className="flex items-start justify-between gap-3">
      <div>
        <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-stamp-orange">
          Opción 0{meta.id}
        </div>
        <h2 className="font-display text-xl font-bold text-ink">{meta.name}</h2>
        <p className="text-xs text-inkSoft mt-0.5">{meta.desc}</p>
      </div>
      <button
        type="button"
        onClick={onCopy}
        className="inline-flex items-center gap-1.5 rounded-lg border-2 border-ink bg-[#FFFDF8] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink hover:bg-ink hover:text-paper transition-colors shrink-0"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-stamp-green" />
            Copiado
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" />
            Elegir
          </>
        )}
      </button>
    </div>

    <div className="flex items-center justify-center py-2">{children}</div>
  </div>
);
