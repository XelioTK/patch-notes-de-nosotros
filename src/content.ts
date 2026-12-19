export const SITE = {
  version: 'v0.3.0',
  codename: 'Patch Notes de Nosotros',
  nameA: 'Alexander',
  nameB: 'Jennyfer',
  /** Primer día de "nosotros" (YYYY-MM-DD). Hoy (19 dic 2026) es el día 90. */
  startDate: '2026-09-21',
  tagline: 'Tres meses de commits, cero errores fatales.',
};

export const BOOT_LINES = [
  '> ./init nosotros --v0.3.0',
  'cargando recuerdos ..... 184 archivos',
  'compilando caricias .... OK',
  'verificando chistes .... OK',
  'PIN <3 ................. HEARTBEAT',
  'SERIAL ................. OK',
];

export type GroupId = 'los-dos' | 'amigos' | 'caos' | 'momentos';

export type Photo = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  group: GroupId;
  /** true = foto donde salimos los dos */
  both?: boolean;
  /** true = aparece algún amigo o amiga en la foto */
  friends?: boolean;
};

export const PHOTOS: Photo[] = [
  // ---------- Los dos ----------
  { id: 'p01', src: 'media/photos/p01.webp', alt: 'Los dos con las frentes juntas en un parque', caption: 'Frente con frente, aún sin ser novios: "¿qué me ves, putote, eh!" Nosotros bien aztecas.', group: 'los-dos', both: true },
  { id: 'p02', src: 'media/photos/p02.webp', alt: 'Él con cara seria y ella sacando la lengua bajo un árbol', caption: 'Él en modo filósofo, ella en modo caos: incomodidad y no saber qué hacer XD. Nosotros bien aztecas.', group: 'los-dos', both: true },
  { id: 'p03', src: 'media/photos/p03.webp', alt: 'Los dos haciendo el signo del rock frente a una pared de ladrillo', caption: 'Primera selfie de pareja con actitud de banda de rock fracasada 🤘 ¿pero qué cojones le pasaba a mi pelo?', group: 'los-dos', both: true },
  { id: 'p04', src: 'media/photos/p04.webp', alt: 'Los dos en una banqueta; ella recostada sobre él', caption: 'Él: "solo 5 minutos"... y terminaste dormida. Nosotros bien aztecas. Una de nuestras primeras salidas de muchas.', group: 'los-dos', both: true },
  { id: 'p05', src: 'media/photos/p05.webp', alt: 'Selfie de los dos en una plaza mojada por la lluvia', caption: 'Plaza mojada y nosotros en modo puchero: un día de lluvia.', group: 'los-dos', both: true },
  { id: 'p06', src: 'media/photos/p06.webp', alt: 'Selfie de los dos muy de cerca con una mano en la cabeza', caption: 'La cara de "ya comimos" después del festín: FUUUAH MI LOCO, TÚ TA GRAVE 😐', group: 'los-dos', both: true },
  { id: 'p07', src: 'media/photos/p07.webp', alt: 'Los dos dándose un beso en primer plano', caption: 'POV: el beso salió en 4K sin filtro.', group: 'los-dos', both: true },
  { id: 'p08', src: 'media/photos/p08.webp', alt: 'Los dos abrazados y sonriendo en interiores', caption: 'La selfie oficial de "sí, somos novios" (ya cásense): en el cine no esperábamos ese flash xd.', group: 'los-dos', both: true },
  { id: 'p11', src: 'media/photos/p11.webp', alt: 'Ella haciendo pucheros y él sonriendo', caption: 'Ella: "no estoy enojada". Él: a poco sí, vrg 😾', group: 'los-dos', both: true },
  { id: 'p12', src: 'media/photos/p12.webp', alt: 'Los dos besándose bajo luces de navidad', caption: 'Besito edición navidad: puro amor, cero presupuesto.', group: 'los-dos', both: true },
  { id: 'p13', src: 'media/photos/p13.webp', alt: 'Los dos con suéteres a juego de noche', caption: 'Suéteres a juego: oficialmente cursis y no combinan con nada. Nosotros bien aztecas ajjaja.', group: 'los-dos', both: true },
  { id: 'p14', src: 'media/photos/p14.webp', alt: 'Primerísimo plano de un puchero', caption: 'Puchero en primerísimo plano: así se ve el amor en 4K.', group: 'los-dos', both: true },
  { id: 'p15', src: 'media/photos/p15.webp', alt: 'Él haciendo pucheros frente a un moai de feria en Amealco', caption: 'En Amealco, Pueblo Mágico ✨: cara de bebé enojado frente al moai de la feria.', group: 'los-dos', both: true },
  { id: 'p16', src: 'media/photos/p16.webp', alt: 'Los dos frente a una piñata gigante de feria', caption: 'Feria, piñata gigante y tu compañía: me la pasé increíble ese día, amor. Gracias por acompañarme.', group: 'los-dos', both: true },

  // ---------- Con amigos ----------
  { id: 'p09', src: 'media/photos/p09.webp', alt: 'Selfie de los dos en una parada, con una amiga al fondo', caption: 'Selfie de dos en la parada, con la amiga en su mundo al fondo.', group: 'amigos', both: true, friends: true },
  { id: 'p10', src: 'media/photos/p10.webp', alt: 'Selfie de los dos con una tercera persona de fondo', caption: 'Nosotros en primer plano y el compa de fondo haciéndose el invisible.', group: 'amigos', both: true, friends: true },

  // ---------- Momentos ----------
  { id: 'p18', src: 'media/photos/p18.webp', alt: 'Ella sonriendo de oreja a oreja junto a una ventana', caption: 'Sonrisa que arregla el día (y la que me convenció).', group: 'momentos' },
  { id: 'p20', src: 'media/photos/p20.webp', alt: 'Caja de regalo artesanal con el logo de Hot Wheels, algodón iluminado y tira de fotos', caption: 'Regalo hecho a mano: Hot Wheels, luces LED y una tira de fotos nuestras. Puro amor.', group: 'momentos' },
  { id: 'p27', src: 'media/photos/p27.webp', alt: 'Sobre de papel kraft decorado con la etiqueta "feliz día del novio" y un chocolate', caption: 'El sobre dice "feliz día del novio ♡ te amo" y trae chocolate. Tiernos y cursis, como debe ser.', group: 'momentos' },

  // ---------- Caos ----------
  { id: 'p17', src: 'media/photos/p17.webp', alt: 'Ella en el baño con el pelo en dos chonguitos y espuma, cara de enojo', caption: 'Mascarilla, dos chonguitos y cara de enojo: beauty influencer fracasada.', group: 'caos' },
  { id: 'p19', src: 'media/photos/p19.webp', alt: 'Ella sosteniendo una torta gigante en una fonda', caption: 'Ella y una torta gigante en la fonda: nos la comimos toda.', group: 'caos' },
  { id: 'p21', src: 'media/photos/p21.webp', alt: 'Ella tirada boca abajo en el piso tapándose la cara con la sudadera', caption: 'Cuando dices "ya me voy" y te quedas 3 horas más.', group: 'caos' },
  { id: 'p22', src: 'media/photos/p22.webp', alt: 'Ella sacando la lengua azul con un suéter rosa de gato', caption: 'Lengua azul de tanto dulce y suéter de gato: caos puro.', group: 'caos' },
  { id: 'p23', src: 'media/photos/p23.webp', alt: 'Ella comiendo espagueti frente a la computadora', caption: 'Espagueti frente a la PC: cocinando el próximo meme.', group: 'caos' },
  { id: 'p24', src: 'media/photos/p24.webp', alt: 'Ella con filtro de perrito de orejas grandes y lengua afuera', caption: 'Filtro de perrito con orejas gigantes y lengua afuera 🐶 (sí, es de TikTok).', group: 'caos' },
  { id: 'p25', src: 'media/photos/p25.webp', alt: 'Un perro con la nariz pegada a la cámara', caption: 'Cuando le dices "a ver la nariz" y te la manda en 4K.', group: 'caos' },
  { id: 'p26', src: 'media/photos/p26.webp', alt: 'Ella con ojos bien abiertos sosteniendo un celular con funda rosa', caption: 'Ojos bien abiertos de "¿me compras un regalito?". Funcionó.', group: 'caos' },
  { id: 'p28', src: 'media/photos/p28.webp', alt: 'Ella con pucheros frente a una pared de ladrillo', caption: 'Pucheros profesionales, edición pared de ladrillo.', group: 'caos' },
];

