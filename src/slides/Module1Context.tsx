import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  GraduationCap,
  Layers,
  Network,
  ShieldAlert,
  Users,
  XCircle,
} from 'lucide-react';
import { SlideShell } from '../components/SlideShell';
import { SvgDiagramViewer } from '../components/SvgDiagramViewer';
import {
  CATEGORY_META,
  ImpactLevel,
  PRIORITY_META,
  TEAM_MEMBERS,
  TicketCategory,
  UrgencyLevel,
  resolvePriority,
} from '../data/domainData';

interface SlideCoverProps {
  onStart: () => void;
}

export const SlideCover: React.FC<SlideCoverProps> = ({ onStart }) => {
  return (
    <div className="h-full w-full bg-gradient-to-br from-white via-slate-50 to-blue-50/70 flex items-center justify-center p-5 sm:p-8 overflow-hidden">
      <div className="max-w-6xl w-full bg-white rounded-3xl border border-blue-200/80 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Institutional Hero */}
        <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between bg-gradient-to-br from-slate-900 via-blue-950 to-blue-900 text-white">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-100 text-xs font-semibold mb-5">
              <GraduationCap className="w-4 h-4 text-blue-300" />
              <span>UNMSM · FISI · Diseño de Sistemas de Información · 2026-2</span>
            </div>

            <div className="text-xs font-bold uppercase tracking-widest text-blue-300 mb-2">
              Sustentación Final · Proyecto Integrador · Caso B (OGTI)
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight leading-tight text-white mb-4">
              Sistema de Mesa de Ayuda de TI{' '}
              <span className="text-blue-300">(Service Desk)</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
              Prototipo Vertical Cliente-Servidor por{' '}
              <strong className="text-white">Sockets TCP (:5050, NDJSON)</strong> +{' '}
              <strong className="text-white">Java Swing MVC (FlatLaf 3.8)</strong> +{' '}
              <strong className="text-white">SQLite WAL</strong> con patrones GoF en{' '}
              <strong className="text-blue-200">Java 25.0.1 LTS</strong>.
            </p>
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap gap-2">
              {[
                'Java 25.0.1 LTS',
                'Maven 3.9.12 (Uber-JAR)',
                'Sockets TCP :5050 NDJSON',
                'Swing FlatLaf 3.8',
                'SQLite WAL 3.54.1.0',
                '79/79 JUnit 5 (100%)',
              ].map((badge) => (
                <span
                  key={badge}
                  className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 font-mono text-[11px] font-semibold text-blue-100"
                >
                  {badge}
                </span>
              ))}
            </div>

            <div className="pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-300">
                Docente: <strong className="text-white">Mg. Teodoro Andrade Mogollon</strong> ·
                Marco: <strong className="text-blue-200">AUP / ITIL v4</strong>
              </div>
              <button
                type="button"
                onClick={onStart}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-400 text-white text-xs font-bold shadow-lg transition-colors"
              >
                <span>Iniciar Sustentación</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Team Roster & Scope */}
        <div className="lg:col-span-5 p-6 bg-white flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-blue-900">
                <Users className="w-4 h-4 text-blue-600" />
                Integrantes — Grupo 5
              </span>
              <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-800 border border-blue-200 font-mono text-[11px] font-bold">
                v2.0 · 28/11/2026
              </span>
            </div>

            <div className="space-y-1.5">
              {TEAM_MEMBERS.map((m, i) => (
                <div
                  key={m.code}
                  className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200/90"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-6 h-6 rounded-lg bg-blue-900 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 truncate">{m.name}</div>
                      <div className="text-[11px] text-slate-500 truncate">{m.role}</div>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded shrink-0">
                    {m.code}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 p-3.5 rounded-xl bg-blue-50/80 border border-blue-200">
            <div className="text-[11px] font-bold uppercase tracking-wider text-blue-900 mb-1">
              Caso de Uso Crítico (Vertical Slice)
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              <strong>CU-02:</strong> Registrar una incidencia y escalarla automáticamente al nivel
              siguiente (<span className="font-mono text-blue-900">N1 → N2 → N3</span>) cuando se
              vence el SLA contractual, notificando en tiempo real por Socket TCP.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const SlideContextAndDecision: React.FC = () => {
  return (
    <SlideShell
      kicker="Módulo 1 · Slide 1.2 · Contexto Organizacional y Decisión Arquitectónica"
      title="Problemática OGTI (As-Is vs. To-Be) y Migración a TCP Puro"
      subtitle="Atención a +1,200 servidores públicos en 3 niveles técnicos y cumplimiento de restricción no-web"
      rightBadge={
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200 text-xs font-bold">
          <Building2 className="w-3.5 h-3.5" />
          OGTI · Entidad Pública
        </span>
      }
    >
      <div className="h-full grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-0">
        {/* Left Column: OGTI Levels + As-Is vs To-Be */}
        <div className="lg:col-span-7 flex flex-col gap-3 min-h-0">
          {/* 3 Support Tiers */}
          <div className="grid grid-cols-3 gap-2.5 shrink-0">
            {[
              {
                lvl: 'Nivel 1 (N1)',
                title: 'Mesa de Ayuda SPOC',
                desc: 'Triaje inicial, contraseñas, ofimática y periféricos.',
                color: 'border-blue-200 bg-blue-50/60 text-blue-900',
              },
              {
                lvl: 'Nivel 2 (N2)',
                title: 'Campo e Infraestructura',
                desc: 'Hardware in situ, SO, VLAN/WiFi y gestión documental.',
                color: 'border-amber-200 bg-amber-50/60 text-amber-900',
              },
              {
                lvl: 'Nivel 3 (N3)',
                title: 'Especialistas / DBA',
                desc: 'Bases de datos, seguridad perimetral y core institucional.',
                color: 'border-emerald-200 bg-emerald-50/60 text-emerald-900',
              },
            ].map((tier) => (
              <div key={tier.lvl} className={`rounded-xl border p-3 ${tier.color}`}>
                <div className="font-mono text-[11px] font-bold uppercase">{tier.lvl}</div>
                <div className="text-xs font-extrabold text-slate-900 mt-0.5">{tier.title}</div>
                <p className="text-[11px] text-slate-600 mt-1 leading-snug">{tier.desc}</p>
              </div>
            ))}
          </div>

          {/* As-Is vs To-Be */}
          <div className="flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-red-200 bg-red-50/40 p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-red-800">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    Situación Actual (As-Is)
                  </span>
                  <span className="px-2 py-0.5 rounded bg-red-100 text-red-700 text-[10px] font-bold">
                    Artesanal
                  </span>
                </div>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex gap-2">
                    <XCircle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                    <span>
                      <strong>+1,200 usuarios</strong> atendidos vía Excel compartido, correo y chat
                      sin repositorio único.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <XCircle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                    <span>
                      <strong>0 vigilancia de SLA:</strong> los incidentes críticos vencen sin
                      alertas tempranas.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <XCircle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                    <span>
                      <strong>Escalamiento discrecional:</strong> cuellos en N1 o sobrecarga en N3
                      sin historial auditable.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <XCircle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                    <span>
                      <strong>Plantilla rígida:</strong> sin diferenciación por categoría (HW, SW,
                      Red, Accesos).
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Solución Propuesta (To-Be)
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                    ITIL v4 + GoF
                  </span>
                </div>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Factory Method:</strong> cálculo analítico de prioridad y{' '}
                      <code className="font-mono text-[11px] bg-white px-1 rounded border">
                        dueAt
                      </code>{' '}
                      en O(1).
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Observer + Worker (2s):</strong> alertas{' '}
                      <code className="font-mono text-[11px]">NEAR_BREACH</code> y{' '}
                      <code className="font-mono text-[11px]">BREACHED</code> en vivo vía TCP.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Chain of Responsibility:</strong> escalamiento automático N1→N2→N3 y
                      salto P1→N3 con registro inmutable.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>SQLite WAL:</strong> persistencia relacional ACID en{' '}
                      <code className="font-mono text-[11px]">servicedesk.db</code>.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Formal Architectural Decision Card */}
        <div className="lg:col-span-5 rounded-2xl border-2 border-blue-200 bg-slate-50 p-4 flex flex-col justify-between min-h-0">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-950">
                <Layers className="w-4 h-4 text-blue-700" />
                Decisión Arquitectónica (GUIA_CORRECCIONES_AVANCE)
              </span>
              <span className="px-2 py-0.5 rounded bg-blue-900 text-white font-mono text-[10px] font-bold">
                v1.2 → v2.0
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Por restricción académica explícita del curso (prohibición de arquitectura web y
              navegadores en la implementación final), se sustituyó la propuesta inicial de avance
              por una arquitectura Cliente-Servidor TCP nativa en JVM 25.
            </p>

            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
              <table className="w-full text-left text-[11.5px]">
                <thead className="bg-blue-50 text-blue-950 border-b border-blue-100">
                  <tr>
                    <th className="py-2 px-3 font-bold">Dimensión</th>
                    <th className="py-2 px-3 font-bold text-red-700">Descartado (v1.2)</th>
                    <th className="py-2 px-3 font-bold text-emerald-800">Implementado (v2.0)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-2 px-3 font-semibold text-slate-800">Runtime</td>
                    <td className="py-2 px-3 text-slate-500 line-through">Node.js v24 / TS</td>
                    <td className="py-2 px-3 font-mono font-semibold text-blue-900">
                      Java 25.0.1 LTS
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-semibold text-slate-800">Transporte</td>
                    <td className="py-2 px-3 text-slate-500 line-through">HTTP/REST (:3000)</td>
                    <td className="py-2 px-3 font-mono font-semibold text-blue-900">
                      Sockets TCP :5050 (NDJSON)
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-semibold text-slate-800">Cliente UI</td>
                    <td className="py-2 px-3 text-slate-500 line-through">Web / React / Postman</td>
                    <td className="py-2 px-3 font-mono font-semibold text-blue-900">
                      Swing MVC + FlatLaf 3.8
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-semibold text-slate-800">Persistencia</td>
                    <td className="py-2 px-3 text-slate-500 line-through">Solo Map en memoria</td>
                    <td className="py-2 px-3 font-mono font-semibold text-blue-900">
                      SQLite 3 WAL + InMemory
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-semibold text-slate-800">Push Eventos</td>
                    <td className="py-2 px-3 text-slate-500 line-through">Webhooks HTTP</td>
                    <td className="py-2 px-3 font-mono font-semibold text-blue-900">
                      TcpBroadcastObserver
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-3 p-3 rounded-xl bg-blue-900 text-white flex items-center gap-3">
            <Database className="w-5 h-5 text-blue-300 shrink-0" />
            <div className="text-[11.5px] leading-snug">
              Artefacto único autocontenido:{' '}
              <code className="font-mono font-bold text-blue-200">target/servicedesk-1.0.0.jar</code>{' '}
              compilado con Maven 3.9.12 y ejecutable en LAN sin servidores web externos.
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
};

export const SlideBpmn: React.FC = () => {
  return (
    <SlideShell
      kicker="Módulo 1 · Slide 1.3 · Proceso de Negocio (Fase de Inicio)"
      title="Diagrama de Procesos OMG BPMN 2.0.2 — Gestión de Incidencias"
      subtitle="Orquestación entre 5 carriles operativos y monitoreo paralelo de Acuerdos de Nivel de Servicio"
    >
      <div className="h-full grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-0">
        <div className="lg:col-span-9 h-full min-h-0">
          <SvgDiagramViewer
            src="assets/diagrams/00-bpmn-gestion-incidencias.svg"
            title="Figura 1. Diagrama BPMN 2.0.2 — Gestión y Escalamiento de Incidencias (OGTI)"
            caption="5 Carriles · Compuertas XOR de resolución · Fork/Join paralelo de monitoreo SLA"
            className="h-full"
          />
        </div>

        <div className="lg:col-span-3 flex flex-col gap-2.5 min-h-0 overflow-y-auto thin-scroll pr-1">
          <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-blue-900 mb-1">
              Resumen de 5 Carriles
            </div>
            <p className="text-[11.5px] text-slate-700 leading-relaxed">
              Formaliza la colaboración síncrona y asíncrona en la OGTI desde la detección hasta la
              conformidad del trabajador.
            </p>
          </div>

          {[
            {
              lane: '1. Usuario Solicitante',
              detail: 'Reporta incidencia desde Swing y confirma cierre o reapertura.',
              tag: 'Inicio / Fin',
            },
            {
              lane: '2. Mesa de Ayuda (N1)',
              detail: 'Recepción SPOC. Aplica Factory Method para calcular dueAt e inicia triaje.',
              tag: 'Factory Method',
            },
            {
              lane: '3. Motor Monitoreo SLA',
              detail: 'Evalúa vencimientos en paralelo cada 2s; dispara Observer (Push TCP SLA_ALERT).',
              tag: 'Observer',
            },
            {
              lane: '4. Soporte Campo (N2)',
              detail: 'Atiende tickets escalados por N1 con tiempo operativo olaDueAt propio.',
              tag: 'Chain N2',
            },
            {
              lane: '5. Soporte Especializado (N3)',
              detail: 'Recibe tickets vencidos en N2 o salto directo de prioridad P1_CRITICAL.',
              tag: 'Chain N3',
            },
          ].map((item) => (
            <div
              key={item.lane}
              className="rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <span className="text-xs font-bold text-slate-900">{item.lane}</span>
                <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200 font-mono text-[10px] font-bold">
                  {item.tag}
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
};

export const SlideItilCalculator: React.FC = () => {
  const [impact, setImpact] = useState<ImpactLevel>('HIGH');
  const [urgency, setUrgency] = useState<UrgencyLevel>('HIGH');
  const [category, setCategory] = useState<TicketCategory>('NETWORK');

  const priority = resolvePriority(impact, urgency);
  const pMeta = PRIORITY_META[priority];
  const cMeta = CATEGORY_META[category];
  const effectiveHours = cMeta.slaHours[priority];
  const alertHours = Number((effectiveHours * pMeta.thresholdRatio).toFixed(2));

  const impacts: { val: ImpactLevel; label: string; scope: string }[] = [
    { val: 'HIGH', label: 'HIGH (Alto)', scope: '> 50 usuarios o servicio crítico' },
    { val: 'MEDIUM', label: 'MEDIUM (Medio)', scope: '10–50 usuarios u oficina' },
    { val: 'LOW', label: 'LOW (Bajo)', scope: '1 usuario / función no esencial' },
  ];

  const urgencies: { val: UrgencyLevel; label: string }[] = [
    { val: 'HIGH', label: 'HIGH (Alta)' },
    { val: 'MEDIUM', label: 'MEDIUM (Media)' },
    { val: 'LOW', label: 'LOW (Baja)' },
  ];

  return (
    <SlideShell
      kicker="Módulo 1 · Slide 1.4 · Calculadora Interactiva ITIL v4 y SLAs"
      title="Matriz de Criticidad ITIL v4 y Reglas Contractuales de SLA"
      subtitle="Correspondencia exacta con TicketFactory.resolvePriority() y calculateDefaultSlaHours()"
      rightBadge={
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-900 text-white font-mono text-xs font-bold">
          <Cpu className="w-3.5 h-3.5 text-blue-300" />
          TicketFactory.java
        </span>
      }
    >
      <div className="h-full grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-0">
        {/* Left: Category + Interactive Matrix */}
        <div className="lg:col-span-7 flex flex-col gap-3 min-h-0">
          {/* Category Selector */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 shrink-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-2">
              1. Selecciona la Categoría de Incidencia (Factory Method)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(Object.keys(CATEGORY_META) as TicketCategory[]).map((cat) => {
                const meta = CATEGORY_META[cat];
                const active = cat === category;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`p-2 rounded-lg border text-left transition-all ${
                      active
                        ? 'bg-blue-700 text-white border-blue-700 shadow-sm'
                        : 'bg-white text-slate-800 border-slate-200 hover:border-blue-300 hover:bg-blue-50/50'
                    }`}
                  >
                    <div className="font-mono text-xs font-bold">{meta.code}</div>
                    <div className={`text-[10.5px] ${active ? 'text-blue-100' : 'text-slate-500'}`}>
                      {meta.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3x3 Impact x Urgency Matrix */}
          <div className="flex-1 min-h-0 rounded-xl border border-slate-200 bg-white p-3.5 flex flex-col justify-between shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                2. Haz clic en una celda de la Matriz Impacto × Urgencia
              </div>
              <span className="font-mono text-[11px] text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                {impact} × {urgency} → {priority}
              </span>
            </div>

            <div className="overflow-hidden rounded-lg border border-slate-200">
              <table className="w-full border-collapse text-center">
                <thead>
                  <tr className="bg-slate-900 text-white text-xs">
                    <th className="p-2.5 text-left font-bold">Impacto \ Urgencia</th>
                    {urgencies.map((u) => (
                      <th key={u.val} className="p-2.5 font-bold">
                        {u.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {impacts.map((imp) => (
                    <tr key={imp.val}>
                      <th className="p-2.5 text-left bg-slate-50 border-r border-slate-200">
                        <div className="text-xs font-bold text-slate-900">{imp.label}</div>
                        <div className="text-[10.5px] font-normal text-slate-500">{imp.scope}</div>
                      </th>
                      {urgencies.map((urg) => {
                        const cellPrio = resolvePriority(imp.val, urg.val);
                        const cellMeta = PRIORITY_META[cellPrio];
                        const isSelected = imp.val === impact && urg.val === urgency;
                        return (
                          <td key={urg.val} className="p-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setImpact(imp.val);
                                setUrgency(urg.val);
                              }}
                              className={`w-full py-2.5 px-2 rounded-lg border text-xs font-bold transition-all ${
                                cellMeta.badgeClass
                              } ${
                                isSelected
                                  ? 'ring-2 ring-blue-700 ring-offset-1 scale-[1.02] shadow-sm'
                                  : 'opacity-85 hover:opacity-100'
                              }`}
                            >
                              <div>{cellMeta.shortLabel}</div>
                              <div className="font-mono text-[10px] opacity-80 mt-0.5">
                                {cMeta.slaHours[cellPrio]}h / {cellMeta.responseMinutes}m
                              </div>
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-2.5 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-[11.5px] text-slate-600 flex items-center justify-between gap-2">
              <span>
                Regla verificada en código: <code className="font-mono font-semibold text-blue-900">HIGH × LOW = P3_MEDIUM</code> y{' '}
                <code className="font-mono font-semibold text-blue-900">MEDIUM × LOW = P4_LOW</code>.
              </span>
            </div>
          </div>
        </div>

        {/* Right: Dynamic Calculation Readout */}
        <div className="lg:col-span-5 rounded-2xl border border-blue-200 bg-slate-50 p-4 flex flex-col justify-between min-h-0">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-900">
                Resultado del Motor ITIL v4
              </span>
              <span
                className={`px-2.5 py-1 rounded-full border text-xs font-bold ${pMeta.badgeClass}`}
              >
                {pMeta.label}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-white border border-slate-200 p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                  <Clock className="w-3.5 h-3.5 text-blue-600" />
                  SLA Resolución ({cMeta.code})
                </div>
                <div className="text-2xl font-extrabold font-mono text-slate-900 mt-1">
                  {effectiveHours} h
                </div>
                <div className="text-[10.5px] text-slate-500 mt-0.5">
                  Base ITIL: {pMeta.baseResolutionHours} h · Respuesta: ≤ {pMeta.responseMinutes} min
                </div>
              </div>

              <div className="rounded-xl bg-white border border-slate-200 p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
                  Alerta NEAR_BREACH
                </div>
                <div className="text-2xl font-extrabold font-mono text-amber-700 mt-1">
                  {pMeta.thresholdPercent}%
                </div>
                <div className="text-[10.5px] text-slate-500 mt-0.5">
                  Dispara a las <strong>{alertHours} h</strong> de creación
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-3 space-y-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Instanciación Polimórfica
              </div>
              <div className="font-mono text-xs text-blue-900 bg-blue-50 border border-blue-100 rounded-lg p-2">
                {cMeta.factoryClass} → new {cMeta.ticketClass}(...)
              </div>
              <p className="text-xs text-slate-700 leading-relaxed pt-1">
                <strong className="text-slate-900">Protocolo Técnico:</strong> {cMeta.protocol}
              </p>
            </div>

            <div className="rounded-xl bg-blue-950 text-white p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-300 mb-1">
                <Network className="w-3.5 h-3.5" />
                Regla Chain of Responsibility
              </div>
              <p className="text-xs text-slate-100 leading-snug">{pMeta.escalationRule}</p>
            </div>
          </div>

          <div className="mt-2 text-[11px] text-slate-500 font-mono text-right">
            Evaluación SLA en tiempo real: now.isAfter(dueAt) → O(1)
          </div>
        </div>
      </div>
    </SlideShell>
  );
};
