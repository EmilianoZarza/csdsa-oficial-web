export interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  image: string;
  meta: string;
}

export interface StandingRow {
  pos: number;
  team: string;
  shortName: string;
  pts: number;
  pj: number;
  pg: number;
  pe: number;
  pp: number;
  dg: string;
  isClub?: boolean;
  zone?: "semis" | "reducido";
}

export type MainNewsTab = "club" | "local" | "argentino";
export type ArgentinoSubCategory =
  | "todas"
  | "primera-division"
  | "primera-nacional"
  | "torneo-federal";

export interface NewsArticle {
  id: string;
  tab: MainNewsTab;
  subCategory?: Exclude<ArgentinoSubCategory, "todas">;
  tag: string;
  sourceLabel?: string;
  sourceUrl?: string;
  title: string;
  excerpt: string;
  content: string[];
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export type PlayerPosition =
  | "Arqueros"
  | "Defensores"
  | "Mediocampistas"
  | "Delanteros";

export interface Player {
  id: string;
  number: number;
  firstName: string;
  lastName: string;
  nickname?: string;
  position: PlayerPosition;
  roleDetail: string;
  age: number;
  height: string;
  foot: "Derecho" | "Izquierdo" | "Ambidiestro";
  matches: number;
  goalsOrCleanSheets: number;
  statLabel: "Goles" | "Vallas invictas" | "Asistencias";
  origin: string;
  isCaptain?: boolean;
  image: string;
}

export interface StaffMember {
  name: string;
  role: string;
  since: string;
}

export const CLUB_INFO = {
  name: "Club Social y Deportivo Santa Ana",
  shortName: "Deportivo Santa Ana",
  acronym: "CSDSA",
  nickname: "El Aurinegro",
  founded: "30 de Septiembre de 1939",
  foundedYear: 1939,
  stadium: 'Estadio "30 de Septiembre"',
  address: "25 de Mayo y Teodora Gómez, Santa Ana, Entre Ríos",
  league: "Liga de Fútbol de Chajarí",
  federation: "Federación Entrerriana de Fútbol · Consejo Federal AFA",
  instagramUrl: "https://www.instagram.com/csdsa.oficial/",
  instagramHandle: "@csdsa.oficial",
  deporteAlDiaUrl: "https://www.instagram.com/deportealdiach/?hl=es",
  deporteAlDiaHandle: "@deportealdiach",
  email: "secretaria@csdsantaana.com.ar",
  phone: "+54 9 3456 49-2039",
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "semifinal-30-septiembre",
    badge: "SEMIFINAL IDA · LIGA DE CHAJARÍ",
    title: "EL 30 DE SEPTIEMBRE SE VISTE DE AMARILLO Y NEGRO",
    subtitle:
      "Este domingo recibimos a Santa Rosa en nuestra casa por el primer chico de las semifinales del Torneo Clausura. Se espera un marco histórico en Santa Ana.",
    ctaPrimary: { label: "Centro de Partido", href: "#match-center" },
    ctaSecondary: { label: "Cómo llegar al Estadio", href: "#estadio" },
    image:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1920&q=85",
    meta: "Domingo 13 DIC · 17:30 HS · Estadio 30 de Septiembre",
  },
  {
    id: "semillero-finalista",
    badge: "ORGULLO DEL SEMILLERO AURINEGRO",
    title: "RESERVA Y SUB-17: DOS FINALES PARA CERRAR UN AÑO INOLVIDABLE",
    subtitle:
      "Los pibes formados en el predio de 25 de Mayo y Teodora Gómez volvieron a demostrar la identidad competitiva del club y definirán el título anual.",
    ctaPrimary: { label: "Leer Crónica Completa", href: "#noticias" },
    ctaSecondary: { label: "Conocer el Plantel", href: "#plantel" },
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1920&q=85",
    meta: "Divisiones Inferiores · Liga de Fútbol de Chajarí",
  },
  {
    id: "campana-socios-2027",
    badge: "CAMPAÑA DE SOCIOS · TEMPORADA 2027",
    title: "LATE SANTA ANA: SUMATE A LA FAMILIA AURINEGRA",
    subtitle:
      "Asociate online con tu carnet digital, accedé sin cargo a los partidos de local en el 30 de Septiembre y disfrutá beneficios en el quincho, pileta y tienda oficial.",
    ctaPrimary: { label: "Asociarme Ahora", href: "#socios" },
    ctaSecondary: { label: "Ver Camiseta Oficial", href: "#socios" },
    image:
      "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1920&q=85",
    meta: "Más de 1.150 socios activos · Identidad desde 1939",
  },
];

