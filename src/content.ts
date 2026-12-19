export const SITE = {
  version: 'v0.3.0',
  codename: 'Patch Notes de Nosotros',
  nameA: 'Alexander',
  nameB: 'Jennyfer',
  /** Primer día de "nosotros" (formato YYYY-MM-DD). Hoy (19 dic 2026) es el día 90. */
  startDate: '2026-09-21',
  tagline: 'Tres meses de commits, cero errores fatales.',
};

export const BOOT_LINES = [
  '> ./init nosotros --v0.3.0',
  'cargando recuerdos ......... 184 archivos',
  'compilando caricias ....... OK',
  'verificando chistes internos  OK',
  'PIN <3 ................... HEARTBEAT',
  'SERIAL ................... OK',
];

export type Photo = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: 'nosotros' | 'caos';
  /** true = foto donde salimos los dos */
  both?: boolean;
};

export const PHOTOS: Photo[] = [
  { id: 'p10', src: 'media/photos/p10.webp', alt: 'Los dos mejilla con mejilla bajo el cielo azul', caption: 'Día de cielo azul y caras de felicidad no negociable.', tag: 'nosotros', both: true },
  { id: 'p08', src: 'media/photos/p08.webp', alt: 'Los dos sonriendo juntos frente a una pared', caption: 'La foto oficial de "sí, somos novios".', tag: 'nosotros', both: true },
  { id: 'p11', src: 'media/photos/p11.webp', alt: 'Ella haciendo pucheros y él con cara seria', caption: 'Ella: pucheros. Él: cero idea de qué está pasando.', tag: 'nosotros', both: true },
  { id: 'p12', src: 'media/photos/p12.webp', alt: 'Los dos besándose bajo luces de navidad', caption: 'Luces de navidad y un beso que salió bien a la primera.', tag: 'nosotros', both: true },
  { id: 'p01', src: 'media/photos/p01.webp', alt: 'Los dos con la frente pegada en un parque', caption: 'Frente con frente: modo ternura desbloqueado.', tag: 'nosotros', both: true },
  { id: 'p02', src: 'media/photos/p02.webp', alt: 'Él detrás de ella mientras ella saca la lengua', caption: 'Ella saca la lengua, él sonríe: reparto de roles perfecto.', tag: 'caos', both: true },
  { id: 'p03', src: 'media/photos/p03.webp', alt: 'Los dos haciendo el signo del rock', caption: 'Primera selfie de pareja con actitud de banda de rock.', tag: 'nosotros', both: true },
  { id: 'p04', src: 'media/photos/p04.webp', alt: 'Los dos sentados en la banqueta con su brazo sobre ella', caption: 'Banqueta, calle y su brazo: suficiente para ser feliz.', tag: 'nosotros', both: true },
  { id: 'p05', src: 'media/photos/p05.webp', alt: 'Selfie en la calle con ella haciendo cara graciosa', caption: 'Cara graciosa nivel: esconder la risa y fallar.', tag: 'caos', both: true },
  { id: 'p06', src: 'media/photos/p06.webp', alt: 'Selfie graciosa de los dos en la calle', caption: 'Timing cómico: 10/10.', tag: 'caos', both: true },
  { id: 'p07', src: 'media/photos/p07.webp', alt: 'Los dos dándose un beso en primer plano', caption: 'Pequeño detalle: siempre encontramos el ángulo.', tag: 'nosotros', both: true },
  { id: 'p09', src: 'media/photos/p09.webp', alt: 'Selfie de los dos en una calle de la ciudad', caption: 'Perdidos en la ciudad pero encontrados el uno en el otro.', tag: 'nosotros', both: true },
  { id: 'p13', src: 'media/photos/p13.webp', alt: 'Los dos con suéteres a juego en la calle de noche', caption: 'Suéteres a juego: oficialmente cursis (y orgullosos).', tag: 'nosotros', both: true },
  { id: 'p14', src: 'media/photos/p14.webp', alt: 'Los dos haciendo pucheros juntos', caption: 'Dos pucheros sincronizados: récord mundial.', tag: 'caos', both: true },
  { id: 'p15', src: 'media/photos/p15.webp', alt: 'Los dos en una feria con piñatas de fondo', caption: 'Feria, piñatas y él poniendo cara de bebé enojado.', tag: 'caos', both: true },
  { id: 'p16', src: 'media/photos/p16.webp', alt: 'Los dos frente a una piñata gigante', caption: 'Feria, piñatas y nosotros dos: plan redondo.', tag: 'nosotros', both: true },
  { id: 'p17', src: 'media/photos/p17.webp', alt: 'Ella con espuma en el pelo haciendo cara de enojo', caption: 'Shampoo, dos chonguitos y cero arrepentimiento.', tag: 'caos' },
  { id: 'p18', src: 'media/photos/p18.webp', alt: 'Ella sonriendo de oreja a oreja', caption: 'Sonrisa que arregla cualquier día.', tag: 'nosotros' },
  { id: 'p19', src: 'media/photos/p19.webp', alt: 'Ella sosteniendo un sándwich gigante', caption: 'Sándwich del tamaño de su cara. Prioridades claras.', tag: 'caos' },
  { id: 'p20', src: 'media/photos/p20.webp', alt: 'Caja de regalo con corazón de algodón y Hot Wheels', caption: 'Regalo hecho a mano: corazón iluminado incluido.', tag: 'nosotros' },
  { id: 'p21', src: 'media/photos/p21.webp', alt: 'Ella doblada hacia el piso tapándose la cara', caption: 'Se rindió. Aplastada por el ridículo y la risa.', tag: 'caos' },
  { id: 'p22', src: 'media/photos/p22.webp', alt: 'Ella sacando la lengua de color azul', caption: 'Lengua azul: una prueba de que el postre estuvo bueno.', tag: 'caos' },
  { id: 'p23', src: 'media/photos/p23.webp', alt: 'Ella comiendo espagueti frente a la computadora', caption: 'Espagueti + PC: él como filósofo no aplica.', tag: 'caos' },
  { id: 'p24', src: 'media/photos/p24.webp', alt: 'Ella con filtro de perrito de orejas grandes', caption: 'Filtro de perrito: trampa ilegal de ternura.', tag: 'caos' },
  { id: 'p25', src: 'media/photos/p25.webp', alt: 'Un perrito con la nariz pegada a la cámara', caption: 'El verdadero protagonista del chat.', tag: 'caos' },
  { id: 'p26', src: 'media/photos/p26.webp', alt: 'Ella mirando la cámara con ojos enormes', caption: 'Ojos de "¿me compras un regalito?". Funcionó.', tag: 'caos' },
  { id: 'p27', src: 'media/photos/p27.webp', alt: 'Regalo envuelto en papel craft con cinta azul', caption: 'Detalle que se ve a leguas: sí, soy de los que guardan.', tag: 'nosotros' },
  { id: 'p28', src: 'media/photos/p28.webp', alt: 'Ella con pucheros frente a una pared de ladrillo', caption: 'Pucheros profesionales, edición pared de ladrillo.', tag: 'caos' },
];

