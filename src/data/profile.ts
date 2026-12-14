// Fuente única del perfil. Copiado de LinkedIn (13-12-2026) + proyectos públicos.
// Edita aquí; las páginas se generan solas.

export const site = {
  url: 'https://samuelsalas.dev/',
  linkedin: 'https://www.linkedin.com/in/samuelsalasf/',
  email: 'info@samuelsalas.dev',
};

export const profile = {
  name: 'Samuel Salas Fernández',
  alias: 'Samu Salas',
  initials: 'SS',
  headline: 'Ingeniero de software | Creo productos digitales · HealthTech · IA',
  location: 'Sevilla, Andalucía, España',
  current: 'Unidad de Innovación & Análisis de datos',
  education: 'Universidad de Sevilla',
  // Pon una foto en /public/avatar.jpg y cambia esto a '/avatar.jpg'
  avatar: null as string | null,
  about: [
    'Desarrollo productos digitales para salud e investigación clínica, con foco en aplicaciones que puedan mantenerse, reutilizarse y evolucionar.',
    'Trabajo en soluciones para recoger y gestionar información clínica, facilitar el seguimiento de pacientes y apoyar la investigación. Me interesa conectar las necesidades de profesionales y pacientes con decisiones concretas de producto y arquitectura.',
    'Exploro la IA aplicada al entorno sanitario, prestando atención a la privacidad, la integración y los límites de cada solución. Aquí comparto proyectos y aprendizajes sobre software, salud digital y construcción de producto.',
  ],
  topics: ['#SaludDigital', '#HealthTech', '#IA', '#IALocal', '#ePRO', '#EspaciosDeDatos', '#Producto'],
};

export type Experience = {
  role: string;
  org: string;
  type?: string;
  start: string;
  end: string;
  duration: string;
  location?: string;
  description?: string[];
  skills: string[];
};

export const experience: Experience[] = [
  {
    role: 'Ingeniero de software | Salud digital',
    org: 'Unidad de Innovación & Análisis de datos',
    start: 'mar. 2017',
    end: 'actualidad',
    duration: '9 años 10 meses',
    location: 'Sevilla y alrededores',
    description: [
      'Perfil técnico de la unidad: diseño y desarrollo de aplicaciones para recogida de datos clínicos, seguimiento de pacientes e investigación.',
      'PWA configurable sobre un único backend para recoger ePROs y hacer seguimiento remoto en estudios clínicos.',
      'Infraestructura de IA local: servidor con GPU dentro de la red del hospital y modelos open source.',
      'Desarrollo en proyectos de espacios de datos sanitarios y análisis federado (OHSIRIS, IDERHA, CARAMEL) y administración de servidores en EUCAIM y VOLABIOS.',
    ],
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'Docker', 'PWA', 'IA local'],
  },
  {
    role: 'Mentor Full Stack',
    org: '4Geeks Academy',
    start: 'sept. 2022',
    end: 'feb. 2023',
    duration: '6 meses',
    skills: ['HTML5', 'CSS', 'Bootstrap', 'React', 'JavaScript', 'Python', 'Flask', 'MySQL'],
  },
  {
    role: 'Ingeniero de software',
    org: 'Digitalica Salud S.L.',
    start: 'oct. 2015',
    end: 'oct. 2016',
    duration: '1 año 1 mes',
    skills: ['Java', 'Hibernate', 'RapidMiner'],
  },
  {
    role: 'Analista programador',
    org: 'Ayuntamiento de Gines',
    type: 'Prácticas',
    start: 'abr. 2010',
    end: 'jun. 2010',
    duration: '3 meses',
    skills: [],
  },
  {
    role: 'Técnico informático',
    org: 'Cibernet Solutions',
    type: 'Prácticas',
    start: 'abr. 2008',
    end: 'jun. 2008',
    duration: '3 meses',
    skills: [],
  },
];

