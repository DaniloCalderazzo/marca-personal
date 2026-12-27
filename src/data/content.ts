export type TicketCategory =
  | 'Todos'
  | 'Eventos Masivos'
  | 'Pagos & Hardware'
  | 'Arquitectura / Cloud'
  | 'Producto'
  | 'Datos & BI';

export interface ArchNode {
  label: string;
  detail: string;
}

export interface ProjectTicket {
  id: string;
  serial: string;
  edition: string;
  year: string;
  venue: string;
  eventTitle: string;
  projectSubtitle: string;
  category: Exclude<TicketCategory, 'Todos'>;
  tags: string[];
  accentHex: string;
  accentName: string;
  badgeText: string;
  seatCode: string;
  metricHighlight: string;
  metricLabel: string;
  backSummary: string;
  context: string;
  challenge: string;
  solution: string[];
  architecture: ArchNode[];
  impact: string;
  barcodeSeed: number;
  imagePath: string;
  retroStyle: 'cine' | 'festival' | 'estadio' | 'pass';
  featuredInHero?: boolean;
}

export interface BlogPost {
  id: string;
  issue: string;
  date: string;
  readTime: string;
  category: string;
  accentHex: string;
  title: string;
  excerpt: string;
  content: string[];
  takeaway: string;
}

export const PROFILE = {
  name: 'Danilo Calderazzo',
  shortLogo: 'DC // PASSES',
  roleHeadline: 'Puente Técnico-Negocio',
  disciplines: ['Tecnología', 'IA Aplicada', 'Producto', 'Marketing', 'Business Intelligence'],
  location: 'Uruguay',
  tagline:
    'Traduzco problemas comerciales complejos en sistemas, modelos de datos y automatizaciones que los equipos realmente usan.',
  email: 'dancalde15@gmail.com',
  githubUrl: 'https://github.com/DaniloCalderazzo',
  linkedinUrl: 'https://www.linkedin.com/in/danilocalderazzo',
  instagramUrl: 'https://www.instagram.com/doble._.zeta/',
};

export const TICKET_CATEGORIES: TicketCategory[] = [
  'Todos',
  'Eventos Masivos',
  'Pagos & Hardware',
  'Arquitectura / Cloud',
  'Producto',
  'Datos & BI',
];

