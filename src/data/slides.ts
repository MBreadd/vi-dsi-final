export interface ModuleInfo {
  id: number;
  shortLabel: string;
  title: string;
}

export interface SlideDefinition {
  id: string;
  index: number;
  code: string;
  moduleId: number;
  moduleName: string;
  title: string;
  subtitle: string;
  speakerNotes: string[];
}

export const MODULES: ModuleInfo[] = [
  { id: 1, shortLabel: 'M1 Contexto', title: 'Portada y Contexto OGTI' },
  { id: 2, shortLabel: 'M2 Análisis', title: 'Requisitos ISO 25010 y CU-02' },
  { id: 3, shortLabel: 'M3 Arq. 4+1', title: 'Arquitectura Kruchten 4+1' },
  { id: 4, shortLabel: 'M4 Patrones', title: 'Patrones GoF y Componentes' },
  { id: 5, shortLabel: 'M5 Demo TCP', title: 'Simulador Swing + TCP NDJSON' },
  { id: 6, shortLabel: 'M6 QA & Cierre', title: 'Pruebas, JaCoCo y Conclusiones' },
];

export const SLIDES: SlideDefinition[] = [
  {
    id: '1.1',
    index: 1,
    code: '1.1',
    moduleId: 1,
    moduleName: 'Módulo 1 · Portada y Contexto',
    title: 'Portada Institucional',
    subtitle: 'Sistema de Mesa de Ayuda de TI (Service Desk — Caso B, OGTI)',
    speakerNotes: [
      'Saludar al jurado y presentar el proyecto integrador del Grupo 5 (UNMSM FISI, Diseño de Sistemas de Información 2026-2).',
      'Enfatizar el enfoque de Vertical Slice bajo Agile Unified Process (AUP): análisis, diseño 4+1, patrones GoF y prototipo real compilado en Java 25.0.1 LTS.',
      'Resaltar la arquitectura exacta: Cliente-Servidor por Sockets TCP (:5050, NDJSON) + Desktop MVC en Java Swing (FlatLaf 3.8) + SQLite en modo WAL.',
    ],
  },
  {
    id: '1.2',
    index: 2,
    code: '1.2',
    moduleId: 1,
    moduleName: 'Módulo 1 · Portada y Contexto',
    title: 'Contexto OGTI, As-Is vs. To-Be y Decisión TCP',
    subtitle: 'Problemática operativa (+1,200 usuarios) y descarte formal de arquitectura web',
    speakerNotes: [
      'Explicar el contexto real de la OGTI: más de 1,200 servidores públicos atendidos en 3 niveles (N1 SPOC, N2 Campo/Infraestructura, N3 Especialistas/DBA).',
      'Contrastar el proceso artesanal actual (Excel, correo, escalamiento discrecional) frente al Service Desk ITIL v4 automatizado.',
      'Anticipar pregunta del docente sobre el stack: según GUIA_CORRECCIONES_AVANCE.md, se descartaron Node.js, Express, React y HTTP/REST por restricción académica, migrando 100% a Sockets TCP (:5050) y Java Swing MVC.',
    ],
  },
  {
    id: '1.3',
    index: 3,
    code: '1.3',
    moduleId: 1,
    moduleName: 'Módulo 1 · Portada y Contexto',
    title: 'Proceso de Negocio OMG BPMN 2.0.2',
    subtitle: 'Flujo de gestión y escalamiento con 5 carriles y monitoreo paralelo',
    speakerNotes: [
      'Recorrer los 5 carriles del diagrama BPMN 2.0.2: Usuario Solicitante, Mesa de Ayuda N1, Motor de Monitoreo SLA, Soporte N2 y Soporte N3.',
      'Señalar dónde intervienen los 3 patrones GoF: Factory Method en el registro N1, Observer en el motor paralelo de monitoreo (con Push TCP SLA_ALERT) y Chain of Responsibility en el escalamiento N1 -> N2 -> N3.',
      'Mostrar cómo el visor SVG permite hacer zoom en cada compuerta XOR y Fork/Join paralelo.',
    ],
  },
  {
    id: '1.4',
    index: 4,
    code: '1.4',
    moduleId: 1,
    moduleName: 'Módulo 1 · Portada y Contexto',
    title: 'Calculadora Interactiva ITIL v4 y SLAs',
    subtitle: 'Matriz Impacto × Urgencia y cálculo contractual por categoría',
    speakerNotes: [
      'Demostrar en vivo la matriz Impacto × Urgencia codificada en TicketFactory.resolvePriority.',
      'Recalcar la regla exacta verificada en Java: HIGH × LOW = P3_MEDIUM y MEDIUM × LOW = P4_LOW.',
      'Cambiar la categoría entre HARDWARE/SOFTWARE (2h–24h), NETWORK (1.5h–16h) y ACCESS (1h–12h) para mostrar cómo las subclases calculan dinámicamente el SLA y los umbrales de alerta (75%, 80%, 85%).',
    ],
  },
  {
    id: '2.1',
    index: 5,
    code: '2.1',
    moduleId: 2,
    moduleName: 'Módulo 2 · Análisis y Requisitos',
    title: 'Requisitos Funcionales y Calidad ISO/IEC 25010',
    subtitle: 'Matriz MoSCoW (RF-01 a RF-06) y atributos cuantitativos (RNF-01 a RNF-05)',
    speakerNotes: [
      'Presentar los 6 requisitos funcionales prioritarios (MoSCoW) alineados al vertical slice del registro y escalamiento.',
      'Destacar las métricas verificables de ISO/IEC 25010: RNF-01 (P95 <= 200ms sobre TCP CREATE_TICKET y cálculo O(1) de dueAt), RNF-02 (Uptime >= 99.5% con SQLite WAL), RNF-03 (OCP), RNF-04 (JaCoCo >= 90% ramas en factory/chain) y RNF-05 (100% comandos inválidos devuelven ok=false sin cerrar el socket).',
    ],
  },
  {
    id: '2.2',
    index: 6,
    code: '2.2',
    moduleId: 2,
    moduleName: 'Módulo 2 · Análisis y Requisitos',
    title: 'Casos de Uso UML 2.5.1 y Ficha CU-02',
    subtitle: 'Especificación integral del caso de uso crítico (Vertical Slice)',
    speakerNotes: [
      'Explicar las relaciones <<include>> y <<extend>> del diagrama de Casos de Uso (CU-01 incluye CU-03; CU-02 incluye CU-05; CU-04 incluye CU-02; CU-06 extiende CU-02).',
      'Repasar la ficha del CU-02: entrada por CREATE_TICKET vía Socket TCP 5050, monitoreo asíncrono cada 2s en SlaSchedulerWorker, notificación Observer y escalamiento persistido en SQLite WAL.',
    ],
  },
  {
    id: '2.3',
    index: 7,
    code: '2.3',
    moduleId: 2,
    moduleName: 'Módulo 2 · Análisis y Requisitos',
    title: 'Modelo de Dominio y Máquina de Estados',
    subtitle: 'Conceptos del negocio y simulador interactivo de transiciones del Ticket',
    speakerNotes: [
      'Alternar entre el Modelo Conceptual de Dominio (sin métodos de implementación, conforme a Larman) y el Diagrama de Estados UML 2.5.1.',
      'Usar el simulador derecho para probar las transiciones reales de Ticket.java: OPEN -> IN_PROGRESS -> ESCALATED -> RESOLVED -> CLOSED, además de reopen() y la guarda temporal [now > dueAt].',
      'Mostrar que intentar cerrar un ticket no resuelto dispara la guarda de estado tal como ocurre en Ticket.close().',
    ],
  },
  {
    id: '3.1',
    index: 8,
    code: '3.1',
    moduleId: 3,
    moduleName: 'Módulo 3 · Arquitectura 4+1',
    title: 'Vista Lógica (4 Capas + DIP) y Clases de Diseño',
    subtitle: 'Inversión de Dependencias y trazabilidad 1:1 con 58 clases Java',
    speakerNotes: [
      'Explicar la regla de oro de dependencias: presentation -> application -> domain <- infrastructure.',
      'Remarcar que el paquete domain es Java puro: no importa Swing, Gson, java.net ni sqlite-jdbc.',
      'Alternar al Diagrama de Clases de Diseño (06-clases-diseno.svg) para demostrar la trazabilidad 1:1 de atributos, tipos Java 25 (Instant, Duration) y relaciones (composición Ticket *-- EscalationRecord, agregación SlaBreachNotifier o-- ISlaObserver).',
    ],
  },
  {
    id: '3.2',
    index: 9,
    code: '3.2',
    moduleId: 3,
    moduleName: 'Módulo 3 · Arquitectura 4+1',
    title: 'Vista de Procesos (Concurrencia de 3 Hilos)',
    subtitle: 'Virtual Threads en Servidor TCP, EDT/SwingWorker y SlaSchedulerWorker',
    speakerNotes: [
      'Detallar los tres flujos concurrentes en Java 25 LTS sin bloqueos mutuos:',
      '1. ServiceDeskTcpServer con ServerSocket(5050) y Executors.newVirtualThreadPerTaskExecutor() por cliente LAN.',
      '2. Cliente Swing MVC ejecutando comandos en SwingWorker fuera del EDT y despachando eventos push con SwingUtilities.invokeLater.',
      '3. SlaSchedulerWorker (ScheduledExecutorService cada 2s) evaluando tickets activos sin bloquear peticiones entrantes.',
    ],
  },
  {
    id: '3.3',
    index: 10,
    code: '3.3',
    moduleId: 3,
    moduleName: 'Módulo 3 · Arquitectura 4+1',
    title: 'Vista de Desarrollo y Vista Física / LAN',
    subtitle: 'Paquetes Maven y topología Cliente-Servidor con SQLite WAL',
    speakerNotes: [
      'Mostrar en Vista de Desarrollo la estructura estándar Maven bajo pe.edu.unmsm.fisi.servicedesk y la separación de pruebas blackbox, whitebox e integration.',
      'Cambiar a Vista Física / Despliegue LAN: un único artefacto target/servicedesk-1.0.0.jar ejecutado como --server en el nodo central (:5050 + servicedesk.db WAL) y como --client en las estaciones Solicitante, N1, N2, N3 y Supervisor.',
    ],
  },
  {
    id: '3.4',
    index: 11,
    code: '3.4',
    moduleId: 3,
    moduleName: 'Módulo 3 · Arquitectura 4+1',
    title: 'Escenario (+1) y Diagrama de Secuencia CU-02',
    subtitle: 'Fragmentos combinados UML 2.5.1 (loop, alt, par, opt) sobre TCP y SQLite',
    speakerNotes: [
      'Explicar cómo el Escenario (+1) integra las 4 vistas anteriores en tiempo de ejecución.',
      'Seleccionar uno a uno los 4 fragmentos combinados UML 2.5.1 exigidos por la rúbrica PE2: loop (cada 2s), alt (now.isAfter(dueAt) y nivel L1/L2/L3), par (3 observadores en paralelo incluyendo push SLA_ALERT) y opt (aislamiento de fallo I/O en socket sin abortar SQLite).',
    ],
  },
  {
    id: '4.1',
    index: 12,
    code: '4.1',
    moduleId: 4,
    moduleName: 'Módulo 4 · Patrones GoF',
    title: 'Catálogo GoF: Antes vs. Después + SOLID/GRASP',
    subtitle: 'Factory Method, Chain of Responsibility y Observer en Java 25',
    speakerNotes: [
      'Recorrer las 3 pestañas de patrones mostrando el código real antes (Code Smell en TicketService) vs. después (refactorizado en Java 25).',
      'Factory Method: elimina switch monolítico (OCP, SRP, GRASP Polimorfismo y Creador).',
      'Chain of Responsibility: desacopla niveles L1->L2->L3 con salto P1->L3 y uso de olaDueAt para corregir DEF-02 (GRASP Indirección, SOLID DIP).',
      'Observer: protege la transacción frente a fallos de red en TcpBroadcastObserver (GRASP Variaciones Protegidas, SOLID ISP/DIP). Abrir los SVGs StarUML oficiales desde el botón UML.',
    ],
  },
  {
    id: '4.2',
    index: 13,
    code: '4.2',
    moduleId: 4,
    moduleName: 'Módulo 4 · Patrones GoF',
    title: 'Diagrama de Componentes (Puertos y Adaptadores)',
    subtitle: 'Interfaces provistas (Lollipops) y requeridas (Sockets) UML 2.5.1',
    speakerNotes: [
      'Explicar la arquitectura modular de 10 componentes: Cliente Swing, Servidor TCP (:5050), TicketService, los 3 subcomponentes GoF, Entidades, SqliteTicketRepository, Adaptadores de Notificación y SlaSchedulerWorker.',
      'Destacar la sustituibilidad transparente entre SqliteTicketRepository (producción WAL) e InMemoryTicketRepository (pruebas unitarias rápidas) gracias a ITicketRepository.',
    ],
  },
  {
    id: '5.1',
    index: 14,
    code: '5.1',
    moduleId: 5,
    moduleName: 'Módulo 5 · Simulador Swing + TCP',
    title: 'Emulador Swing FlatLaf 3.8 + Consola TCP NDJSON',
    subtitle: 'Demostración interactiva multi-rol conectada al protocolo puerto 5050',
    speakerNotes: [
      'Demostrar el flujo E2E sin salir de la presentación y mostrar el botón de capturas reales compiladas de servicedesk-1.0.0.jar.',
      'Paso 1: Pulsar "Crear Ticket Demo (SLA 20s)" desde Solicitante -> observar trama CREATE_TICKET y respuesta TicketDTO.',
      'Paso 2: Pulsar "Avanzar Reloj Virtual (+5s)" y "Disparar Alerta NEAR_BREACH (75%)" -> observar push SLA_ALERT en Consola Supervisor.',
      'Paso 3: Pulsar "Simular Vencimiento SLA y Escalamiento Automático (L1 -> L2)" -> cambiar a Soporte N2 para ver el ticket escalado, barra roja y botón Tomar/Resolver.',
    ],
  },
  {
    id: '6.1',
    index: 15,
    code: '6.1',
    moduleId: 6,
    moduleName: 'Módulo 6 · QA y Conclusiones',
    title: 'Suite JUnit 5 (79/79) y Cobertura JaCoCo 0.8.16',
    subtitle: 'Caja Negra (40), Caja Blanca (38), E2E TCP/SQLite (1) y BVA en vivo',
    speakerNotes: [
      'Reportar los resultados reales de mvn clean verify: 79 de 79 pruebas aprobadas (0 fallos, 0 errores, 0 omitidas).',
      'Usar el deslizador BVA para demostrar la condición estricta now.isAfter(dueAt): en T-1s y T exacto retorna false; en T+1s retorna true.',
      'Mostrar las barras de cobertura JaCoCo 0.8.16: domain/factory 100%/100%, domain/observer 100%/100%, domain/chain 100%/94.44%, y total domain 97.59% líneas (324/332) y 93.33% ramas (98/105), superando RNF-04.',
    ],
  },
  {
    id: '6.2',
    index: 16,
    code: '6.2',
    moduleId: 6,
    moduleName: 'Módulo 6 · QA y Conclusiones',
    title: 'Defectos Resueltos (DEF-01..03) y Conclusiones',
    subtitle: 'Cierre de hallazgos críticos, logros AUP y hoja de ruta Fase 2',
    speakerNotes: [
      'Explicar los 3 defectos reales resueltos durante la construcción:',
      'DEF-01: InaccessibleObjectException de Gson con java.time.Instant en Java 25 -> TypeAdapter<Instant> ISO-8601 en JsonCodec.',
      'DEF-02: Doble salto instantáneo L1->L2->L3 en el mismo ciclo -> incorporación de olaDueAt independiente por nivel en SupportLevelHandler y Ticket.escalate.',
      'DEF-03: Rechazo de firma inválida en Uber-JAR -> exclusión de META-INF/*.SF, *.DSA, *.RSA en maven-shade-plugin.',
      'Cerrar con las 4 conclusiones vinculadas a los objetivos AUP y el roadmap Fase 2 (LDAP/AD + SSLSocket TLS, calendarios hábiles OGTI y pruebas UI Swing).',
    ],
  },
];