export const education = [
  { school: 'Universidad de Sevilla', degree: 'Grado en Ingeniería Informática – Ingeniería del Software', years: '2010 – 2015' },
  { school: 'IES Majuelo', degree: 'Técnico Superior en Desarrollo de Aplicaciones Informáticas', years: '2008 – 2010' },
  { school: 'IES Alixar', degree: 'Técnico en Explotación de Sistemas Informáticos', years: '2006 – 2008' },
];

export type Project = { name: string; kind: 'producto' | 'investigación'; summary: string; outcome?: string; role?: string; tags: string[]; link?: string };

export const projects: Project[] = [
  {
    name: 'PWA configurable para estudios clínicos',
    kind: 'producto',
    outcome: 'Una sola app para todos los estudios.',
    summary: 'Una sola app y un único backend para todos los estudios. El subdominio decide nombre, colores, menús, cuestionarios y reglas de notificación. El paciente la instala desde el navegador y completa sus ePROs desde casa.',
    tags: ['ePRO', 'PWA', 'Seguimiento remoto'],
  },
  {
    name: 'App de traslados para celadores',
    kind: 'producto',
    outcome: 'Traslados coordinados, sin llamadas.',
    summary: 'Integra el trabajo de los celadores en el ecosistema digital del hospital: tareas coordinadas, trazabilidad y datos, sin llamadas innecesarias. Presentada en el 30.º Congreso de SADECA.',
    tags: ['Gestión hospitalaria', 'Procesos'],
  },
  {
    name: '“Diraia”, copiloto de resumen clínico',
    kind: 'producto',
    outcome: 'Resumen de la historia en segundos.',
    summary: 'Extensión de Chrome que captura la historia que ya está en pantalla y genera un resumen orientado a la consulta con Gemini Nano o un modelo local. Los datos no salen del entorno hospitalario.',
    tags: ['IA local', 'Chrome', 'Gemini Nano'],
  },
  {
    name: 'Chatbot educativo para pacientes',
    kind: 'producto',
    outcome: 'Dudas resueltas en WhatsApp, 24/7.',
    summary: 'Asistente en las apps y en WhatsApp que resuelve dudas sobre los materiales educativos, con BuilderBot y modelos de IA en local.',
    tags: ['IA local', 'WhatsApp', 'Pacientes'],
  },
  {
    name: 'OHSIRIS',
    kind: 'investigación',
    summary: 'Espacio nacional de datos sanitarios con acceso federado: 7 hospitales y centros de 6 comunidades autónomas.',
    role: 'Desarrollo',
    tags: ['Espacio de datos', 'Análisis federado', 'EHDS'],
    link: 'https://ohsiris.innovacionsalud.org/que-es-ohsiris/',
  },
  {
    name: 'IDERHA',
    kind: 'investigación',
    summary: 'Plataforma europea para el acceso seguro y el análisis de datos de salud heterogéneos, con el cáncer de pulmón como caso de uso (IHI).',
    role: 'Desarrollo',
    tags: ['OMOP', 'Compute-to-data'],
    link: 'https://cordis.europa.eu/project/id/101112135',
  },
  {
    name: 'CARAMEL',
    kind: 'investigación',
    summary: 'Prevención cardiovascular personalizada para mujeres de 40 a 60 años con IA multimodal y una app de autoevaluación (Horizon Europe).',
    role: 'Desarrollo',
    tags: ['IA', 'App de pacientes'],
    link: 'https://cordis.europa.eu/project/id/101156210',
  },
  {
    name: 'GeoHealth',
    kind: 'investigación',
    summary: 'Integración de datos ambientales georreferenciados (contaminación, alérgenos, entorno) para investigación clínica respiratoria y oncológica.',
    role: 'Desarrollo',
    tags: ['Datos abiertos', 'Geodatos'],
  },
  {
    name: 'TECIPOT',
    kind: 'investigación',
    summary: 'Lean Healthcare y tecnología para optimizar traslados y altas hospitalarias. Premio Novartis-IESE a la excelencia en gestión sanitaria.',
    role: 'Desarrollo · coautor',
    tags: ['Lean', 'Procesos'],
    link: 'https://www.researchgate.net/publication/361141813_TECIPOT_Study_for_the_Evaluation_of_New_Technologies_and_Process_Engineering_Applied_to_the_Optimization_of_Hospital_Transfers',
  },
  {
    name: 'EUCAIM',
    kind: 'investigación',
    summary: 'Federación europea de imagen oncológica (Cancer Image Europe).',
    role: 'Administración de servidores',
    tags: ['Imagen médica', 'Infraestructura'],
  },
  {
    name: 'VOLABIOS',
    kind: 'investigación',
    summary: 'Biomarcadores volátiles para el diagnóstico precoz de la esquizofrenia (Horizon Europe).',
    role: 'Administración de servidores',
    tags: ['Infraestructura'],
  },
];