export const PROJECT_TICKETS: ProjectTicket[] = [
  {
    id: 'criollas-2024',
    serial: 'RT-001',
    edition: 'ALL ACCESS',
    year: '2024',
    venue: 'PRADO · MONTEVIDEO',
    eventTitle: 'Criollas 2024',
    projectSubtitle: 'App de Boletería Móvil Android con Impresora Integrada',
    category: 'Pagos & Hardware',
    tags: ['Android', 'Producto', 'POS', 'Impresión Térmica'],
    accentHex: '#FF4D1C',
    accentName: 'orange',
    badgeText: '+300K TICKETS',
    seatCode: 'SEC-A · POS-01',
    metricHighlight: '+300.000',
    metricLabel: 'tickets vendidos',
    backSummary:
      'Diseñé y construimos una app Android con impresora térmica para venta en campo; luego evolucionó para correr directamente sobre el sistema POS.',
    context:
      'En eventos masivos al aire libre, las boleterías físicas tradicionales generan cuellos de botella, requieren infraestructura rígida y encarecen la operación.',
    challenge:
      'Necesitábamos un punto de venta portátil, rápido y resiliente capaz de emitir e imprimir entradas en segundos directamente en la mano del operador.',
    solution: [
      'Diseñamos la experiencia operativa pensada para fila real: pocos toques, flujo a prueba de errores y velocidad de emisión.',
      'Construimos la aplicación Android integrada con impresora térmica embebida para operar de forma móvil.',
      'La arquitectura se pensó modular desde el inicio, permitiendo luego adaptarla al sistema POS sin reescribir la lógica de negocio.',
    ],
    architecture: [
      { label: 'Operador Móvil', detail: 'App Android + UX rápida' },
      { label: 'Core RedTickets', detail: 'Stock, precios y validación' },
      { label: 'Hardware Térmico', detail: 'Impresión instantánea / POS' },
      { label: 'BI en Vivo', detail: 'Control de ventas por punto' },
    ],
    impact:
      'A la fecha se han vendido más de 300.000 tickets con esta aplicación, transformándose en un activo operativo central para múltiples eventos y temporadas.',
    barcodeSeed: 101,
    imagePath: './images/criollas-2024.svg',
    retroStyle: 'festival',
    featuredInHero: true,
  },
  {
    id: 'semana-cerveza-59',
    serial: 'RT-002',
    edition: 'VIP TECH',
    year: '2025',
    venue: 'PAYSANDÚ · UY',
    eventTitle: 'Semana de la Cerveza 59',
    projectSubtitle: 'Integración POS con Fiserv en Boleterías Móviles',
    category: 'Pagos & Hardware',
    tags: ['Fiserv', 'POS', 'Integraciones', 'Orquestación'],
    accentHex: '#F0B400',
    accentName: 'gold',
    badgeText: 'FINTECH × LIVE',
    seatCode: 'GATE-59 · PAY',
    metricHighlight: '2 EQUIPOS',
    metricLabel: 'orquestados en vivo',
    backSummary:
      'Integramos el cobro con sistema POS de Fiserv directamente en nuestras boleterías móviles coordinando ambos equipos técnicos y operativos.',
    context:
      'Para la edición 59 de la Semana de la Cerveza, cobrar con tarjeta/POS directamente en las boleterías móviles era clave para agilizar el acceso y reducir manejo de efectivo.',
    challenge:
      'Lograr una integración confiable entre dos ecosistemas distintos (nuestra plataforma de ticketing y el sistema POS de Fiserv) con tiempos acotados y fecha inamovible.',
    solution: [
      'Asumí la orquestación técnica y funcional entre los equipos de RedTickets y Fiserv para alinear definiciones, flujos de error y pruebas.',
      'Reutilizamos y adaptamos la app de boletería móvil para comunicarse con el flujo de cobro del POS sin fricción para el vendedor.',
      'Definimos escenarios de contingencia y validación previa para soportar operación intensa en vivo.',
    ],
    architecture: [
      { label: 'Boletería Móvil', detail: 'Selección de entradas' },
      { label: 'Middleware Pago', detail: 'Handshake & conciliación' },
      { label: 'POS Fiserv', detail: 'Autorización en terminal' },
      { label: 'Emisión Ticket', detail: 'Confirmación e impresión' },
    ],
    impact:
      'Integración exitosa en producción durante un evento masivo de varios días, consolidando el puente entre hardware de pagos y ticketing propio.',
    barcodeSeed: 202,
    imagePath: './images/semana-cerveza-59.svg',
    retroStyle: 'cine',
    featuredInHero: true,
  },
  {
    id: 'cosquin-aws-2023',
    serial: 'RT-003',
    edition: 'BACKSTAGE',
    year: '2023',
    venue: 'CLOUD · POST-SHOW',
    eventTitle: 'Post-Cosquín Rock 2023',
    projectSubtitle: 'Migración Crítica a AWS con QA Coordinado',
    category: 'Arquitectura / Cloud',
    tags: ['AWS', 'Infraestructura', 'Liderazgo', 'QA'],
    accentHex: '#264EFF',
    accentName: 'blue',
    badgeText: 'ZERO PANIC',
    seatCode: 'AZ-1 · MIG-23',
    metricHighlight: 'DÍA +1',
    metricLabel: 'post-festival',
    backSummary:
      'Tras meses de planeación, ejecutamos la migración a AWS al día siguiente del Cosquín Rock 2023 (justo antes de irme de licencia) con pruebas claras para todo el equipo.',
    context:
      'El crecimiento en tráfico y grandes festivales exigía dar un salto en escalabilidad y estabilidad migrando la infraestructura principal a Amazon Web Services.',
    challenge:
      'La ventana elegida fue extrema: el día inmediato posterior al Cosquín Rock 2023 —y el mismo día en que comenzaba mi licencia—, por lo que no había margen para improvisar ni dejar dependencias ocultas.',
    solution: [
      'Planificamos la migración durante meses, mapeando servicios críticos, dependencias y rutas de rollback.',
      'Armé una matriz de tareas claras y pruebas de verificación para absolutamente todas las personas de RedTickets.',
      'Ejecutamos un corte ordenado donde cada integrante validó sus flujos clave en paralelo antes de habilitar la operación normal.',
    ],
    architecture: [
      { label: 'Planificación', detail: 'Meses de inventario y pruebas' },
      { label: 'Ventana Corte', detail: 'Día posterior al festival' },
      { label: 'QA Distribuido', detail: 'Matriz por persona y módulo' },
      { label: 'AWS Producción', detail: 'Operación estable y escalable' },
    ],
    impact:
      'Migración completada en tiempo y forma con todo el equipo alineado, dejando una base cloud mucho más preparada para los picos de demanda que vinieron después.',
    barcodeSeed: 303,
    imagePath: './images/cosquin-aws-2023.svg',
    retroStyle: 'pass',
    featuredInHero: true,
  },
  {
    id: 'auf-carnets-2025',
    serial: 'RT-004',
    edition: 'SEASON PASS',
    year: '2025',
    venue: 'ESTADIO · AUF',
    eventTitle: 'AUF — Carnets 2025',
    projectSubtitle: 'Rediseño y Reconstrucción del Sistema de Carnets',
    category: 'Producto',
    tags: ['AUF', 'Rediseño', 'Producto', 'Sistemas'],
    accentHex: '#0D8FA3',
    accentName: 'teal',
    badgeText: 'FULL REBUILD',
    seatCode: 'TRIB-A · 2025',
    metricHighlight: '100%',
    metricLabel: 'reconstruido',
    backSummary:
      'Rediseñamos y reconstruimos de cero el sistema de carnets para la Asociación Uruguaya de Fútbol (AUF), modernizando UX y operación.',
    context:
      'Un sistema de credenciales y carnets para una institución deportiva de escala nacional necesita ser confiable, claro para quien gestiona y ágil para quien acredita en cancha.',
    challenge:
      'El sistema anterior arrastraba fricciones de uso y limitaciones técnicas que dificultaban el mantenimiento y la evolución de nuevos tipos de accesos.',
    solution: [
      'Replanteamos el flujo completo desde cero con foco en producto: menos fricción administrativa y reglas claras de emisión.',
      'Reconstruimos la arquitectura para ganar mantenibilidad, trazabilidad y control operativo.',
      'Alineamos las vistas de gestión con el uso real diario de los equipos encargados.',
    ],
    architecture: [
      { label: 'Gestión Padrón', detail: 'Altas, estados y vigencias' },
      { label: 'Motor Emisión', detail: 'Carnets y reglas de acceso' },
      { label: 'UX Operativa', detail: 'Panel modernizado y ágil' },
      { label: 'Control Estadio', detail: 'Trazabilidad en validación' },
    ],
    impact:
      'Un sistema renovado de punta a punta en producción para AUF, listo para escalar temporadas y requerimientos futuros sin deuda arrastrada.',
    barcodeSeed: 404,
    imagePath: './images/auf-carnets-2025.svg',
    retroStyle: 'estadio',
    featuredInHero: true,
  },
  {
    id: 'seleccion-descuentos-2024',
    serial: 'RT-005',
    edition: 'LIMITED',
    year: '2024',
    venue: 'ESTADIO CENTENARIO',
    eventTitle: 'Selección Uruguaya',
    projectSubtitle: 'Ventas y Descuentos Únicos según Tarjeta del Comprador',
    category: 'Eventos Masivos',
    tags: ['Fintech', 'Reglas de Negocio', 'Alta Demanda', 'Innovación'],
    accentHex: '#00A876',
    accentName: 'green',
    badgeText: '1ST IN MARKET',
    seatCode: 'CELESTE · VIP',
    metricHighlight: 'ÚNICOS',
    metricLabel: 'por tarjeta',
    backSummary:
      'Para un partido de la selección uruguaya fuimos los primeros (y aparentemente únicos hasta hoy) en lograr ventas y descuentos únicos según la tarjeta del comprador.',
    context:
      'En partidos de alta demanda de la selección, las promociones bancarias y cupos limitados suelen sufrir abuso o problemas de validación cuando no se controla a nivel de medio de pago.',
    challenge:
      'Aplicar beneficios y cupos estrictamente únicos por tarjeta real del comprador en medio de un pico masivo de compras concurrentes.',
    solution: [
      'Definimos reglas precisas de negocio entre área comercial, bancos/medios de pago y producto.',
      'Implementamos la lógica de verificación y aplicación de descuento único asociada a la tarjeta antes de confirmar la transacción.',
      'Protegimos la experiencia del hincha evitando fricciones innecesarias en el checkout bajo alta concurrencia.',
    ],
    architecture: [
      { label: 'Checkout', detail: 'Ingreso seguro de tarjeta' },
      { label: 'Regla Única', detail: 'Validación cupo/beneficio' },
      { label: 'Pricing Engine', detail: 'Descuento en tiempo real' },
      { label: 'Orden Confirmada', detail: 'Emisión sin duplicados' },
    ],
    impact:
      'Hito diferencial en el mercado local: primeros en lograr descuentos y ventas únicas por tarjeta en un evento de la Selección Uruguaya.',
    barcodeSeed: 505,
    imagePath: './images/seleccion-descuentos-2024.svg',
    retroStyle: 'estadio',
  },
  {
    id: 'cosquin-fecha-multiple-2023',
    serial: 'RT-006',
    edition: 'FESTIVAL PASS',
    year: '2023',
    venue: 'RURAL DEL PRADO · UY',
    eventTitle: 'Cosquín Rock 2023',
    projectSubtitle: 'Sistema de Fecha Múltiple para Festivales',
    category: 'Eventos Masivos',
    tags: ['Producto', 'Ticketing', 'Crecimiento', 'Festivales'],
    accentHex: '#7438E8',
    accentName: 'violet',
    badgeText: 'GROWTH ENGINE',
    seatCode: 'DÍA 1+2 · FULL',
    metricHighlight: 'ABONOS',
    metricLabel: 'puerta a festivales',
    backSummary:
      'Creamos el sistema de fecha múltiple para Cosquín Rock 2023, una capacidad de producto que nos abrió la entrada a gran parte de los festivales que vendemos hoy.',
    context:
      'Los festivales requieren vender pases individuales por día, abonos combinados y combos multi-fecha sin romper el stock, los reportes ni los controles de acceso en puerta.',
    challenge:
      'El modelo tradicional "un evento = una fecha" impedía competir fuerte en el vertical de grandes festivales y complicaba la operación en accesos.',
    solution: [
      'Modelamos una arquitectura de producto flexible para manejar múltiples fechas, abonos y combinaciones desde un mismo evento.',
      'Alineamos la experiencia de compra para que elegir día o abono sea obvio y rápido para el público.',
      'Aseguramos que control de accesos y reportes reflejen con precisión qué fecha valida cada ticket.',
    ],
    architecture: [
      { label: 'Modelo Evento', detail: 'Múltiples fechas y abonos' },
      { label: 'Stock Unificado', detail: 'Cupos cruzados por día' },
      { label: 'Compra Web', detail: 'UX clara de selección' },
      { label: 'Acceso en Puerta', detail: 'Validación por jornada' },
    ],
    impact:
      'Se convirtió en una palanca comercial clave: fue la llave que nos dio entrada a gran parte de los festivales que la plataforma vende hoy.',
    barcodeSeed: 606,
    imagePath: './images/cosquin-fecha-multiple-2023.svg',
    retroStyle: 'festival',
  },
  {
    id: 'analiticas-tickets-2024',
    serial: 'RT-007',
    edition: 'DATA ROOM',
    year: '2024',
    venue: 'BI · ANALYTICS CORE',
    eventTitle: 'Analytics de Tickets',
    projectSubtitle: 'Reconstrucción Total del Sistema de Analíticas de Ventas',
    category: 'Datos & BI',
    tags: ['Business Intelligence', 'Datos', 'KPIs', 'Producto'],
    accentHex: '#E6396F',
    accentName: 'rose',
    badgeText: 'DATA CORE',
    seatCode: 'SQL · BI · 24',
    metricHighlight: '360°',
    metricLabel: 'visibilidad de ventas',
    backSummary:
      'Rehicimos por completo el sistema de analíticas de ventas de tickets en 2024 para pasar de datos dispersos a decisiones comerciales rápidas y confiables.',
    context:
      'Tanto los equipos internos como los productores necesitan leer el ritmo de ventas, mix de medios de pago, sectores y tendencias en tiempo real para ajustar marketing y operación.',
    challenge:
      'El sistema previo había quedado corto frente al volumen actual y la variedad de formatos (eventos simples, múltiples fechas, boletería móvil, promociones).',
    solution: [
      'Rediseñamos el modelo de datos analítico pensando primero en las preguntas reales de negocio y marketing.',
      'Estandarizamos definiciones de métricas para que comercial, producto y soporte hablen el mismo idioma.',
      'Reconstruimos las vistas y tableros priorizando claridad, velocidad de lectura y utilidad operativa.',
    ],
    architecture: [
      { label: 'Fuentes Transacc.', detail: 'Web, POS móvil y pagos' },
      { label: 'Capa Modelado', detail: 'Métricas consistentes' },
      { label: 'Dashboards BI', detail: 'Ritmo, mix y conversión' },
      { label: 'Acción Comercial', detail: 'Marketing y precios' },
    ],
    impact:
      'Base de Business Intelligence renovada y consistente que soporta decisiones diarias de negocio sobre el comportamiento real de venta de entradas.',
    barcodeSeed: 707,
    imagePath: './images/analiticas-tickets-2024.svg',
    retroStyle: 'cine',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'vuelta-al-ruedo',
    issue: 'NOTA #01',
    date: 'DIC 2026',
    readTime: '3 min',
    category: 'Personal & Marca',
    accentHex: '#FF4D1C',
    title: 'Vuelta al ruedo: nuevas perspectivas, herramientas y por qué empiezo a publicar',
    excerpt:
      'Después de varios meses de pausa, regreso con otra cabeza, un stack renovado de IA aplicada y ganas de documentar en público lo que funciona (y lo que no).',
    content: [
      'Durante varios meses tuve que frenar en seco por temas de salud. Cuando trabajás en tecnología, producto y operaciones de alta demanda, parar no es fácil — pero te obliga a mirar todo desde arriba con mucha más claridad.',
      'Hoy vuelvo al trabajo con una perspectiva distinta: menos foco en hacer ruido o correr detrás de la herramienta de moda, y mucho más foco en construir sistemas simples, sólidos y útiles para el negocio.',
      'En paralelo estuve probando y armando flujos con nuevas herramientas de IA, automatización y análisis de datos que cambian por completo la velocidad con la que una sola persona puede prototipar y validar ideas.',
      'Este espacio nace para compartir exactamente eso: casos reales, aprendizajes de negocio y tecnología, arquitectura de datos/BI, producto y marketing bajados a tierra — sin humo y con el detalle práctico que a mí me hubiera servido leer antes.',
    ],
    takeaway: 'Menos teoría abstracta, más criterio técnico-negocio probado en la vida real.',
  },
  {
    id: 'cuando-usar-ia',
    issue: 'NOTA #02',
    date: 'DIC 2026',
    readTime: '4 min',
    category: 'IA Aplicada',
    accentHex: '#264EFF',
    title: 'El error #1 con la IA en empresas: automatizar el caos',
    excerpt:
      'Antes de conectar un agente o un LLM a tu operación, conviene responder tres preguntas simples con un árbol de decisión sin humo.',
    content: [
      'Es muy común escuchar en reuniones: "necesitamos meter IA en este proceso". Cuando preguntás cómo funciona hoy el proceso, la respuesta suele ser cinco planillas distintas, definiciones distintas según el equipo y pasos manuales que nadie documentó.',
      'Meter un modelo de lenguaje arriba de un proceso desordenado solo acelera el error y encarece el mantenimiento.',
      'Mi regla práctica es un árbol de decisión de tres escalones: primero ordená la fuente de datos (BI / base limpia). Segundo, si el problema sigue reglas fijas, usá código o automatización determinística (más barata, predecible y auditable).',
      'Recién en el tercer escalón —cuando el problema involucra lenguaje natural, clasificación ambigua o síntesis de grandes volúmenes— la IA generativa brilla y paga su costo con creces.',
    ],
    takeaway: 'Datos limpios → Reglas claras → Automatización simple → IA donde aporta criterio.',
  },
  {
    id: 'dashboards-que-no-se-usan',
    issue: 'NOTA #03',
    date: 'DIC 2026',
    readTime: '4 min',
    category: 'Datos & BI',
    accentHex: '#E6396F',
    title: 'Por qué la mitad de los dashboards de BI no se usan (y cómo arreglarlo)',
    excerpt:
      'Un tablero lleno de gráficos que nadie abre no es un éxito técnico: es ruido visual caro. Qué cambiar desde el diseño.',
    content: [
      'Muchos proyectos de Business Intelligence arrancan con una lista interminable de "métricas que estaría bueno ver". El resultado suele ser un panel con veinte gráficos pequeños que nadie consulta cuando hay que tomar una decisión rápida.',
      'Cuando rehicimos analíticas de ventas de tickets, la pregunta correcta no fue "¿qué datos tenemos en la base?", sino "¿qué decisión cambia el equipo comercial, de marketing o de operación si este número sube o baja?".',
      'Un buen tablero responde tres cosas en los primeros diez segundos: cómo vamos respecto a lo esperado, dónde está la anomalía o la oportunidad, y qué área o canal explica el cambio.',
      'Si una métrica no está conectada a una acción posible, sacala de la vista principal y mandala al detalle bajo demanda.',
    ],
    takeaway: 'Menos gráficos decorativos, más métricas ligadas a decisiones concretas.',
  },
  {
    id: 'boleterias-en-la-fila',
    issue: 'NOTA #04',
    date: 'DIC 2026',
    readTime: '5 min',
    category: 'Producto & Operaciones',
    accentHex: '#00A876',
    title: 'Del papel a la fila del evento: lecciones diseñando boleterías móviles',
    excerpt:
      'Cuando un producto se usa con sol de frente, apuro y una fila de 200 personas esperando, cada clic de más duele el doble.',
    content: [
      'Diseñar software para una oficina con monitor grande y café al lado es una cosa. Diseñarlo para un operador parado en la entrada de las Criollas o la Semana de la Cerveza, con gente esperando y señal variable, es otro deporte.',
      'Los tres principios que mejor funcionaron al crear nuestra app Android con impresora y luego adaptarla al POS con Fiserv fueron: reducir pasos al mínimo, hacer los estados de error imposibles de malinterpretar y diseñar el flujo pensando en que el operador pueda repetirlo cientos de veces sin pensar.',
      'Además, pensar la arquitectura de forma modular desde el día uno nos permitió evolucionar el mismo producto hacia pagos POS sin tener que tirar el trabajo anterior.',
      'Hoy esa app supera los 300.000 tickets vendidos. Esa es la mejor métrica de producto que existe: que aguante la realidad.',
    ],
    takeaway: 'El mejor test de UX y arquitectura sigue siendo una fila real en vivo.',
  },
];

