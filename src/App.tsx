import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { flushSync } from 'react-dom';
import { DeckNavbar } from './components/DeckNavbar';
import { SlideGridModal } from './components/SlideGridModal';
import { SpeakerNotesDrawer } from './components/SpeakerNotesDrawer';
import { SLIDES } from './data/slides';
import {
  SlideBpmn,
  SlideContextAndDecision,
  SlideCover,
  SlideItilCalculator,
} from './slides/Module1Context';
import { SlideDomainAndStates, SlideRequirements, SlideUseCases } from './slides/Module2Analysis';
import {
  SlideDevAndPhysicalView,
  SlideLogicalView,
  SlideProcessView,
  SlideSequenceView,
} from './slides/Module3Architecture';
import { SlideComponents, SlideGofPatterns } from './slides/Module4Patterns';
import { SlideSwingTcpSimulator } from './slides/Module5Simulator';
import { SlideDefectsAndConclusions, SlideQaAndCoverage } from './slides/Module6QualityAndClosing';

function getInitialSlideIndex(): number {
  const hash = window.location.hash.replace('#slide-', '').trim();
  if (!hash) return 0;
  const idx = SLIDES.findIndex((s) => s.code === hash);
  return idx >= 0 ? idx : 0;
}

export const App: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(getInitialSlideIndex);
  const [notesOpen, setNotesOpen] = useState(false);
  const [gridOpen, setGridOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const currentSlide = SLIDES[currentIndex] ?? SLIDES[0];

  const navigateTo = useCallback(
    (targetIdx: number) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, targetIdx));
      if (clamped === currentIndex) return;
      const direction = clamped > currentIndex ? 'forward' : 'backward';

      const applyUpdate = () => {
        flushSync(() => {
          setCurrentIndex(clamped);
        });
      };

      if (typeof document.startViewTransition === 'function') {
        document.startViewTransition({
          update: applyUpdate,
          types: [direction],
        });
      } else {
        applyUpdate();
      }
    },
    [currentIndex],
  );

  const handleNext = useCallback(() => {
    navigateTo(currentIndex + 1);
  }, [currentIndex, navigateTo]);

  const handlePrev = useCallback(() => {
    navigateTo(currentIndex - 1);
  }, [currentIndex, navigateTo]);

  const handleSelectModule = useCallback(
    (moduleId: number) => {
      const firstIdx = SLIDES.findIndex((s) => s.moduleId === moduleId);
      if (firstIdx >= 0) navigateTo(firstIdx);
    },
    [navigateTo],
  );

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in restricted iframe contexts
    }
  }, []);

  useEffect(() => {
    window.history.replaceState(null, '', `#slide-${currentSlide.code}`);
  }, [currentSlide.code]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }

      // Skip deck shortcuts if a native modal <dialog open> is active
      if (document.querySelector('dialog[open]')) {
        return;
      }

      if (e.key === 'ArrowRight' || (e.key === ' ' && !e.shiftKey)) {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || (e.key === ' ' && e.shiftKey)) {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        void toggleFullscreen();
      } else if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        setGridOpen((prev) => !prev);
      } else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setNotesOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, toggleFullscreen]);

  const renderCurrentSlide = () => {
    switch (currentSlide.code) {
      case '1.1':
        return <SlideCover onStart={() => navigateTo(1)} />;
      case '1.2':
        return <SlideContextAndDecision />;
      case '1.3':
        return <SlideBpmn />;
      case '1.4':
        return <SlideItilCalculator />;
      case '2.1':
        return <SlideRequirements />;
      case '2.2':
        return <SlideUseCases />;
      case '2.3':
        return <SlideDomainAndStates />;
      case '3.1':
        return <SlideLogicalView />;
      case '3.2':
        return <SlideProcessView />;
      case '3.3':
        return <SlideDevAndPhysicalView />;
      case '3.4':
        return <SlideSequenceView />;
      case '4.1':
        return <SlideGofPatterns />;
      case '4.2':
        return <SlideComponents />;
      case '5.1':
        return <SlideSwingTcpSimulator />;
      case '6.1':
        return <SlideQaAndCoverage />;
      case '6.2':
        return <SlideDefectsAndConclusions onRestart={() => navigateTo(0)} />;
      default:
        return <SlideCover onStart={() => navigateTo(1)} />;
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-white overflow-hidden select-none sm:select-auto">
      <DeckNavbar
        currentSlide={currentSlide}
        totalSlides={SLIDES.length}
        isFullscreen={isFullscreen}
        notesOpen={notesOpen}
        onSelectModule={handleSelectModule}
        onToggleNotes={() => setNotesOpen((v) => !v)}
        onOpenGrid={() => setGridOpen(true)}
        onToggleFullscreen={() => void toggleFullscreen()}
      />

      <main className="relative flex-1 min-h-0 overflow-hidden bg-white slide-stage">
        {renderCurrentSlide()}

        {/* Discreet Floating Prev / Next Controls */}
        <div className="pointer-events-none fixed bottom-4 inset-x-4 flex items-center justify-between z-20">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentIndex === 0}
            title="Diapositiva anterior (←)"
            aria-label="Diapositiva anterior"
            className="pointer-events-auto inline-flex items-center gap-1 px-2.5 py-2 rounded-full bg-white/90 backdrop-blur border border-slate-200 shadow-md text-slate-700 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-800 disabled:opacity-30 disabled:pointer-events-none transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={currentIndex === SLIDES.length - 1}
            title="Siguiente diapositiva (→ o Espacio)"
            aria-label="Siguiente diapositiva"
            className="pointer-events-auto inline-flex items-center gap-1 px-3 py-2 rounded-full bg-blue-900/90 backdrop-blur border border-blue-800 shadow-md text-white hover:bg-blue-800 disabled:opacity-30 disabled:pointer-events-none transition-all"
          >
            <span className="text-[11px] font-bold hidden sm:inline">Siguiente</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </main>

      <SpeakerNotesDrawer
        open={notesOpen}
        slide={currentSlide}
        onClose={() => setNotesOpen(false)}
      />

      <SlideGridModal
        open={gridOpen}
        slides={SLIDES}
        currentIndex={currentIndex}
        onClose={() => setGridOpen(false)}
        onSelectSlide={(idx) => navigateTo(idx)}
      />
    </div>
  );
};

export default App;