export const LAST_MATCH = {
  competition: "Liga de Fútbol de Chajarí · Cuartos de Final (Vuelta)",
  date: "Domingo 06 Dic · Finalizado",
  venue: 'Estadio "La Nueva Caldera", Villa del Rosario',
  homeTeam: {
    name: "Independiente (VdR)",
    shortName: "CAI",
    primaryColor: "#D91E18",
    secondaryColor: "#FFFFFF",
    score: 1,
    scorers: ["R. Zampedri 41'"],
  },
  awayTeam: {
    name: "Deportivo Santa Ana",
    shortName: "CSDSA",
    isClub: true,
    score: 3,
    scorers: ["M. Dalzotto 18'", "L. Percara 54'", "T. Grigolatto 87'"],
  },
  globalResult: "Global: CSDSA 4 - 2 CAI · Clasificado a Semifinales",
};

export const NEXT_MATCH = {
  competition: "Liga de Fútbol de Chajarí · Semifinal (Ida)",
  // Target ISO timestamp: Sunday Dec 13, 2026 at 17:30 ART (-03:00)
  kickoffIso: "2026-12-13T17:30:00-03:00",
  dateLabel: "Domingo 13 de Diciembre",
  timeLabel: "17:30 HS (Reserva 15:15 HS)",
  venue: 'Estadio "30 de Septiembre" · Santa Ana',
  referee: "Árbitro: Darío Sandoval",
  broadcast: "Cobertura en vivo @deportealdiach y FM Santa Ana",
  homeTeam: {
    name: "Deportivo Santa Ana",
    shortName: "CSDSA",
    isClub: true,
  },
  awayTeam: {
    name: "C.A. Santa Rosa",
    shortName: "CASR",
    primaryColor: "#B91C1C",
    secondaryColor: "#166534",
  },
  ticketInfo: "Socios con cuota al día ingresan directo con QR · Generales en boletería desde 14:30 hs",
};

export const LEAGUE_STANDINGS: StandingRow[] = [
  {
    pos: 1,
    team: "1° de Mayo",
    shortName: "1DM",
    pts: 51,
    pj: 22,
    pg: 16,
    pe: 3,
    pp: 3,
    dg: "+24",
    zone: "semis",
  },
  {
    pos: 2,
    team: "Deportivo Santa Ana",
    shortName: "CSDSA",
    pts: 48,
    pj: 22,
    pg: 15,
    pe: 3,
    pp: 4,
    dg: "+21",
    isClub: true,
    zone: "semis",
  },
  {
    pos: 3,
    team: "Santa Rosa",
    shortName: "CASR",
    pts: 45,
    pj: 22,
    pg: 13,
    pe: 6,
    pp: 3,
    dg: "+17",
    zone: "semis",
  },
  {
    pos: 4,
    team: "Vélez Sarsfield (Ch)",
    shortName: "CAVS",
    pts: 41,
    pj: 22,
    pg: 12,
    pe: 5,
    pp: 5,
    dg: "+12",
    zone: "semis",
  },
  {
    pos: 5,
    team: "Independiente (VdR)",
    shortName: "CAI",
    pts: 38,
    pj: 22,
    pg: 11,
    pe: 5,
    pp: 6,
    dg: "+9",
    zone: "reducido",
  },
  {
    pos: 6,
    team: "Tiro Federal",
    shortName: "CTF",
    pts: 34,
    pj: 22,
    pg: 9,
    pe: 7,
    pp: 6,
    dg: "+4",
    zone: "reducido",
  },
  {
    pos: 7,
    team: "Ferrocarril",
    shortName: "CAF",
    pts: 29,
    pj: 22,
    pg: 8,
    pe: 5,
    pp: 9,
    dg: "-2",
    zone: "reducido",
  },
  {
    pos: 8,
    team: "La Florida",
    shortName: "CALF",
    pts: 27,
    pj: 22,
    pg: 7,
    pe: 6,
    pp: 9,
    dg: "-5",
    zone: "reducido",
  },
];

export const LOCAL_ROUND_TICKER = [
  "CUARTOS VUELTA: Indep'te (VdR) 1 - 3 Dep. Santa Ana (Global 2-4)",
  "CUARTOS VUELTA: 1° de Mayo 2 - 0 La Florida (Global 3-0)",
  "CUARTOS VUELTA: Santa Rosa 1 (5) - (4) 1 Tiro Federal",
  "CUARTOS VUELTA: Vélez Sarsfield 2 - 1 Ferrocarril (Global 3-2)",
  "RESERVA SEMIS: Dep. Santa Ana 2 - 0 Vélez Sarsfield",
];

