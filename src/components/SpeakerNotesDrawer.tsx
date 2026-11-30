import React from 'react';
import { BookOpen, X } from 'lucide-react';
import { SlideDefinition } from '../data/slides';

interface SpeakerNotesDrawerProps {
  open: boolean;
  slide: SlideDefinition;
  onClose: () => void;
}

export const SpeakerNotesDrawer: React.FC<SpeakerNotesDrawerProps> = ({
  open,
  slide,
  onClose,
}) => {
  if (!open) return null;

  return (
    <aside
      aria-label="Notas del orador y guion de sustentación"
      className="fixed top-14 right-0 bottom-0 w-80 sm:w-96 bg-white border-l border-blue-200 shadow-2xl z-40 flex flex-col"
    >
      <div className="flex items-center justify-between px-4 py-3 bg-blue-950 text-white shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <BookOpen className="w-4 h-4 text-blue-300 shrink-0" />
          <div className="min-w-0">
            <div className="text-xs font-bold truncate">Guion del Expositor · Slide {slide.code}</div>
            <div className="text-[10.5px] text-blue-200 truncate">{slide.moduleName}</div>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-md hover:bg-blue-800 text-blue-100 transition-colors"
          aria-label="Cerrar guion del expositor"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 overflow-y-auto thin-scroll space-y-4 flex-1 bg-slate-50/70">
        <div className="rounded-xl bg-white border border-slate-200 p-3.5 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-1">
            Objetivo de la lámina
          </div>
          <h3 className="text-sm font-bold text-slate-900">{slide.title}</h3>
          <p className="text-xs text-slate-600 mt-1">{slide.subtitle}</p>
        </div>

        <div className="space-y-2.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Puntos Clave de Exposición
          </div>
          {slide.speakerNotes.map((note, idx) => (
            <div
              key={idx}
              className="flex gap-2.5 p-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 leading-relaxed shadow-xs"
            >
              <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-800 font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span>{note}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 py-2.5 border-t border-slate-200 bg-white text-[11px] text-slate-500 flex items-center justify-between shrink-0">
        <span>Atajo rápido: tecla <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded font-mono text-[10px]">N</kbd></span>
        <span>Navegación: <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded font-mono text-[10px]">←</kbd> <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded font-mono text-[10px]">→</kbd></span>
      </div>
    </aside>
  );
};
