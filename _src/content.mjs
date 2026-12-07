// =============================================================
//  CONTENIDO DEL PORTAFOLIO — edita aquí y corre: npm run build
//  Cada texto tiene versión { es, en }.
// =============================================================

export const site = {
  url: 'https://REEMPLAZAR.github.io/', // ← se actualiza al publicar en GitHub Pages
  name: 'Paula Vargas Rincón',
  email: 'paulavargas2004.20@gmail.com',
  linkedin: '', // ← pegar la URL de LinkedIn cuando exista (si está vacío, no se muestra)
  instagram: 'https://www.instagram.com/nailscarebypaula/',
  tiktok: '', // ← pegar la URL de TikTok de NailsCareByPaula
  github: '', // ← opcional
  cv: 'cv/Paula-Vargas-Rincon-CV.pdf',
};

export const home = {
  title: { es: 'Paula Vargas Rincón — Fashion Business Portfolio', en: 'Paula Vargas Rincón — Fashion Business Portfolio' },
  description: {
    es: 'Portafolio de Paula Vargas Rincón, estudiante de Negocios Estratégicos de Moda (Universidad Sergio Arboleda × Inexmoda). Estrategia de marca, marketing y negocio para moda y belleza.',
    en: 'Portfolio of Paula Vargas Rincón, Strategic Fashion Business student (Universidad Sergio Arboleda × Inexmoda). Brand strategy, marketing and business for fashion and beauty.',
  },
  meta: [
    { es: 'Portafolio — 2026', en: 'Portfolio — 2026' },
    { es: 'Bogotá, Colombia', en: 'Bogotá, Colombia' },
    { es: 'Disponible para prácticas', en: 'Open to internships' },
  ],
  role: { es: 'Fashion Business <em>Strategist</em>', en: 'Fashion Business <em>Strategist</em>' },
  intro: {
    es: 'Estudiante de Negocios Estratégicos de Moda en la Universidad Sergio Arboleda, en alianza con Inexmoda. Conecto la creatividad de la moda con decisiones de negocio: marca, precio, comunicación y experiencia del cliente.',
    en: 'Strategic Fashion Business student at Universidad Sergio Arboleda, in partnership with Inexmoda. I connect fashion creativity with business decisions: brand, pricing, communication and customer experience.',
  },
  marquee: [
    { es: 'Estrategia de marca', en: 'Brand strategy' },
    { es: 'Pricing y rentabilidad', en: 'Pricing & profitability' },
    { es: 'Gestión de crisis', en: 'Crisis management' },
    { es: 'Marketing digital', en: 'Digital marketing' },
    { es: 'Contenido', en: 'Content' },
    { es: 'Editorial de moda', en: 'Fashion editorial' },
    { es: 'Experiencia del cliente', en: 'Customer experience' },
  ],
  statement: {
    es: 'Una marca de moda vive en dos lugares a la vez: en la <em>imaginación</em> de quien la mira y en los <em>números</em> de quien la sostiene. Mi trabajo es que ambos cuenten la misma historia.',
    en: 'A fashion brand lives in two places at once: in the <em>imagination</em> of those who see it and in the <em>numbers</em> of those who run it. My job is to make both tell the same story.',
  },
  stats: [
    { n: 180, pre: '+', suf: 'K', label: { es: 'Comunidad en TikTok construida con mi propia marca', en: 'TikTok community built with my own brand' } },
    { n: 6, pre: '', suf: '', label: { es: 'Casos de marca, negocio y comunicación', en: 'Brand, business and communication cases' } },
    { n: 5, pre: '', suf: '', label: { es: 'Años emprendiendo con NailsCareByPaula', en: 'Years running NailsCareByPaula' } },
    { n: 2, pre: '', suf: '', label: { es: 'Idiomas: español nativo e inglés B2', en: 'Languages: native Spanish, B2 English' } },
  ],
};

export const filters = [
  { id: 'all', label: { es: 'Todos', en: 'All' } },
  { id: 'marca', label: { es: 'Estrategia de marca', en: 'Brand strategy' } },
  { id: 'negocio', label: { es: 'Negocio y pricing', en: 'Business & pricing' } },
  { id: 'comunicacion', label: { es: 'Comunicación', en: 'Communication' } },
  { id: 'editorial', label: { es: 'Editorial', en: 'Editorial' } },
];