export const NEWS_ARTICLES: NewsArticle[] = [
  // ==================== NOTICIAS DEL CLUB ====================
  {
    id: "club-1",
    tab: "club",
    tag: "PLANTEL SUPERIOR",
    title:
      "¡Autoridad Aurinegra! Santa Ana pisó fuerte en Villa del Rosario y es semifinalista",
    excerpt:
      "Con goles de Mateo Dalzotto, Lucas Percara y Tobías Grigolatto, el equipo dirigido por Martín Zanandrea venció 3-1 a Independiente y desató la fiesta de más de 400 santaneros.",
    content: [
      "El Club Social y Deportivo Santa Ana escribió otra página dorada en su campaña 2026 dentro de la Liga de Fútbol de Chajarí. Tras el 1-1 de la ida en casa, el Aurinegro viajó a Villa del Rosario con una convicción innegociable: presionar alto, adueñarse de la segunda pelota y lastimar por las bandas.",
      "A los 18 minutos del primer tiempo, Mateo Dalzotto conectó de volea un centro pasado para abrir el marcador frente a la tribuna visitante repleta de banderas amarillas y negras. Aunque el Rojo logró igualar antes del descanso, en el complemento apareció toda la jerarquía colectiva de Santa Ana.",
      "Lucas Percara puso el 2-1 a los 54' con un remate cruzado al palo izquierdo y, cuando el local buscaba desesperadamente el empate, el ingresado Tobías Grigolatto liquidó la serie a los 87' en un contraataque letal. Ahora, el Estadio 30 de Septiembre espera por Santa Rosa en semifinales.",
    ],
    date: "Hace 4 horas",
    readTime: "4 min lectura",
    image:
      "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    id: "club-2",
    tab: "club",
    tag: "OBRAS E INFRAESTRUCTURA",
    title:
      "Nuevas torres de iluminación LED y mejoras en vestuarios del Estadio 30 de Septiembre",
    excerpt:
      "La Comisión Directiva finalizó la segunda etapa de modernización lumínica para disputar partidos nocturnos de verano y torneos provinciales en Santa Ana.",
    content: [
      "Con el esfuerzo conjunto de socios, sponsors locales y las subcomisiones de fútbol, el Estadio 30 de Septiembre estrena cuatro columnas reforzadas con proyectores LED de alta eficiencia deportiva.",
      "La obra permite incrementar en un 65% el flujo lumínico sobre el césped principal de 25 de Mayo y Teodora Gómez, habilitando entrenamientos nocturnos para todas las categorías y proyectando la participación del club en la próxima Copa Entre Ríos.",
      "Además, se renovaron por completo los vestuarios local y visitante, incorporando nueva grifería térmica, bancos ergonómicos y murales históricos que homenajean a los fundadores de 1939.",
    ],
    date: "06 Dic 2026",
    readTime: "3 min lectura",
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "club-3",
    tab: "club",
    tag: "DIVISIONES INFERIORES",
    title:
      "El semillero no detiene su marcha: Reserva y Sub-17 clasificaron a la Final Anual",
    excerpt:
      "Más de 180 chicos y chicas entrenan cada semana con una misma línea metodológica. Dos categorías aurinegras irán por la vuelta olímpica el próximo sábado.",
    content: [
      "El proyecto integral de fútbol juvenil del CSDSA sigue dando frutos concretos. La Tercera División (Reserva) superó 2-0 a Vélez Sarsfield con un doblete del juvenil Joaquín Farneda y definirá el campeonato frente a 1° de Mayo.",
      "Por su parte, la categoría Sub-17 eliminó por penales a Ferrocarril tras una actuación brillante del arquero Bautista Cracco, quien contuvo dos ejecuciones decisivas.",
      "Desde la Coordinación General de Inferiores destacaron el acompañamiento de las familias de Santa Ana y colonias vecinas en cada jornada sabatina.",
    ],
    date: "05 Dic 2026",
    readTime: "3 min lectura",
    image:
      "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "club-4",
    tab: "club",
    tag: "INSTITUCIONAL",
    title:
      "Temporada de Verano 2026/27 en el Predio Social: colonia, quincho y beneficios para socios",
    excerpt:
      "Se abrieron las inscripciones en secretaría para la escuela de verano infantil y el abono familiar con descuentos exclusivos para socios con cuota al día.",
    content: [
      "Más allá de la pasión por la pelota cada domingo, el Club Social y Deportivo Santa Ana reafirma su rol como corazón social de nuestra localidad a orillas del Lago de Salto Grande.",
      "A partir del 15 de diciembre dará inicio la Colonia de Vacaciones Aurinegra destinada a niños y niñas de 4 a 12 años, coordinada por profesores de Educación Física del club.",
      "Los socios activos con carnet digital acceden a un 35% de bonificación en el abono de temporada completa.",
    ],
    date: "03 Dic 2026",
    readTime: "2 min lectura",
    image:
      "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=900&q=80",
  },

  // ==================== TORNEO LOCAL (@deportealdiach) ====================
  {
    id: "local-1",
    tab: "local",
    tag: "LIGA DE CHAJARÍ · DEFINICIONES",
    sourceLabel: "Cobertura inspirada en @deportealdiach",
    sourceUrl: "https://www.instagram.com/deportealdiach/?hl=es",
    title:
      "Cuadro confirmado de Semifinales: días, horarios y ternas arbitrales para un domingo apasionante",
    excerpt:
      "La Mesa Directiva de la Liga de Fútbol de Chajarí oficializó los cruces: Deportivo Santa Ana vs. Santa Rosa y Vélez Sarsfield vs. 1° de Mayo abrirán las llaves.",
    content: [
      "En la habitual reunión de delegados de los lunes por la noche en la sede de la Liga de Fútbol de Chajarí —seguida minuto a minuto por la cobertura regional de Deporte al Día (@deportealdiach)— quedaron oficializados los cruces de semifinales del Torneo Clausura.",
      "En el Estadio 30 de Septiembre, Deportivo Santa Ana será anfitrión de Santa Rosa desde las 17:30 hs, en un duelo que promete tribunas colmadas y choque de estilos ofensivos.",
      "En simultáneo, en la ciudad de Chajarí, Vélez Sarsfield recibirá al puntero de la fase regular, 1° de Mayo. Las revanchas se disputarán siete días después invirtiendo las localías, sin ventaja deportiva en caso de igualdad en el marcador global (definición directa desde el punto penal).",
    ],
    date: "Hoy · 09:30 hs",
    readTime: "3 min lectura",
    image:
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    id: "local-2",
    tab: "local",
    tag: "GOLEADORES Y ESTADÍSTICAS",
    sourceLabel: "Datos Liga · @deportealdiach",
    sourceUrl: "https://www.instagram.com/deportealdiach/?hl=es",
    title:
      "Tabla de artilleros al rojo vivo: Mateo Dalzotto alcanzó los 16 gritos y lidera en Chajarí",
    excerpt:
      "El delantero aurinegro marcó en los dos partidos de cuartos de final y superó por un tanto a los atacantes de 1° de Mayo y Santa Rosa.",
    content: [
      "Con su volea frente a Independiente en Villa del Rosario, Mateo Dalzotto llegó a las 16 conquistas en 21 presentaciones oficiales y se consolidó en lo más alto de la tabla de goleadores del fútbol local.",
      "Detrás suyo se ubican los delanteros de 1° de Mayo (15 goles) y Santa Rosa (14 goles), quienes también siguen en carrera en las semifinales, anticipando un cierre de temporada vibrante.",
      "Además, el arquero aurinegro Franco Panozzo acumula 10 vallas invictas en el certamen, siendo una de las garantías defensivas del campeonato.",
    ],
    date: "06 Dic 2026",
    readTime: "3 min lectura",
    image:
      "https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "local-3",
    tab: "local",
    tag: "FÚTBOL FEMENINO REGIONAL",
    sourceLabel: "Femenino · @deportealdiach",
    sourceUrl: "https://www.instagram.com/deportealdiach/?hl=es",
    title:
      "Las Aurinegras sumaron tres puntos vitales y se afianzan entre las cuatro mejores de la Liga",
    excerpt:
      "El plantel femenino de Primera División derrotó 2-0 a Mocoretá con goles de Valentina Croattini y Camila Brarda en cancha de Tiro Federal.",
    content: [
      "El crecimiento del fútbol femenino en la Liga de Fútbol de Chajarí volvió a quedar reflejado en una jornada a puro gol. Las representantes del Club Social y Deportivo Santa Ana redondearon una actuación sólida de principio a fin.",
      "Valentina Croattini abrió la cuenta de tiro libre a los 14 minutos y Camila Brarda amplió en el segundo tiempo tras una gran jugada asociada por el sector derecho.",
      "Con este triunfo, las dirigidas por el cuerpo técnico santanero aseguraron su boleto a la Copa de Oro del certamen clausura.",
    ],
    date: "05 Dic 2026",
    readTime: "2 min lectura",
    image:
      "https://images.unsplash.com/photo-1600679472829-3044539ce8ed?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "local-4",
    tab: "local",
    tag: "COPA ENTRE RÍOS",
    sourceLabel: "Federación Entrerriana · @deportealdiach",
    sourceUrl: "https://www.instagram.com/deportealdiach/?hl=es",
    title:
      "La Federación Entrerriana confirmó plazas y formato para la Copa Entre Ríos 2027",
    excerpt:
      "La Liga de Fútbol de Chajarí contará con tres cupos directos para el certamen provincial que comenzará a mediados de enero. Santa Ana ya aseguró su clasificación.",
    content: [
      "En reunión celebrada por la Federación Entrerriana de Fútbol (FEF), se establecieron las fechas y zonas geográficas para la edición de verano de la tradicional Copa Entre Ríos.",
      "Gracias a su segundo puesto en la tabla general anual, el Club Social y Deportivo Santa Ana representará una vez más al departamento y a la Liga de Chajarí frente a clubes de Concordia, Federación y Federal.",
    ],
    date: "04 Dic 2026",
    readTime: "3 min lectura",
    image:
      "https://images.unsplash.com/photo-1518605368461-1ee7e543b66f?auto=format&fit=crop&w=900&q=80",
  },

  // ==================== FÚTBOL ARGENTINO ====================
  {
    id: "arg-1",
    tab: "argentino",
    subCategory: "primera-division",
    tag: "PRIMERA DIVISIÓN",
    title:
      "Definición al límite en la Liga Profesional: tres candidatos separados por dos puntos en la última fecha",
    excerpt:
      "La máxima categoría del fútbol argentino llega a su jornada decisiva con estadios agotados, pelea simultánea por el título y los últimos boletos a la Copa Libertadores.",
    content: [
      "La Primera División del fútbol argentino se prepara para un domingo de transistores, pantallas divididas y máxima tensión competitiva. Con tres equipos encerrados en apenas dos unidades, la AFA dispuso horario unificado para los encuentros que definen al campeón anual.",
      "En paralelo, la Tabla Anual mantiene en vilo a cinco instituciones históricas que buscan sellar su ingreso a la fase de grupos de la Copa Libertadores y la Copa Sudamericana de la próxima temporada.",
      "El mercado de pases de verano ya empieza a moverse en los pasillos de Ezeiza antes del Trofeo de Campeones.",
    ],
    date: "Hoy · Actualidad AFA",
    readTime: "4 min lectura",
    image:
      "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    id: "arg-2",
    tab: "argentino",
    subCategory: "primera-division",
    tag: "PRIMERA DIVISIÓN",
    title:
      "Calendario AFA 2027 confirmado: dos torneos con playoffs y clásico interzonal",
    excerpt:
      "El Comité Ejecutivo presentó el cronograma oficial de competencias para el próximo año, manteniendo las llaves de eliminación directa desde octavos de final.",
    content: [
      "La Asociación del Fútbol Argentino dio a conocer la hoja de ruta para la temporada 2027 de Primera División, que comenzará el último fin de semana de enero tras una pretemporada corta de tres semanas.",
      "Se mantendrá el formato de dos zonas con fecha de clásicos interzonales y cruces mata-mata en cancha del mejor ubicado hasta semifinales, con final única en estadio neutral.",
    ],
    date: "06 Dic 2026",
    readTime: "3 min lectura",
    image:
      "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "arg-3",
    tab: "argentino",
    subCategory: "primera-nacional",
    tag: "PRIMERA NACIONAL",
    title:
      "Finalísima del Reducido en la Primera Nacional: 90 minutos por el segundo ascenso a la élite",
    excerpt:
      "Tras un torneo maratónico de 38 fechas y tres rondas eliminatorias, el ascenso argentino conoce este fin de semana al nuevo integrante de la Liga Profesional.",
    content: [
      "La Primera Nacional, el campeonato más extenso y federal del ascenso profesional argentino, llega a su capítulo cúlmine en terreno neutral con ambas parcialidades en las tribunas.",
      "En Entre Ríos, además, Patronato de Paraná ya diagramó su pretemporada con nuevo cuerpo técnico y la incorporación de valores destacados del litoral para ser protagonista desde la primera fecha del próximo certamen.",
    ],
    date: "06 Dic 2026",
    readTime: "3 min lectura",
    image:
      "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "arg-4",
    tab: "argentino",
    subCategory: "primera-nacional",
    tag: "PRIMERA NACIONAL",
    title:
      "Ojeadores de la Primera Nacional siguieron de cerca talentos jóvenes del norte entrerriano",
    excerpt:
      "Captadores de clubes de la segunda categoría estuvieron presentes en partidos decisivos de las ligas de Chajarí, Concordia y Paraná.",
    content: [
      "El fútbol chacarero y regional entrerriano continúa siendo una cantera inagotable para los clubes profesionales de la Primera Nacional. Durante las últimas dos semanas, captadores observaron futbolistas sub-21 con proyección física y técnica.",
      "La vidriera competitiva de la Liga de Fútbol de Chajarí sigue posicionando jugadores formados en instituciones como Deportivo Santa Ana en pruebas oficiales de verano.",
    ],
    date: "04 Dic 2026",
    readTime: "3 min lectura",
    image:
      "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "arg-5",
    tab: "argentino",
    subCategory: "torneo-federal",
    tag: "TORNEO FEDERAL",
    title:
      "Región Litoral Sur al rojo vivo: cruces entrerrianos confirmados en el Torneo Regional Federal Amateur",
    excerpt:
      "El Consejo Federal oficializó las llaves de octavos de final con fuerte presencia de equipos de la costa del Uruguay buscando el ansiado salto al Torneo Federal A.",
    content: [
      "El Torneo Regional Federal Amateur entró en su etapa de definición sin margen de error. En la Región Litoral Sur, los representantes de Entre Ríos y Santa Fe protagonizarán duelos de altísima paridad.",
      "Por su parte, en el Torneo Federal A, Gimnasia y Esgrima de Concepción del Uruguay y Juventud Unida de Gualeguaychú ultiman el armado de sus estructuras deportivas para la temporada venidera bajo la órbita del Consejo Federal.",
    ],
    date: "05 Dic 2026",
    readTime: "4 min lectura",
    image:
      "https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "arg-6",
    tab: "argentino",
    subCategory: "torneo-federal",
    tag: "TORNEO FEDERAL",
    title:
      "El Consejo Federal homologó ligas del interior y destacó el crecimiento de la Federación Entrerriana",
    excerpt:
      "La actualización reglamentaria garantiza plazas deportivas transparentes para los campeones anuales de ligas regionales como la de Chajarí.",
    content: [
      "A través de un boletín oficial emitido desde calle Viamonte, el Consejo Federal del Fútbol Argentino ratificó la homologación de los torneos oficiales de las ligas entrerrianas.",
      "Esta medida asegura que los clubes con papeles al día e infraestructura aprobada —como el Estadio 30 de Septiembre del CSDSA— puedan acceder a las licencias deportivas federales por mérito en cancha.",
    ],
    date: "02 Dic 2026",
    readTime: "3 min lectura",
    image:
      "https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=900&q=80",
  },
];