export const skills = {
  'Salud digital': ['ePRO / PROMs', 'Seguimiento remoto de pacientes', 'Espacios de datos sanitarios', 'Análisis federado', 'EHDS'],
  'IA': ['IA local / privada', 'LLMs open source', 'Ollama', 'Gemini Nano', 'Chatbots'],
  'Desarrollo': ['JavaScript', 'React', 'Node.js', 'Python', 'Flask', 'Java', 'MySQL', 'PWA', 'Docker'],
};

export const honors = [
  { title: 'Premio Novartis-IESE a la excelencia en gestión sanitaria', detail: 'Proyecto TECIPOT (equipo HUVM)' },
  { title: 'Ponencia en el 30.º Congreso de SADECA', detail: 'App para integrar a los celadores en el ecosistema digital del hospital' },
  { title: 'Publicación: TECIPOT Study', detail: 'Evaluación de nuevas tecnologías e ingeniería de procesos aplicadas a traslados hospitalarios (coautor)' },
];

export type Post = {
  slug: string;
  date?: string; // ISO aproximada
  title: string;
  body: string;
  tags: string[];
  featured?: boolean;
};

export const posts: Post[] = [
  {
    slug: 'celadores-traslados-sin-llamadas',
    date: '2026-12-09',
    title: 'Hablamos de IA en los hospitales, pero para trasladar a un paciente seguimos llamando por teléfono',
    tags: ['Gestión hospitalaria', 'Procesos'],
    body: `Hablamos de IA en los hospitales, pero para trasladar a un paciente seguimos llamando por teléfono.

Y si nadie contesta, volvemos a llamar.

En el 30.º Congreso de SADECA presenté una aplicación para integrar el trabajo de los celadores en el ecosistema digital del hospital. Sin llamadas innecesarias, con tareas coordinadas, trazabilidad y datos que permitan entender qué está ocurriendo.

No es otra app más. Es conectar un proceso esencial con los sistemas de información que ya existen.

A veces innovar no es meter la tecnología más avanzada. Es resolver lo que hemos terminado normalizando.`,
  },
  {
    slug: 'espacio-de-datos-es-un-acuerdo',
    date: '2026-10-13',
    title: 'Un espacio de datos no es un sitio. Es un acuerdo',
    tags: ['Espacios de datos'],
    body: `Un espacio de datos no es un sitio. Es un acuerdo.

Cada uno guarda sus datos y decide con quién los comparte.`,
  },
  {
    slug: 'mixo-video-de-producto-con-ia',
    date: '2026-10-06',
    title: 'Mixo: un vídeo de producto completo generado con código',
    tags: ['Prototipado', 'IA', 'Producto'],
    body: `Esta semana me he salido un poco de mi terreno.
Por complementar la parte de software y crear algo que se pueda tocar, estoy desarrollando Mixo, un pequeño compañero de escritorio con pantalla y expresiones.

Quería comprobar hasta dónde llega hoy la IA creando un vídeo de producto completo. La animación, las ilustraciones y los efectos de sonido están generados con código a partir de un guion que escribí yo, sin editor de vídeo ni software de animación.

Me llevo tres ideas que aplican directamente a la tecnología sanitaria:

1. Una idea por bloque. El vídeo funciona porque cada escena cuenta una sola cosa. Lo mismo vale para una pantalla clínica o un informe: cuanto menos ruido, mejores decisiones.
2. No vender lo que el producto no hace. En salud, comunicar exactamente lo que hace una tecnología, ni más ni menos, no es un detalle de marketing. Es una cuestión de confianza y de seguridad.
3. Prototipar para comunicar ya es casi inmediato. Poder enseñar un concepto antes de desarrollarlo, ya sea una app para pacientes o un nuevo flujo clínico, es una forma muy barata de validarlo con quienes lo van a usar.

Ahora estoy deseando aplicarlo a los conceptos complejos con los que trabajamos en investigación. Hay ideas que cuesta explicar con palabras y que se entienden mucho mejor cuando se ven.`,
  },
  {
    slug: 'una-pwa-para-todos-los-estudios-clinicos',
    date: '2026-08-15',
    title: 'Cada estudio clínico parece necesitar su propia app. Pero no',
    tags: ['ePRO', 'PWA', 'Investigación clínica'],
    featured: true,
    body: `Cada estudio clínico parece necesitar su propia app.

Cambian el nombre, el logo, los cuestionarios, las fechas y las notificaciones. Podríamos desarrollar una aplicación distinta cada vez.

Pero no.

Hemos construido una misma PWA configurable sobre un único backend.

El paciente recibe un enlace, la instala (si quiere) desde el navegador y ve una app con la identidad de su estudio. Cuando toca, puede completar sus cuestionarios desde el móvil y desde casa.

En algunos estudios también integramos datos de dispositivos de monitorización. Todo dentro del protocolo aprobado por el comité de ética y con el consentimiento del paciente.

Por debajo, el subdominio decide qué nombre, colores, menús, formularios y reglas de notificación debe cargar.

Lo importante no es que sea una PWA. Es no tener que construir lo mismo otra vez para cada estudio.

¿Necesitas recoger ePROs y hacer seguimiento remoto de pacientes en un estudio de investigación?`,
  },
  {
    slug: 'del-prototipo-al-paciente',
    date: '2026-08-10',
    title: 'Un prototipo puede funcionar perfectamente y seguir muy lejos de un paciente',
    tags: ['IA', 'Producto sanitario', 'Regulación'],
    body: `Un prototipo puede funcionar perfectamente y seguir estando muy lejos de poder usarse con un paciente.

Un profesional ve un problema que se repite. Nosotros encontramos un patrón. El modelo empieza a acertar y aparece la sensación de que podría ayudar a alguien. El prototipo funciona. La IA ya corre dentro del hospital. Te crees que lo difícil está hecho.

¿Y esto lo usamos mañana con una persona real?

Definir para qué sirve y qué pasa cuando falla. Si es producto sanitario y de qué clase. Marcado CE. Proteger datos, evaluar impacto, pasar por ética, generar evidencia clínica. Ciberseguridad, trazabilidad, supervisión humana de verdad (no un botón de aceptar), integración, formación, vigilancia. Y ojo, esto es solo el resumen.

¿Que corre en local y el dato no sale? Estupendo. No te quita ni una casilla. Reduce un riesgo y te deja otros cuarenta.

Y no es burocracia por joder (los tiempos sí 😝). Detrás de cada predicción hay una persona esperando un diagnóstico y un profesional que va a fiarse de ella.

Por eso el modelo es la parte pequeña. La demo de una tarde impresiona en LinkedIn. Llegar a un paciente es otra liga.`,
  },
  {
    slug: 'que-el-dato-no-salga-ia-local-hospital',
    date: '2026-08-05',
    title: '“Que el dato no salga” no lo ha inventado la IA',
    tags: ['IA local', 'Privacidad', 'Infraestructura'],
    featured: true,
    body: `En los hospitales llevamos décadas haciendo software a medida. No por gusto, sino porque el tratamiento de los datos clínicos exige un nivel de control muy alto y, durante años, la solución más habitual fue mantener todo dentro del hospital.

El debate sobre "que el dato no salga" no lo ha inventado la IA. Lo que sí cambia con la IA es el coste de cumplir esa premisa. Antes bastaba un servidor. Ahora necesitas GPUs, mucha más infraestructura y mucho más presupuesto para ejecutar modelos potentes en local.

Por eso ves tantos asistentes que resumen la consulta de maravilla y nunca dicen a qué nube mandan los datos. Sale más barato usar la nube que montar toda la infraestructura dentro.

Nosotros decidimos invertir en un servidor propio con GPU dentro de la red del hospital, modelos open source en local y total libertad para elegir. Con sus desventajas: los modelos abiertos todavía van por detrás de los mejores modelos comerciales, y el mantenimiento y la escalabilidad no vienen solos.`,
  },
  {
    slug: 'diraia-copiloto-resumen-clinico',
    date: '2026-08-01',
    title: '“Diraia”: un copiloto de resumen clínico en una tarde',
    tags: ['IA local', 'Chrome', 'Historia clínica'],
    featured: true,
    body: `Ayer hice "Diraia" (el nombre es broma). Un copiloto de resumen clínico para Diraya en una tarde. Una extensión de Chrome.

Mientras navegas por la historia del paciente va capturando el texto que ya tienes en pantalla: antecedentes, medicación, alergias, analíticas. Al terminar genera un resumen orientado a la consulta: problemas activos, alertas, pendientes...

La parte interesante es dónde corre la IA. El resumen lo hace Gemini Nano, el modelo que Chrome trae de serie, y te permite cambiarlo a un modelo local desplegado en tu red si lo necesitas. Los datos no salen del entorno hospitalario en ningún momento. Sin APIs externas ni nubes de terceros.

No hace falta esperar a una integración total ni a una gran plataforma corporativa. El navegador ya ve la información y los modelos ya corren en local. Solo hay que unir las piezas.

¿Qué otro problema del día a día resolverías con algo así de simple?`,
  },
  {
    slug: 'el-mvp-te-obliga-a-salir-al-mercado',
    date: '2026-06-15',
    title: 'El MVP no es el producto perfecto',
    tags: ['Producto', 'MVP'],
    body: `Siempre que arranco un proyecto nuevo me pasa lo mismo.

"Con un poquito más ya quedaría perfecto para la siguiente fase."

Y así pasa el tiempo y nada. Mientras tanto, sin mercado, sin clientes, sin saber si esto le importa a alguien.

Lo más duro para un técnico es aceptar que da igual lo bien que esté construido si no has salido a venderlo.

El MVP no es el producto perfecto. Es el que te fuerza a enfrentarte al mercado antes de que sea demasiado tarde.`,
  },
  {
    slug: 'claude-code-en-telegram',
    date: '2026-04-15',
    title: 'Conecté Claude Code a Telegram. ¿Y ahora qué?',
    tags: ['IA', 'Herramientas'],
    body: `Hoy conecté Claude Code a Telegram. Cómo se monta:

1. Abre @BotFather en Telegram, crea un bot con /newbot y guarda el token.
2. En Claude Code instala el plugin: /plugin install telegram@claude-plugins-official
3. Configura tu token: /telegram:configure <token>
4. Reinicia con el canal activo: claude --channels plugin:telegram@claude-plugins-official
5. Manda cualquier mensaje a tu bot; te dará un código de emparejamiento. Ejecútalo en Claude Code y listo.

Ahora tienes una IA con acceso a tu terminal en el bolsillo. Puedes pedirle que ejecute código, consulte datos o automatice procesos desde el móvil, desde cualquier sitio.

La pregunta es si esto nos va a dar más productividad real o simplemente otra cosa que mirar en el móvil con sensación de estar haciendo algo.`,
  },
  {
    slug: 'automatizacion-procesos-administrativos-salud',
    title: 'La revolución menos visible de la IA en salud: la gestión',
    tags: ['Automatización', 'Gestión sanitaria'],
    featured: true,
    body: `Cuando hablamos de inteligencia artificial en salud, la mayoría piensa en diagnósticos automáticos, análisis de imágenes médicas o asistencia clínica avanzada. Pero hay otra revolución más simple, menos visible, pero igual o más transformadora: la automatización de los procesos administrativos y de gestión.

El problema que no vemos (pero sufrimos). Trabajando en un hospital público, veo a diario cómo la carga administrativa consume recursos, genera ineficiencias y afecta a la calidad del servicio. Gran parte del sistema sigue operando con procesos manuales, repetitivos y propensos a errores.

Gestión de turnos y citas. Ahora un equipo revisa listas, llama por teléfono y registra a mano. Con automatización se analiza la disponibilidad en tiempo real, se asignan citas y se notifica por WhatsApp, SMS o correo, incluso dejando que el paciente elija la fecha.

Codificación de historias clínicas. Ahora los diagnósticos se escriben en texto libre y un equipo los codifica a mano. Con NLP se pueden interpretar y codificar en tiempo real.

Facturación a terceros. Se pierden registros y costes que deberían cubrir aseguradoras acaban en la sanidad pública. Con IA se identifica qué facturar, se verifican coberturas y se generan las facturas.

No se trata solo de hacer las cosas más rápido, sino de liberar a los profesionales de tareas mecánicas para que puedan centrarse en lo importante: el cuidado de los pacientes.`,
  },
  {
    slug: 'chatbot-educativo-pacientes-ia-local',
    title: 'Materiales educativos que los pacientes sí entienden',
    tags: ['IA local', 'Pacientes', 'WhatsApp'],
    body: `Dentro de nuestros proyectos de investigación e innovación hemos encontrado una manera de hacer que los materiales educativos para el paciente sean mucho más accesibles.

Antes se entregaban montones de documentos llenos de datos importantes, pero también complicados. No es de extrañar que muchos no los entendieran o ni siquiera los leyeran.

Ahora, utilizando BuilderBot y modelos de IA en local, además de seguir ofreciendo toda la documentación, hemos implementado un chatbot que los pacientes pueden usar tanto en nuestras apps como en WhatsApp. Responde de forma clara y directa a cualquier duda sobre la información que les damos, sin entrar en detalles clínicos personales.

El resultado: pacientes más informados, más seguros y que entienden mejor su enfermedad.`,
  },
  {
    slug: 'ollama-docker-ia-local-3-pasos',
    title: 'IA local con Ollama y Docker en 3 pasos',
    tags: ['IA local', 'Privacidad', 'Docker'],
    body: `Algunos investigadores y empresas han comprometido la privacidad de pacientes al enviar datos sensibles a plataformas externas como ChatGPT.

Quizá no sabían lo fácil que resulta montar un entorno local con modelos open source. Puedes hacer prácticamente las mismas tareas, con los datos seguros y bajo tu control.

1. Instala Docker.
2. Descarga y arranca Ollama: docker pull ollama/ollama y después docker run -d -v ollama:/root/.ollama -p 11434:11434 --name ollama ollama/ollama
3. Ejecuta el modelo que prefieras: docker exec -it ollama ollama run llama3

Ya puedes hacer peticiones a tu modelo local.`,
  },
];