export type Video = {
  id: string;
  src: string;
  poster: string;
  caption: string;
  tag: 'nosotros' | 'caos';
  both?: boolean;
};

export const VIDEOS: Video[] = [
  { id: 'v01', src: 'media/videos/v01.mp4', poster: 'media/posters/v01.webp', caption: 'El abrazo que resume todo.', tag: 'nosotros', both: true },
  { id: 'v02', src: 'media/videos/v02.mp4', poster: 'media/posters/v02.webp', caption: 'Selfie de los dos en la habitación, con sonrisa de "nos estamos riendo de algo".', tag: 'nosotros', both: true },
  { id: 'v03', src: 'media/videos/v03.mp4', poster: 'media/posters/v03.webp', caption: 'Posando frente a la cámara de la app. Futuro recuerdo favorito.', tag: 'nosotros', both: true },
  { id: 'v04', src: 'media/videos/v04.mp4', poster: 'media/posters/v04.webp', caption: 'Pizza, hambre y esa cara de "¿ya está listo?".', tag: 'caos' },
  { id: 'v05', src: 'media/videos/v05.mp4', poster: 'media/posters/v05.webp', caption: 'Amor del bueno: dormir con la cara pegada a la almohada.', tag: 'caos' },
  { id: 'v06', src: 'media/videos/v06.mp4', poster: 'media/posters/v06.webp', caption: 'Blanco y negro + espuma en la barbilla = cinematografía.', tag: 'caos' },
  { id: 'v07', src: 'media/videos/v07.mp4', poster: 'media/posters/v07.webp', caption: 'Orejas de gato y mucha luz: look de Halloween aprobado.', tag: 'caos' },
  { id: 'v08', src: 'media/videos/v08.mp4', poster: 'media/posters/v08.webp', caption: 'Cena en casa, luz cálida, hambre real.', tag: 'nosotros' },
  { id: 'v09', src: 'media/videos/v09.mp4', poster: 'media/posters/v09.webp', caption: 'El "11" en la cabeza y pelo rojo: no preguntes.', tag: 'caos' },
  { id: 'v10', src: 'media/videos/v10.mp4', poster: 'media/posters/v10.webp', caption: 'Orejas de gato en la calle: el cosplay empieza temprano.', tag: 'caos' },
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
    date: '19 dic 2026',
    title: 'release: v0.3.0 — tres meses',
    body: 'Tres meses de risas, memes internos, comida compartida y fotos que no le enseñamos a nadie más. Este sitio es el changelog, pero el resumen es uno: gracias por existir.',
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
    phrase: 'Pastel, tacos o lo que sea: mientras sea contigo.',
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
  title: 'Cena + postre + foto nueva',
  datetime: '2026-12-19T20:00:00',
  dateLabel: 'Hoy · 19 de diciembre · 20:00',
  place: 'El lugar lo eliges tú al cruzar la puerta (yo llevo el postre)',
  detail:
    'Plan sin overthinking: cenamos, pedimos el postre que más nos guste y nos tomamos una foto nueva para el siguiente changelog.',
  icsFileName: '3-meses-alexander-jennyfer.ics',
};

export const HEARTBEAT = {
  secret: 'Si estas leyendo esto, es oficial: te quiero. P.D. El PIN <3 late por ti.',
};
