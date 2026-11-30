import React, { useEffect, useRef } from 'react';
import { LayoutGrid, X } from 'lucide-react';
import { MODULES, SlideDefinition } from '../data/slides';

interface SlideGridModalProps {
  open: boolean;
  slides: SlideDefinition[];
  currentIndex: number;
  onClose: () => void;
  onSelectSlide: (index: number) => void;
}

export const SlideGridModal: React.FC<SlideGridModalProps> = ({
  open,
  slides,
  currentIndex,
  onClose,
  onSelectSlide,
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    // Fallback light dismiss when closedby="any" is unavailable
    let cleanupFallback = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupFallback();
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="grid-index-title"
      className="w-[92vw] max-w-6xl max-h-[88vh] rounded-2xl bg-white border border-blue-200 shadow-2xl overflow-hidden"
    >
      <div className="flex items-center justify-between px-5 py-3.5 bg-slate-900 text-white shrink-0">
        <div className="flex items-center gap-2.5">
          <LayoutGrid className="w-4 h-4 text-blue-400" />
          <h2 id="grid-index-title" className="text-sm font-bold">
            Índice Visual de Diapositivas — 6 Módulos · {slides.length} Láminas
          </h2>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          autoFocus
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold border border-slate-700 transition-colors"
        >
          <span>Cerrar (Esc)</span>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="p-5 overflow-y-auto thin-scroll space-y-5 bg-slate-50">
        {MODULES.map((mod) => {
          const modSlides = slides.filter((s) => s.moduleId === mod.id);
          return (
            <section key={mod.id}>
              <div className="flex items-center gap-2 mb-2.5">
                <span className="px-2 py-0.5 rounded bg-blue-900 text-white text-[11px] font-bold">
                  {mod.shortLabel}
                </span>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  {mod.title}
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {modSlides.map((s) => {
                  const isActive = s.index - 1 === currentIndex;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        onSelectSlide(s.index - 1);
                        dialogRef.current?.close();
                      }}
                      className={`text-left p-3 rounded-xl border transition-all ${
                        isActive
                          ? 'bg-blue-50 border-blue-600 ring-2 ring-blue-200 shadow-xs'
                          : 'bg-white border-slate-200 hover:border-blue-300 hover:bg-blue-50/40'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono text-[11px] font-bold text-blue-700 bg-blue-100/80 px-1.5 py-0.5 rounded">
                          Slide {s.code}
                        </span>
                        <span className="font-mono text-[10px] text-slate-400">
                          #{String(s.index).padStart(2, '0')}
                        </span>
                      </div>
                      <div className="text-xs font-bold text-slate-900 leading-snug mb-1">
                        {s.title}
                      </div>
                      <div className="text-[11px] text-slate-500 line-clamp-2 leading-snug">
                        {s.subtitle}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </dialog>
  );
};