// ---------------- PROYECTOS ----------------
export const projects = [
  {
    slug: 'nailscarebypaula',
    title: { es: 'NailsCare<em>ByPaula</em>', en: 'NailsCare<em>ByPaula</em>' },
    plain: 'NailsCareByPaula',
    cats: ['marca', 'negocio'],
    category: { es: 'Emprendimiento · Marca y e-commerce', en: 'Venture · Brand & e-commerce' },
    tag: { es: 'Emprendimiento propio', en: 'My own venture' },
    cover: 'nails-web-01',
    coverRatio: '169',
    sub: {
      es: 'De un gusto personal a una marca de belleza que vende en toda Colombia.',
      en: 'From a personal passion to a beauty brand that sells across Colombia.',
    },
    meta: [
      { k: { es: 'Marca', en: 'Brand' }, v: { es: 'Nails Care by Paula', en: 'Nails Care by Paula' } },
      { k: { es: 'Tipo', en: 'Type' }, v: { es: 'Emprendimiento propio', en: 'Own venture' } },
      { k: { es: 'Periodo', en: 'Period' }, v: { es: '2021 — hoy', en: '2021 — present' } },
      { k: { es: 'Rol', en: 'Role' }, v: { es: 'Fundadora', en: 'Founder' } },
      { k: { es: 'Comunidad', en: 'Community' }, v: { es: '+180.000 en TikTok', en: '180,000+ on TikTok' } },
    ],
    challenge: {
      es: 'Convertir un gusto personal en una marca de belleza con identidad propia, una comunidad que confíe en ella y un canal que transforme esa confianza en ventas.',
      en: 'Turn a personal passion into a beauty brand with its own identity, a community that trusts it, and a channel that turns that trust into sales.',
    },
    did: [
      { es: 'Diseñé la identidad de marca: logotipo, paleta (rosa, lila, malva, cacao y caramelo) y sistema tipográfico Playfair Display + Poppins.', en: 'Designed the brand identity: logo, palette (pink, lilac, mauve, cocoa and caramel) and a Playfair Display + Poppins type system.' },
      { es: 'Construí una comunidad de más de 180.000 seguidores en TikTok con tutoriales, resultados y consejos de cuidado.', en: 'Built a community of 180,000+ TikTok followers with tutorials, results and nail-care tips.' },
      { es: 'Lancé el e-commerce nailscarebypaula.com con un portafolio de kits entre $35.900 y $49.900 COP y un producto estrella: la base NutriUñas.', en: 'Launched the nailscarebypaula.com store with a kit range from COP 35,900 to 49,900 and a hero product: the NutriUñas base coat.' },
      { es: 'Gestiono la experiencia de la clienta de punta a punta: asesoría y venta por WhatsApp, envíos a toda Colombia en 3 a 5 días hábiles y posventa.', en: 'I run the customer experience end to end: advice and sales via WhatsApp, nationwide shipping in 3–5 business days, and after-sales.' },
    ],
    result: {
      es: 'Una marca que vende: la comunidad digital se convierte en clientas a través de un canal directo, sin intermediarios. Es mi laboratorio de marketing en la vida real.',
      en: 'A brand that sells: the digital community turns into customers through a direct channel, with no middlemen. It is my real-life marketing lab.',
    },
    tools: ['Branding', 'TikTok', 'E-commerce', 'Pricing', 'WhatsApp Business', 'Customer experience'],
    quote: null,
    brandSystem: true,
    gallery: [
      { img: 'nails-web-02', size: 'wide', browser: 'nailscarebypaula.com', cap: { es: 'E-commerce: kits destacados y precios', en: 'E-commerce: featured kits and pricing' } },
      { img: 'nails-01', size: 'half', cap: { es: 'Logotipo', en: 'Logo' } },
      { img: 'nails-02', size: 'half', cap: { es: 'Isotipo y aplicaciones', en: 'Brand mark and applications' } },
    ],
    links: [{ href: 'https://nailscarebypaula.com', label: { es: 'Visitar la tienda', en: 'Visit the store' } }],
  },
  {
    slug: 'santisteban',
    title: { es: 'Santisteban', en: 'Santisteban' },
    plain: 'Santisteban',
    cats: ['marca', 'comunicacion'],
    category: { es: 'Reto Marca Real · Estrategia de marca', en: 'Real Brand Challenge · Brand strategy' },
    tag: { es: 'Marca real', en: 'Real brand' },
    cover: 'santisteban-01',
    coverRatio: '32',
    sub: {
      es: 'Volver relevante una marca de calzado colombiana para la Generación Z, sin cambiar su esencia.',
      en: 'Making a Colombian footwear brand relevant to Gen Z — without changing its essence.',
    },
    meta: [
      { k: { es: 'Marca', en: 'Brand' }, v: { es: 'Santisteban Calzado', en: 'Santisteban Footwear' } },
      { k: { es: 'Tipo', en: 'Type' }, v: { es: 'Reto académico con marca real', en: 'Academic challenge, real brand' } },
      { k: { es: 'Contexto', en: 'Context' }, v: { es: 'Gestión de Moda · U. Sergio Arboleda', en: 'Fashion Management · U. Sergio Arboleda' } },
      { k: { es: 'Rol', en: 'Role' }, v: { es: 'Estrategia de marca y contenido', en: 'Brand & content strategy' } },
      { k: { es: 'Foco', en: 'Focus' }, v: { es: 'B2C · Generación Z', en: 'B2C · Gen Z' } },
    ],
    challenge: {
      es: 'Santisteban ya tenía presencia digital, pero buscaba una imagen más aspiracional y contemporánea. La competencia se diferencia por experiencia, identidad y conexión digital, y la Generación Z conecta con marcas auténticas, visuales y con propósito.',
      en: 'Santisteban already had a digital presence but wanted a more aspirational, contemporary image. Competitors stand out through experience, identity and digital connection — and Gen Z connects with authentic, visual, purpose-driven brands.',
    },
    did: [
      { es: 'Diagnóstico de contexto, competencia y consumidor para detectar la oportunidad: fortalecer el canal B2C con identidad, comunidad y experiencia de compra.', en: 'Context, competitor and consumer diagnosis to find the opportunity: strengthen the B2C channel through identity, community and shopping experience.' },
      { es: 'Estrategia sobre cuatro pilares: identidad, comunidad, omnicanalidad y conversión, con un roadmap de implementación.', en: 'A strategy built on four pillars — identity, community, omnichannel and conversion — with an implementation roadmap.' },
      { es: 'Propuesta de feed y comunicación de marca: producto protagonista, estética editorial y textos que cuentan el oficio.', en: 'Feed and brand communication proposal: product as the hero, editorial aesthetics and copy that tells the craft.' },
      { es: 'Storyboard de contenido animado con el artesano como narrador, para humanizar la marca.', en: 'Storyboard for animated content narrated by the craftsman, to humanize the brand.' },
      { es: 'Rediseño de la experiencia de compra y del empaque para elevar el valor percibido frente a la competencia.', en: 'Redesigned the shopping experience and packaging to raise perceived value against competitors.' },
    ],
    result: {
      es: 'Una hoja de ruta para que Santisteban hable el idioma de una nueva generación, apoyada en lo que ya la hace única: el oficio.',
      en: 'A roadmap for Santisteban to speak the language of a new generation, built on what already makes it unique: craftsmanship.',
    },
    tools: ['Diagnóstico', 'Insights Gen Z', 'Roadmap', 'Social media', 'Storyboard', 'Packaging', 'Customer experience'],
    quote: {
      es: 'La estrategia no busca cambiar la esencia de Santisteban, sino volverla relevante para una nueva generación.',
      en: 'The strategy does not seek to change Santisteban’s essence, but to make it relevant to a new generation.',
    },
    gallery: [
      { img: 'santisteban-01', size: 'wide', cap: { es: 'Portada — Reto Marca Real', en: 'Cover — Real Brand Challenge' } },
      { img: 'santisteban-02', size: 'half', cap: { es: 'Contexto y hallazgos', en: 'Context and findings' } },
      { img: 'santisteban-03', size: 'half', cap: { es: 'Objetivo estratégico', en: 'Strategic objective' } },
      { img: 'santisteban-04', size: 'left', cap: { es: 'Los cuatro pilares', en: 'The four pillars' } },
      { img: 'santisteban-05', size: 'right', cap: { es: 'Identidad', en: 'Identity' } },
      { img: 'santisteban-06', size: 'half', cap: { es: 'Propuesta de feed', en: 'Feed proposal' } },
      { img: 'santisteban-07', size: 'half', cap: { es: 'Comunicación de marca', en: 'Brand communication' } },
      { img: 'santisteban-08', size: 'half', cap: { es: 'Storyboard', en: 'Storyboard' } },
      { img: 'santisteban-09', size: 'half', cap: { es: 'Conversión y empaque', en: 'Conversion and packaging' } },
    ],
    links: [],
  },
  {
    slug: 'undgld',
    title: { es: 'UNDGLD<sup>®</sup>', en: 'UNDGLD<sup>®</sup>' },
    plain: 'UNDGLD®',
    cats: ['negocio'],
    category: { es: 'Pricing y rentabilidad · IA aplicada', en: 'Pricing & profitability · Applied AI' },
    tag: { es: 'Proyecto académico', en: 'Academic project' },
    cover: 'undgld-01',
    coverRatio: '32',
    sub: {
      es: '¿Cómo justificar el precio —o aumentar el margen— sin perder al público joven?',
      en: 'How do you justify the price — or grow the margin — without losing a young audience?',
    },
    meta: [
      { k: { es: 'Marca', en: 'Brand' }, v: { es: 'Undergold (UNDGLD®)', en: 'Undergold (UNDGLD®)' } },
      { k: { es: 'Tipo', en: 'Type' }, v: { es: 'Proyecto académico grupal', en: 'Academic group project' } },
      { k: { es: 'Sector', en: 'Sector' }, v: { es: 'Streetwear colombiano', en: 'Colombian streetwear' } },
      { k: { es: 'Rol', en: 'Role' }, v: { es: 'Análisis y estrategia', en: 'Analysis & strategy' } },
      { k: { es: 'Mercado', en: 'Market' }, v: { es: 'Colombia → EE. UU.', en: 'Colombia → USA' } },
    ],
    challenge: {
      es: 'Undergold vende prendas entre $184.000 y $800.000 COP a un público joven y sensible al precio, en un mercado lleno de streetwear nacional, internacional y fast fashion con descuentos constantes.',
      en: 'Undergold sells garments from COP 184,000 to 800,000 to a young, price-sensitive audience, in a market crowded with local and international streetwear and discount-driven fast fashion.',
    },
    did: [
      { es: 'Analicé la estrategia de precios actual por categoría: camisetas, buzos, pantalones y chaquetas.', en: 'Analyzed the current pricing strategy by category: tees, hoodies, pants and outerwear.' },
      { es: 'Construí el DOFA y el mapa de stakeholders para entender riesgos, aliados y efectos de un aumento de precio.', en: 'Built the SWOT and stakeholder map to understand the risks, allies and effects of a price increase.' },
      { es: 'Definí una meta SMART: entrar a EE. UU. vía e-commerce con precios 15 % superiores, 1,8 % de conversión y margen bruto superior al 55 % en un piloto de cuatro meses.', en: 'Set a SMART goal: enter the US via e-commerce with prices 15% higher, 1.8% conversion and a gross margin above 55% in a four-month pilot.' },
      { es: 'Prioricé las acciones con matriz Eisenhower, cronograma, recursos y KPI.', en: 'Prioritized actions with an Eisenhower matrix, timeline, resources and KPIs.' },
      { es: 'Propuse soluciones con IA y tecnología: un pasaporte digital con QR que justifica el precio premium y un sistema de precios inteligentes por segmento.', en: 'Proposed AI and tech solutions: a QR digital product passport that justifies the premium price, and a smart-pricing system by segment.' },
    ],
    result: {
      es: 'Un plan que defiende el precio con valor percibido —origen, materiales, exclusividad y trazabilidad— en lugar de descuentos que devalúan la marca.',
      en: 'A plan that defends price through perceived value — origin, materials, exclusivity and traceability — instead of discounts that cheapen the brand.',
    },
    tools: ['Pricing', 'DOFA', 'Stakeholders', 'Meta SMART', 'Matriz Eisenhower', 'KPI', 'IA aplicada'],
    quote: null,
    gallery: [
      { img: 'undgld-02', size: 'wide', cap: { es: 'La pregunta de negocio', en: 'The business question' } },
      { img: 'undgld-03', size: 'half', cap: { es: 'Estrategia de precios actual', en: 'Current pricing strategy' } },
      { img: 'undgld-04', size: 'half', cap: { es: 'DOFA', en: 'SWOT' } },
      { img: 'undgld-05', size: 'left', cap: { es: 'Mapa de stakeholders', en: 'Stakeholder map' } },
      { img: 'undgld-06', size: 'right', cap: { es: 'Meta SMART', en: 'SMART goal' } },
      { img: 'undgld-07', size: 'half', cap: { es: 'Matriz Eisenhower', en: 'Eisenhower matrix' } },
      { img: 'undgld-08', size: 'half', cap: { es: 'Pasaporte digital', en: 'Digital product passport' } },
      { img: 'undgld-09', size: 'wide', cap: { es: 'IA para precios inteligentes', en: 'AI for smart pricing' } },
    ],
    links: [],
  },
  {
    slug: 'dfzm',
    title: { es: 'DFZM', en: 'DFZM' },
    plain: 'DFZM',
    cats: ['comunicacion'],
    category: { es: 'Estrategia reputacional · Gestión de crisis', en: 'Reputation strategy · Crisis management' },
    tag: { es: 'Proyecto académico', en: 'Academic project' },
    cover: 'dfzm-02',
    coverRatio: '169',
    sub: {
      es: 'Crecer también es hacerse responsable: transformar exposición en legitimidad.',
      en: 'Growing up also means taking responsibility: turning exposure into legitimacy.',
    },
    meta: [
      { k: { es: 'Caso', en: 'Case' }, v: { es: 'DFZM · “+57”', en: 'DFZM · “+57”' } },
      { k: { es: 'Tipo', en: 'Type' }, v: { es: 'Proyecto académico', en: 'Academic project' } },
      { k: { es: 'Año', en: 'Year' }, v: { es: '2025', en: '2025' } },
      { k: { es: 'Rol', en: 'Role' }, v: { es: 'Estrategia, diseño y desarrollo del sitio', en: 'Strategy, site design & build' } },
      { k: { es: 'Formato', en: 'Format' }, v: { es: 'Sitio editorial interactivo', en: 'Interactive editorial site' } },
    ],
    challenge: {
      es: 'Tras la controversia de “+57” (noviembre de 2024), el artista urbano DFZM —con raíz en Buenaventura y el Pacífico— enfrentaba una crisis de valores: su awareness subió, pero su credibilidad como artista auténtico quedó en riesgo.',
      en: 'After the “+57” controversy (November 2024), urban artist DFZM — rooted in Buenaventura and the Colombian Pacific — faced a values crisis: awareness went up, but his credibility as an authentic artist was at stake.',
    },
    did: [
      { es: 'Clasifiqué la crisis y jerarquicé el daño a la marca personal con el modelo de Aaker: credibilidad (daño crítico), lealtad, asociaciones y awareness.', en: 'Classified the crisis and ranked the damage to the personal brand using Aaker’s model: credibility (critical), loyalty, associations and awareness.' },
      { es: 'Construí el árbol de problemas: causas, problema central —pérdida de legitimidad— y efectos.', en: 'Built the problem tree: root causes, the core problem — loss of legitimacy — and effects.' },
      { es: 'Diseñé un plan por fases —empatía, distinción, perdón/no repetición y “el después”— con responsables, plazos y métricas.', en: 'Designed a phased plan — empathy, distinction, apology/non-repetition and “the after” — with owners, deadlines and metrics.' },
      { es: 'Definí compromisos verificables: protocolo abierto de revisión de letras, respuesta en 24 horas y una alianza con organizaciones de infancia del Pacífico.', en: 'Defined verifiable commitments: an open lyric-review protocol, 24-hour response time and a partnership with Pacific childhood organizations.' },
      { es: 'Presenté la estrategia como un sitio web editorial e interactivo.', en: 'Presented the strategy as an interactive editorial website.' },
    ],
    result: {
      es: 'La intención no borra el impacto. La salida no es una pose: es un proceso medible que devuelve al artista a su raíz.',
      en: 'Intention does not erase impact. The way out is not a pose: it is a measurable process that brings the artist back to his roots.',
    },
    tools: ['Gestión de crisis', 'Modelo de Aaker', 'Árbol de problemas', 'Matriz de prioridades', 'KPI', 'Diseño web'],
    quote: { es: 'La intención no borra el impacto.', en: 'Intention does not erase impact.' },
    gallery: [
      { img: 'dfzm-01', size: 'wide', browser: 'Estrategia reputacional DFZM', cap: { es: 'Portada del sitio', en: 'Site cover' } },
      { img: 'dfzm-03', size: 'wide', browser: 'Diagnóstico', cap: { es: 'Árbol de problemas', en: 'Problem tree' } },
      { img: 'dfzm-04', size: 'half', cap: { es: 'Proceso por fases', en: 'Phased process' } },
      { img: 'dfzm-05', size: 'half', cap: { es: 'Compromisos verificables', en: 'Verifiable commitments' } },
    ],
    links: [{ href: 'https://music-wonder-94588713.figma.site', label: { es: 'Ver el sitio completo', en: 'View the full site' } }],
  },
  {
    slug: 'diesel',
    title: { es: 'Diesel', en: 'Diesel' },
    plain: 'Diesel',
    cats: ['marca', 'comunicacion'],
    category: { es: 'Análisis de marca · Branding', en: 'Brand analysis · Branding' },
    tag: { es: 'Proyecto académico', en: 'Academic project' },
    cover: 'diesel-03',
    coverRatio: '169',
    sub: {
      es: 'Cómo una marca de denim se mantiene rebelde —y relevante— desde 1978.',
      en: 'How a denim brand has stayed rebellious — and relevant — since 1978.',
    },
    meta: [
      { k: { es: 'Marca', en: 'Brand' }, v: { es: 'Diesel', en: 'Diesel' } },
      { k: { es: 'Tipo', en: 'Type' }, v: { es: 'Proyecto académico', en: 'Academic project' } },
      { k: { es: 'Enfoque', en: 'Focus' }, v: { es: 'Identidad y comunicación', en: 'Identity & communication' } },
      { k: { es: 'Rol', en: 'Role' }, v: { es: 'Investigación y análisis', en: 'Research & analysis' } },
      { k: { es: 'Público', en: 'Audience' }, v: { es: '18 — 35 años', en: 'Ages 18–35' } },
    ],
    challenge: {
      es: 'Entender cómo Diesel sostiene una identidad rebelde que la mantiene vigente entre consumidores jóvenes, y cómo se traduce esa identidad en campañas, producto y styling.',
      en: 'Understand how Diesel sustains a rebellious identity that keeps it relevant to young consumers, and how that identity translates into campaigns, product and styling.',
    },
    did: [
      { es: 'Línea de tiempo de la marca: de la fundación de Renzo Rosso en 1978 a la nueva era de Glenn Martens.', en: 'Brand timeline: from Renzo Rosso’s founding in 1978 to Glenn Martens’ new era.' },
      { es: 'Moodboard y paleta de marca con referencias Pantone.', en: 'Moodboard and brand palette with Pantone references.' },
      { es: 'Análisis de campañas icónicas —Be Stupid, Go With the Flaw— y del reboot de Nicola Formichetti.', en: 'Analysis of iconic campaigns — Be Stupid, Go With the Flaw — and Nicola Formichetti’s reboot.' },
      { es: 'Perfil demográfico y psicográfico del público objetivo.', en: 'Demographic and psychographic profile of the target audience.' },
      { es: 'Propuesta de styling y locaciones urbanas en Bogotá.', en: 'Styling proposal and urban locations in Bogotá.' },
    ],
    result: {
      es: 'Diesel no vende denim: vende actitud. Ocupa el espacio entre el lujo y el fast fashion como un premium accesible, sostenido por un storytelling provocador.',
      en: 'Diesel doesn’t sell denim: it sells attitude. It sits between luxury and fast fashion as accessible premium, powered by provocative storytelling.',
    },
    tools: ['Brand heritage', 'Moodboard', 'Pantone', 'Análisis de campañas', 'Buyer persona', 'Styling'],
    quote: { es: 'La imperfección como algo positivo: no tienes que ser perfecto para ser cool.', en: 'Imperfection as a positive: you don’t have to be perfect to be cool.' },
    gallery: [
      { img: 'diesel-01', size: 'half', cap: { es: 'For Successful Living', en: 'For Successful Living' } },
      { img: 'diesel-02', size: 'half', cap: { es: 'Historia de la marca', en: 'Brand history' } },
      { img: 'diesel-03', size: 'wide', cap: { es: 'Moodboard', en: 'Moodboard' } },
      { img: 'diesel-04', size: 'left', cap: { es: 'Paleta Pantone', en: 'Pantone palette' } },
      { img: 'diesel-07', size: 'right', cap: { es: 'Público objetivo', en: 'Target audience' } },
      { img: 'diesel-05', size: 'half', cap: { es: 'Campaña Be Stupid', en: 'Be Stupid campaign' } },
      { img: 'diesel-06', size: 'half', cap: { es: 'Campaña Go With the Flaw', en: 'Go With the Flaw campaign' } },
      { img: 'diesel-11', size: 'half', cap: { es: 'Reboot de Nicola Formichetti', en: 'Nicola Formichetti’s reboot' } },
      { img: 'diesel-09', size: 'half', cap: { es: 'Diferenciación', en: 'Differentiation' } },
      { img: 'diesel-08', size: 'half', cap: { es: 'Styling', en: 'Styling' } },
      { img: 'diesel-10', size: 'half', cap: { es: 'Locaciones en Bogotá', en: 'Locations in Bogotá' } },
    ],
    links: [],
  },
  {
    slug: 'chicos-polo',
    title: { es: '“Chicos <em>Polo</em>”', en: '“Chicos <em>Polo</em>”' },
    plain: 'Chicos Polo',
    cats: ['editorial'],
    category: { es: 'Editorial · Cultura de moda', en: 'Editorial · Fashion culture' },
    tag: { es: 'Artículo', en: 'Article' },
    cover: 'polo-01',
    coverRatio: '45',
    sub: {
      es: 'Por qué la estética preppy funciona en Colombia como un pasaporte social.',
      en: 'Why preppy style works as a social passport in Colombia.',
    },
    meta: [
      { k: { es: 'Formato', en: 'Format' }, v: { es: 'Artículo de revista', en: 'Magazine article' } },
      { k: { es: 'Tipo', en: 'Type' }, v: { es: 'Proyecto académico', en: 'Academic project' } },
      { k: { es: 'Tema', en: 'Topic' }, v: { es: 'Moda y clase social', en: 'Fashion & social class' } },
      { k: { es: 'Rol', en: 'Role' }, v: { es: 'Investigación, redacción y diagramación', en: 'Research, writing & layout' } },
      { k: { es: 'Extensión', en: 'Length' }, v: { es: '10 páginas', en: '10 pages' } },
    ],
    challenge: {
      es: 'En Bogotá, Medellín o Cali basta entrar a un café de especialidad un sábado para reconocerlos: polo de piqué, chinos, mocasines. ¿Qué dice esa estética y por qué pesa tanto un logotipo en el imaginario local?',
      en: 'In Bogotá, Medellín or Cali, you only need to walk into a specialty café on a Saturday to spot them: piqué polo, chinos, loafers. What does this look say, and why does a logo carry so much weight locally?',
    },
    did: [
      { es: 'Investigué el origen del preppy: la Ivy League, la camisa de René Lacoste (1926) y la línea Polo de Ralph Lauren (1972).', en: 'Researched the origins of preppy style: the Ivy League, René Lacoste’s shirt (1926) and Ralph Lauren’s Polo line (1972).' },
      { es: 'Lo leí desde la sociología: Pierre Bourdieu y el gusto como capital simbólico.', en: 'Read it through sociology: Pierre Bourdieu and taste as symbolic capital.' },
      { es: 'Analicé su “tropicalización”: layering en Bogotá, tonos pastel y náuticos en el Caribe y el Valle del Cauca.', en: 'Analyzed its “tropicalization”: layering in Bogotá, pastels and boat shoes on the Caribbean coast and in Valle del Cauca.' },
      { es: 'Escribí, edité y diagramé el artículo en formato de revista.', en: 'Wrote, edited and laid out the piece in magazine format.' },
    ],
    result: {
      es: 'Un texto que demuestra lectura cultural del consumidor: entender por qué la gente compra lo que compra es la base de cualquier estrategia de marca.',
      en: 'A piece that shows cultural reading of the consumer: understanding why people buy what they buy is the foundation of any brand strategy.',
    },
    tools: ['Investigación', 'Sociología del consumo', 'Redacción', 'Edición', 'Diagramación'],
    quote: { es: 'Vestirse de “Chico Polo” no busca gritar riqueza, sino susurrar pertenencia.', en: 'Dressing as a “Chico Polo” isn’t about shouting wealth, but whispering belonging.' },
    gallery: [
      { img: 'polo-01', size: 'third', page: true, cap: { es: 'Página 1 — Apertura', en: 'Page 1 — Opener' } },
      { img: 'polo-02', size: 'third', page: true, cap: { es: 'Página 2 — Origen', en: 'Page 2 — Origins' } },
      { img: 'polo-03', size: 'third', page: true, cap: { es: 'Página 3 — Tropicalización', en: 'Page 3 — Tropicalization' } },
    ],
    links: [],
  },
];

