/* ==========================================================================
   DATOS MAESTROS HÍBRIDOS: 18 DIAPOSITIVAS, 5 EXPOSITORES, SVGs + CAPTURAS REALES
   ========================================================================== */

window.PRESENTATION_DATA = {
  presenters: [
    {
      id: 0,
      name: "Rodrigo Granda",
      role: "Contexto, ITIL y Requisitos",
      timeRange: "00:00 – 06:00",
      slides: [1, 2, 3],
      focus: "Problemática OGTI, Matriz ITIL v4 exacta y Casos de Uso"
    },
    {
      id: 1,
      name: "Milagros Treviño",
      role: "Dominio y Arquitectura",
      timeRange: "06:00 – 12:00",
      slides: [4, 5, 6],
      focus: "Modelo Conceptual de Dominio, Kruchten 4+1, Componentes y CU-02"
    },
    {
      id: 2,
      name: "Juan Pablo Quispe",
      role: "Patrones GoF e Infografía",
      timeRange: "12:00 – 18:00",
      slides: [7, 8, 9, 10],
      focus: "Factory Method, Chain of Responsibility, Observer e Infografía"
    },
    {
      id: 3,
      name: "Sebastian Quezada",
      role: "TCP, Swing y Demo Real",
      timeRange: "18:00 – 24:00",
      slides: [11, 12, 13, 14],
      focus: "Sockets TCP NDJSON, Capturas Reales Swing FlatLaf y Demo"
    },
    {
      id: 4,
      name: "Luis Saldaña",
      role: "QA, Defectos y Cierre",
      timeRange: "24:00 – 30:00",
      slides: [15, 16, 17, 18],
      focus: "79 Pruebas JUnit 5, Evidencia JaCoCo, DEF-01..03 y Roadmap Real"
    }
  ],

  diagrams: {
    "vista-logica": {
      src: "assets/diagrams/01-vista-logica.svg",
      title: "Vista Lógica (Kruchten 4+1) — Java 25 + TCP + Swing MVC",
      caption: "Organización de clases por capas limpias: presentación, aplicación, dominio GoF e infraestructura."
    },
    "vista-procesos": {
      src: "assets/diagrams/02-vista-procesos.svg",
      title: "Vista de Procesos (Kruchten 4+1) — Concurrencia TCP y SLA Worker",
      caption: "Virtual Threads por cliente TCP, hilo demonio SlaSchedulerWorker (cada 2 s) y Event Dispatch Thread."
    },
    "vista-desarrollo": {
      src: "assets/diagrams/03-vista-desarrollo.svg",
      title: "Vista de Desarrollo (Kruchten 4+1) — Paquetes Maven Java 25",
      caption: "Módulos Maven sin dependencias circulares entre presentation, application, domain e infrastructure."
    },
    "vista-despliegue": {
      src: "assets/diagrams/04-vista-despliegue.svg",
      title: "Vista Física / Despliegue (Kruchten 4+1) — Red LAN TCP :5050 y SQLite WAL",
      caption: "Estaciones cliente Swing conectadas al servidor Java 25 + SQLite WAL en red local."
    },
    "componentes": {
      src: "assets/diagrams/05-componentes.svg",
      title: "Diagrama de Componentes (UML 2.5.1) — Interfaces Provistas y Requeridas",
      caption: "Contratos ITicketTcpProtocol, ITicketService, ITicketRepository, ISlaPublisher e ISlaObserver."
    },
    "clases-diseno": {
      src: "assets/diagrams/06-clases-diseno.svg",
      title: "Diagrama de Clases de Diseño (UML 2.5.1) — Trazabilidad 1:1 (58 clases)",
      caption: "Correspondencia exacta entre el diseño UML y las 58 clases Java 25 implementadas."
    },
    "secuencia-cu02": {
      src: "assets/diagrams/07-secuencia-cu02.svg",
      title: "Diagrama de Secuencia CU-02 — Registro y Escalamiento Automático SLA",
      caption: "Flujo E2E con fragmentos alt, opt, loop y par desde CREATE_TICKET hasta SQLite y push TCP."
    },
    "patron-factory": {
      src: "assets/diagrams/08-patron-factory.svg",
      title: "Patrón Factory Method (GoF) — TicketFactory y Jerarquía de Tickets",
      caption: "Creación polimórfica de HardwareTicket, SoftwareTicket, NetworkTicket y AccessTicket."
    },
    "patron-chain": {
      src: "assets/diagrams/09-patron-chain.svg",
      title: "Patrón Chain of Responsibility (GoF) — Escalamiento N1 → N2 → N3",
      caption: "Cadena con salto rápido P1 directo a N3 y control independiente de olaDueAt."
    },
    "patron-observer": {
      src: "assets/diagrams/10-patron-observer.svg",
      title: "Patrón Observer (GoF) — Alertas de Vencimiento SLA",
      caption: "Difusión aislada a ConsoleLogObserver, EmailAlertObserver y TcpBroadcastObserver."
    },
    "casos-uso": {
      src: "assets/diagrams/11-casos-de-uso.svg",
      title: "Modelo de Casos de Uso (UML 2.5.1) — Alcance del Vertical Slice",
      caption: "Actores OGTI y relaciones <<include>> / <<extend>> alrededor de CU-02."
    },
    "modelo-dominio": {
      src: "assets/diagrams/12-modelo-dominio.svg",
      title: "Modelo Conceptual de Dominio — Sistema de Mesa de Ayuda de TI (Service Desk)",
      caption: "Entidades conceptuales del negocio: Ticket, Categoría, Prioridad ITIL, SLA/OLA y EscalationRecord."
    },
    "estados-ticket": {
      src: "assets/diagrams/13-estados-ticket.svg",
      title: "Diagrama de Estados — Ciclo de Vida del Ticket de TI",
      caption: "Máquina de estados: OPEN → IN_PROGRESS → ESCALATED → RESOLVED → CLOSED / REOPENED."
    },
    "infografia-arquitectura": {
      src: "assets/slides/nb-infographic.png",
      title: "Infografía Completa: Flujo de Arquitectura y Métricas Verificadas",
      caption: "Síntesis visual de Factory Method, SlaSchedulerWorker, Observer, Chain of Responsibility y JaCoCo."
    },
    "swing-requester": {
      src: "assets/slides/real-swing-requester.png",
      title: "Captura Real Java 25 Swing + FlatLaf 3.8: Portal del Trabajador (Solicitante)",
      caption: "Vista real ejecutada desde servicedesk-1.0.0.jar conectado por Socket TCP."
    },
    "swing-support": {
      src: "assets/slides/real-swing-support.png",
      title: "Captura Real Java 25 Swing + FlatLaf 3.8: Consola de Misiones (Soporte N1)",
      caption: "Bandeja de tareas filtrada por nivel, barra SLA en tiempo real y acciones operativas."
    },
    "swing-supervisor": {
      src: "assets/slides/real-swing-supervisor.png",
      title: "Captura Real Java 25 Swing + FlatLaf 3.8: Centro de Control Global OGTI",
      caption: "KPIs globales, tabla consolidada por nivel y consola Observer TCP push en vivo."
    }
  },

  slidesMeta: [
    {
      num: 1,
      title: "Portada — Service Desk OGTI",
      presenter: 0,
      notes: "Presenta al Grupo 5 y al docente Mg. Teodoro Andrade. Resume en una frase el propósito: automatizar la atención y vigilancia de SLAs para +1,200 usuarios en red LAN sin arquitectura web."
    },
    {
      num: 2,
      title: "Problemática OGTI y Matriz ITIL v4 Exacta",
      presenter: 0,
      notes: "Explica las brechas operativas y muestra directamente en la matriz interactiva cómo Impacto × Urgencia determina P1 a P4 (destacando HIGH×LOW = P3_MEDIUM y MEDIUM×LOW = P4_LOW tal como implementa TicketFactory.resolvePriority)."
    },
    {
      num: 3,
      title: "Atributos ISO 25010 y Foco Crítico CU-02",
      presenter: 0,
      notes: "Destaca Rendimiento TCP, Disponibilidad y Mantenibilidad alrededor del caso crítico CU-02. Abre el Diagrama de Casos de Uso oficial si el jurado pide ver los actores y relaciones."
    },
    {
      num: 4,
      title: "Modelo Conceptual de Dominio (Core Aislado)",
      presenter: 1,
      notes: "Explica el lenguaje del negocio aislado de frameworks y abre el SVG oficial de Modelo Conceptual de Dominio para mostrar Ticket, SLA/OLA, Niveles y EscalationRecord."
    },
    {
      num: 5,
      title: "Arquitectura Multidimensional (Kruchten 4+1)",
      presenter: 1,
      notes: "Recorre las 4 vistas (Lógica, Procesos con Virtual Threads y Worker cada 2s, Desarrollo Maven, Física LAN). Abre Vista Lógica o Procesos según el enfoque que pida el docente."
    },
    {
      num: 6,
      title: "Dinámica del CU-02: Componentes y Secuencia E2E",
      presenter: 1,
      notes: "Explica los 4 pasos sin bloqueo del flujo CU-02 y ten a mano Secuencia CU-02 (alt/opt/loop/par), Componentes UML y Estados FSM."
    },
    {
      num: 7,
      title: "Patrón Factory Method (TicketFactory)",
      presenter: 2,
      notes: "Explica cómo TicketFactory elimina el switch rígido y cumple OCP/Polimorfismo. Usa el simulador para probar una categoría y mostrar el refactoring Antes/Después."
    },
    {
      num: 8,
      title: "Patrón Chain of Responsibility (N1 → N2 → N3)",
      presenter: 2,
      notes: "Ejecuta el simulador en vivo para mostrar el flujo estándar (con olaDueAt propio) y el salto rápido P1_CRITICAL directo a Nivel 3."
    },
    {
      num: 9,
      title: "Patrón Observer (Aislamiento de Fallos)",
      presenter: 2,
      notes: "Activa el fallo simulado en TcpBroadcastObserver y dispara la alerta para demostrar que try-catch en SlaBreachNotifier protege SQLite y los demás canales."
    },
    {
      num: 10,
      title: "Infografía Integradora de Arquitectura y Métricas",
      presenter: 2,
      notes: "Síntesis visual completa desde Swing FlatLaf + Factory Method hasta SlaSchedulerWorker (alertas TCP cada 2s), Chain N1->N2->N3 y métricas JaCoCo."
    },
    {
      num: 11,
      title: "Alta Concurrencia TCP (:5050) y NDJSON",
      presenter: 3,
      notes: "Justifica TCP puro + Virtual Threads Java 25 frente a web/HTTP y anima una trama CREATE_TICKET y un push SLA_ALERT."
    },
    {
      num: 12,
      title: "Producto Real Java Swing + FlatLaf 3.8 (3 Roles)",
      presenter: 3,
      notes: "Muestra las 3 capturas reales de la aplicación compilada en servicedesk-1.0.0.jar: Portal del Solicitante, Consola de Misiones N1 y Centro Global Supervisor."
    },
    {
      num: 13,
      title: "Escenario de Despliegue en Vivo LAN",
      presenter: 3,
      notes: "Explica cómo corren PC Cliente y PC Servidor en LAN usando run-server.bat / run-client.bat o run-demo.bat antes de pasar al prototipo."
    },
    {
      num: 14,
      title: "Demostración del Producto (JAR Real + Respaldo)",
      presenter: 3,
      notes: "Ejecuta preferentemente la ventana Java Swing real (run-demo.bat) para demostrar TCP + SQLite en vivo; utiliza este demo embebido como respaldo inmediato si el entorno del aula lo requiere."
    },
    {
      num: 15,
      title: "Validación QA: 79/79 Tests, JaCoCo y BVA",
      presenter: 4,
      notes: "Presenta las 79 pruebas aprobadas y abre el Laboratorio BVA para demostrar las fronteras T-1s (false), T (false) y T+1s (true)."
    },
    {
      num: 16,
      title: "Evidencia Real: Maven Verify, JaCoCo y Defectos DEF-01..03",
      presenter: 4,
      notes: "Muestra la salida real de mvn clean verify (79/79), la cobertura por paquete en domain y cómo se cerraron DEF-01 (Instant JPMS), DEF-02 (olaDueAt) y DEF-03 (Uber-JAR)."
    },
    {
      num: 17,
      title: "Conclusiones del Vertical Slice",
      presenter: 4,
      notes: "Resume los 4 objetivos alcanzados (Análisis, Diseño, Construcción y Verificación automatizada) vinculados al problema original de la OGTI."
    },
    {
      num: 18,
      title: "Roadmap Fase 2 — Recomendaciones del Informe Final",
      presenter: 4,
      notes: "Cierra con los 3 pasos reales documentados en la Sección 7 del Informe Final: LDAP/AD + TLS sobre SSLSocket, calendarios hábiles 08:00-18:00 y pruebas UI Swing + analítica SLA."
    }
  ]
};
