// Contenido de la Carrera Vivamus-Merco 2027.
// Cambia aquí fechas, precios, enlaces y textos sin tocar los componentes.

export const EVENTO = {
  edicion: 16,
  fechaLarga: 'Domingo 31 de octubre de 2027',
  fechaCorta: 'Domingo 31 de octubre 2027',
  lugar: 'Plaza Zaragoza',
  direccionSalida: 'Plaza Zaragoza (Zaragoza y Ocampo, Centro, Monterrey)',
  recorrido: 'circuito Vía Deportiva',
  entregaKits: 'Sábado 30 de octubre de 2027 · 9:00 a. m. a 4:00 p. m. · Explanada del Palacio Municipal, Centro',
  cupo: '3,750',
  // Cuando abran las inscripciones, cambia a true para activar los botones de inscripción.
  inscripcionesAbiertas: false,
};

export const PRECIOS = {
  regular: '$400',
  extemporanea: '$450',
  conCausa: '$1,000',
  // Regular hasta un día antes de que empiece la extemporánea (un mes antes de la carrera).
  regularHasta: 'Hasta el 30 de septiembre',
  extemporaneaDesde: 'Desde el 1 de octubre hasta agotar lugares',
  conCausaHasta: 'Hasta agotar lugares',
};

export const LINKS = {
  inscripcion: 'https://www.asdeporte.com/evento/carrera-vivamus-merco-asv/datos-del-evento',
  superacionJuvenil: 'https://www.superacionjuvenil.org',
  instagram: 'https://www.instagram.com/carrera_vivamus/',
  sitio: 'https://www.vivamus.org.mx',
  avisoPrivacidad: '#',
};

export const CONTACTO = {
  correo: 'carrera@superacionjuvenil.org',
  telefono: '81 2429 6198',
  telefonoLink: 'tel:+528124296198',
  direccion: 'Loma Redonda #1517, Col. Loma Larga, Monterrey, N. L., C.P. 64710',
  instagram: '@carrera_vivamus',
};

export const TABS = [
  { id: 'inicio', label: 'INICIO', nombre: 'Inicio' },
  { id: 'carrera', label: 'LA CARRERA', nombre: 'La carrera' },
  { id: 'causa', label: 'CORRE CON CAUSA', nombre: 'Corre con causa' },
  { id: 'voluntarios', label: 'VOLUNTARIOS', nombre: 'Voluntarios' },
  { id: 'aliados', label: 'ALIADOS', nombre: 'Aliados' },
  { id: 'preguntas', label: 'PREGUNTAS', nombre: 'Preguntas' },
  { id: 'contacto', label: 'CONTACTO', nombre: 'Contacto' },
];

export const KIT = [
  { nombre: 'Playera oficial', general: true },
  { nombre: 'Número de corredor', general: true },
  { nombre: 'Banner «Yo corro por…»', general: true },
  { nombre: 'Medalla conmemorativa', general: true },
  { nombre: 'Kit de recuperación', general: true },
  { nombre: 'Chip desechable', general: true },
  { nombre: 'Playera edición limitada', general: false },
  { nombre: 'Zona exclusiva', general: false },
];

export const GALERIA = [
  { src: '/img/luchador.jpg', alt: 'Corredor con máscara de luchador azul sonriendo', pos: '45% 20%', etiqueta: 'Aquí todos son bienvenidos', grande: true },
  { src: '/img/amigas.jpg', alt: 'Dos jóvenes caminando y riendo bajo la lluvia', pos: 'center 25%' },
  { src: '/img/paz.jpg', alt: 'Corredora sonriente con su número 3033', pos: 'center 20%' },
  { src: '/img/pareja.jpg', alt: 'Dos jóvenes caminando y riendo en la ruta', pos: 'center 30%', ancho: true },
  { texto: 'Porras en todo el recorrido' },
  { src: '/img/anye.jpg', alt: 'Pareja de corredores sonriendo a la cámara', pos: 'center 20%' },
  { src: '/img/senal-paz.jpg', alt: 'Corredora haciendo la señal de paz', pos: 'center 20%' },
];