export type Video = {
  id: string;
  src: string;
  poster: string;
  caption: string;
  group: GroupId;
  both?: boolean;
  friends?: boolean;
};

export const VIDEOS: Video[] = [
  // Los dos
  { id: 'v01', src: 'media/videos/v01.mp4', poster: 'media/posters/v01.webp', caption: 'El abrazo que lo resume todo.', group: 'los-dos', both: true },
  { id: 'v02', src: 'media/videos/v02.mp4', poster: 'media/posters/v02.webp', caption: 'La cueva: escritorio, compu y selfie de los dos. Nosotros bien aztecas (es casa de un amigo, fuimos de visita).', group: 'los-dos', both: true },
  { id: 'v03', src: 'media/videos/v03.mp4', poster: 'media/posters/v03.webp', caption: 'La selfie frente a la app de la cámara: puchero nivel profesional.', group: 'los-dos', both: true },
  { id: 'v05', src: 'media/videos/v05.mp4', poster: 'media/posters/v05.webp', caption: 'Ella dormidita en mi regazo, yo de almohada oficial con mano incluida. Te amo mucho.', group: 'los-dos', both: true },

  // Con amigos
  { id: 'v04', src: 'media/videos/v04.mp4', poster: 'media/posters/v04.webp', caption: 'Pizza con los compas en la plaza: se la comieron con todo y caja.', group: 'amigos', friends: true },
  { id: 'v07', src: 'media/videos/v07.mp4', poster: 'media/posters/v07.webp', caption: 'Filtro de gato y el amigo asomándose a la fuerza: quítate, we.', group: 'amigos', friends: true },
  { id: 'v10', src: 'media/videos/v10.mp4', poster: 'media/posters/v10.webp', caption: 'Filtro de perrito en la azotea y el compa de azul ignorándome olímpicamente.', group: 'amigos', friends: true },

  // Momentos
  { id: 'v08', src: 'media/videos/v08.mp4', poster: 'media/posters/v08.webp', caption: 'Comiendo en la fondita: arroz rojo, milanesa y cara de "no me hablen".', group: 'momentos' },

  // Caos
  { id: 'v06', src: 'media/videos/v06.mp4', poster: 'media/posters/v06.webp', caption: 'Leche en blanco y negro: cine independiente o vaca, decide tú.', group: 'caos' },
  { id: 'v09', src: 'media/videos/v09.mp4', poster: 'media/posters/v09.webp', caption: 'Bigote de sticker y emoji señalando: puro TikTok casero.', group: 'caos' },
];