// ---------------- EXPERIENCIA ----------------
export const hershey = {
  badge: { es: 'Experiencia internacional · Estados Unidos', en: 'International experience · United States' },
  role: { es: 'Assistant Team Leader', en: 'Assistant Team Leader' },
  facts: [
    { k: { es: 'Lugar', en: 'Location' }, v: { es: 'Hershey, Pennsylvania', en: 'Hershey, Pennsylvania' } },
    { k: { es: 'Periodo', en: 'Period' }, v: { es: '2025 — 2026', en: '2025 — 2026' } },
    { k: { es: 'Entorno', en: 'Setting' }, v: { es: 'Parque temático de alto volumen', en: 'High-volume theme park' } },
    { k: { es: 'Idioma de trabajo', en: 'Working language' }, v: { es: 'Inglés', en: 'English' } },
  ],
  bullets: [
    { es: 'Apoyé el liderazgo del equipo en una operación internacional de alto volumen, con foco en el servicio.', en: 'Supported team leadership in a high-volume international operation focused on service.' },
    { es: 'Aseguré el cumplimiento de los estándares operativos y la atención efectiva de las necesidades de cada visitante.', en: 'Ensured operating standards were met and every guest’s needs were handled effectively.' },
    { es: 'Fortalecí la comunicación intercultural, la adaptabilidad y el trabajo en equipo en un entorno multicultural.', en: 'Strengthened cross-cultural communication, adaptability and teamwork in a multicultural environment.' },
  ],
};