export const STADIUM_DATA = {
  name: 'Estadio "30 de Septiembre"',
  tagline: "El Fortín Aurinegro a orillas del Lago de Salto Grande",
  description:
    "Inaugurado como símbolo eterno de nuestra fecha fundacional (30 de septiembre de 1939), el Estadio 30 de Septiembre es mucho más que una cancha: es el punto de encuentro de todas las generaciones de Santa Ana. Rodeado de arboledas típicas entrerrianas y pintado de amarillo y negro intenso, cada domingo de Liga se transforma en una caldera familiar e inexpugnable.",
  specs: [
    { label: "Capacidad", value: "3.200", detail: "Espectadores entre tribunas y perímetro" },
    { label: "Inauguración / Hito", value: "1939", detail: "Homenaje a la fundación del CSDSA" },
    { label: "Campo de Juego", value: "100 × 68 m", detail: "Césped natural bermuda con riego" },
    { label: "Iluminación", value: "LED Pro", detail: "4 torres renovadas para juegos nocturnos" },
  ],
  directions: [
    {
      from: "Desde Chajarí (18 km · 20 min)",
      route:
        "Tomar Av. Belgrano / Ruta Provincial Nº 2 hacia el Este directo hasta el acceso principal de Santa Ana; continuar hasta calle 25 de Mayo esq. Teodora Gómez.",
    },
    {
      from: "Desde Ruta Nacional 14 / Federación",
      route:
        "Empalmar con Ruta Provincial Nº 2 en dirección a Santa Ana y el Lago de Salto Grande; ingresar al casco urbano seis cuadras hasta el predio del club.",
    },
  ],
  gallery: [
    {
      id: "g1",
      title: "Tarde de clásico en el 30 de Septiembre",
      caption: "Recibimiento aurinegro con humo y banderas en la tribuna local.",
      image:
        "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: "g2",
      title: "Césped principal en óptimas condiciones",
      caption: "Trabajos semanales de corte y resembrado para la Liguilla.",
      image:
        "https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: "g3",
      title: "Nuevas luminarias LED nocturnas",
      caption: "Entrenamientos y partidos de verano bajo las luces del fortín.",
      image:
        "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: "g4",
      title: "El semillero en nuestra casa",
      caption: "Jornada completa de divisiones inferiores los sábados desde las 09:00 hs.",
      image:
        "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=1200&q=80",
    },
  ],
};

