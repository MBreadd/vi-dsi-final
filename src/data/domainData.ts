export type ImpactLevel = 'HIGH' | 'MEDIUM' | 'LOW';
export type UrgencyLevel = 'HIGH' | 'MEDIUM' | 'LOW';
export type PriorityLevel = 'P1_CRITICAL' | 'P2_HIGH' | 'P3_MEDIUM' | 'P4_LOW';
export type TicketCategory = 'HARDWARE' | 'SOFTWARE' | 'NETWORK' | 'ACCESS';
export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'ESCALATED' | 'RESOLVED' | 'CLOSED';
export type SupportLevel = 'LEVEL_1' | 'LEVEL_2' | 'LEVEL_3';

export interface PriorityMeta {
  code: PriorityLevel;
  label: string;
  shortLabel: string;
  baseResolutionHours: number;
  responseMinutes: number;
  thresholdRatio: number;
  thresholdPercent: number;
  escalationRule: string;
  badgeClass: string;
}

export const PRIORITY_META: Record<PriorityLevel, PriorityMeta> = {
  P1_CRITICAL: {
    code: 'P1_CRITICAL',
    label: 'P1 · Crítica',
    shortLabel: 'P1 Crítica',
    baseResolutionHours: 2,
    responseMinutes: 15,
    thresholdRatio: 0.75,
    thresholdPercent: 75,
    escalationRule: 'Vence N1 → Salto forzoso a Nivel 3 (L3)',
    badgeClass: 'bg-red-50 text-red-700 border-red-200',
  },
  P2_HIGH: {
    code: 'P2_HIGH',
    label: 'P2 · Alta',
    shortLabel: 'P2 Alta',
    baseResolutionHours: 4,
    responseMinutes: 30,
    thresholdRatio: 0.75,
    thresholdPercent: 75,
    escalationRule: 'Vence N1 → Nivel 2; vence OLA N2 → Nivel 3',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  P3_MEDIUM: {
    code: 'P3_MEDIUM',
    label: 'P3 · Media',
    shortLabel: 'P3 Media',
    baseResolutionHours: 8,
    responseMinutes: 60,
    thresholdRatio: 0.80,
    thresholdPercent: 80,
    escalationRule: 'Vence N1 → Nivel 2; vence OLA N2 → Nivel 3',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  P4_LOW: {
    code: 'P4_LOW',
    label: 'P4 · Baja',
    shortLabel: 'P4 Baja',
    baseResolutionHours: 24,
    responseMinutes: 120,
    thresholdRatio: 0.85,
    thresholdPercent: 85,
    escalationRule: 'Vence N1 → Nivel 2; vence OLA N2 → Nivel 3',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
};

export function resolvePriority(impact: ImpactLevel, urgency: UrgencyLevel): PriorityLevel {
  switch (impact) {
    case 'HIGH':
      if (urgency === 'HIGH') return 'P1_CRITICAL';
      if (urgency === 'MEDIUM') return 'P2_HIGH';
      return 'P3_MEDIUM';
    case 'MEDIUM':
      if (urgency === 'HIGH') return 'P2_HIGH';
      if (urgency === 'MEDIUM') return 'P3_MEDIUM';
      return 'P4_LOW';
    case 'LOW':
      if (urgency === 'HIGH') return 'P3_MEDIUM';
      return 'P4_LOW';
  }
}

export interface CategoryMeta {
  code: TicketCategory;
  label: string;
  factoryClass: string;
  ticketClass: string;
  slaHours: Record<PriorityLevel, number>;
  protocol: string;
}

export const CATEGORY_META: Record<TicketCategory, CategoryMeta> = {
  HARDWARE: {
    code: 'HARDWARE',
    label: 'Hardware',
    factoryClass: 'HardwareTicketFactory',
    ticketClass: 'HardwareTicket',
    slaHours: { P1_CRITICAL: 2.0, P2_HIGH: 4.0, P3_MEDIUM: 8.0, P4_LOW: 24.0 },
    protocol:
      'Diagnóstico de estación de trabajo y periféricos, validación de energía/conectores, verificación de código patrimonial e inventario físico de repuestos.',
  },
  SOFTWARE: {
    code: 'SOFTWARE',
    label: 'Software',
    factoryClass: 'SoftwareTicketFactory',
    ticketClass: 'SoftwareTicket',
    slaHours: { P1_CRITICAL: 2.0, P2_HIGH: 4.0, P3_MEDIUM: 8.0, P4_LOW: 24.0 },
    protocol:
      'Análisis de logs aplicativos y excepciones, validación de versión/parches instalados y revisión de integración con el sistema integrado institucional.',
  },
  NETWORK: {
    code: 'NETWORK',
    label: 'Redes',
    factoryClass: 'NetworkTicketFactory',
    ticketClass: 'NetworkTicket',
    slaHours: { P1_CRITICAL: 1.5, P2_HIGH: 3.0, P3_MEDIUM: 6.0, P4_LOW: 16.0 },
    protocol:
      'Revisión de enlace físico LAN/WLAN, validación de direccionamiento IP/DHCP/DNS, segmentación VLAN, reglas de firewall y pruebas de conectividad.',
  },
  ACCESS: {
    code: 'ACCESS',
    label: 'Accesos',
    factoryClass: 'AccessTicketFactory',
    ticketClass: 'AccessTicket',
    slaHours: { P1_CRITICAL: 1.0, P2_HIGH: 2.0, P3_MEDIUM: 4.0, P4_LOW: 12.0 },
    protocol:
      'Verificación de identidad institucional del solicitante, desbloqueo o rotación de credenciales y auditoría de roles y permisos RBAC en directorio activo.',
  },
};

export const TEAM_MEMBERS = [
  { name: 'Granda Salazar, Rodrigo Christopher', code: '24200017', role: 'Análisis ITIL & RF/RNF' },
  { name: 'Treviño Alvarado, Milagros Sofia', code: '24200219', role: 'Dominio & Arquitectura 4+1' },
  { name: 'Quispe Arango, Juan Pablo', code: '24200121', role: 'Patrones GoF & SOLID/GRASP' },
  { name: 'Quezada Pairazaman, Sebastian Emanuel', code: '24200030', role: 'TCP NDJSON, Swing & SQLite' },
  { name: 'Saldaña Sánchez, Luis Mario', code: '24200038', role: 'Pruebas QA & Cobertura JaCoCo' },
  { name: 'Tamara Lloclla, Roger Marcelo', code: '23200220', role: 'Cierre y Conclusiones' },
];

export const FUNCTIONAL_REQUIREMENTS = [
  {
    code: 'RF-01',
    priority: 'Must',
    cu: 'CU-01',
    description:
      'Registrar incidencia capturando título, descripción, categoría (HARDWARE, SOFTWARE, NETWORK, ACCESS), impacto y urgencia con correlativo único (INC-xxxx).',
  },
  {
    code: 'RF-02',
    priority: 'Must',
    cu: 'CU-01 / CU-03',
    description:
      'Inicializar polimórficamente la entidad Ticket según categoría, calculando prioridad ITIL v4 y marca temporal exacta de vencimiento (dueAt).',
  },
  {
    code: 'RF-03',
    priority: 'Must',
    cu: 'CU-02 / CU-04',
    description:
      'Proveer verificación temporal periódica (cada 2s) y bajo demanda (VERIFY_SLA) que evalúe si un ticket activo ha sobrepasado dueAt.',
  },
  {
    code: 'RF-04',
    priority: 'Must',
    cu: 'CU-02 / CU-05',
    description:
      'Emitir eventos de alerta temprana (NEAR_BREACH) o expiración (BREACHED) a ConsoleLogObserver, EmailAlertObserver y push TCP SLA_ALERT.',
  },
  {
    code: 'RF-05',
    priority: 'Must',
    cu: 'CU-02',
    description:
      'Delegar el ticket vencido o escalado manualmente por la cadena L1 → L2 → L3, actualizando estado a ESCALATED y registrando EscalationRecord.',
  },
  {
    code: 'RF-06',
    priority: 'Should',
    cu: 'CU-06 / CU-07',
    description:
      'Consultar un ticket por ID o listar colas por nivel, exponiendo estado actual, nivel asignado, historial de escalamiento y tiempos SLA/OLA.',
  },
];

export const NON_FUNCTIONAL_REQUIREMENTS = [
  {
    code: 'RNF-01',
    iso: 'Rendimiento · Comportamiento temporal',
    metric: 'P95 ≤ 200 ms en CREATE_TICKET TCP + evaluación SLA O(1)',
    detail:
      'Cálculo anticipado O(1) de dueAt al crear el ticket, tramas NDJSON de una línea sobre socket persistente y SQLite WAL.',
  },
  {
    code: 'RNF-02',
    iso: 'Fiabilidad · Disponibilidad',
    metric: 'Disponibilidad ≥ 99.5% (08:00–18:00) · MTTR ≤ 15 min',
    detail:
      'SQLite en modo WAL (busy_timeout=5000), worker SlaSchedulerWorker aislado y manejo try-catch por observador.',
  },
  {
    code: 'RNF-03',
    iso: 'Mantenibilidad · Modularidad',
    metric: 'Cumplimiento OCP · 0 dependencias circulares en domain',
    detail:
      'Arquitectura limpia de 4 capas; agregar categorías o niveles de soporte no obliga a modificar TicketService.',
  },
  {
    code: 'RNF-04',
    iso: 'Mantenibilidad · Testeabilidad',
    metric: 'Ramas ≥ 90% en factory/chain · Líneas ≥ 85% en domain',
    detail:
      'Validado con JUnit Jupiter 5.11.4 y JaCoCo 0.8.16 en cada build mediante mvn clean verify.',
  },
  {
    code: 'RNF-05',
    iso: 'Seguridad · Integridad',
    metric: '100% comandos inválidos → TcpProtocolMessage(ok = false)',
    detail:
      'Validación estricta de tramas NDJSON y DTOs; rechaza payloads inválidos sin fugar trazas ni cerrar el socket.',
  },
];

export interface PatternSpec {
  id: 'factory' | 'chain' | 'observer';
  name: string;
  category: string;
  svgPath: string;
  svgTitle: string;
  problem: string;
  graspSolid: string[];
  classes: string[];
  beforeCode: string;
  afterCode: string;
  highlightNote: string;
}

export const GOF_PATTERNS: PatternSpec[] = [
  {
    id: 'factory',
    name: 'Factory Method',
    category: 'Creacional · TicketFactory',
    svgPath: 'assets/diagrams/08-patron-factory.svg',
    svgTitle: 'Patrón Factory Method (StarUML)',
    problem:
      'Evita un switch monolítico en TicketService para calcular horas SLA, protocolos técnicos e instanciar subclases según categoría.',
    graspSolid: ['GRASP: Polimorfismo', 'GRASP: Creador', 'SOLID: OCP', 'SOLID: SRP'],
    classes: [
      'TicketFactory',
      'HardwareTicketFactory',
      'SoftwareTicketFactory',
      'NetworkTicketFactory',
      'AccessTicketFactory',
      'Hardware/Software/Network/AccessTicket',
    ],
    beforeCode: `// ANTES (Anti-patrón: switch monolítico en TicketService)
double slaHours;
if (dto.category().equals("NETWORK")) {
    slaHours = Math.max(1.0, prio.getResolutionHours() * 0.75);
} else if (dto.category().equals("ACCESS")) {
    slaHours = Math.max(1.0, prio.getResolutionHours() * 0.50);
} else {
    slaHours = prio.getResolutionHours();
}
// Viola OCP y SRP: cada nueva categoría obliga a editar TicketService`,
    afterCode: `// DESPUÉS (Java 25 · Factory Method en domain/factory)
TicketFactory factory = TicketFactory.forCategory(category);
Ticket ticket = factory.createTicket(data, now, sequenceNumber);

// Dentro de TicketFactory.createTicket:
PriorityLevel priority = resolvePriority(data.impact(), data.urgency());
Ticket template = buildTicket(id, code, data, priority, now, now);
Duration sla = Duration.ofMinutes(Math.round(template.calculateDefaultSlaHours() * 60));
return buildTicket(id, code, data, priority, now, now.plus(sla));`,
    highlightNote:
      'Cada factoría concreta delega calculateDefaultSlaHours() y getSupportProtocol() a su subclase polimórfica.',
  },
  {
    id: 'chain',
    name: 'Chain of Responsibility',
    category: 'Comportamiento · SupportLevelHandler',
    svgPath: 'assets/diagrams/09-patron-chain.svg',
    svgTitle: 'Patrón Chain of Responsibility (StarUML)',
    problem:
      'Desacopla a TicketService de las reglas de escalamiento N1 → N2 → N3, el salto directo P1_CRITICAL → N3 y el control de olaDueAt (DEF-02).',
    graspSolid: ['GRASP: Indirección', 'GRASP: Bajo Acoplamiento', 'SOLID: SRP', 'SOLID: OCP / DIP'],
    classes: [
      'SupportLevelHandler',
      'L1SupportHandler',
      'L2SupportHandler',
      'L3SupportHandler',
      'EscalationResult',
      'EscalationRecord',
    ],
    beforeCode: `// ANTES (Anti-patrón: condicionales acoplados + bug DEF-02)
if (ticket.getCurrentLevel() == SupportLevel.LEVEL_1) {
    ticket.setCurrentLevel(SupportLevel.LEVEL_2);
} else if (ticket.getCurrentLevel() == SupportLevel.LEVEL_2) {
    ticket.setCurrentLevel(SupportLevel.LEVEL_3);
}
// Problema: reevaluaba el mismo dueAt vencido en el mismo ciclo,
// causando doble salto inmediato L1 -> L2 -> L3 (DEF-02).`,
    afterCode: `// DESPUÉS (Java 25 · L1SupportHandler.processEscalation)
SupportLevel targetLevel = (ticket.getPriority() == PriorityLevel.P1_CRITICAL)
        ? SupportLevel.LEVEL_3
        : SupportLevel.LEVEL_2;
Duration originalSla = Duration.between(ticket.getCreatedAt(), ticket.getDueAt());
Duration nextLevelOla = originalSla.compareTo(MIN_SIMULATION_OLA) < 0
        ? MIN_SIMULATION_OLA
        : originalSla;
ticket.escalate(targetLevel, reason, now, nextLevelOla); // Fija olaDueAt independiente`,
    highlightNote:
      'Resuelve DEF-02: Ticket.escalate(...) asigna un olaDueAt fresco para el nuevo nivel sin perder el dueAt contractual original.',
  },
  {
    id: 'observer',
    name: 'Observer',
    category: 'Comportamiento · SlaBreachNotifier',
    svgPath: 'assets/diagrams/10-patron-observer.svg',
    svgTitle: 'Patrón Observer (StarUML)',
    problem:
      'Desacopla la detección de alertas NEAR_BREACH / BREACHED del transporte TCP y evita que una excepción de red aborte el escalamiento o SQLite.',
    graspSolid: ['GRASP: Variaciones Protegidas', 'GRASP: Alta Cohesión', 'SOLID: ISP', 'SOLID: DIP'],
    classes: [
      'ISlaSubject',
      'ISlaObserver',
      'SlaBreachNotifier',
      'SlaBreachEvent',
      'SlaAlertType',
      'ConsoleLogObserver',
      'EmailAlertObserver',
      'TcpBroadcastObserver',
    ],
    beforeCode: `// ANTES (Anti-patrón: acoplamiento directo a I/O de red)
if (ticket.isSlaBreached(now)) {
    logger.info("SLA vencido " + ticket.getCode());
    smtpClient.sendAlert(ticket);
    tcpServer.broadcastEvent("SLA_ALERT", ticket); // Un fallo de socket rompe el flujo
    escalateToNextLevel(ticket);                   // Nunca llega a persistirse en SQLite
}`,
    afterCode: `// DESPUÉS (Java 25 · SlaBreachNotifier.notifyObservers)
// CopyOnWriteArrayList garantiza seguridad ante concurrencia
for (ISlaObserver observer : observers) {
    try {
        observer.onSlaBreached(event);
    } catch (Exception ex) {
        LOGGER.log(Level.WARNING,
            "Fallo aislado al notificar observador SLA: " + observer.getClass().getSimpleName(), ex);
    }
}`,
    highlightNote:
      'Aislamiento de fallos (RNF-02): aunque TcpBroadcastObserver falle por un socket cerrado, ConsoleLogObserver, el escalamiento y SQLite continúan.',
  },
];

export const COMPONENT_CATALOG = [
  { name: 'Cliente Desktop Swing MVC', layer: 'Presentación', provided: '—', required: 'ITicketTcpProtocol' },
  { name: 'Servidor TCP NDJSON (:5050)', layer: 'Red Servidor', provided: 'ITicketTcpProtocol', required: 'ITicketService' },
  { name: 'Servicio Aplicación (TicketService)', layer: 'Aplicación', provided: 'ITicketService', required: 'ITicketFactory, ISupportChain, ISlaPublisher, ITicketRepository' },
  { name: 'Subcomponente Factory Method', layer: 'Dominio GoF', provided: 'ITicketFactory', required: '—' },
  { name: 'Subcomponente Chain', layer: 'Dominio GoF', provided: 'ISupportChain', required: '—' },
  { name: 'Subcomponente Observer', layer: 'Dominio GoF', provided: 'ISlaPublisher', required: 'ISlaObserver' },
  { name: 'Entidades de Dominio (Ticket)', layer: 'Dominio', provided: '—', required: '—' },
  { name: 'Repositorio SQLite (WAL)', layer: 'Infraestructura', provided: 'ITicketRepository', required: '—' },
  { name: 'Adaptadores Notificación (3)', layer: 'Infraestructura', provided: 'ISlaObserver', required: 'Broadcast TCP (:5050)' },
  { name: 'Worker Monitoreo SLA (2s)', layer: 'Infraestructura', provided: '—', required: 'ITicketService' },
];

export const JACOCO_METRICS = [
  { pkg: 'domain/factory', lines: '64 / 64', linePct: 100.0, branches: '21 / 21', branchPct: 100.0, badge: '100% / 100%' },
  { pkg: 'domain/observer', lines: '23 / 23', linePct: 100.0, branches: '6 / 6', branchPct: 100.0, badge: '100% / 100%' },
  { pkg: 'domain/chain', lines: '57 / 57', linePct: 100.0, branches: '17 / 18', branchPct: 94.44, badge: '100% / 94.44%' },
  { pkg: 'domain/entities', lines: '146 / 152', linePct: 96.05, branches: '54 / 60', branchPct: 90.0, badge: '96.05% / 90.00%' },
  { pkg: 'domain/enums', lines: '34 / 36', linePct: 94.44, branches: '0 / 0', branchPct: null, badge: '94.44% / N/A' },
  { pkg: 'application/services', lines: '129 / 132', linePct: 97.73, branches: '36 / 38', branchPct: 94.74, badge: '97.73% / 94.74%' },
  { pkg: 'application/dto', lines: '26 / 26', linePct: 100.0, branches: '0 / 0', branchPct: null, badge: '100% / N/A' },
];

export const DEFECTS_LOG = [
  {
    id: 'DEF-01',
    title: 'InaccessibleObjectException al serializar java.time.Instant con Gson en Java 25',
    cause: 'Restricción de encapsulamiento JPMS de módulos Java 25 sobre reflexión interna de java.time.Instant.',
    solution: 'Implementación de TypeAdapter<Instant> explícito en formato ISO-8601 dentro de JsonCodec.',
    status: 'Cerrado',
  },
  {
    id: 'DEF-02',
    title: 'Doble salto instantáneo en cascada (L1 → L2 → L3) en el mismo ciclo',
    cause: 'Reutilización del dueAt global ya expirado al reevaluar en el mismo ciclo el ticket recién escalado a LEVEL_2.',
    solution: 'Incorporación de marca operativa independiente olaDueAt por nivel en Ticket.escalate(...) y SupportLevelHandler.',
    status: 'Cerrado',
  },
  {
    id: 'DEF-03',
    title: 'Rechazo de firma inválida al ejecutar el Uber-JAR empaquetado',
    cause: 'Inclusión accidental de descriptores de firma META-INF/*.SF, *.DSA y *.RSA de dependencias dentro de servicedesk-1.0.0.jar.',
    solution: 'Exclusión explícita de META-INF/*.SF, *.DSA y *.RSA en maven-shade-plugin dentro de pom.xml.',
    status: 'Cerrado',
  },
];

export const CONCLUSIONS = [
  {
    obj: 'Objetivo 1 · Analizar',
    text: 'Se formalizó el proceso OGTI en OMG BPMN 2.0.2 y se especificaron 6 RF y 5 RNF bajo ISO/IEC 25010:2011 con matriz ITIL v4 determinista.',
  },
  {
    obj: 'Objetivo 2 · Diseñar',
    text: 'La arquitectura 4+1 (ISO/IEC/IEEE 42010) y los diagramas UML 2.5.1 erradicaron el acoplamiento rígido aplicando Factory Method, Chain of Responsibility y Observer.',
  },
  {
    obj: 'Objetivo 3 · Implementar',
    text: 'Se construyó y empaquetó (servicedesk-1.0.0.jar) el vertical slice en Java 25 LTS con Sockets TCP (:5050 NDJSON), Swing MVC (FlatLaf 3.8) y SQLite WAL con trazabilidad 1:1.',
  },
  {
    obj: 'Objetivo 4 · Probar',
    text: 'Las 79 pruebas JUnit 5 (40 Caja Negra, 38 Caja Blanca, 1 E2E TCP/SQLite) pasaron al 100%, alcanzando 97.59% líneas y 93.33% ramas en domain.',
  },
];

export const PHASE2_ROADMAP = [
  {
    tag: 'Seguridad LAN',
    title: 'Autenticación AD/LDAP + TLS',
    detail: 'Integrar directorio activo institucional en ServiceDeskTcpServer y cifrar el socket con SSLSocket manteniendo el protocolo NDJSON.',
  },
  {
    tag: 'Reglas ITIL',
    title: 'Calendarios Hábiles OGTI',
    detail: 'Parametrizar horario laboral (lunes a viernes, 08:00–18:00) y feriados en el cálculo de dueAt y olaDueAt dentro de TicketFactory.',
  },
  {
    tag: 'Calidad UI & Carga',
    title: 'Pruebas Swing & Latencia P95',
    detail: 'Añadir pruebas automatizadas de interfaz gráfica para los 3 workspaces y telemetría continua de P95 bajo carga concurrente.',
  },
];
