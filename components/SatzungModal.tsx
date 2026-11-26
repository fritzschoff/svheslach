import React, { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Download, X } from 'lucide-react';
import {
  SATZUNG,
  SATZUNG_PDF_URL,
  SATZUNG_STAND,
  SATZUNG_TITLE,
  SatzungBlock,
  SatzungEntry,
} from '../satzung';

interface SatzungModalProps {
  onClose: () => void;
}

const TITLE_ID = 'satzung-modal-title';
const FOCUSABLE = 'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';

const paragraphId = (no: number) => `satzung-par-${no}`;

// Per Tab erreichbar? `offsetParent` erfasst display:none; der Inhalt eines zugeklappten
// <details> bleibt dabei ungefiltert, wird vom Browser aber übersprungen – nur das <summary> zählt.
const isTabbable = (el: HTMLElement) => {
  if (el.offsetParent === null) return false;
  const closed = el.closest('details:not([open])');
  return !closed || (el.tagName === 'SUMMARY' && el.parentElement === closed);
};

/* ---------- Text-Rendering ---------- */

const Block: React.FC<{ block: SatzungBlock }> = ({ block }) => {
  if (block.type === 'p') {
    return <p>{block.text}</p>;
  }
  if (block.type === 'dash') {
    return (
      <ul className="space-y-1.5" role="list">
        {block.items.map((item, i) => (
          <li key={i} className="flex gap-3">
            <span className="text-red-600 font-black" aria-hidden="true">–</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ol className="space-y-1.5" role="list">
      {block.items.map((item, i) => (
        <li key={i} className="grid grid-cols-[1.75rem_1fr]">
          <span className="font-bold text-black">{item.label}</span>
          <span>{item.text}</span>
        </li>
      ))}
    </ol>
  );
};

const Entry: React.FC<{ entry: SatzungEntry }> = ({ entry }) => {
  if (entry.type === 'ziffer') {
    return (
      <div className="grid grid-cols-[2.25rem_1fr]">
        <span className="font-bold text-black">{entry.n}</span>
        <div className="space-y-2.5 min-w-0">
          {entry.blocks.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </div>
      </div>
    );
  }
  return <Block block={entry} />;
};

/* ---------- Inhaltsverzeichnis ---------- */

const TocList: React.FC<{ onSelect: (no: number) => void }> = ({ onSelect }) => (
  <ul className="space-y-0.5">
    {SATZUNG.map((p) => (
      <li key={p.no}>
        <button
          type="button"
          onClick={() => onSelect(p.no)}
          className="w-full text-left flex gap-3 px-3 py-2 text-sm text-stone-700 hover:bg-white hover:text-red-600 transition-colors"
        >
          <span className="w-10 shrink-0 font-black text-red-600">§&nbsp;{p.no}</span>
          <span>{p.title}</span>
        </button>
      </li>
    ))}
  </ul>
);

/* ---------- Modal ---------- */

const SatzungModal: React.FC<SatzungModalProps> = ({ onClose }) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const tocMobileRef = useRef<HTMLDetailsElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Scroll-Sperre für die Seite dahinter, Fokus setzen, Tastatur (Esc, Tab-Falle), Fokus zurückgeben.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow, paddingRight } = document.body.style;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;

    // Fokus auf den Textbereich: Pfeiltasten / Bild-auf/ab scrollen sofort.
    scrollRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const dialog = dialogRef.current;
      const nodes = Array.from<HTMLElement>(dialog.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(isTabbable);
      if (nodes.length === 0) {
        e.preventDefault();
        return;
      }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement as HTMLElement | null;
      const idx = active ? nodes.indexOf(active) : -1;

      // Mitten in der Tab-Reihenfolge übernimmt der Browser.
      if (idx !== -1 && (e.shiftKey ? idx > 0 : idx < nodes.length - 1)) return;

      e.preventDefault();
      if (idx !== -1) {
        // Am Rand: umlaufen.
        (e.shiftKey ? last : first).focus();
      } else if (!active || !dialog.contains(active)) {
        // Fokus außerhalb des Dialogs: zurückholen.
        (e.shiftKey ? last : first).focus();
      } else {
        // Fokus auf einem nicht tabbaren Element im Dialog (z. B. Überschrift nach Klick im
        // Inhaltsverzeichnis): nächstes bzw. vorheriges tabbares Element in DOM-Reihenfolge.
        const following = nodes.filter((n) => active.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING);
        const preceding = nodes.filter((n) => active.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING);
        const target = e.shiftKey ? preceding[preceding.length - 1] ?? last : following[0] ?? first;
        target.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      if (previouslyFocused && document.contains(previouslyFocused)) previouslyFocused.focus();
    };
  }, []);

  const scrollToParagraph = useCallback((no: number) => {
    const heading = scrollRef.current?.querySelector<HTMLElement>(`#${paragraphId(no)}`);
    if (!heading) return;
    if (tocMobileRef.current) tocMobileRef.current.open = false;
    // Sofort springen (wie ein Anker-Link): bei ~11.000 px Text wäre sanftes Scrollen zu langsam.
    heading.scrollIntoView({ block: 'start' });
    heading.focus({ preventScroll: true });
  }, []);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-stretch md:items-center justify-center bg-black/75 backdrop-blur-sm md:p-8"
      onMouseDown={(e) => {
        // Nur ein Klick direkt auf den Hintergrund schließt (nicht ein Text-Markieren, das draußen endet).
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={TITLE_ID}
        className="relative flex flex-col w-full h-full md:h-[88vh] md:max-w-5xl bg-white shadow-2xl"
      >
        {/* Kopfzeile */}
        <div className="shrink-0 flex items-center justify-between gap-4 bg-black text-white border-b-4 border-red-600 pl-5 pr-3 sm:pl-8 sm:pr-4 py-3">
          <div className="min-w-0">
            <p className="text-red-500 text-[10px] font-bold uppercase tracking-[0.25em]">
              Fassung vom {SATZUNG_STAND}
            </p>
            <h2 id={TITLE_ID} className="text-lg sm:text-2xl font-black uppercase tracking-tight leading-tight">
              {SATZUNG_TITLE}
            </h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={SATZUNG_PDF_URL}
              download
              aria-label="Satzung als PDF herunterladen"
              className="inline-flex items-center justify-center gap-2 h-10 px-3 sm:px-4 border border-white/30 text-xs font-black uppercase tracking-widest hover:bg-red-600 hover:border-red-600 transition-colors"
            >
              <Download size={16} />
              <span className="hidden sm:inline">PDF herunterladen</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Satzung schließen"
              className="inline-flex items-center justify-center w-10 h-10 hover:bg-red-600 transition-colors"
            >
              <X size={22} />
            </button>
          </div>
        </div>

        <div className="flex-1 min-h-0 flex">
          {/* Inhaltsverzeichnis (ab Tablet-Breite seitlich) */}
          <nav
            aria-label="Inhaltsverzeichnis der Satzung"
            className="hidden md:block w-72 shrink-0 overflow-y-auto overscroll-contain border-r border-stone-200 bg-stone-50 p-4"
          >
            <p className="px-3 pb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-stone-500">Inhalt</p>
            <TocList onSelect={scrollToParagraph} />
          </nav>

          {/* Satzungstext */}
          <div
            ref={scrollRef}
            tabIndex={0}
            role="region"
            aria-label="Satzungstext"
            className="flex-1 min-w-0 overflow-y-auto overscroll-contain px-5 sm:px-10 md:px-12 py-8 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-600"
          >
            <div className="max-w-2xl mx-auto">
              {/* Inhaltsverzeichnis (Handy: aufklappbar) */}
              <details ref={tocMobileRef} className="md:hidden mb-8 border border-stone-200 bg-stone-50">
                <summary className="cursor-pointer px-4 py-3 text-xs font-black uppercase tracking-widest">
                  Inhaltsverzeichnis
                </summary>
                <nav aria-label="Inhaltsverzeichnis der Satzung" className="px-1 pb-3">
                  <TocList onSelect={scrollToParagraph} />
                </nav>
              </details>

              {SATZUNG.map((p) => (
                <section key={p.no} className="mb-10 last:mb-2" aria-labelledby={paragraphId(p.no)}>
                  <h3
                    id={paragraphId(p.no)}
                    tabIndex={-1}
                    className="scroll-mt-2 mb-4 pt-3 border-t border-black text-xl font-black uppercase tracking-tighter focus:outline-none"
                  >
                    <span className="text-red-600 mr-2">§&nbsp;{p.no}</span>{' '}
                    {p.title}
                  </h3>
                  <div className="space-y-3 text-[15px] sm:text-base leading-relaxed text-stone-700">
                    {p.entries.map((entry, i) => (
                      <Entry key={i} entry={entry} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default SatzungModal;
