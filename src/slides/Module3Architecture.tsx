import React, { useState } from 'react';
import { Cpu, FolderTree, Layers, Network, Server, Workflow } from 'lucide-react';
import { SlideShell } from '../components/SlideShell';
import { SvgDiagramViewer } from '../components/SvgDiagramViewer';

export const SlideLogicalView: React.FC = () => {
  const [view, setView] = useState<'logical' | 'classes'>('logical');

  return (
    <SlideShell
      kicker="Módulo 3 · Slide 3.1 · Arquitectura 4+1 (ISO/IEC/IEEE 42010:2011)"
      title="Vista Lógica (4 Capas Limpias + DIP) y Clases de Diseño"
      subtitle="Inversión de Dependencias hacia el núcleo puro de dominio (58 clases Java con trazabilidad 1:1)"
    >
      <div className="h-full grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-0">
        <div className="lg:col-span-8 flex flex-col gap-2 min-h-0">
          <div role="tablist" aria-label="Diagrama lógico o de clases" className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              role="tab"
              aria-selected={view === 'logical'}
              onClick={() => setView('logical')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                view === 'logical'
                  ? 'bg-blue-50 text-blue-900 border-blue-200'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Vista Lógica (Kruchten 4+1)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'classes'}
              onClick={() => setView('classes')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                view === 'classes'
                  ? 'bg-blue-50 text-blue-900 border-blue-200'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Diagrama de Clases de Diseño (UML 2.5.1)
            </button>
          </div>

          <div className="flex-1 min-h-0">
            <SvgDiagramViewer
              src={
                view === 'logical'
                  ? 'assets/diagrams/01-vista-logica.svg'
                  : 'assets/diagrams/06-clases-diseno.svg'
              }
              title={
                view === 'logical'
                  ? 'Figura 4. Vista Lógica de la Arquitectura (4 Capas + DIP)'
                  : 'Figura 8. Diagrama de Clases de Diseño (UML 2.5.1) — 58 clases Java'
              }
              caption={
                view === 'logical'
                  ? 'Regla de dependencia: presentation → application → domain ← infrastructure'
                  : 'Composición Ticket *-- EscalationRecord, agregación SlaBreachNotifier o-- ISlaObserver'
              }
              className="h-full"
            />
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-2.5 min-h-0 overflow-y-auto thin-scroll pr-1">
          <div className="rounded-xl bg-blue-950 text-white p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-200 mb-1">
              <Layers className="w-4 h-4" />
              Regla de Dependencia (DIP)
            </div>
            <p className="text-[11.5px] text-slate-200 leading-snug">
              El paquete <code className="font-mono text-blue-300">domain</code> no importa Swing,
              Gson, <code className="font-mono text-blue-300">java.net</code> ni{' '}
              <code className="font-mono text-blue-300">sqlite-jdbc</code>. Toda infraestructura
              implementa puertos definidos por el dominio/aplicación.
            </p>
          </div>

          {[
            {
              layer: '1. presentation',
              arrow: '↓ depende de application',
              cls: 'border-blue-200 bg-blue-50/70',
              items:
                'DesktopTicketController, MainDashboardFrame, ConnectionDialog, 3 WorkspacePanels (FlatLaf 3.8).',
            },
            {
              layer: '2. application',
              arrow: '↓ orquesta domain',
              cls: 'border-indigo-200 bg-indigo-50/60',
              items: 'ITicketService, TicketService, CreateTicketDTO, TicketDTO.',
            },
            {
              layer: '3. domain (Núcleo Puro)',
              arrow: '★ sin dependencias externas',
              cls: 'border-emerald-300 bg-emerald-50/70',
              items:
                'Ticket (+4 subclases), TicketFactory, SupportLevelHandler (L1/L2/L3), SlaBreachNotifier, ITicketRepository.',
            },
            {
              layer: '4. infrastructure',
              arrow: '↑ implementa puertos',
              cls: 'border-slate-300 bg-slate-50',
              items:
                'ServiceDeskTcpServer/Client (:5050), JsonCodec, SqliteTicketRepository (WAL), InMemoryTicketRepository, SlaSchedulerWorker, 3 Observers.',
            },
          ].map((item) => (
            <div key={item.layer} className={`rounded-xl border p-3 ${item.cls}`}>
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-mono text-xs font-bold text-slate-900">{item.layer}</span>
                <span className="font-mono text-[10px] font-semibold text-blue-800">
                  {item.arrow}
                </span>
              </div>
              <p className="text-[11.5px] text-slate-700 leading-snug">{item.items}</p>
            </div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
};

export const SlideProcessView: React.FC = () => {
  return (
    <SlideShell
      kicker="Módulo 3 · Slide 3.2 · Vista de Procesos (Concurrencia y Tiempo Real)"
      title="Modelo de Concurrencia en Java 25 LTS (3 Hilos Desacoplados)"
      subtitle="Virtual Threads en el servidor TCP, Event Dispatch Thread en Swing y SlaSchedulerWorker daemon"
    >
      <div className="h-full grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-0">
        <div className="lg:col-span-7 h-full min-h-0">
          <SvgDiagramViewer
            src="assets/diagrams/02-vista-procesos.svg"
            title="Figura 5. Vista de Procesos (Kruchten 4+1) — Concurrencia y Flujo SLA"
            caption="Ejecución sin bloqueos mutuos entre red TCP, interfaz Swing EDT y temporizador SLA"
            className="h-full"
          />
        </div>

        <div className="lg:col-span-5 flex flex-col gap-3 min-h-0 justify-between">
          <div className="space-y-2.5 overflow-y-auto thin-scroll pr-1">
            {[
              {
                num: 'Hilo 1',
                title: 'Aceptador TCP + Virtual Threads (Servidor)',
                icon: Network,
                code: 'Executors.newVirtualThreadPerTaskExecutor()',
                detail:
                  'ServiceDeskTcpServer abre ServerSocket(5050) y asigna un hilo virtual liviano por cada cliente LAN conectado, leyendo tramas NDJSON UTF-8 sin bloquear otras sesiones.',
              },
              {
                num: 'Hilo 2',
                title: 'EDT + SwingWorker + Lector Dedicado (Cliente)',
                icon: Cpu,
                code: 'SwingUtilities.invokeLater(...)',
                detail:
                  'DesktopTicketController envía comandos en SwingWorker fuera del EDT. ServiceDeskTcpClient mantiene un hilo lector persistente que correlaciona requestId y despacha eventos push SLA_ALERT al EDT.',
              },
              {
                num: 'Hilo 3',
                title: 'Monitor Periódico Daemon (Worker SLA)',
                icon: Workflow,
                code: 'ScheduledExecutorService (cada 2s)',
                detail:
                  'SlaSchedulerWorker ejecuta evaluateActiveTicketsSla(now) en segundo plano consultando tickets activos en SQLite WAL sin interferir con el tráfico TCP entrante.',
              },
            ].map((proc) => {
              const Icon = proc.icon;
              return (
                <div
                  key={proc.num}
                  className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
                      <Icon className="w-4 h-4 text-blue-700" />
                      {proc.title}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200 font-mono text-[10.5px] font-bold">
                      {proc.num}
                    </span>
                  </div>
                  <div className="font-mono text-[11px] font-semibold text-blue-900 bg-slate-50 border border-slate-200 rounded px-2 py-1">
                    {proc.code}
                  </div>
                  <p className="text-[11.5px] text-slate-600 leading-snug">{proc.detail}</p>
                </div>
              );
            })}
          </div>

          <div className="rounded-xl bg-blue-50 border border-blue-200 p-3 text-[11.5px] text-blue-950 shrink-0">
            <strong>Táctica SEI/ADD (Rendimiento + Disponibilidad):</strong> Conexión TCP
            persistente + <code className="font-mono">ReentrantLock</code> y{' '}
            <code className="font-mono">PRAGMA busy_timeout=5000</code> en SQLite WAL evitan
            contención bajo clientes concurrentes.
          </div>
        </div>
      </div>
    </SlideShell>
  );
};

export const SlideDevAndPhysicalView: React.FC = () => {
  const [view, setView] = useState<'dev' | 'physical'>('dev');

  return (
    <SlideShell
      kicker="Módulo 3 · Slide 3.3 · Vistas de Desarrollo y Física / Despliegue LAN"
      title="Estructura Maven y Topología Cliente-Servidor en Red LAN"
      subtitle="Artefacto único servicedesk-1.0.0.jar operando sobre JVM 25 LTS y SQLite WAL"
    >
      <div className="h-full grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-0">
        <div className="lg:col-span-7 flex flex-col gap-2 min-h-0">
          <div role="tablist" aria-label="Vista de Desarrollo o Despliegue" className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              role="tab"
              aria-selected={view === 'dev'}
              onClick={() => setView('dev')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                view === 'dev'
                  ? 'bg-blue-50 text-blue-900 border-blue-200'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Vista de Desarrollo (Maven)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'physical'}
              onClick={() => setView('physical')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                view === 'physical'
                  ? 'bg-blue-50 text-blue-900 border-blue-200'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Vista Física / Despliegue LAN
            </button>
          </div>

          <div className="flex-1 min-h-0">
            <SvgDiagramViewer
              src={
                view === 'dev'
                  ? 'assets/diagrams/03-vista-desarrollo.svg'
                  : 'assets/diagrams/04-vista-despliegue.svg'
              }
              title={
                view === 'dev'
                  ? 'Figura 6. Vista de Desarrollo — Paquetes Maven'
                  : 'Figura 7. Vista Física — Topología LAN (:5050 TCP + SQLite WAL)'
              }
              caption={
                view === 'dev'
                  ? 'Organización src/main/java y src/test/java bajo pe.edu.unmsm.fisi.servicedesk'
                  : '1 Servidor Central OGTI + N estaciones cliente ejecutando servicedesk-1.0.0.jar'
              }
              className="h-full"
            />
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-3 min-h-0">
          {/* Maven Tree */}
          <div className="rounded-xl border border-slate-200 bg-slate-900 text-slate-100 p-3.5 shrink-0">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-300 mb-2">
              <FolderTree className="w-4 h-4" />
              Árbol Real Maven (pom.xml · Java 25)
            </div>
            <pre className="font-mono text-[10.5px] leading-relaxed text-slate-200 overflow-x-auto">
{`src/main/java/pe/edu/unmsm/fisi/servicedesk/
├── domain/         (entities, enums, factory, chain, observer, repositories)
├── application/    (dto: CreateTicketDTO/TicketDTO, services: TicketService)
├── infrastructure/ (network: TCP:5050, persistence: SQLite WAL, worker)
└── presentation/   (ServiceDeskApplication, Controller, Swing FlatLaf)
src/test/java/.../
└── blackbox/ (40) · whitebox/ (38) · integration/ (1 E2E)`}
            </pre>
          </div>

          {/* Physical LAN Topology */}
          <div className="flex-1 min-h-0 rounded-xl border border-blue-200 bg-slate-50 p-3.5 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-extrabold text-blue-950">
                <Server className="w-4 h-4 text-blue-700" />
                Topología Física de Despliegue LAN
              </div>

              <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                <div className="text-xs font-bold text-slate-900">
                  Nodo Central OGTI (<code className="font-mono text-blue-800">--server</code>)
                </div>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Escucha en <strong>Puerto TCP 5050</strong> (NDJSON UTF-8) +{' '}
                  <code className="font-mono">SlaSchedulerWorker</code> +{' '}
                  <code className="font-mono">servicedesk.db</code>.
                </p>
                <div className="mt-1.5 font-mono text-[10px] bg-blue-50 text-blue-900 border border-blue-100 rounded px-2 py-1">
                  PRAGMA journal_mode=WAL; busy_timeout=5000; foreign_keys=ON;
                </div>
              </div>

              <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                <div className="text-xs font-bold text-slate-900">
                  4+ Estaciones Cliente TI (<code className="font-mono text-blue-800">--client</code>)
                </div>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  PCs de Solicitante, Soporte N1, N2, N3 y Supervisor ejecutando{' '}
                  <code className="font-mono">target/servicedesk-1.0.0.jar</code> en red local.
                </p>
              </div>
            </div>

            <div className="font-mono text-[10.5px] text-slate-600 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 flex items-center justify-between">
              <span>Modo demo 1-PC:</span>
              <strong className="text-blue-800">run-demo.bat (--demo)</strong>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
};

interface FragmentInfo {
  id: 'loop' | 'alt' | 'par' | 'opt';
  label: string;
  tag: string;
  guard: string;
  description: string;
  actors: string;
}

const SEQUENCE_FRAGMENTS: FragmentInfo[] = [
  {
    id: 'loop',
    label: 'loop (Monitoreo SLA)',
    tag: 'loop',
    guard: '[cada 2s / por cada ticket activo]',
    description:
      'SlaSchedulerWorker invoca evaluateActiveTicketsSla(now) sobre TicketService, consultando SqliteTicketRepository.findActiveTickets() y evaluando cada incidencia abierta o escalada.',
    actors: 'SlaSchedulerWorker → TicketService → SqliteTicketRepository',
  },
  {
    id: 'alt',
    label: 'alt (Vencimiento y Cadena)',
    tag: 'alt',
    guard: '[now.isAfter(dueAt)] vs. [else]',
    description:
      'Si el SLA expiró (isSlaBreached == true), notifica observadores y ejecuta SupportLevelHandler.handle(). Un alt interno selecciona [LEVEL_1] (a N2 o directo N3 si P1), [LEVEL_2] o [tope LEVEL_3].',
    actors: 'Ticket → L1SupportHandler → L2SupportHandler → L3SupportHandler',
  },
  {
    id: 'par',
    label: 'par (Difusión Observer)',
    tag: 'par',
    guard: '[3 canales simultáneos]',
    description:
      'SlaBreachNotifier despacha SlaBreachEvent(BREACHED) en paralelo hacia ConsoleLogObserver, EmailAlertObserver y TcpBroadcastObserver (el cual emite push NDJSON "SLA_ALERT" al cliente Swing + SwingUtilities.invokeLater).',
    actors: 'SlaBreachNotifier → Console / Email / TcpBroadcastObserver → Swing EDT',
  },
  {
    id: 'opt',
    label: 'opt (Aislamiento I/O)',
    tag: 'opt',
    guard: '[excepción I/O o socket desconectado]',
    description:
      'Contiene fallos de red en TcpBroadcastObserver mediante bloque try-catch en SlaBreachNotifier, evitando que un cliente desconectado aborte el escalamiento o la actualización ACID en SQLite.',
    actors: 'SlaBreachNotifier (catch) → continúa hacia Chain y SqliteTicketRepository.update()',
  },
];

export const SlideSequenceView: React.FC = () => {
  const [selectedFrag, setSelectedFrag] = useState<'loop' | 'alt' | 'par' | 'opt'>('loop');
  const activeFrag = SEQUENCE_FRAGMENTS.find((f) => f.id === selectedFrag) ?? SEQUENCE_FRAGMENTS[0];

  return (
    <SlideShell
      kicker="Módulo 3 · Slide 3.4 · Escenario Integrador (+1) y Secuencia CU-02"
      title="Diagrama de Secuencia CU-02 con Fragmentos Combinados (UML 2.5.1)"
      subtitle="Colaboración dinámica end-to-end entre Swing, Sockets TCP (:5050), GoF y SQLite WAL"
    >
      <div className="h-full grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-0">
        <div className="lg:col-span-8 h-full min-h-0">
          <SvgDiagramViewer
            src="assets/diagrams/07-secuencia-cu02.svg"
            title="Figura 9. Diagrama de Secuencia — CU-02 (UML 2.5.1)"
            caption="Incluye los 4 fragmentos combinados exigidos: loop, alt, par y opt"
            className="h-full"
          />
        </div>

        <div className="lg:col-span-4 flex flex-col gap-3 min-h-0">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2 shrink-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
              Inspeccionar Fragmentos Combinados
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {SEQUENCE_FRAGMENTS.map((f) => {
                const active = f.id === selectedFrag;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setSelectedFrag(f.id)}
                    className={`px-2.5 py-2 rounded-lg border text-left transition-all ${
                      active
                        ? 'bg-blue-700 text-white border-blue-700 shadow-xs'
                        : 'bg-white text-slate-800 border-slate-200 hover:border-blue-300'
                    }`}
                  >
                    <div className="font-mono text-xs font-bold">{f.tag}</div>
                    <div className={`text-[10px] truncate ${active ? 'text-blue-100' : 'text-slate-500'}`}>
                      {f.label.replace(`${f.tag} `, '')}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex-1 min-h-0 rounded-2xl border-2 border-blue-200 bg-white p-4 flex flex-col justify-between shadow-xs">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-md bg-blue-900 text-white font-mono text-xs font-bold">
                  {activeFrag.tag.toUpperCase()}
                </span>
                <span className="text-xs font-bold text-blue-900">{activeFrag.label}</span>
              </div>

              <div className="font-mono text-[11px] bg-blue-50 text-blue-900 border border-blue-100 rounded-lg px-2.5 py-1.5">
                Guarda: {activeFrag.guard}
              </div>

              <p className="text-xs text-slate-700 leading-relaxed">{activeFrag.description}</p>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-100">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Líneas de Vida Involucradas
              </div>
              <div className="font-mono text-[11px] text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2">
                {activeFrag.actors}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
};
