import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FastForward,
  Image as ImageIcon,
  PlusCircle,
  Radio,
  RotateCcw,
  Terminal,
  Wrench,
  X,
} from 'lucide-react';
import { SlideShell } from '../components/SlideShell';
import {
  CATEGORY_META,
  ImpactLevel,
  PRIORITY_META,
  PriorityLevel,
  SupportLevel,
  TicketCategory,
  TicketStatus,
  UrgencyLevel,
  resolvePriority,
} from '../data/domainData';

type RoleView = 'REQUESTER' | 'LEVEL_1' | 'LEVEL_2' | 'LEVEL_3' | 'SUPERVISOR';

interface SimTicket {
  id: string;
  code: string;
  title: string;
  description: string;
  requesterId: string;
  category: TicketCategory;
  impact: ImpactLevel;
  urgency: UrgencyLevel;
  priority: PriorityLevel;
  status: TicketStatus;
  currentLevel: SupportLevel;
  assignedAgent: string | null;
  createdSec: number;
  dueSec: number;
  olaDueSec: number;
  nearBreachNotified: boolean;
  resolutionNotes: string | null;
  escalationHistory: { from: SupportLevel; to: SupportLevel; reason: string; atSec: number }[];
}

interface NdjsonLog {
  id: string;
  dir: 'TX' | 'RX' | 'PUSH';
  action: string;
  json: string;
}

const ROLE_TABS: { id: RoleView; label: string; color: string; activeBg: string }[] = [
  { id: 'REQUESTER', label: 'Solicitante', color: 'text-blue-700', activeBg: 'bg-blue-700 text-white' },
  { id: 'LEVEL_1', label: 'Soporte N1', color: 'text-teal-700', activeBg: 'bg-teal-700 text-white' },
  { id: 'LEVEL_2', label: 'Soporte N2', color: 'text-amber-700', activeBg: 'bg-amber-700 text-white' },
  { id: 'LEVEL_3', label: 'Soporte N3', color: 'text-violet-700', activeBg: 'bg-violet-700 text-white' },
  { id: 'SUPERVISOR', label: 'Supervisor OGTI', color: 'text-slate-800', activeBg: 'bg-slate-800 text-white' },
];

const INITIAL_TICKET: SimTicket = {
  id: '9f3e-0001',
  code: 'INC-0001',
  title: 'Caída parcial de enlace VLAN Piso 3',
  description: 'Estaciones de Mesa de Partes pierden conexión con servidor SIAF.',
  requesterId: 'usr-mpartes-04',
  category: 'NETWORK',
  impact: 'HIGH',
  urgency: 'MEDIUM',
  priority: 'P2_HIGH',
  status: 'OPEN',
  currentLevel: 'LEVEL_1',
  assignedAgent: null,
  createdSec: 0,
  dueSec: 20,
  olaDueSec: 20,
  nearBreachNotified: false,
  resolutionNotes: null,
  escalationHistory: [],
};