export const SQUAD_PLAYERS: Player[] = [
  // ARQUEROS
  {
    id: "p1",
    number: 1,
    firstName: "Franco",
    lastName: "Panozzo",
    nickname: "El Muro",
    position: "Arqueros",
    roleDetail: "Arquero Titular",
    age: 28,
    height: "1.87 m",
    foot: "Derecho",
    matches: 22,
    goalsOrCleanSheets: 10,
    statLabel: "Vallas invictas",
    origin: "Santa Ana, E.R.",
    image:
      "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "p12",
    number: 12,
    firstName: "Bautista",
    lastName: "Cracco",
    position: "Arqueros",
    roleDetail: "Arquero · Proyección Reserva",
    age: 19,
    height: "1.84 m",
    foot: "Derecho",
    matches: 5,
    goalsOrCleanSheets: 3,
    statLabel: "Vallas invictas",
    origin: "Cantera CSDSA",
    image:
      "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=700&q=80",
  },

  // DEFENSORES
  {
    id: "p2",
    number: 2,
    firstName: "Agustín",
    lastName: "Baldessari",
    nickname: "Capi",
    position: "Defensores",
    roleDetail: "Marcador Central · Capitán",
    age: 31,
    height: "1.85 m",
    foot: "Derecho",
    matches: 21,
    goalsOrCleanSheets: 3,
    statLabel: "Goles",
    origin: "Santa Ana, E.R.",
    isCaptain: true,
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "p6",
    number: 6,
    firstName: "Nicolás",
    lastName: "Stivanello",
    position: "Defensores",
    roleDetail: "Segundo Marcador Central",
    age: 26,
    height: "1.83 m",
    foot: "Izquierdo",
    matches: 20,
    goalsOrCleanSheets: 2,
    statLabel: "Goles",
    origin: "Villa del Rosario, E.R.",
    image:
      "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "p4",
    number: 4,
    firstName: "Ramiro",
    lastName: "Croattini",
    position: "Defensores",
    roleDetail: "Lateral Derecho",
    age: 24,
    height: "1.76 m",
    foot: "Derecho",
    matches: 22,
    goalsOrCleanSheets: 5,
    statLabel: "Asistencias",
    origin: "Cantera CSDSA",
    image:
      "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "p3",
    number: 3,
    firstName: "Federico",
    lastName: "Brarda",
    position: "Defensores",
    roleDetail: "Lateral Izquierdo",
    age: 23,
    height: "1.78 m",
    foot: "Izquierdo",
    matches: 19,
    goalsOrCleanSheets: 4,
    statLabel: "Asistencias",
    origin: "Santa Ana, E.R.",
    image:
      "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?auto=format&fit=crop&w=700&q=80",
  },

  // MEDIOCAMPISTAS
  {
    id: "p5",
    number: 5,
    firstName: "Santiago",
    lastName: "Reniero",
    position: "Mediocampistas",
    roleDetail: "Volante Central de Recuperación",
    age: 27,
    height: "1.79 m",
    foot: "Derecho",
    matches: 21,
    goalsOrCleanSheets: 2,
    statLabel: "Goles",
    origin: "Chajarí, E.R.",
    image:
      "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "p8",
    number: 8,
    firstName: "Lucas",
    lastName: "Percara",
    position: "Mediocampistas",
    roleDetail: "Interior Derecho · Mixto",
    age: 25,
    height: "1.77 m",
    foot: "Derecho",
    matches: 22,
    goalsOrCleanSheets: 7,
    statLabel: "Goles",
    origin: "Santa Ana, E.R.",
    image:
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "p10",
    number: 10,
    firstName: "Ignacio",
    lastName: "Farneda",
    nickname: "Nacho",
    position: "Mediocampistas",
    roleDetail: "Enganche · Creativo",
    age: 24,
    height: "1.74 m",
    foot: "Izquierdo",
    matches: 22,
    goalsOrCleanSheets: 11,
    statLabel: "Asistencias",
    origin: "Cantera CSDSA",
    image:
      "https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "p11",
    number: 11,
    firstName: "Ezequiel",
    lastName: "Zampedri",
    position: "Mediocampistas",
    roleDetail: "Extremo / Carrilero por Izquierda",
    age: 22,
    height: "1.75 m",
    foot: "Ambidiestro",
    matches: 20,
    goalsOrCleanSheets: 6,
    statLabel: "Asistencias",
    origin: "Colonia Ensanche Sauce",
    image:
      "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=700&q=80",
  },

  // DELANTEROS
  {
    id: "p9",
    number: 9,
    firstName: "Mateo",
    lastName: "Dalzotto",
    nickname: "El Tanque",
    position: "Delanteros",
    roleDetail: "Centrodelantero · Goleador Liga",
    age: 26,
    height: "1.84 m",
    foot: "Derecho",
    matches: 21,
    goalsOrCleanSheets: 16,
    statLabel: "Goles",
    origin: "Santa Ana, E.R.",
    image:
      "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "p7",
    number: 7,
    firstName: "Tobías",
    lastName: "Grigolatto",
    position: "Delanteros",
    roleDetail: "Delantero por Afuera",
    age: 21,
    height: "1.76 m",
    foot: "Derecho",
    matches: 22,
    goalsOrCleanSheets: 9,
    statLabel: "Goles",
    origin: "Cantera CSDSA",
    image:
      "https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=700&q=80",
  },
];