export const experience = [
  {
    when: { es: '2026 — hoy', en: '2026 — present' },
    title: { es: 'Semillero de Investigación en Gamificación', en: 'Gamification Research Group' },
    org: { es: 'Universidad Sergio Arboleda', en: 'Universidad Sergio Arboleda' },
    text: { es: 'Investigación y análisis sobre cómo la gamificación se aplica a los negocios y a la industria de la moda, con sesiones académicas semanales.', en: 'Research and analysis on how gamification applies to business and the fashion industry, with weekly academic sessions.' },
  },
  {
    when: { es: '2021 — hoy', en: '2021 — present' },
    title: { es: 'Fundadora', en: 'Founder' },
    org: { es: 'NailsCareByPaula · Bogotá', en: 'NailsCareByPaula · Bogotá' },
    text: { es: 'Estrategia de marca y marketing digital, gestión comercial y experiencia del cliente. Comunidad de más de 180.000 seguidores en TikTok y tienda online propia.', en: 'Brand strategy and digital marketing, sales management and customer experience. A 180,000+ TikTok community and its own online store.' },
  },
];

export const education = [
  { when: { es: '2023 — hoy', en: '2023 — present' }, title: { es: 'Negocios Estratégicos de Moda', en: 'Strategic Fashion Business' }, org: { es: 'Universidad Sergio Arboleda × Inexmoda', en: 'Universidad Sergio Arboleda × Inexmoda' } },
  { when: { es: 'Bachillerato', en: 'High school' }, title: { es: 'Bachiller académico', en: 'Academic high-school diploma' }, org: { es: 'Gimnasio San Angelo', en: 'Gimnasio San Angelo' } },
];

