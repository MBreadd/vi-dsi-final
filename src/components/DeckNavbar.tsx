import React from 'react';
import { BookOpen, LayoutGrid, Maximize, Minimize, ShieldCheck } from 'lucide-react';
import { MODULES, SlideDefinition } from '../data/slides';

interface DeckNavbarProps {
  currentSlide: SlideDefinition;
  totalSlides: number;
  isFullscreen: boolean;
  notesOpen: boolean;
  onSelectModule: (moduleId: number) => void;
  onToggleNotes: () => void;
  onOpenGrid: () => void;
  onToggleFullscreen: () => void;
}

export const DeckNavbar: React.FC<DeckNavbarProps> = ({
  currentSlide,
  totalSlides,
  isFullscreen,
  notesOpen,
  onSelectModule,
  onToggleNotes,
  onOpenGrid,
  onToggleFullscreen,
}) => {
  const progressPct = (currentSlide.index / totalSlides) * 100;

  return (
    <header className="relative h-14 bg-white border-b border-slate-200 px-4 flex items-center justify-between gap-3 shrink-0 z-30">
      {/* Top Progress Bar */}
      <div
        className="absolute top-0 left-0 h-[3px] bg-blue-600 transition-all duration-300 ease-out"
        style={{ width: `${progressPct}%` }}
        aria-hidden="true"
      />

      {/* Brand */}
      <div className="flex items-center gap-2.5 min-w-0 shrink-0">
        <div className="w-8 h-8 rounded-lg bg-blue-900 text-white flex items-center justify-center shadow-xs shrink-0">
          <ShieldCheck className="w-4 h-4 text-blue-200" />
        </div>
        <div className="leading-tight hidden sm:block">
          <div className="text-xs font-extrabold tracking-tight text-slate-900 font-display">
            Service Desk OGTI · Caso B
          </div>
          <div className="text-[10.5px] font-medium text-slate-500">
            UNMSM FISI · Grupo 5 · Sustentación Final 2026-2
          </div>
        </div>
      </div>

      {/* 6 Module Quick Selector */}
      <nav aria-label="Módulos de la presentación" className="hidden xl:flex items-center gap-1">
        {MODULES.map((mod) => {
          const active = mod.id === currentSlide.moduleId;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => onSelectModule(mod.id)}
              className={`relative px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                active
                  ? 'bg-blue-50 text-blue-800 border border-blue-200'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent'
              }`}
              title={mod.title}
            >
              {mod.shortLabel}
              {active && (
                <span
                  className="absolute inset-x-2 bottom-0 h-0.5 bg-blue-700 rounded-full"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Compact Module Indicator for medium screens */}
      <div className="flex xl:hidden items-center gap-1.5 text-xs font-semibold text-blue-900 bg-blue-50 border border-blue-200 rounded-lg px-2.5 py-1 truncate">
        <span>{MODULES.find((m) => m.id === currentSlide.moduleId)?.shortLabel}</span>
      </div>

      {/* Controls & Slide Counter */}
      <div className="flex items-center gap-1.5 shrink-0">
        <span
          className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 font-mono text-xs font-bold text-slate-800"
          aria-live="polite"
        >
          {String(currentSlide.index).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
        </span>

        <button
          type="button"
          onClick={onToggleNotes}
          aria-pressed={notesOpen}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
            notesOpen
              ? 'bg-blue-700 text-white border-blue-700'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-800'
          }`}
          title="Notas del Orador / Guion (Tecla N)"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Guion (N)</span>
        </button>

        <button
          type="button"
          onClick={onOpenGrid}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white text-slate-700 border border-slate-200 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-800 transition-colors"
          title="Vista Cuadrícula / Índice (Tecla G)"
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Índice (G)</span>
        </button>

        <button
          type="button"
          onClick={onToggleFullscreen}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-blue-900 transition-colors"
          title="Modo Pantalla Completa (Tecla F)"
        >
          {isFullscreen ? <Minimize className="w-3.5 h-3.5" /> : <Maximize className="w-3.5 h-3.5" />}
          <span className="hidden lg:inline">{isFullscreen ? 'Salir (F)' : 'Full (F)'}</span>
        </button>
      </div>
    </header>
  );
};