export const sortedPosts = [...posts].sort((a, b) => (b.date ?? '0').localeCompare(a.date ?? '0'));

export function formatDate(iso?: string) {
  if (!iso) return '';
  return new Date(iso + 'T12:00:00').toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
}

export function excerpt(text: string, n = 220) {
  const flat = text.replace(/\s+/g, ' ').trim();
  return flat.length > n ? flat.slice(0, n).replace(/\s\S*$/, '') + '…' : flat;
}

export function slugify(s: string) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[“”"]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export const personLd = {
  '@type': 'Person',
  '@id': `${site.url}#person`,
  name: profile.name,
  alternateName: profile.alias,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: 'Ingeniero de software',
  description: profile.about[0],
  address: { '@type': 'PostalAddress', addressLocality: 'Sevilla', addressRegion: 'Andalucía', addressCountry: 'ES' },
  worksFor: { '@type': 'Organization', name: experience[0].org },
  alumniOf: education.map((e) => ({ '@type': 'EducationalOrganization', name: e.school })),
  knowsAbout: [...Object.values(skills).flat(), 'Investigación clínica', 'Seguimiento digital de pacientes'],
  award: honors.filter((h) => h.title.startsWith('Premio')).map((h) => h.title),
  hasCredential: education.map((e) => ({ '@type': 'EducationalOccupationalCredential', name: e.degree, recognizedBy: { '@type': 'EducationalOrganization', name: e.school } })),
  sameAs: [site.linkedin],
};