export const COACHING_STAFF: StaffMember[] = [
  {
    name: "Martín Zanandrea",
    role: "Director Técnico · Primera División",
    since: "Ciclo 2025 - Presente",
  },
  {
    name: "Hernán Panozzo",
    role: "Ayudante de Campo y Coordinador Reserva",
    since: "Ex capitán aurinegro",
  },
  {
    name: "Prof. Julián Capovilla",
    role: "Preparador Físico Principal",
    since: "Alto Rendimiento",
  },
  {
    name: "Gustavo Rigoni",
    role: "Entrenador de Arqueros",
    since: "Plantel Superior e Inferiores",
  },
];

export const OFFICIAL_SPONSORS = [
  { name: "Citricultura del Lago S.A.", tier: "MAIN SPONSOR" },
  { name: "Cooperativa Agrícola Santa Ana", tier: "MAIN SPONSOR" },
  { name: "Termas & Turismo Región Salto Grande", tier: "SPONSOR OFICIAL" },
  { name: "Corralón y Materiales Mandisoví", tier: "SPONSOR OFICIAL" },
  { name: "Transporte Expreso Norte Entrerriano", tier: "PROVEEDOR OFICIAL" },
  { name: "Kuarzo Indumentaria Deportiva", tier: "TECHNICAL PARTNER" },
];

