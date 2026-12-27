import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
  Ticket,
} from 'lucide-react';
import { PROFILE } from '../data/content';
import { QrArt } from './QrArt';

const TOPICS = [
  'Datos & BI',
  'IA Aplicada & Automatización',
  'Producto & Ticketing',
  'Evento / Meetup',
  'Solo saludar',
];

export const ContactBooth: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0]);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [emitted, setEmitted] = useState(false);

  const subjectText = `[Ticket Web] ${selectedTopic}${senderName ? ` — ${senderName}` : ''}`;
  const bodyText =
    message.trim() ||
    `Hola Danilo, te escribo desde tu web para charlar sobre ${selectedTopic}.`;

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email,
  )}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subjectText,
  )}&body=${encodeURIComponent(bodyText)}`;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleEmitTicket = async () => {
    const formatted = `Para: ${PROFILE.email}\nAsunto: ${subjectText}\n\n${bodyText}`;
    try {
      await navigator.clipboard.writeText(formatted);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
    setEmitted(true);
    // Open Gmail compose in a new tab so it always works even without desktop mail client
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contacto"
      className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Copy + Direct links */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-stamp-orange">
            <Ticket className="w-4 h-4" />
            Ventanilla 04 · Contacto
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.04] text-ink">
            ¿Charlamos sobre datos, producto o IA aplicada?
          </h2>

          <p className="text-base text-inkSoft leading-relaxed">
            Siempre abierto a intercambiar ideas con colegas, equipos técnicos,
            consultoras o comunidades locales sobre desafíos reales donde se
            crucen tecnología y negocio.
          </p>

          {/* Email copy box */}
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#FFFDF8] border-2 border-ink p-3.5 shadow-[4px_4px_0px_#151517]">
            <div className="flex items-center gap-3 min-w-0">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-stamp-orange text-[#FFFDF8] border border-ink shrink-0">
                <Mail className="w-4 h-4" />
              </span>
              <span className="font-mono text-xs sm:text-sm font-semibold text-ink truncate">
                {PROFILE.email}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-lg border border-ink bg-paper px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-ink hover:bg-ink hover:text-paper transition-colors shrink-0"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-stamp-green" />
                  Copiado
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copiar
                </>
              )}
            </button>
          </div>

          {/* Social buttons */}
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-ink bg-[#FFFDF8] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink hover:bg-ink hover:text-paper transition-colors"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-ink bg-[#FFFDF8] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink hover:bg-[#0A66C2] hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-ink bg-[#FFFDF8] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink hover:bg-stamp-rose hover:text-white transition-colors"
            >
              <Instagram className="w-4 h-4" />
              Instagram
            </a>
          </div>
        </div>

        {/* Right: Interactive "Issue a Ticket" card */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-[#FFFDF8] border-2 border-ink shadow-[8px_8px_0px_#151517] overflow-hidden">
            {/* Ticket header */}
            <div className="bg-booth text-paper px-6 py-4 flex items-center justify-between border-b-2 border-ink">
              <div className="flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-widest">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-stamp-green" />
                Generador de Ticket de Contacto
              </div>
              <span className="font-mono text-[11px] text-paper/70">
                PASS #MSG-01
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              {/* Topic selector */}
              <div>
                <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-inkSoft mb-2.5">
                  01 / Elegí el tema
                </label>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((topic) => {
                    const active = topic === selectedTopic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => {
                          setSelectedTopic(topic);
                          setEmitted(false);
                        }}
                        className={`rounded-xl border-2 border-ink px-3.5 py-2 font-mono text-xs font-semibold transition-all ${
                          active
                            ? 'bg-stamp-orange text-[#FFFDF8] shadow-[2px_2px_0px_#151517]'
                            : 'bg-paper text-ink hover:bg-paperDark'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name */}
              <div>
                <label
                  htmlFor="senderName"
                  className="block font-mono text-[11px] font-bold uppercase tracking-wider text-inkSoft mb-2"
                >
                  02 / Tu nombre (opcional)
                </label>
                <input
                  id="senderName"
                  type="text"
                  value={senderName}
                  onChange={(e) => {
                    setSenderName(e.target.value);
                    setEmitted(false);
                  }}
                  placeholder="Ej. Ana Rodríguez — Equipo de Producto"
                  className="w-full rounded-xl border-2 border-ink bg-paper/60 px-4 py-3 text-sm text-ink placeholder:text-inkSoft/60 focus:outline-none focus:bg-[#FFFDF8] focus:ring-2 focus:ring-stamp-orange"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="senderMsg"
                  className="block font-mono text-[11px] font-bold uppercase tracking-wider text-inkSoft mb-2"
                >
                  03 / Contame brevemente
                </label>
                <textarea
                  id="senderMsg"
                  rows={3}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setEmitted(false);
                  }}
                  placeholder="¿Sobre qué tema o desafío te gustaría intercambiar?"
                  className="w-full rounded-xl border-2 border-ink bg-paper/60 px-4 py-3 text-sm text-ink placeholder:text-inkSoft/60 focus:outline-none focus:bg-[#FFFDF8] focus:ring-2 focus:ring-stamp-orange resize-none"
                />
              </div>

              {emitted && (
                <div className="rounded-xl border-2 border-stamp-green bg-[#E8F8F2] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-ink">
                    <CheckCircle2 className="w-4 h-4 text-stamp-green shrink-0" />
                    Ticket emitido y copiado al portapapeles. Se abrió Gmail en una pestaña nueva.
                  </div>
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-bold underline text-ink shrink-0"
                  >
                    App nativa
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}

              {/* Tear line + QR (non-readable) + action */}
              <div className="pt-4 border-t-2 border-dashed border-ink/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <QrArt seed={999} size={52} accent="#FF4D1C" />
                  <div>
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
                      TICKET · {selectedTopic}
                    </div>
                    <div className="font-mono text-[10px] text-inkSoft mt-0.5">
                      Abre Gmail y copia el texto
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleEmitTicket}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-ink text-paper border-2 border-ink px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider shadow-[4px_4px_0px_#00A876] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#00A876] transition-all"
                >
                  <Send className="w-4 h-4 text-stamp-green" />
                  Emitir y enviar ticket
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