export type Milestone = {
  hash: string;
  date: string;
  title: string;
  body: string;
  before: string;
  after: string;
};

export const MILESTONES: Milestone[] = [
  {
    hash: 'a1f9c2',
    date: '13 ago 2026',
    title: 'init: las primeras fotos oficiales',
    body: 'No éramos nada "oficial", pero la cámara ya sabía. Ahí empezó todo: selfies en el parque, caras graciosas y la excusa perfecta para seguir escribiendo.',
    before: 'vida_antes: "solo amigos" (mentira piadosa)',
    after: 'nosotros: "¿y si lo intentamos en serio?"',
  },
  {
    hash: '8e13a0',
    date: '21 sep 2026',
    title: 'merge: rama compartida sin conflictos',
    body: 'El día que dijimos "sí" y empezamos a contar. Tres meses después, el repositorio sigue creciendo y nadie ha hecho force push.',
    before: 'cada quien en su rama',
    after: 'mismo repositorio, commits diarios',
  },
  {
    hash: 'c7d41e',
    date: '9 dic 2026',
    title: 'feat: suéteres a juego y luces de navidad',
    body: 'Nos volvimos esos novios. Suéteres iguales, fotos frente al árbol y un beso que salió bien a la primera. Cero vergüenza, mucho amor.',
    before: 'curiosidad nivel: tímida',
    after: 'cursis nivel: avanzado certificado',
  },
  {
    hash: 'f0e3b7',
    date: '31 dic – 7 ene',
    title: 'release: v0.3.0 — tres meses',
    body: 'Tres meses de risas, memes internos, comida compartida y fotos que no le enseñamos a nadie más. Este sitio es el changelog, pero el resumen es uno: gracias por existir. La celebración oficial: del 31 de diciembre al 7 de enero.',
    before: 'contador: 0 meses',
    after: 'contador: 3 meses (y contando…)',
  },
];

export type Mood = {
  label: string;
  accent: string;
  accentSoft: string;
  phrase: string;
  reading: string;
};

export const MOODS: Mood[] = [
  {
    label: 'modo gato durmiendo',
    accent: '#86c7a3',
    accentSoft: 'rgba(134, 199, 163, 0.16)',
    phrase: 'Hoy solo quiero 20 minutos de siesta y que me despeluques.',
    reading: '0.4 V · siesta',
  },
  {
    label: 'modo cursi',
    accent: '#ff7a7a',
    accentSoft: 'rgba(255, 122, 122, 0.16)',
    phrase: 'Piénsame en voz baja, pero hazlo todo el día.',
    reading: '1.8 V · cursilería',
  },
  {
    label: 'modo hambre',
    accent: '#ffb454',
    accentSoft: 'rgba(255, 180, 84, 0.16)',
    phrase: 'Torta, pastel o lo que sea: mientras sea contigo.',
    reading: '2.7 V · hambre',
  },
  {
    label: 'modo caos',
    accent: '#7fb3d5',
    accentSoft: 'rgba(127, 179, 213, 0.16)',
    phrase: 'Hagamos la foto mal, saquemos la lengua y que salga perfecta.',
    reading: '3.3 V · caos',
  },
];

export const PLAN = {
  title: 'Semana de celebraciones: 31 dic → 7 ene',
  datetime: '2026-12-31T20:00:00',
  /** Duración del evento en el .ics: 7 días */
  durationMinutes: 7 * 24 * 60,
  dateLabel: 'Del 31 de diciembre al 7 de enero',
  place: 'El lugar lo eliges tú al cruzar la puerta (yo llevo el postre)',
  detail:
    'Plan sin overthinking: del 31 de diciembre al 7 de enero hay cena, postre, salida y foto nueva para el siguiente changelog.',
  icsFileName: '3-meses-alexander-jennyfer.ics',
};

export const HEARTBEAT = {
  secret: '«FREEPI_SECRET:SECRET_12»',
};
