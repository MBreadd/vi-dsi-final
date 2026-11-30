import React, { useEffect, useRef, useState } from 'react';
import { Code2, Expand, Layers, Shield, Sparkles, X } from 'lucide-react';
import { SlideShell } from '../components/SlideShell';
import { SvgDiagramViewer } from '../components/SvgDiagramViewer';
import { COMPONENT_CATALOG, GOF_PATTERNS } from '../data/domainData';

export const SlideGofPatterns: React.FC = () => {
  const [activeId, setActiveId] = useState<'factory' | 'chain' | 'observer'>('factory');
  const [umlOpen, setUmlOpen] = useState(false);
  const umlDialogRef = useRef<HTMLDialogElement | null>(null);

  const pattern = GOF_PATTERNS.find((p) => p.id === activeId) ?? GOF_PATTERNS[0];

  useEffect(() => {
    const dialog = umlDialogRef.current;
    if (!dialog) return;
    if (umlOpen && !dialog.open) {
      dialog.showModal();
    } else if (!umlOpen && dialog.open) {
      dialog.close();
    }
  }, [umlOpen]);

  useEffect(() => {
    const dialog = umlDialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      dialog.returnValue = '';
      setUmlOpen(false);
    };
    dialog.addEventListener('close', onClose);
    return () => dialog.removeEventListener('close', onClose);
  }, []);

  return (
    <SlideShell
      kicker="Módulo 4 · Slide 4.1 · Catálogo de Patrones GoF y Refactoring"
      title="Patrones GoF Aplicados: Antes (Code Smell) vs. Después (Java 25)"
      subtitle="Justificación rigurosa bajo principios SOLID y patrones GRASP sobre el dominio Service Desk"
      rightBadge={
        <button
          type="button"
          onClick={() => setUmlOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold shadow-xs transition-colors"
        >
          <Expand className="w-3.5 h-3.5" />
          <span>Ver UML {pattern.name} (SVG)</span>
        </button>
      }
    >
      <div className="h-full flex flex-col gap-3 min-h-0">
        {/* Pattern Selector Tabs */}
        <div
          role="tablist"
          aria-label="Seleccionar patrón GoF"
          className="flex flex-wrap items-center gap-2 shrink-0"
        >
          {GOF_PATTERNS.map((p, idx) => {
            const selected = p.id === activeId;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(p.id)}
                className={`px-3.5 py-2 rounded-xl border text-left transition-all ${
                  selected
                    ? 'bg-blue-50 border-blue-300 text-blue-950 shadow-2xs'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className="text-xs font-extrabold">
                  {idx + 1}. {p.name}
                </div>
                <div className="font-mono text-[10.5px] text-slate-500">{p.category}</div>
              </button>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3.5">
          {/* Left: Problem, GRASP/SOLID & Classes */}
          <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 flex flex-col justify-between min-h-0 overflow-y-auto thin-scroll">
            <div className="space-y-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-blue-800 mb-1">
                  Problema Resuelto en Service Desk
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{pattern.problem}</p>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  <Shield className="w-3.5 h-3.5 text-blue-700" />
                  Principios GRASP &amp; SOLID
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {pattern.graspSolid.map((badge) => (
                    <span
                      key={badge}
                      className="px-2 py-0.5 rounded-md bg-blue-100/80 text-blue-900 border border-blue-200 text-[11px] font-bold"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  <Layers className="w-3.5 h-3.5 text-blue-700" />
                  Clases del Dominio Java 25
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {pattern.classes.map((cls) => (
                    <code
                      key={cls}
                      className="px-2 py-0.5 rounded bg-white border border-slate-200 font-mono text-[10.5px] font-semibold text-slate-800"
                    >
                      {cls}
                    </code>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-3 p-3 rounded-xl bg-blue-900 text-white text-[11.5px] leading-snug flex gap-2">
              <Sparkles className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
              <span>{pattern.highlightNote}</span>
            </div>
          </div>

          {/* Right: Before vs After Code Comparison */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-3 min-h-0">
            <div className="rounded-2xl border border-red-200 bg-white flex flex-col overflow-hidden min-h-0">
              <div className="px-3.5 py-2 bg-red-50 border-b border-red-200 flex items-center justify-between shrink-0">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-red-800">
                  <Code2 className="w-4 h-4" />
                  ANTES (Anti-patrón / Code Smell)
                </span>
                <span className="font-mono text-[10px] font-bold text-red-700 bg-red-100 px-2 py-0.5 rounded">
                  Alto Acoplamiento
                </span>
              </div>
              <pre className="flex-1 p-3.5 bg-slate-950 text-red-200 font-mono text-[11px] leading-relaxed overflow-auto thin-scroll m-0">
                <code>{pattern.beforeCode}</code>
              </pre>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-white flex flex-col overflow-hidden min-h-0">
              <div className="px-3.5 py-2 bg-emerald-50 border-b border-emerald-200 flex items-center justify-between shrink-0">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-900">
                  <Code2 className="w-4 h-4" />
                  DESPUÉS (GoF + SOLID en Java 25)
                </span>
                <span className="font-mono text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                  Refactorizado
                </span>
              </div>
              <pre className="flex-1 p-3.5 bg-slate-900 text-emerald-200 font-mono text-[11px] leading-relaxed overflow-auto thin-scroll m-0">
                <code>{pattern.afterCode}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Native Modal for Pattern UML SVG */}
      <dialog
        ref={umlDialogRef}
        closedby="any"
        aria-labelledby="pattern-uml-title"
        className="w-[92vw] h-[88vh] rounded-2xl bg-white border border-blue-200 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-4 py-3 bg-slate-900 text-white shrink-0">
          <h2 id="pattern-uml-title" className="text-sm font-bold">
            {pattern.svgTitle} — {pattern.category}
          </h2>
          <button
            type="button"
            onClick={() => umlDialogRef.current?.close()}
            autoFocus
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold border border-slate-700"
          >
            <span>Cerrar (Esc)</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
        {umlOpen && (
          <div className="flex-1 min-h-0 p-3 bg-slate-50">
            <SvgDiagramViewer
              src={pattern.svgPath}
              title={pattern.svgTitle}
              caption={pattern.problem}
              className="h-full"
            />
          </div>
        )}
      </dialog>
    </SlideShell>
  );
};

export const SlideComponents: React.FC = () => {
  return (
    <SlideShell
      kicker="Módulo 4 · Slide 4.2 · Diagrama de Componentes (OMG UML 2.5.1)"
      title="Arquitectura Modular de Componentes: Puertos y Adaptadores"
      subtitle="Interfaces provistas (Lollipops) y requeridas (Sockets) que permiten sustituir SQLite por InMemory en pruebas"
    >
      <div className="h-full grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-0">
        <div className="lg:col-span-7 h-full min-h-0">
          <SvgDiagramViewer
            src="assets/diagrams/05-componentes.svg"
            title="Figura 11. Diagrama de Componentes (UML 2.5.1) — Service Desk"
            caption="10 componentes acoplados únicamente a través de interfaces explícitas"
            className="h-full"
          />
        </div>

        <div className="lg:col-span-5 flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden min-h-0 shadow-xs">
          <div className="px-4 py-2.5 bg-blue-950 text-white flex items-center justify-between shrink-0">
            <span className="text-xs font-bold">Catálogo de Puertos (Lollipops &amp; Sockets)</span>
            <span className="font-mono text-[11px] text-blue-300">10 Componentes</span>
          </div>
          <div
            className="flex-1 overflow-y-auto thin-scroll"
            tabIndex={0}
            role="region"
            aria-label="Tabla de componentes e interfaces"
          >
            <table className="w-full text-left border-collapse text-[11px]">
              <thead className="sticky top-0 bg-blue-50 text-blue-950 border-b border-blue-100 z-10">
                <tr>
                  <th className="py-2 px-2.5 font-bold">Componente</th>
                  <th className="py-2 px-2 font-bold">Provista</th>
                  <th className="py-2 px-2 font-bold">Requerida</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMPONENT_CATALOG.map((c) => (
                  <tr key={c.name} className="hover:bg-slate-50">
                    <td className="py-2 px-2.5 align-top">
                      <div className="font-bold text-slate-900">{c.name}</div>
                      <div className="text-[10px] text-slate-500">{c.layer}</div>
                    </td>
                    <td className="py-2 px-2 font-mono text-[10.5px] font-semibold text-emerald-800 align-top">
                      {c.provided}
                    </td>
                    <td className="py-2 px-2 font-mono text-[10.5px] text-blue-800 align-top">
                      {c.required}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-3.5 py-2 bg-slate-50 border-t border-slate-200 text-[11px] text-slate-600 shrink-0">
            <strong>Sustituibilidad:</strong> <code className="font-mono">ITicketRepository</code>{' '}
            alterna entre <code className="font-mono">SqliteTicketRepository</code> (WAL) e{' '}
            <code className="font-mono">InMemoryTicketRepository</code> sin editar{' '}
            <code className="font-mono">TicketService</code>.
          </div>
        </div>
      </div>
    </SlideShell>
  );
};