export const FAQS = [
  { q: '¿Cuándo y dónde es la carrera?', a: 'El domingo 31 de octubre de 2027 en Plaza Zaragoza (Zaragoza y Ocampo, Centro, Monterrey). El 10K sale a las 7:00 a. m. y el 5K a las 7:20 a. m., por el circuito Vía Deportiva.' },
  { q: '¿Cuánto cuesta y dónde me inscribo?', a: 'Las inscripciones todavía no están abiertas; las anunciaremos en Instagram (@carrera_vivamus) y aquí. Serán en asdeporte.com. Corredor general: $400 en precio regular (hasta el 30 de septiembre) y $450 en extemporánea (desde el 1 de octubre). Corredor con causa: $1,000. La inscripción en línea tiene comisión. El día de la carrera no hay inscripciones.' },
  { q: '¿Cuándo y dónde recojo mi kit?', a: 'El sábado 30 de octubre de 2027, de 9:00 a. m. a 4:00 p. m., en la Explanada del Palacio Municipal, Centro. Quien no recoja su kit en el día, lugar y hora indicados pierde los derechos de su inscripción.' },
  { q: '¿Puede correr toda la familia?', a: 'Sí, es una carrera familiar. Los niños en carriola pueden participar sin número de corredor, pero no reciben playera ni medalla. Por seguridad no se permiten patines ni bicicletas en el recorrido.' },
  { q: '¿Qué premiación hay?', a: 'Todos los que crucen la meta dentro del tiempo límite reciben medalla conmemorativa. En 10K y 5K hay trofeo para los tres primeros lugares generales, varonil y femenil, según el Tiempo Oficial. No hay premios en efectivo. Los trofeos no recogidos se pueden reclamar en Superación Juvenil hasta 15 días hábiles después.' },
  { q: '¿Puedo cambiar mi inscripción?', a: 'No. La inscripción es intransferible y no hay cambios de nombre ni de distancia, solo correcciones. Si corres una distancia distinta a la que registraste, no se registra tu tiempo ni puedes recibir trofeo.' },
  { q: '¿A dónde va el dinero de mi inscripción?', a: 'A los programas de desarrollo humano de Superación Juvenil, A.B.P. para jóvenes de 13 a 25 años. Conoce más en superacionjuvenil.org.' },
];

export const INTERESES = [
  { id: 'voluntario', label: 'Ser voluntario', ayuda: 'Cuéntanos si vienes solo, con tu familia, escuela o empresa.' },
  { id: 'patrocinio', label: 'Ser aliado / patrocinador', ayuda: 'Cuéntanos de tu empresa y cómo te gustaría participar.' },
  { id: 'inscripciones', label: 'Inscripciones', ayuda: '¿Qué duda tienes sobre la inscripción?' },
  { id: 'otro', label: 'Otro', ayuda: 'Escribe tu mensaje.' },
];

// Aliados de la edición 2026 (logos en public/img/aliados).
export const ALIADOS_DESTACADOS = [
  { id: 'nescafe', nombre: 'Nescafé' },
  { id: 'fud', nombre: 'FUD Cuida-t+' },
  { id: 'gamesa', nombre: 'Gamesa' },
];
export const ALIADOS = [
  { id: 'nutri', nombre: 'Nutri' },
  { id: 'mc-especias', nombre: 'Especias McCormick' },
  { id: 'hogar', nombre: 'Hogar' },
  { id: 'ensueno', nombre: 'Ensueño' },
  { id: 'powerade', nombre: 'Powerade' },
  { id: 'ciel', nombre: 'Ciel' },
  { id: 'bafar', nombre: 'Bafar' },
  { id: 'dolores', nombre: 'Atún Dolores' },
  { id: 'kellogs', nombre: "Kellogg's" },
  { id: 'volt', nombre: 'Volt' },
  { id: 'osel', nombre: 'Pinturas Osel' },
  { id: 'penafiel', nombre: 'Peñafiel' },
  { id: 'boing', nombre: 'Boing!' },
  { id: 'doters', nombre: 'Doters' },
  { id: 'contextia', nombre: 'Contextia' },
  { id: 'plato-express', nombre: 'Fundación Chivis by Plato Express' },
  { id: 'sigma', nombre: 'Sigma Alimentos' },
  { id: 'bosco', nombre: 'Parroquia Universitaria San Juan Bosco' },
  { id: 'correcaminos', nombre: 'Club Correcaminos Monterrey' },
];