export const services = [
  {
    name: 'Mejora de procesos y automatización de flujos de trabajo',
    summary: 'Detecto dónde se pierde tiempo (llamadas, papel, hojas de cálculo, tareas repetidas) y lo convierto en flujos digitales con asignación automática, avisos y trazabilidad. Ejemplo: traslados de pacientes coordinados desde el móvil, sin llamadas.',
  },
  {
    name: 'Apps de seguimiento de pacientes y ePROs para estudios clínicos',
    summary: 'Una app web instalable (PWA) con la identidad de tu estudio: cuestionarios PROM, recordatorios, integración con dispositivos y panel para el equipo investigador. Dentro del protocolo aprobado por el comité de ética.',
  },
  {
    name: 'IA privada y local para empresas y entornos sanitarios',
    summary: 'Modelos open source desplegados en tu propia infraestructura o en el navegador, para resumir, clasificar o responder sin que los datos sensibles salgan de tu organización.',
  },
  {
    name: 'Desarrollo de productos digitales',
    summary: 'De la necesidad del equipo o del cliente a un producto que se pueda mantener: arquitectura, integración con los sistemas existentes y datos útiles para decidir.',
  },
];

export const faq = [
  {
    q: '¿Quién es Samuel Salas Fernández?',
    a: 'Ingeniero de software en Sevilla con más de 10 años de experiencia en mejora de procesos, producto digital e IA aplicada. Desde 2017 desarrolla software para investigación clínica y gestión hospitalaria en una unidad de innovación y análisis de datos sanitarios, y participa en proyectos europeos de espacios de datos como OHSIRIS, IDERHA y CARAMEL.',
  },
  {
    q: '¿Cómo se mejora un proceso con tecnología?',
    a: 'Primero se observa el proceso real: quién pide qué, por qué canal y dónde se espera. Después se sustituyen las llamadas, el papel y las hojas de cálculo por un flujo digital con tareas asignadas, avisos automáticos y datos de cada paso. Se prueba con usuarios reales en un piloto y se integra con los sistemas que ya existen.',
  },
  {
    q: '¿Qué es un ePRO y cómo se recoge en un estudio clínico?',
    a: 'Un ePRO es un resultado reportado por el paciente (Patient-Reported Outcome) recogido en formato electrónico. Lo habitual es una app o web donde el paciente completa cuestionarios validados desde casa, en las fechas que marca el protocolo, y los datos llegan directamente al equipo investigador.',
  },
  {
    q: '¿Hace falta una app distinta para cada estudio clínico?',
    a: 'No. Una sola aplicación web progresiva (PWA) configurable sobre un único backend puede adoptar el nombre, los colores, los cuestionarios y las reglas de notificación de cada estudio, lo que reduce tiempo y coste de puesta en marcha.',
  },
  {
    q: '¿Se puede usar IA en un hospital sin enviar datos a la nube?',
    a: 'Sí. Se pueden ejecutar modelos open source en un servidor con GPU dentro de la red del hospital o modelos pequeños directamente en el navegador. Los datos no salen del centro, aunque eso no elimina el resto de requisitos: evaluación de impacto, ética, ciberseguridad y, si aplica, marcado CE como producto sanitario.',
  },
  {
    q: '¿Cómo contactar con Samuel Salas?',
    a: 'Por email en info@samuelsalas.dev o por LinkedIn en linkedin.com/in/samuelsalasf.',
  },
];
