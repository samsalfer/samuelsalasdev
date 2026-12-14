export const cases = [
  {
    slug:'automatizacion-traslados-hospitalarios',
    label:'Automatización · SADECA',
    title:'El traslado de todos los pacientes del hospital, desde cualquier zona y sin perseguirlo por teléfono.',
    heading:'Cómo coordinar traslados hospitalarios sin encadenar llamadas',
    intro:'En el 30.º Congreso de SADECA presenté la aplicación con la que coordinamos el traslado de todos los pacientes del hospital, desde cualquier zona. Cada traslado deja un registro que el equipo puede consultar.',
    sections:[
      ['¿Qué pasa cuando nadie contesta?', 'Una planta, urgencias o cualquier otra zona pide un traslado. Si nadie coge el teléfono, vuelve a llamar. Si cambia el turno, la siguiente persona necesita saber si alguien se ha hecho cargo. La llamada resuelve una conversación, pero deja al siguiente compañero sin esa información.'],
      ['Una solicitud que acompaña a la tarea', 'La aplicación conecta la petición con los sistemas del hospital. Una vez registrada, el equipo puede consultar a quién se asignó y en qué estado se encuentra. Al terminar el traslado queda constancia de quién lo hizo y cuándo.'],
      ['Qué mediría en una empresa', 'Para una empresa que coordina visitas o reparaciones, empezaría por contar las llamadas que solo sirven para preguntar cómo va algo. Después compararía ese número y el tiempo hasta la asignación antes y después de una prueba con un equipo.']
    ],
    link:'https://es.linkedin.com/posts/samuelsalasf_hablamos-de-ia-en-los-hospitales-pero-activity-7536356578459865088-9HlU',
    source:'Mi publicación sobre SADECA',
    topic:'Automatizar la asignación de tareas'
  },
  {
    slug:'plataforma-estudios-clinicos-epro',
    label:'Producto · Salud digital',
    title:'Más de 100 proyectos de investigación, con apps móviles para pacientes y web para profesionales.',
    heading:'Una aplicación configurable para recoger cuestionarios de pacientes',
    intro:'Diseñé la arquitectura de una plataforma que da soporte a más de 100 proyectos de investigación. Incluye apps móviles para que los pacientes respondan cuestionarios desde casa y una web para los profesionales.',
    sections:[
      ['¿Qué cambia de un estudio a otro?', 'En un estudio de asma se puede preguntar por el control de los síntomas. En rehabilitación cardiaca interesa también el seguimiento del ejercicio. Cambian las preguntas, los plazos y los recordatorios. El mecanismo para presentar una tarea y registrar una respuesta se repite.'],
      ['Qué construí', 'Desarrollé una aplicación web instalable (PWA) conectada a un servidor común. El subdominio identifica el estudio y determina los menús, los cuestionarios y los avisos. El equipo investigador puede configurar formularios y paneles. Mi trabajo se centra en el software, las integraciones y la infraestructura.'],
      ['Cuándo utilizaría esta arquitectura en un producto B2B', 'Si el segundo cliente pide los mismos pasos con otros campos, probaría a configurar esos campos. Si pide otro proceso, primero dibujaría las diferencias. Convertir cada petición en una opción también tiene un coste para quien mantiene el producto.']
    ],
    topic:'Crear una plataforma configurable'
  },
  {
    slug:'ohsiris-despliegue-espacio-datos',
    label:'Infraestructura · OHSIRIS',
    title:'Un comando para instalar un espacio de datos.',
    heading:'Cómo automaticé el despliegue de OHSIRIS en distintos hospitales',
    intro:'En OHSIRIS trabajo en el desarrollo y despliegue de un espacio de datos sanitarios. Reuní los pasos de instalación en un script para poder repetirlos en cada hospital.',
    sections:[
      ['El trabajo que se repite', 'Cada instalación reúne varias bases de datos, servicios web, almacenamiento de ficheros y copias de seguridad. Si cada centro requiere seguir una lista manual, basta con saltarse un paso para que dos instalaciones se comporten de forma distinta.'],
      ['Qué hace ./init-all.sh', 'El script pregunta por la configuración específica del centro y pone en marcha los componentes. Así puedo distinguir qué depende de cada instalación y qué debe mantenerse igual en todos los nodos. También me toca actualizarlos.'],
      ['La pregunta antes de incorporar otro cliente', '¿Podría alguien del equipo instalar el producto sin llamar a quien lo programó? Si hay pasos que solo conoce una persona, empezaría por reproducirlos en un entorno limpio y automatizar los que se repiten.']
    ],
    link:'https://es.linkedin.com/posts/samuelsalasf_llevo-tiempo-trabajando-en-el-espacio-de-activity-7436813807865368576-1Y_2',
    source:'Mi explicación del despliegue',
    topic:'Automatizar despliegues'
  },
  {
    slug:'ia-local-resumen-clinico',
    label:'IA local · Prototipo',
    title:'Un resumen clínico generado en el navegador.',
    heading:'Diraia, un prototipo de IA local para resumir texto clínico',
    intro:'Creé una extensión experimental de Chrome para probar si Gemini Nano podía resumir el texto de una historia clínica dentro del navegador. Diraia fue una prueba de concepto sin uso asistencial.',
    sections:[
      ['Dos formas de ejecutar un modelo local', 'En el hospital trabajo con infraestructura para ejecutar modelos dentro de la red del centro. Para este experimento elegí una alternativa más pequeña. La extensión utiliza el modelo del navegador en el equipo del usuario.'],
      ['Qué quería comprobar', 'Quería averiguar si era posible generar un borrador de resumen sin copiar el texto en una herramienta externa. Mostrar un resumen en pantalla demuestra que el circuito funciona. Quedan por medir las omisiones y los errores de interpretación.'],
      ['Cómo probaría la idea en una empresa', 'Escogería un tipo de documento, por ejemplo partes de mantenimiento, y prepararía ejemplos ficticios con el resultado esperado. Compararía qué datos omite el modelo, cuáles inventa y cuánto tarda una persona en revisar la respuesta antes de decidir si compensa integrarlo.']
    ],
    link:'https://es.linkedin.com/posts/samuelsalasf_un-prototipo-puede-funcionar-perfectamente-activity-7487782703140937728-7umg',
    source:'Mi publicación sobre los límites de un prototipo',
    topic:'Probar IA local con documentos'
  }
];
export const casePath = (slug:string) => '/proyectos/' + slug + '/';