export const SlideSwingTcpSimulator: React.FC = () => {
  const [role, setRole] = useState<RoleView>('REQUESTER');
  const [virtualSec, setVirtualSec] = useState(0);
  const [seqCounter, setSeqCounter] = useState(2);
  const [tickets, setTickets] = useState<SimTicket[]>([INITIAL_TICKET]);
  const [selectedCode, setSelectedCode] = useState<string>('INC-0001');
  const [reqTitle, setReqTitle] = useState('Falla en impresora multifunción Dirección');
  const [reqDesc, setReqDesc] = useState('Error de fusor impide emisión de resoluciones.');
  const [reqCat, setReqCat] = useState<TicketCategory>('HARDWARE');
  const [reqImp, setReqImp] = useState<ImpactLevel>('MEDIUM');
  const [reqUrg, setReqUrg] = useState<UrgencyLevel>('HIGH');
  const [logs, setLogs] = useState<NdjsonLog[]>([
    {
      id: 'init-1',
      dir: 'RX',
      action: 'INIT_WAL',
      json: '{"type":"EVENT","action":"SERVER_READY","payload":{"port":5050,"sqliteMode":"WAL","busyTimeout":5000}}',
    },
    {
      id: 'init-2',
      dir: 'RX',
      action: 'CREATE_TICKET',
      json: '{"type":"RESPONSE","action":"CREATE_TICKET","ok":true,"payload":{"code":"INC-0001","priority":"P2_HIGH","level":"LEVEL_1","slaSec":20}}',
    },
  ]);

  const [shotsOpen, setShotsOpen] = useState(false);
  const [activeShot, setActiveShot] = useState<'requester' | 'support' | 'supervisor'>('requester');
  const shotsDialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = shotsDialogRef.current;
    if (!dialog) return;
    if (shotsOpen && !dialog.open) dialog.showModal();
    else if (!shotsOpen && dialog.open) dialog.close();
  }, [shotsOpen]);

  useEffect(() => {
    const dialog = shotsDialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      dialog.returnValue = '';
      setShotsOpen(false);
    };
    dialog.addEventListener('close', onClose);
    return () => dialog.removeEventListener('close', onClose);
  }, []);

  const pushLog = (dir: NdjsonLog['dir'], action: string, payloadObj: unknown) => {
    const frame = JSON.stringify(payloadObj);
    setLogs((prev) => [
      { id: `${Date.now()}-${Math.random()}`, dir, action, json: frame },
      ...prev.slice(0, 14),
    ]);
  };

  const selectedTicket = tickets.find((t) => t.code === selectedCode) ?? tickets[0];
  const formPrio = resolvePriority(reqImp, reqUrg);

  const handleCreateDemoTicket = (fromForm = false) => {
    const code = `INC-${String(seqCounter).padStart(4, '0')}`;
    const cat = fromForm ? reqCat : 'NETWORK';
    const imp = fromForm ? reqImp : 'HIGH';
    const urg = fromForm ? reqUrg : 'MEDIUM';
    const prio = resolvePriority(imp, urg);
    const title = fromForm ? reqTitle.trim() || 'Incidencia OGTI' : 'Intermitencia enlace VPN Sede Central';
    const desc = fromForm
      ? reqDesc.trim() || 'Reporte enviado desde RequesterWorkspacePanel.'
      : 'Demo automatizada con simulationSlaSeconds=20.';

    const created: SimTicket = {
      id: `uuid-${seqCounter}`,
      code,
      title,
      description: desc,
      requesterId: 'solicitante-ogti',
      category: cat,
      impact: imp,
      urgency: urg,
      priority: prio,
      status: 'OPEN',
      currentLevel: 'LEVEL_1',
      assignedAgent: null,
      createdSec: virtualSec,
      dueSec: virtualSec + 20,
      olaDueSec: virtualSec + 20,
      nearBreachNotified: false,
      resolutionNotes: null,
      escalationHistory: [],
    };

    pushLog('TX', 'CREATE_TICKET', {
      type: 'REQUEST',
      action: 'CREATE_TICKET',
      requestId: `req-${seqCounter}`,
      payload: { title, category: cat, impact: imp, urgency: urg, simulationSlaSeconds: 20 },
    });
    pushLog('RX', 'CREATE_TICKET', {
      type: 'RESPONSE',
      action: 'CREATE_TICKET',
      ok: true,
      payload: { ticketCode: code, priority: prio, currentLevel: 'LEVEL_1', status: 'OPEN' },
    });

    setTickets((prev) => [created, ...prev]);
    setSelectedCode(code);
    setSeqCounter((c) => c + 1);
  };

  const evaluateTicketsAtClock = (nextClock: number, currentTickets: SimTicket[]): SimTicket[] => {
    return currentTickets.map((t) => {
      if (t.status === 'RESOLVED' || t.status === 'CLOSED') return t;

      const total = Math.max(1, t.dueSec - t.createdSec);
      const elapsed = nextClock - t.createdSec;
      const threshold = PRIORITY_META[t.priority].thresholdRatio;

      if (nextClock > t.olaDueSec) {
        if (t.currentLevel === 'LEVEL_3') return t;
        const target: SupportLevel =
          t.currentLevel === 'LEVEL_1'
            ? t.priority === 'P1_CRITICAL'
              ? 'LEVEL_3'
              : 'LEVEL_2'
            : 'LEVEL_3';
        pushLog('PUSH', 'SLA_ALERT', {
          type: 'EVENT',
          action: 'SLA_ALERT',
          payload: { ticketCode: t.code, alertType: 'BREACHED', from: t.currentLevel, to: target },
        });
        pushLog('PUSH', 'TICKET_UPDATED', {
          type: 'EVENT',
          action: 'TICKET_UPDATED',
          payload: { ticketCode: t.code, status: 'ESCALATED', currentLevel: target },
        });
        return {
          ...t,
          status: 'ESCALATED',
          currentLevel: target,
          assignedAgent: null,
          olaDueSec: nextClock + total,
          nearBreachNotified: true,
          escalationHistory: [
            ...t.escalationHistory,
            { from: t.currentLevel, to: target, reason: 'SLA_BREACH_TIMEOUT', atSec: nextClock },
          ],
        };
      }

      if (!t.nearBreachNotified && elapsed >= Math.round(total * threshold)) {
        pushLog('PUSH', 'SLA_ALERT', {
          type: 'EVENT',
          action: 'SLA_ALERT',
          payload: {
            ticketCode: t.code,
            alertType: 'NEAR_BREACH',
            thresholdPct: Math.round(threshold * 100),
          },
        });
        return { ...t, nearBreachNotified: true };
      }
      return t;
    });
  };

  const handleAdvanceClock = (delta: number) => {
    const nextClock = virtualSec + delta;
    setVirtualSec(nextClock);
    setTickets((prev) => evaluateTicketsAtClock(nextClock, prev));
  };

  const handleTriggerNearBreach = () => {
    if (!selectedTicket || selectedTicket.status === 'RESOLVED' || selectedTicket.status === 'CLOSED') return;
    const total = Math.max(1, selectedTicket.dueSec - selectedTicket.createdSec);
    const ratio = PRIORITY_META[selectedTicket.priority].thresholdRatio;
    const targetClock = Math.max(virtualSec, selectedTicket.createdSec + Math.ceil(total * ratio));
    setVirtualSec(targetClock);
    setTickets((prev) =>
      prev.map((t) => {
        if (t.code !== selectedTicket.code) return t;
        pushLog('PUSH', 'SLA_ALERT', {
          type: 'EVENT',
          action: 'SLA_ALERT',
          payload: {
            ticketCode: t.code,
            alertType: 'NEAR_BREACH',
            threshold: `${Math.round(ratio * 100)}%`,
          },
        });
        return { ...t, nearBreachNotified: true };
      }),
    );
  };

  const handleSimulateExpireAndEscalate = () => {
    if (!selectedTicket || selectedTicket.status === 'RESOLVED' || selectedTicket.status === 'CLOSED') return;
    const nextClock = Math.max(virtualSec, selectedTicket.olaDueSec + 1);
    setVirtualSec(nextClock);
    pushLog('TX', 'SIMULATE_EXPIRE', {
      type: 'REQUEST',
      action: 'SIMULATE_EXPIRE',
      payload: { ticketCode: selectedTicket.code },
    });
    setTickets((prev) => evaluateTicketsAtClock(nextClock, prev));
  };

  const handleTakeTicket = (t: SimTicket) => {
    const agent = `Analista-${t.currentLevel}`;
    pushLog('TX', 'TAKE_TICKET', {
      type: 'REQUEST',
      action: 'TAKE_TICKET',
      payload: { ticketId: t.id, agentName: agent },
    });
    setTickets((prev) =>
      prev.map((item) =>
        item.code === t.code ? { ...item, status: 'IN_PROGRESS', assignedAgent: agent } : item,
      ),
    );
  };

  const handleManualEscalate = (t: SimTicket) => {
    if (t.currentLevel === 'LEVEL_3') return;
    const target: SupportLevel = t.currentLevel === 'LEVEL_1' ? 'LEVEL_2' : 'LEVEL_3';
    pushLog('TX', 'MANUAL_ESCALATE', {
      type: 'REQUEST',
      action: 'MANUAL_ESCALATE',
      payload: { ticketId: t.id, reason: 'Complejidad técnica' },
    });
    setTickets((prev) =>
      prev.map((item) =>
        item.code === t.code
          ? {
              ...item,
              status: 'ESCALATED',
              currentLevel: target,
              assignedAgent: null,
              olaDueSec: virtualSec + Math.max(10, item.dueSec - item.createdSec),
              escalationHistory: [
                ...item.escalationHistory,
                { from: item.currentLevel, to: target, reason: 'MANUAL_ESCALATE', atSec: virtualSec },
              ],
            }
          : item,
      ),
    );
  };

  const handleResolve = (t: SimTicket) => {
    pushLog('TX', 'RESOLVE_TICKET', {
      type: 'REQUEST',
      action: 'RESOLVE_TICKET',
      payload: { ticketId: t.id, resolutionNotes: 'Servicio restablecido y validado.' },
    });
    setTickets((prev) =>
      prev.map((item) =>
        item.code === t.code
          ? { ...item, status: 'RESOLVED', resolutionNotes: 'Servicio restablecido y validado.' }
          : item,
      ),
    );
  };

  const handleClose = (t: SimTicket) => {
    if (t.status !== 'RESOLVED') return;
    pushLog('TX', 'CLOSE_TICKET', {
      type: 'REQUEST',
      action: 'CLOSE_TICKET',
      payload: { ticketId: t.id },
    });
    setTickets((prev) =>
      prev.map((item) => (item.code === t.code ? { ...item, status: 'CLOSED' } : item)),
    );
  };

  const handleReopen = (t: SimTicket) => {
    if (t.status !== 'RESOLVED') return;
    pushLog('TX', 'REOPEN_TICKET', {
      type: 'REQUEST',
      action: 'REOPEN_TICKET',
      payload: { ticketId: t.id },
    });
    setTickets((prev) =>
      prev.map((item) =>
        item.code === t.code ? { ...item, status: 'IN_PROGRESS', resolutionNotes: null } : item,
      ),
    );
  };

  const renderSlaBar = (t: SimTicket) => {
    const total = Math.max(1, t.dueSec - t.createdSec);
    const pct = Math.min(100, Math.max(0, Math.round(((virtualSec - t.createdSec) / total) * 100)));
    const barColor =
      t.status === 'RESOLVED' || t.status === 'CLOSED'
        ? 'bg-emerald-500'
        : pct >= 100
          ? 'bg-red-600'
          : pct >= PRIORITY_META[t.priority].thresholdPercent
            ? 'bg-amber-500'
            : 'bg-emerald-500';
    return (
      <div className="space-y-1">
        <div className="flex justify-between font-mono text-[10.5px] text-slate-600">
          <span>SlaProgressBar ({pct}%)</span>
          <span>
            t={virtualSec}s / due={t.dueSec}s
          </span>
        </div>
        <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
          <div className={`h-full transition-all duration-300 ${barColor}`} style={{ width: `${pct}%` }} />
        </div>
      </div>
    );
  };

  const supportQueue = tickets.filter((t) => t.currentLevel === role);
  const activeSupportTicket = supportQueue.find((t) => t.code === selectedCode) ?? supportQueue[0];

  const stepperStep = (st: TicketStatus) => {
    if (st === 'OPEN') return 1;
    if (st === 'IN_PROGRESS' || st === 'ESCALATED') return 2;
    if (st === 'RESOLVED') return 3;
    return 4;
  };

  return (
    <SlideShell
      kicker="Módulo 5 · Slide 5.1 · Prototipo Desktop MVC & Consola TCP NDJSON"
      title="Emulador Java Swing FlatLaf 3.8 + Red TCP (:5050)"
      subtitle="Simulación interactiva de los 3 espacios de trabajo y tramas NDJSON en tiempo real"
      rightBadge={
        <button
          type="button"
          onClick={() => setShotsOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-blue-900 text-white text-xs font-bold transition-colors"
        >
          <ImageIcon className="w-3.5 h-3.5 text-blue-300" />
          <span>Capturas Reales (.jar)</span>
        </button>
      }
    >
      <div className="h-full flex flex-col gap-2.5 min-h-0">
        {/* Simulation Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-blue-50 border border-blue-200 shrink-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleCreateDemoTicket(false)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-[11.5px] font-bold transition-colors"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              Crear Ticket Demo (SLA 20s)
            </button>
            <button
              type="button"
              onClick={() => handleAdvanceClock(5)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-[11.5px] font-bold transition-colors"
            >
              <FastForward className="w-3.5 h-3.5 text-blue-700" />
              Avanzar Reloj Virtual (+5s)
            </button>
            <button
              type="button"
              onClick={handleTriggerNearBreach}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[11.5px] font-bold transition-colors"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              Disparar Alerta NEAR_BREACH (75%)
            </button>
            <button
              type="button"
              onClick={handleSimulateExpireAndEscalate}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[11.5px] font-bold transition-colors"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
              Simular Vencimiento SLA y Escalamiento (L1→L2)
            </button>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs font-bold text-blue-950 bg-white px-2.5 py-1 rounded-lg border border-blue-200">
            <Clock className="w-3.5 h-3.5 text-blue-700" />
            <span>Reloj Virtual: t = {virtualSec}s</span>
          </div>
        </div>

        {/* Main Workspace Split */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3">
          {/* Left: Swing FlatLaf Window Mockup */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-300 bg-slate-100 shadow-sm flex flex-col overflow-hidden min-h-0">
            {/* FlatLaf Window Titlebar */}
            <div className="px-3.5 py-2 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="text-[11px] font-bold text-slate-800">
                  MainDashboardFrame · FlatLightLaf 3.8
                </span>
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono text-[10px] font-bold">
                  <Radio className="w-3 h-3" />
                  TCP 127.0.0.1:5050
                </span>
              </div>

              {/* Role Switcher */}
              <div className="flex flex-wrap gap-1" role="tablist" aria-label="Rol Swing">
                {ROLE_TABS.map((tab) => {
                  const active = tab.id === role;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setRole(tab.id)}
                      className={`px-2 py-1 rounded-md text-[10.5px] font-bold transition-colors ${
                        active
                          ? tab.activeBg
                          : `bg-slate-100 hover:bg-slate-200 ${tab.color}`
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Role Workspace Content */}
            <div className="flex-1 min-h-0 p-3 overflow-y-auto thin-scroll">
              {role === 'REQUESTER' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 h-full">
                  <div className="rounded-xl bg-white border border-slate-200 p-3 space-y-2">
                    <div className="text-xs font-extrabold text-blue-800">
                      Portal Solicitante — Nueva Incidencia
                    </div>
                    <input
                      type="text"
                      value={reqTitle}
                      onChange={(e) => setReqTitle(e.target.value)}
                      placeholder="Título de la incidencia"
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
                    />
                    <textarea
                      rows={2}
                      value={reqDesc}
                      onChange={(e) => setReqDesc(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs resize-none"
                    />
                    <div className="grid grid-cols-3 gap-1.5">
                      <select
                        value={reqCat}
                        onChange={(e) => setReqCat(e.target.value as TicketCategory)}
                        className="px-1.5 py-1 rounded border border-slate-300 text-[11px] bg-white"
                      >
                        <option value="HARDWARE">HARDWARE</option>
                        <option value="SOFTWARE">SOFTWARE</option>
                        <option value="NETWORK">NETWORK</option>
                        <option value="ACCESS">ACCESS</option>
                      </select>
                      <select
                        value={reqImp}
                        onChange={(e) => setReqImp(e.target.value as ImpactLevel)}
                        className="px-1.5 py-1 rounded border border-slate-300 text-[11px] bg-white"
                      >
                        <option value="HIGH">Imp: HIGH</option>
                        <option value="MEDIUM">Imp: MED</option>
                        <option value="LOW">Imp: LOW</option>
                      </select>
                      <select
                        value={reqUrg}
                        onChange={(e) => setReqUrg(e.target.value as UrgencyLevel)}
                        className="px-1.5 py-1 rounded border border-slate-300 text-[11px] bg-white"
                      >
                        <option value="HIGH">Urg: HIGH</option>
                        <option value="MEDIUM">Urg: MED</option>
                        <option value="LOW">Urg: LOW</option>
                      </select>
                    </div>
                    <div className="p-2 rounded-lg bg-blue-50 border border-blue-200 text-[11px] flex items-center justify-between">
                      <span>Cálculo ITIL en vivo:</span>
                      <strong className="font-mono text-blue-900">
                        {formPrio} ({CATEGORY_META[reqCat].slaHours[formPrio]}h)
                      </strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCreateDemoTicket(true)}
                      className="w-full py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold"
                    >
                      Enviar CREATE_TICKET (:5050)
                    </button>
                  </div>

                  {/* Stepper & Conformidad */}
                  <div className="rounded-xl bg-white border border-slate-200 p-3 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-blue-900">
                          {selectedTicket.code}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 font-mono text-[10.5px] font-bold">
                          {selectedTicket.status} · {selectedTicket.currentLevel}
                        </span>
                      </div>
                      <div className="text-xs font-bold text-slate-900">{selectedTicket.title}</div>

                      {/* 4-step stepper */}
                      <div className="grid grid-cols-4 gap-1 pt-1">
                        {['1. Abierto', '2. Atención', '3. Resuelto', '4. Cerrado'].map(
                          (lbl, i) => {
                            const active = stepperStep(selectedTicket.status) >= i + 1;
                            return (
                              <div
                                key={lbl}
                                className={`text-center py-1.5 rounded-md text-[10px] font-bold border ${
                                  active
                                    ? 'bg-blue-600 text-white border-blue-600'
                                    : 'bg-slate-50 text-slate-400 border-slate-200'
                                }`}
                              >
                                {lbl}
                              </div>
                            );
                          },
                        )}
                      </div>
                      {renderSlaBar(selectedTicket)}
                    </div>

                    <div className="flex gap-2 pt-2">
                      <button
                        type="button"
                        disabled={selectedTicket.status !== 'RESOLVED'}
                        onClick={() => handleClose(selectedTicket)}
                        className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 rounded-lg bg-emerald-600 disabled:bg-slate-200 disabled:text-slate-400 text-white text-[11px] font-bold"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Confirmar Cierre
                      </button>
                      <button
                        type="button"
                        disabled={selectedTicket.status !== 'RESOLVED'}
                        onClick={() => handleReopen(selectedTicket)}
                        className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 rounded-lg bg-amber-600 disabled:bg-slate-200 disabled:text-slate-400 text-white text-[11px] font-bold"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Reabrir
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {(role === 'LEVEL_1' || role === 'LEVEL_2' || role === 'LEVEL_3') && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 h-full">
                  <div className="md:col-span-5 rounded-xl bg-white border border-slate-200 p-2.5 space-y-1.5 overflow-y-auto thin-scroll">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Cola {role} ({supportQueue.length})
                    </div>
                    {supportQueue.length === 0 ? (
                      <div className="text-xs text-slate-400 py-6 text-center">
                        Sin tickets asignados a {role}. Escala o avanza el reloj virtual.
                      </div>
                    ) : (
                      supportQueue.map((t) => (
                        <button
                          key={t.code}
                          type="button"
                          onClick={() => setSelectedCode(t.code)}
                          className={`w-full text-left p-2 rounded-lg border transition-colors ${
                            activeSupportTicket?.code === t.code
                              ? 'bg-blue-50 border-blue-400'
                              : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[11px] font-bold text-blue-900">
                              {t.code}
                            </span>
                            <span className="font-mono text-[10px] font-bold text-slate-600">
                              {t.priority}
                            </span>
                          </div>
                          <div className="text-[11px] font-semibold text-slate-800 truncate">
                            {t.title}
                          </div>
                        </button>
                      ))
                    )}
                  </div>

                  <div className="md:col-span-7 rounded-xl bg-white border border-slate-200 p-3 flex flex-col justify-between">
                    {activeSupportTicket ? (
                      <>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-xs font-bold text-slate-900">
                              {activeSupportTicket.code} · {activeSupportTicket.category}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-800 font-mono text-[10.5px] font-bold">
                              {activeSupportTicket.status}
                            </span>
                          </div>
                          <div className="text-xs font-bold text-slate-900">
                            {activeSupportTicket.title}
                          </div>
                          {renderSlaBar(activeSupportTicket)}
                          <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-700">
                            <strong>Protocolo Técnico:</strong>{' '}
                            {CATEGORY_META[activeSupportTicket.category].protocol}
                          </div>
                          {activeSupportTicket.escalationHistory.length > 0 && (
                            <div className="p-2 rounded-lg bg-amber-50 border border-amber-200 text-[10.5px] text-amber-900 font-mono">
                              Escalamiento previo:{' '}
                              {activeSupportTicket.escalationHistory
                                .map((e) => `${e.from}→${e.to} (${e.reason})`)
                                .join(' | ')}
                            </div>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          <button
                            type="button"
                            onClick={() => handleTakeTicket(activeSupportTicket)}
                            className="px-2.5 py-1.5 rounded-lg bg-blue-700 text-white text-[11px] font-bold"
                          >
                            Tomar Ticket
                          </button>
                          <button
                            type="button"
                            disabled={activeSupportTicket.currentLevel === 'LEVEL_3'}
                            onClick={() => handleManualEscalate(activeSupportTicket)}
                            className="px-2.5 py-1.5 rounded-lg bg-amber-600 disabled:bg-slate-200 text-white text-[11px] font-bold"
                          >
                            Escalar Manual
                          </button>
                          <button
                            type="button"
                            onClick={() => handleResolve(activeSupportTicket)}
                            className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-bold"
                          >
                            Resolver
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="text-xs text-slate-500 m-auto text-center">
                        <Wrench className="w-6 h-6 mx-auto mb-1 text-slate-400" />
                        Selecciona o escala un ticket hacia {role}.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {role === 'SUPERVISOR' && (
                <div className="space-y-2.5">
                  <div className="grid grid-cols-5 gap-1.5">
                    {[
                      { label: 'Total', val: tickets.length, cls: 'bg-white border-slate-200 text-slate-900' },
                      {
                        label: 'Activos',
                        val: tickets.filter((t) => t.status !== 'RESOLVED' && t.status !== 'CLOSED').length,
                        cls: 'bg-blue-50 border-blue-200 text-blue-900',
                      },
                      {
                        label: 'Escalados',
                        val: tickets.filter((t) => t.status === 'ESCALATED').length,
                        cls: 'bg-amber-50 border-amber-200 text-amber-900',
                      },
                      {
                        label: 'Resueltos',
                        val: tickets.filter((t) => t.status === 'RESOLVED' || t.status === 'CLOSED').length,
                        cls: 'bg-emerald-50 border-emerald-200 text-emerald-900',
                      },
                      {
                        label: 'Eventos Push',
                        val: logs.filter((l) => l.dir === 'PUSH').length,
                        cls: 'bg-red-50 border-red-200 text-red-900',
                      },
                    ].map((kpi) => (
                      <div key={kpi.label} className={`rounded-lg border p-2 text-center ${kpi.cls}`}>
                        <div className="font-mono text-base font-extrabold">{kpi.val}</div>
                        <div className="text-[10px] font-semibold">{kpi.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl bg-white border border-slate-200 overflow-hidden">
                    <table className="w-full text-left text-[11px]">
                      <thead className="bg-slate-900 text-white">
                        <tr>
                          <th className="py-1.5 px-2.5">Código</th>
                          <th className="py-1.5 px-2.5">Título</th>
                          <th className="py-1.5 px-2.5">Prioridad</th>
                          <th className="py-1.5 px-2.5">Nivel</th>
                          <th className="py-1.5 px-2.5">Estado</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {tickets.map((t) => (
                          <tr key={t.code} className="hover:bg-slate-50">
                            <td className="py-1.5 px-2.5 font-mono font-bold text-blue-800">{t.code}</td>
                            <td className="py-1.5 px-2.5 text-slate-800 truncate max-w-[160px]">{t.title}</td>
                            <td className="py-1.5 px-2.5 font-mono">{t.priority}</td>
                            <td className="py-1.5 px-2.5 font-mono font-bold">{t.currentLevel}</td>
                            <td className="py-1.5 px-2.5 font-mono">{t.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Live TCP NDJSON Console */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-950 text-slate-100 flex flex-col overflow-hidden min-h-0">
            <div className="px-3.5 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-300">
                <Terminal className="w-4 h-4" />
                Consola TCP NDJSON (Puerto :5050)
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
                <Activity className="w-3 h-3" />
                UTF-8 · Line-Delimited
              </span>
            </div>

            <div className="flex-1 min-h-0 p-3 overflow-y-auto thin-scroll space-y-2 font-mono text-[10.5px]">
              {logs.map((entry) => {
                const badgeCls =
                  entry.dir === 'PUSH'
                    ? 'bg-red-500/20 text-red-300 border-red-500/40'
                    : entry.dir === 'TX'
                      ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                      : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
                return (
                  <div key={entry.id} className="p-2 rounded-lg bg-slate-900/90 border border-slate-800">
                    <div className="flex items-center justify-between mb-1">
                      <span className={`px-1.5 py-0.5 rounded border text-[9.5px] font-bold ${badgeCls}`}>
                        {entry.dir === 'TX'
                          ? 'TX → :5050'
                          : entry.dir === 'RX'
                            ? '← RX :5050'
                            : 'PUSH EVENT'}
                      </span>
                      <span className="text-slate-400 text-[10px]">{entry.action}</span>
                    </div>
                    <div className="text-slate-200 break-all leading-relaxed">{entry.json}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Modal for Real Compiled Swing Screenshots */}
      <dialog
        ref={shotsDialogRef}
        closedby="any"
        aria-labelledby="real-swing-shots-title"
        className="w-[90vw] max-w-5xl max-h-[88vh] rounded-2xl bg-white border border-blue-200 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-4 py-3 bg-slate-900 text-white shrink-0">
          <h2 id="real-swing-shots-title" className="text-sm font-bold">
            Capturas Reales del Artefacto Compilado (target/servicedesk-1.0.0.jar)
          </h2>
          <button
            type="button"
            onClick={() => shotsDialogRef.current?.close()}
            autoFocus
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold border border-slate-700"
          >
            <span>Cerrar (Esc)</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="p-4 bg-slate-50 flex flex-col gap-3 overflow-hidden flex-1 min-h-0">
          <div className="flex gap-2 shrink-0">
            {[
              { id: 'requester' as const, label: '1. Solicitante (RequesterWorkspacePanel)' },
              { id: 'support' as const, label: '2. Soporte N1/N2/N3 (SupportWorkspacePanel)' },
              { id: 'supervisor' as const, label: '3. Supervisor OGTI (SupervisorWorkspacePanel)' },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveShot(s.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                  activeShot === s.id
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className="flex-1 min-h-0 rounded-xl border border-slate-200 bg-white p-2 flex items-center justify-center overflow-hidden">
            <img
              src={`assets/slides/real-swing-${activeShot}.png`}
              alt={`Captura real Java Swing ${activeShot}`}
              className="max-h-full max-w-full object-contain rounded-lg"
            />
          </div>
        </div>
      </dialog>
    </SlideShell>
  );
};