// ---------------- SOBRE MÍ ----------------
export const about = {
  lead: {
    es: 'Me interesa el momento en que una marca deja de ser solo estética y se convierte en <em>negocio</em>.',
    en: 'I’m interested in the moment a brand stops being just aesthetics and becomes a <em>business</em>.',
  },
  body: [
    { es: 'Estudio Negocios Estratégicos de Moda en la Universidad Sergio Arboleda, en alianza con Inexmoda. Desde 2021 dirijo NailsCareByPaula, una marca de belleza con tienda online y una comunidad de más de 180.000 personas en TikTok: ahí aprendí que el contenido, el precio y el servicio son una sola conversación.', en: 'I study Strategic Fashion Business at Universidad Sergio Arboleda, in partnership with Inexmoda. Since 2021 I’ve run NailsCareByPaula, a beauty brand with an online store and a community of 180,000+ people on TikTok — where I learned that content, price and service are one single conversation.' },
    { es: 'Trabajé como Assistant Team Leader en Hersheypark, en Estados Unidos, liderando en un entorno internacional de alto volumen. Hoy investigo cómo la gamificación puede transformar la relación entre las marcas de moda y sus clientes.', en: 'I worked as an Assistant Team Leader at Hersheypark in the United States, leading in a high-volume international environment. Today I research how gamification can transform the relationship between fashion brands and their customers.' },
  ],
  facts: [
    { k: { es: 'Formación', en: 'Education' }, v: { es: 'Negocios Estratégicos de Moda', en: 'Strategic Fashion Business' } },
    { k: { es: 'Base', en: 'Based in' }, v: { es: 'Bogotá, Colombia', en: 'Bogotá, Colombia' } },
    { k: { es: 'Idiomas', en: 'Languages' }, v: { es: 'Español nativo · Inglés B2', en: 'Native Spanish · B2 English' } },
    { k: { es: 'Busco', en: 'Looking for' }, v: { es: 'Prácticas en marca, marketing y negocio de moda o belleza', en: 'Internships in fashion or beauty brand, marketing and business' } },
  ],
  card: {
    title: { es: 'Lo que llevo a un equipo', en: 'What I bring to a team' },
    items: [
      { es: 'Criterio de marca y ojo editorial.', en: 'Brand judgment and an editorial eye.' },
      { es: 'Pensamiento de negocio: precio, margen y canal.', en: 'Business thinking: price, margin and channel.' },
      { es: 'Experiencia real vendiendo y atendiendo clientes.', en: 'Real experience selling and serving customers.' },
      { es: 'Contenido que conecta con audiencias jóvenes.', en: 'Content that connects with young audiences.' },
    ],
  },
};