export const INSTAGRAM_FEED = [
  {
    id: "ig-1",
    caption:
      "¡A SEMIFINALES! Ganó el Aurinegro 3-1 en Villa del Rosario y todo Santa Ana festeja. El domingo nos vemos en el 30 de Septiembre 💛🖤 #VamosSantaAna #CSDSA",
    likes: "842",
    comments: "64",
    tag: "PARTIDO",
    image:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "ig-2",
    caption:
      "Así lucen las nuevas luces LED de nuestra casa. Trabajo incansable de la familia aurinegra para seguir creciendo ✨🏟️ #Estadio30DeSeptiembre",
    likes: "619",
    comments: "41",
    tag: "ESTADIO",
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "ig-3",
    caption:
      "¡FINALISTAS! Nuestros pibes de Reserva y Sub-17 van por la gloria anual en la Liga de Chajarí. El futuro es amarillo y negro 🙌⚽",
    likes: "735",
    comments: "53",
    tag: "SEMILLERO",
    image:
      "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "ig-4",
    caption:
      "Nueva camiseta titular 2026/27 disponible en Secretaría del Club. Bastones tradicionales, orgullo de 1939 🔥👕 #PielAurinegra",
    likes: "910",
    comments: "88",
    tag: "TIENDA",
    image:
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=600&q=80",
  },
];