export const PILLARS = [
  {
    number: '01',
    title: 'Negocio & Marketing',
    subtitle: 'Entender qué mueve la aguja',
    accent: '#FF4D1C',
    points: [
      'Traduzco objetivos comerciales vagos en requerimientos concretos y medibles.',
      'Conecto campañas, conversión, precios y promociones con la operación real.',
      'Priorizo por impacto y adopción, no por complejidad técnica innecesaria.',
    ],
  },
  {
    number: '02',
    title: 'Datos & Business Intelligence',
    subtitle: 'Ordenar la verdad antes de escalar',
    accent: '#E6396F',
    points: [
      'Modelo de datos consistente para que todas las áreas hablen el mismo idioma.',
      'Tableros diseñados para tomar decisiones rápidas (no para llenar pantallas).',
      'Analítica de ventas, atribución y seguimiento de eventos en tiempo real.',
    ],
  },
  {
    number: '03',
    title: 'Producto, Tech & IA Aplicada',
    subtitle: 'Construir sistemas que sobreviven al lunes',
    accent: '#264EFF',
    points: [
      'Desde apps móviles/POS e integraciones de pago hasta migraciones cloud.',
      'Automatizaciones y prototipos con IA donde realmente ahorran horas o escalan.',
      'Orquestación entre equipos técnicos, proveedores externos y usuarios finales.',
    ],
  },
];