export const skills = [
  { title: { es: 'Estrategia', en: 'Strategy' }, items: [
    { es: 'Desarrollo y gestión de marca', en: 'Brand development & management' },
    { es: 'Pensamiento estratégico', en: 'Strategic thinking' },
    { es: 'Pricing y rentabilidad', en: 'Pricing & profitability' },
    { es: 'Gestión de crisis', en: 'Crisis management' },
  ] },
  { title: { es: 'Marketing', en: 'Marketing' }, items: [
    { es: 'Marketing digital', en: 'Digital marketing' },
    { es: 'Social media y comunidad', en: 'Social media & community' },
    { es: 'Comunicación de marca', en: 'Brand communication' },
    { es: 'Investigación de consumidor', en: 'Consumer research' },
  ] },
  { title: { es: 'Creación', en: 'Creative' }, items: [
    { es: 'Producción y edición de contenido', en: 'Content production & editing' },
    { es: 'Dirección de arte y moodboards', en: 'Art direction & moodboards' },
    { es: 'Redacción editorial', en: 'Editorial writing' },
    { es: 'Creatividad e innovación', en: 'Creativity & innovation' },
  ] },
  { title: { es: 'Herramientas', en: 'Tools' }, items: [
    { es: 'Canva', en: 'Canva' },
    { es: 'Figma', en: 'Figma' },
    { es: 'Excel (intermedio)', en: 'Excel (intermediate)' },
    { es: 'TikTok e Instagram', en: 'TikTok & Instagram' },
  ] },
];
