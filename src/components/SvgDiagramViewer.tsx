import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Expand, Maximize2, Minimize2, RotateCcw, ZoomIn, ZoomOut, X, Move } from 'lucide-react';

interface SvgDiagramViewerProps {
  src: string;
  title: string;
  caption?: string;
  className?: string;
  compact?: boolean;
}

function attachClosedByAnyFallback(dialog: HTMLDialogElement | null) {
  if (!dialog) return () => {};
  if ('closedBy' in HTMLDialogElement.prototype) return () => {};

  let pressedOutside = false;
  const isOutside = (e: PointerEvent) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  const onDown = (e: PointerEvent) => {
    pressedOutside = isOutside(e);
  };
  const onUp = (e: PointerEvent) => {
    if (pressedOutside && isOutside(e)) {
      dialog.close();
    }
    pressedOutside = false;
  };
  dialog.addEventListener('pointerdown', onDown);
  dialog.addEventListener('pointerup', onUp);
  return () => {
    dialog.removeEventListener('pointerdown', onDown);
    dialog.removeEventListener('pointerup', onUp);
  };
}

interface PanZoomCanvasProps {
  src: string;
  title: string;
  isModal?: boolean;
}

function PanZoomCanvas({ src, title, isModal = false }: PanZoomCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragOrigin = useRef({ x: 0, y: 0, startX: 0, startY: 0 });

  const clampScale = (next: number) => Math.min(4.5, Math.max(0.4, Number(next.toFixed(2))));

  const handleFit = useCallback(() => {
    setScale(1);
    setPos({ x: 0, y: 0 });
  }, []);

  const handleActualSize = useCallback(() => {
    setScale(1.6);
    setPos({ x: 0, y: 0 });
  }, []);

  const handleZoomIn = useCallback(() => {
    setScale((s) => clampScale(s + 0.25));
  }, []);

  const handleZoomOut = useCallback(() => {
    setScale((s) => clampScale(s - 0.25));
  }, []);

  useEffect(() => {
    handleFit();
  }, [src, handleFit]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragOrigin.current = {
      x: pos.x,
      y: pos.y,
      startX: e.clientX,
      startY: e.clientY,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const dx = e.clientX - dragOrigin.current.startX;
    const dy = e.clientY - dragOrigin.current.startY;
    setPos({
      x: dragOrigin.current.x + dx,
      y: dragOrigin.current.y + dy,
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.16 : -0.16;
    setScale((prev) => clampScale(prev + delta));
  };

  return (
    <div className="flex flex-col h-full min-h-0 bg-white">
      <div className="flex items-center justify-between gap-2 px-3 py-1.5 border-b border-blue-100 bg-slate-50/80 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
            <Move className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
            Arrastra / Rueda
          </span>
          <span className="text-xs font-mono font-semibold text-blue-900 bg-blue-50 border border-blue-200 rounded px-1.5 py-0.5">
            {Math.round(scale * 100)}%
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleZoomOut}
            className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-colors"
            title="Alejar (-)"
            aria-label="Alejar diagrama"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleZoomIn}
            className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-colors"
            title="Acercar (+)"
            aria-label="Acercar diagrama"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleActualSize}
            className="px-2 h-7 rounded-md border border-slate-200 bg-white text-[11px] font-semibold text-slate-700 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-colors"
            title="Zoom 160% detalle"
          >
            160%
          </button>
          <button
            type="button"
            onClick={handleFit}
            className="inline-flex items-center gap-1 px-2 h-7 rounded-md border border-slate-200 bg-white text-[11px] font-semibold text-slate-700 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-colors"
            title="Ajustar al visor"
          >
            <RotateCcw className="w-3 h-3" />
            Ajustar
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        onDoubleClick={handleFit}
        className={`relative flex-1 min-h-0 overflow-hidden bg-white select-none touch-none flex items-center justify-center ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(30, 58, 138, 0.06) 1px, transparent 0)',
          backgroundSize: '20px 20px',
        }}
      >
        <img
          ref={imgRef}
          src={src}
          alt={title}
          draggable={false}
          className={`pointer-events-none select-none transition-transform duration-75 ease-out ${
            isModal ? 'max-w-[92%] max-h-[92%]' : 'max-w-[96%] max-h-[96%]'
          } object-contain`}
          style={{
            transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${scale})`,
          }}
        />
      </div>
    </div>
  );
}

export const SvgDiagramViewer: React.FC<SvgDiagramViewerProps> = ({
  src,
  title,
  caption,
  className = '',
  compact = false,
}) => {
  const modalRef = useRef<HTMLDialogElement | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const dialog = modalRef.current;
    if (!dialog) return;
    const cleanupFallback = attachClosedByAnyFallback(dialog);
    const onClose = () => {
      dialog.returnValue = '';
      setModalOpen(false);
    };
    dialog.addEventListener('close', onClose);
    return () => {
      cleanupFallback();
      dialog.removeEventListener('close', onClose);
    };
  }, []);

  const openModal = () => {
    setModalOpen(true);
    modalRef.current?.showModal();
  };

  const closeModal = () => {
    modalRef.current?.close();
  };

  return (
    <>
      <div
        className={`flex flex-col rounded-xl border border-blue-200/80 bg-white shadow-sm overflow-hidden min-h-0 ${className}`}
      >
        <div
          className={`flex items-center justify-between gap-2 px-3.5 ${
            compact ? 'py-1.5' : 'py-2'
          } bg-gradient-to-r from-blue-50/90 to-slate-50 border-b border-blue-100 shrink-0`}
        >
          <div className="min-w-0">
            <h3 className="text-xs font-bold text-blue-950 truncate">{title}</h3>
            {caption && <p className="text-[11px] text-slate-500 truncate">{caption}</p>}
          </div>
          <button
            type="button"
            onClick={openModal}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-[11px] font-semibold shadow-xs transition-colors shrink-0"
            title="Expandir diagrama a pantalla completa"
          >
            <Expand className="w-3.5 h-3.5" />
            <span>Expandir</span>
          </button>
        </div>

        <div className="flex-1 min-h-0">
          <PanZoomCanvas src={src} title={title} />
        </div>
      </div>

      <dialog
        ref={modalRef}
        closedby="any"
        aria-labelledby={`svg-modal-title-${title.replace(/\W+/g, '-')}`}
        className="w-[95vw] h-[92vh] rounded-2xl bg-white border border-blue-200 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between gap-3 px-4 py-3 bg-slate-900 text-white shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <Maximize2 className="w-4 h-4 text-blue-400 shrink-0" />
            <h2
              id={`svg-modal-title-${title.replace(/\W+/g, '-')}`}
              className="text-sm font-bold truncate"
            >
              {title}
            </h2>
            {caption && (
              <span className="hidden md:inline-block text-xs text-slate-300 truncate border-l border-slate-700 pl-2.5">
                {caption}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={closeModal}
            autoFocus
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white border border-slate-700 transition-colors"
          >
            <Minimize2 className="w-3.5 h-3.5" />
            <span>Cerrar (Esc)</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {modalOpen && (
          <div className="flex-1 min-h-0">
            <PanZoomCanvas src={src} title={title} isModal />
          </div>
        )}
      </dialog>
    </>
  );
};
