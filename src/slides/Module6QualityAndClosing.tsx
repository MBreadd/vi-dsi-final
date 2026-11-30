import React, { useState } from 'react';
import {
  Award,
  Bug,
  CheckCircle2,
  Compass,
  FileCheck2,
  RotateCcw,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { SlideShell } from '../components/SlideShell';
import { CONCLUSIONS, DEFECTS_LOG, JACOCO_METRICS, PHASE2_ROADMAP } from '../data/domainData';

export const SlideQaAndCoverage: React.FC = () => {
  const [deltaSec, setDeltaSec] = useState(0);
  const isBreached = deltaSec > 0; // Condición estricta: now.isAfter(dueAt)

  return (
    <SlideShell
      kicker="Módulo 6 · Slide 6.1 · Aseguramiento de la Calidad (JUnit 5 + JaCoCo 0.8.16)"
      title="Suite Automatizada (79/79 al 100%) y Cobertura JaCoCo en Dominio"
      subtitle="Ejecución consolidada de mvn clean verify: 0 fallos, 0 errores, 0 omitidas"
      rightBadge={
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-extrabold">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          79 / 79 PASS (100%)
        </span>
      }
    >
      <div className="h-full grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-0">
        {/* Left: Test Suites + Interactive BVA */}
        <div className="lg:col-span-6 flex flex-col gap-3 min-h-0">
          {/* 3 Test Suites */}
          <div className="grid grid-cols-3 gap-2.5 shrink-0">
            <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3">
              <div className="font-mono text-2xl font-extrabold text-blue-900">40</div>
              <div className="text-xs font-bold text-slate-900">Caja Negra</div>
              <div className="font-mono text-[10px] text-slate-600 mt-0.5">
                BlackBoxSlaTest (0.255s)
              </div>
            </div>
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3">
              <div className="font-mono text-2xl font-extrabold text-indigo-900">38</div>
              <div className="text-xs font-bold text-slate-900">Caja Blanca</div>
              <div className="font-mono text-[10px] text-slate-600 mt-0.5">
                WhiteBoxPatternsTest (0.282s)
              </div>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
              <div className="font-mono text-2xl font-extrabold text-emerald-900">1 E2E</div>
              <div className="text-xs font-bold text-slate-900">TCP + SQLite</div>
              <div className="font-mono text-[10px] text-slate-600 mt-0.5">
                TcpLanAndSqlite... (3.355s)
              </div>
            </div>
          </div>

          {/* Maven Terminal Output */}
          <div className="rounded-xl bg-slate-900 text-slate-100 p-3 font-mono text-[10.5px] leading-relaxed shrink-0">
            <div className="flex items-center gap-1.5 text-blue-300 font-bold mb-1">
              <Terminal className="w-3.5 h-3.5" />
              <span>mvn clean verify (JUnit Jupiter 5.11.4 + Surefire 3.5.2)</span>
            </div>
            <div className="text-emerald-300">
              [INFO] BlackBoxSlaTest: Tests run: 40, Failures: 0, Errors: 0, Skipped: 0
            </div>
            <div className="text-emerald-300">
              [INFO] WhiteBoxPatternsTest: Tests run: 38, Failures: 0, Errors: 0, Skipped: 0
            </div>
            <div className="text-emerald-300">
              [INFO] TcpLanAndSqliteIntegrationTest: 2 clientes TCP + SQLite WAL + worker 1s +
              push SLA_ALERT → PASS
            </div>
          </div>

          {/* Interactive BVA Boundary Slider */}
          <div className="flex-1 min-h-0 rounded-2xl border border-blue-200 bg-slate-50 p-3.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-extrabold text-blue-950">
                  Análisis de Valores Límite (BVA): <code className="font-mono">now.isAfter(dueAt)</code>
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full font-mono text-[11px] font-bold border ${
                    isBreached
                      ? 'bg-red-50 text-red-700 border-red-200'
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  }`}
                >
                  isSlaBreached() = {String(isBreached)}
                </span>
              </div>
              <p className="text-[11.5px] text-slate-600">
                Desliza el tiempo relativo respecto a <code className="font-mono">dueAt (T)</code>{' '}
                para comprobar la frontera estricta <code className="font-mono">T-1s / T / T+1s</code>.
              </p>
            </div>

            <div className="my-2">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-slate-600">T - 3s</span>
                <input
                  type="range"
                  min={-3}
                  max={3}
                  step={1}
                  value={deltaSec}
                  onChange={(e) => setDeltaSec(Number(e.target.value))}
                  aria-label="Desfase en segundos respecto a dueAt"
                  className="flex-1 accent-blue-700 cursor-pointer"
                />
                <span className="font-mono text-xs font-bold text-slate-600">T + 3s</span>
              </div>
              <div className="flex justify-between font-mono text-[10px] text-slate-400 px-10 mt-1">
                <span>-3s</span>
                <span>-2s</span>
                <span className="text-emerald-700 font-bold">T-1s</span>
                <span className="text-blue-700 font-bold">T (0s)</span>
                <span className="text-red-700 font-bold">T+1s</span>
                <span>+2s</span>
                <span>+3s</span>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-2.5 text-xs flex items-center justify-between">
              <span className="font-mono text-slate-800">
                Instante: <strong>{deltaSec === 0 ? 'T exacto' : deltaSec > 0 ? `T + ${deltaSec}s` : `T - ${Math.abs(deltaSec)}s`}</strong>
              </span>
              <span className="text-[11px] text-slate-600">
                {deltaSec < 0 && 'Vigente (CN-03)'}
                {deltaSec === 0 && 'Límite exacto: aún vigente (CN-04)'}
                {deltaSec > 0 && 'Expirado: dispara BREACHED + Chain (CN-05)'}
              </span>
            </div>
          </div>
        </div>

        {/* Right: JaCoCo Coverage Bars + Table */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-4 flex flex-col justify-between min-h-0 shadow-xs">
          <div className="space-y-3 min-h-0 flex flex-col">
            <div className="flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-blue-700" />
                <span className="text-xs font-extrabold text-slate-900">
                  Cobertura JaCoCo 0.8.16 (target/site/jacoco/jacoco.xml)
                </span>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10.5px] font-bold">
                Supera RNF-04
              </span>
            </div>

            {/* Highlight KPI Bars */}
            <div className="grid grid-cols-2 gap-3 shrink-0">
              <div className="rounded-xl bg-blue-950 text-white p-3">
                <div className="text-[10.5px] uppercase tracking-wider text-blue-300 font-bold">
                  Total Capa domain (Líneas)
                </div>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="font-mono text-2xl font-extrabold">97.59%</span>
                  <span className="font-mono text-xs text-blue-200">324 / 332</span>
                </div>
                <div className="h-2 rounded-full bg-blue-900 mt-2 overflow-hidden">
                  <div className="h-full bg-blue-400" style={{ width: '97.59%' }} />
                </div>
              </div>

              <div className="rounded-xl bg-blue-900 text-white p-3">
                <div className="text-[10.5px] uppercase tracking-wider text-blue-200 font-bold">
                  Total Capa domain (Ramas)
                </div>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="font-mono text-2xl font-extrabold">93.33%</span>
                  <span className="font-mono text-xs text-blue-200">98 / 105</span>
                </div>
                <div className="h-2 rounded-full bg-blue-950 mt-2 overflow-hidden">
                  <div className="h-full bg-emerald-400" style={{ width: '93.33%' }} />
                </div>
              </div>
            </div>

            {/* Detailed Package Table */}
            <div className="flex-1 min-h-0 overflow-y-auto thin-scroll rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse text-[11.5px]">
                <thead className="sticky top-0 bg-blue-50 text-blue-950 border-b border-blue-100">
                  <tr>
                    <th className="py-2 px-3 font-bold">Paquete</th>
                    <th className="py-2 px-2 font-bold text-center">Líneas</th>
                    <th className="py-2 px-2 font-bold text-center">Ramas</th>
                    <th className="py-2 px-3 font-bold text-right">Resultado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {JACOCO_METRICS.map((row) => (
                    <tr key={row.pkg} className="hover:bg-slate-50">
                      <td className="py-2 px-3 font-mono font-bold text-slate-900">{row.pkg}</td>
                      <td className="py-2 px-2 font-mono text-center text-slate-700">
                        {row.lines}
                      </td>
                      <td className="py-2 px-2 font-mono text-center text-slate-700">
                        {row.branches}
                      </td>
                      <td className="py-2 px-3 text-right">
                        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-mono text-[10.5px] font-bold">
                          {row.badge}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-2.5 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex items-center justify-between shrink-0">
            <span>Umbrales RNF-04: ≥ 90% ramas (factory/chain) y ≥ 85% líneas (domain).</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          </div>
        </div>
      </div>
    </SlideShell>
  );
};

interface SlideDefectsAndConclusionsProps {
  onRestart: () => void;
}

export const SlideDefectsAndConclusions: React.FC<SlideDefectsAndConclusionsProps> = ({
  onRestart,
}) => {
  return (
    <SlideShell
      kicker="Módulo 6 · Slide 6.2 · Gestión de Defectos, Conclusiones y Hoja de Ruta"
      title="Defectos Críticos Resueltos (DEF-01..03) y Conclusiones Finales"
      subtitle="Cierre técnico de hallazgos durante la construcción Java 25 y evolución institucional Fase 2"
      rightBadge={
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Volver a Portada</span>
        </button>
      }
    >
      <div className="h-full flex flex-col gap-3 min-h-0">
        {/* Top Row: 3 Resolved Defects */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 shrink-0">
          {DEFECTS_LOG.map((def) => (
            <div
              key={def.id}
              className="rounded-xl border border-slate-200 bg-white p-3.5 flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-900 text-white font-mono text-[11px] font-bold">
                    <Bug className="w-3 h-3 text-blue-300" />
                    {def.id}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10.5px] font-bold">
                    {def.status}
                  </span>
                </div>
                <h3 className="text-xs font-extrabold text-slate-900 leading-snug mb-1.5">
                  {def.title}
                </h3>
                <p className="text-[11px] text-slate-600 leading-snug">
                  <strong className="text-red-700">Causa raíz:</strong> {def.cause}
                </p>
              </div>
              <div className="mt-2 pt-2 border-t border-slate-100 text-[11px] text-slate-700 leading-snug">
                <strong className="text-emerald-800">Solución:</strong> {def.solution}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Row: Conclusions + Phase 2 Roadmap */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3.5">
          {/* Conclusions */}
          <div className="lg:col-span-7 rounded-2xl border border-blue-200 bg-blue-50/50 p-4 flex flex-col justify-between min-h-0">
            <div className="flex items-center gap-2 text-xs font-extrabold text-blue-950 mb-2 shrink-0">
              <Award className="w-4 h-4 text-blue-700" />
              Conclusiones Vinculadas a los 4 Objetivos Específicos (AUP)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 flex-1 min-h-0">
              {CONCLUSIONS.map((c) => (
                <div
                  key={c.obj}
                  className="rounded-xl bg-white border border-blue-100 p-3 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[11px] font-extrabold text-blue-800 mb-1">{c.obj}</div>
                    <p className="text-[11.5px] text-slate-700 leading-snug">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Phase 2 Roadmap */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900 text-white p-4 flex flex-col justify-between min-h-0">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-extrabold text-blue-300">
                <Compass className="w-4 h-4" />
                Recomendaciones &amp; Hoja de Ruta Fase 2 (OGTI)
              </div>

              {PHASE2_ROADMAP.map((r) => (
                <div
                  key={r.title}
                  className="rounded-xl bg-slate-800/80 border border-slate-700 p-2.5"
                >
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className="text-xs font-bold text-white">{r.title}</span>
                    <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-200 font-mono text-[10px] font-bold">
                      {r.tag}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-snug">{r.detail}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
              <span>UNMSM FISI · Grupo 5 (2026-2)</span>
              <span className="font-mono text-blue-300">Muchas gracias</span>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
};
