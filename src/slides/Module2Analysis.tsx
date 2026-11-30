import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileCode2,
  GitBranch,
  Play,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { SlideShell } from '../components/SlideShell';
import { SvgDiagramViewer } from '../components/SvgDiagramViewer';
import {
  FUNCTIONAL_REQUIREMENTS,
  NON_FUNCTIONAL_REQUIREMENTS,
  SupportLevel,
  TicketStatus,
} from '../data/domainData';

export const SlideRequirements: React.FC = () => {
  return (
    <SlideShell
      kicker="Módulo 2 · Slide 2.1 · Especificación de Requisitos (ISO/IEC 25010:2011)"
      title="Requisitos Funcionales (MoSCoW) y Atributos de Calidad"
      subtitle="Trazabilidad completa desde la elicitación OGTI hasta métricas verificables en JUnit 5 y JaCoCo"
      rightBadge={
        <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200 text-xs font-bold">
          ISO/IEC 25010:2011
        </span>
      }
    >
      <div className="h-full grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-0">
        {/* Left: Functional Requirements Table */}
        <div className="lg:col-span-7 flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden min-h-0 shadow-xs">
          <div className="px-4 py-2.5 bg-slate-900 text-white flex items-center justify-between shrink-0">
            <span className="text-xs font-bold">Requisitos Funcionales (RF-01 a RF-06)</span>
            <span className="font-mono text-[11px] text-blue-300">Priorización MoSCoW</span>
          </div>
          <div className="flex-1 overflow-y-auto thin-scroll" tabIndex={0} role="region" aria-label="Tabla de Requisitos Funcionales">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="sticky top-0 bg-blue-50 text-blue-950 border-b border-blue-100 z-10">
                <tr>
                  <th className="py-2 px-3 font-bold w-16">Código</th>
                  <th className="py-2 px-3 font-bold">Descripción Funcional</th>
                  <th className="py-2 px-3 font-bold w-20 text-center">MoSCoW</th>
                  <th className="py-2 px-3 font-bold w-24">CU</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {FUNCTIONAL_REQUIREMENTS.map((rf) => (
                  <tr key={rf.code} className="hover:bg-slate-50/80">
                    <td className="py-2.5 px-3 font-mono font-bold text-blue-800 align-top">
                      {rf.code}
                    </td>
                    <td className="py-2.5 px-3 text-slate-700 leading-snug align-top">
                      {rf.description}
                    </td>
                    <td className="py-2.5 px-3 text-center align-top">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10.5px] font-bold border ${
                          rf.priority === 'Must'
                            ? 'bg-blue-50 text-blue-800 border-blue-200'
                            : 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {rf.priority}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[11px] text-slate-600 align-top">
                      {rf.cu}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Non-Functional Requirements Cards */}
        <div className="lg:col-span-5 flex flex-col gap-2 min-h-0 overflow-y-auto thin-scroll pr-1">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600 shrink-0">
            Atributos de Calidad Prioritarios (RNF-01 a RNF-05)
          </div>
          {NON_FUNCTIONAL_REQUIREMENTS.map((rnf) => (
            <div
              key={rnf.code}
              className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-col gap-1 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-blue-900 text-white font-mono text-[11px] font-bold">
                    {rnf.code}
                  </span>
                  <span className="text-xs font-bold text-slate-900">{rnf.iso}</span>
                </div>
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
              </div>
              <div className="font-mono text-[11.5px] font-bold text-blue-800 bg-blue-50 border border-blue-100 rounded px-2 py-1 mt-0.5">
                {rnf.metric}
              </div>
              <p className="text-[11.5px] text-slate-600 leading-snug">{rnf.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
};

export const SlideUseCases: React.FC = () => {
  return (
    <SlideShell
      kicker="Módulo 2 · Slide 2.2 · Modelo de Casos de Uso (OMG UML 2.5.1)"
      title="Modelo de Casos de Uso y Ficha del Caso Crítico (CU-02)"
      subtitle="Vertical Slice: Registrar incidencia y escalarla automáticamente al vencer el SLA"
    >
      <div className="h-full grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-0">
        <div className="lg:col-span-7 h-full min-h-0">
          <SvgDiagramViewer
            src="assets/diagrams/11-casos-de-uso.svg"
            title="Figura 2. Modelo de Casos de Uso (UML 2.5.1)"
            caption="Relaciones <<include>> (CU-03, CU-05) y <<extend>> (CU-02) sobre actores OGTI"
            className="h-full"
          />
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-blue-200 bg-slate-50 p-4 flex flex-col justify-between min-h-0 overflow-y-auto thin-scroll">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-blue-900 text-white font-mono text-xs font-bold">
                CU-02 (Crítico)
              </span>
              <span className="text-xs font-semibold text-blue-800">Trazabilidad E2E</span>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-3 space-y-1.5 text-xs">
              <div>
                <strong className="text-slate-900">Actores:</strong>{' '}
                <span className="text-slate-700">
                  Solicitante / Agente N1 (Primario) · SlaSchedulerWorker, Observers, N2/N3
                  (Secundarios).
                </span>
              </div>
              <div>
                <strong className="text-slate-900">Precondición:</strong>{' '}
                <span className="text-slate-700">
                  <code className="font-mono text-[11px]">ServiceDeskTcpServer</code> activo en
                  puerto <code className="font-mono text-[11px]">5050</code> conectado a{' '}
                  <code className="font-mono text-[11px]">servicedesk.db</code> (SQLite WAL).
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-blue-900 mb-2">
                Flujo Básico Resumido
              </div>
              <ol className="space-y-1.5 text-[11.5px] text-slate-700 list-decimal list-inside">
                <li>
                  <code className="font-mono text-blue-800">CREATE_TICKET</code> (NDJSON) desde
                  Swing hacia <code className="font-mono">TicketService.createTicket()</code>.
                </li>
                <li>
                  <code className="font-mono text-blue-800">TicketFactory</code> resuelve prioridad
                  y calcula <code className="font-mono">dueAt</code>; persiste en SQLite WAL.
                </li>
                <li>
                  En paralelo, <code className="font-mono">SlaSchedulerWorker</code> evalúa tickets
                  activos cada 2s.
                </li>
                <li>
                  Si <code className="font-mono text-red-700">now.isAfter(dueAt)</code>,{' '}
                  <code className="font-mono">SlaBreachNotifier</code> emite push{' '}
                  <code className="font-mono">SLA_ALERT</code> vía TCP.
                </li>
                <li>
                  <code className="font-mono text-blue-800">SupportLevelHandler</code> escala{' '}
                  <code className="font-mono">L1 → L2</code> (o{' '}
                  <code className="font-mono">L3</code> si P1), guarda{' '}
                  <code className="font-mono">EscalationRecord</code> y difunde{' '}
                  <code className="font-mono">TICKET_UPDATED</code>.
                </li>
              </ol>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5">
                <div className="font-bold text-emerald-900 mb-0.5">Alternos A1 / A2</div>
                <p className="text-emerald-800 leading-snug">
                  <strong>A1:</strong> Resolución antes de <code className="font-mono">dueAt</code>{' '}
                  (RESOLVE_TICKET). <strong>A2:</strong> MANUAL_ESCALATE.
                </p>
              </div>
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-2.5">
                <div className="font-bold text-amber-900 mb-0.5">Excepciones E1 / E2</div>
                <p className="text-amber-800 leading-snug">
                  <strong>E1:</strong> Trama inválida → <code className="font-mono">ok=false</code>.{' '}
                  <strong>E2:</strong> Fallo I/O aislado en Observer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
};

export const SlideDomainAndStates: React.FC = () => {
  const [diagramTab, setDiagramTab] = useState<'domain' | 'states'>('domain');
  const [status, setStatus] = useState<TicketStatus>('OPEN');
  const [level, setLevel] = useState<SupportLevel>('LEVEL_1');
  const [slaExpired, setSlaExpired] = useState(false);
  const [guardError, setGuardError] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([
    'Ticket creado en OPEN / LEVEL_1 vía TicketFactory',
  ]);

  const appendLog = (msg: string) => {
    setHistory((prev) => [msg, ...prev].slice(0, 5));
  };

  const resetSim = () => {
    setStatus('OPEN');
    setLevel('LEVEL_1');
    setSlaExpired(false);
    setGuardError(null);
    setHistory(['Ticket reiniciado en OPEN / LEVEL_1']);
  };

  const handleTake = () => {
    setGuardError(null);
    if (status === 'RESOLVED' || status === 'CLOSED') {
      setGuardError(`Guarda Ticket.takeTicket(): no se puede tomar un ticket en estado ${status}`);
      return;
    }
    setStatus('IN_PROGRESS');
    appendLog(`takeTicket() → IN_PROGRESS en ${level}`);
  };

  const handleTriggerSla = () => {
    setGuardError(null);
    if (status === 'RESOLVED' || status === 'CLOSED') {
      setGuardError('Guarda isActive(): tickets RESOLVED/CLOSED están excluidos del monitoreo SLA.');
      return;
    }
    if (!slaExpired) {
      setGuardError('Guarda temporal [now > dueAt] es FALSE. Activa el interruptor "now > dueAt" para disparar el vencimiento.');
      return;
    }
    const nextLevel: SupportLevel =
      level === 'LEVEL_1' ? 'LEVEL_2' : level === 'LEVEL_2' ? 'LEVEL_3' : 'LEVEL_3';
    if (level === 'LEVEL_3') {
      setGuardError('Tope L3SupportHandler: el ticket ya está en el nivel máximo LEVEL_3.');
      return;
    }
    setLevel(nextLevel);
    setStatus('ESCALATED');
    appendLog(`vencimientoSLA() [now > dueAt] → ESCALATED (${level} → ${nextLevel}) + push SLA_ALERT`);
  };

  const handleResolve = () => {
    setGuardError(null);
    if (status === 'CLOSED') {
      setGuardError('Guarda Ticket.resolve(): un ticket CLOSED no puede resolverse nuevamente.');
      return;
    }
    setStatus('RESOLVED');
    appendLog(`resolve() → RESOLVED (excluido de SlaSchedulerWorker)`);
  };

  const handleClose = () => {
    setGuardError(null);
    if (status !== 'RESOLVED') {
      setGuardError('Guarda Ticket.close(): solo se puede cerrar un ticket en estado RESOLVED.');
      return;
    }
    setStatus('CLOSED');
    appendLog('close() → CLOSED (conformidad confirmada)');
  };

  const handleReopen = () => {
    setGuardError(null);
    if (status !== 'RESOLVED') {
      setGuardError('Guarda Ticket.reopen(): solo se puede reabrir un ticket en estado RESOLVED.');
      return;
    }
    setStatus('IN_PROGRESS');
    appendLog(`reopen() → IN_PROGRESS en ${level}`);
  };

  const statusBadge: Record<TicketStatus, string> = {
    OPEN: 'bg-blue-100 text-blue-800 border-blue-300',
    IN_PROGRESS: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    ESCALATED: 'bg-amber-100 text-amber-800 border-amber-300',
    RESOLVED: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    CLOSED: 'bg-slate-200 text-slate-800 border-slate-400',
  };

  return (
    <SlideShell
      kicker="Módulo 2 · Slide 2.3 · Modelo de Dominio y Máquina de Estados (UML 2.5.1)"
      title="Modelo Conceptual de Dominio y Simulador de Ciclo de Vida"
      subtitle="Entidades del negocio (Larman) y transiciones reales validadas con guardas en Ticket.java"
    >
      <div className="h-full grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-0">
        {/* Left: Switchable SVG Viewer */}
        <div className="lg:col-span-7 flex flex-col gap-2 min-h-0">
          <div
            role="tablist"
            aria-label="Seleccionar diagrama conceptual o de estados"
            className="flex items-center gap-2 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={diagramTab === 'domain'}
              onClick={() => setDiagramTab('domain')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                diagramTab === 'domain'
                  ? 'bg-blue-50 text-blue-900 border-blue-200'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              1. Modelo Conceptual de Dominio
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={diagramTab === 'states'}
              onClick={() => setDiagramTab('states')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                diagramTab === 'states'
                  ? 'bg-blue-50 text-blue-900 border-blue-200'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              2. Diagrama de Estados (FSM)
            </button>
          </div>

          <div className="flex-1 min-h-0">
            <SvgDiagramViewer
              src={
                diagramTab === 'domain'
                  ? 'assets/diagrams/12-modelo-dominio.svg'
                  : 'assets/diagrams/13-estados-ticket.svg'
              }
              title={
                diagramTab === 'domain'
                  ? 'Figura 3. Modelo Conceptual de Dominio (OGTI)'
                  : 'Figura 10. Diagrama de Estados del Ticket de TI (UML 2.5.1)'
              }
              caption={
                diagramTab === 'domain'
                  ? 'Clases conceptuales sin métodos ni tipos de implementación'
                  : 'Estados OPEN, IN_PROGRESS, ESCALATED, RESOLVED, CLOSED + guardas'
              }
              className="h-full"
            />
          </div>
        </div>

        {/* Right: Interactive State Machine Simulator */}
        <div className="lg:col-span-5 rounded-2xl border border-blue-200 bg-slate-50 p-4 flex flex-col justify-between min-h-0">
          <div className="space-y-3 min-h-0 flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-blue-950">
                <GitBranch className="w-4 h-4 text-blue-700" />
                Simulador Máquina de Estados (Ticket.java)
              </div>
              <button
                type="button"
                onClick={resetSim}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 hover:bg-blue-50"
              >
                <RotateCcw className="w-3 h-3" />
                Reiniciar
              </button>
            </div>

            {/* State Pill Row */}
            <div className="flex flex-wrap items-center gap-1.5 bg-white p-2.5 rounded-xl border border-slate-200">
              {(['OPEN', 'IN_PROGRESS', 'ESCALATED', 'RESOLVED', 'CLOSED'] as TicketStatus[]).map(
                (st) => (
                  <span
                    key={st}
                    className={`px-2 py-1 rounded-md font-mono text-[10.5px] font-bold border transition-all ${
                      status === st
                        ? `${statusBadge[st]} ring-2 ring-blue-600 scale-105`
                        : 'bg-slate-50 text-slate-400 border-slate-200'
                    }`}
                  >
                    {st}
                  </span>
                ),
              )}
              <span className="ml-auto font-mono text-[11px] font-bold text-blue-900 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded">
                {level}
              </span>
            </div>

            {/* Temporal Guard Toggle */}
            <label className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200 cursor-pointer">
              <span className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                <Clock className="w-4 h-4 text-amber-600" />
                Guarda temporal <code className="font-mono text-blue-800">[now &gt; dueAt]</code>
              </span>
              <input
                type="checkbox"
                checked={slaExpired}
                onChange={(e) => {
                  setSlaExpired(e.target.checked);
                  setGuardError(null);
                }}
                className="w-4 h-4 accent-blue-700"
              />
            </label>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleTake}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-300 hover:border-blue-500 hover:bg-blue-50 text-xs font-bold text-slate-800 transition-colors"
              >
                <Play className="w-3.5 h-3.5 text-blue-700" />
                takeTicket()
              </button>
              <button
                type="button"
                onClick={handleTriggerSla}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-colors"
              >
                <AlertCircle className="w-3.5 h-3.5" />
                vencimientoSLA()
              </button>
              <button
                type="button"
                onClick={handleResolve}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                resolve()
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold transition-colors"
              >
                <FileCode2 className="w-3.5 h-3.5" />
                close()
              </button>
              <button
                type="button"
                onClick={handleReopen}
                className="col-span-2 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 text-xs font-bold text-blue-900 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                reopen() — Rechazo de conformidad
              </button>
            </div>

            {guardError && (
              <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-[11.5px] text-red-800 font-medium">
                {guardError}
              </div>
            )}

            {/* Transition Log */}
            <div className="flex-1 min-h-0 rounded-xl bg-slate-900 text-slate-100 p-3 font-mono text-[11px] overflow-y-auto thin-scroll space-y-1">
              <div className="text-blue-300 font-bold text-[10px] uppercase tracking-wider">
                Bitácora de Transiciones
              </div>
              {history.map((entry, idx) => (
                <div key={idx} className={idx === 0 ? 'text-emerald-300' : 'text-slate-400'}>
                  {'>'} {entry}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
};
