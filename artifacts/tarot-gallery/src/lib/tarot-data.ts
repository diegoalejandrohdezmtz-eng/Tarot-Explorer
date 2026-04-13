export type TarotSuit = 'Arcanos Mayores' | 'Bastos' | 'Copas' | 'Espadas' | 'Oros';

export type TarotCard = {
  id: string;
  nombre: string;
  palo: TarotSuit;
  significado_general: string;
  palabras_clave: string[];
  imagen: string;
};

const wikiImage = (fileName: string) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${fileName}`;

export const placeholderTarotImage =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 720">
  <defs>
    <radialGradient id="glow" cx="50%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#27365d"/>
      <stop offset="55%" stop-color="#10182d"/>
      <stop offset="100%" stop-color="#070b16"/>
    </radialGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fff0a8"/>
      <stop offset="45%" stop-color="#d6aa3f"/>
      <stop offset="100%" stop-color="#8d6925"/>
    </linearGradient>
  </defs>
  <rect width="420" height="720" rx="28" fill="url(#glow)"/>
  <rect x="26" y="26" width="368" height="668" rx="22" fill="none" stroke="url(#gold)" stroke-width="6"/>
  <rect x="66" y="74" width="288" height="572" rx="18" fill="none" stroke="#d6aa3f" stroke-width="2" opacity=".55"/>
  <circle cx="210" cy="330" r="82" fill="none" stroke="url(#gold)" stroke-width="4" opacity=".8"/>
  <path d="M210 188l24 100 100 24-100 24-24 100-24-100-100-24 100-24z" fill="url(#gold)" opacity=".82"/>
  <path d="M210 486c48-34 84-34 132 0-48 34-84 34-132 0-48 34-84 34-132 0 48-34 84-34 132 0z" fill="none" stroke="#d6aa3f" stroke-width="4" opacity=".65"/>
  <text x="210" y="604" text-anchor="middle" fill="#f4d778" font-family="Georgia, serif" font-size="28" letter-spacing="8">TAROT</text>
</svg>`);

const arcanosMayores: TarotCard[] = [
  { id: 'mayor-00', nombre: 'El Loco', palo: 'Arcanos Mayores', significado_general: 'Inicio de un viaje, apertura a lo desconocido y confianza en el salto intuitivo.', palabras_clave: ['comienzo', 'libertad', 'espontaneidad'], imagen: wikiImage('RWS_Tarot_00_Fool.jpg') },
  { id: 'mayor-01', nombre: 'El Mago', palo: 'Arcanos Mayores', significado_general: 'Voluntad enfocada, talento disponible y capacidad de convertir intención en realidad.', palabras_clave: ['manifestación', 'voluntad', 'recursos'], imagen: wikiImage('RWS_Tarot_01_Magician.jpg') },
  { id: 'mayor-02', nombre: 'La Sacerdotisa', palo: 'Arcanos Mayores', significado_general: 'Sabiduría interior, silencio fértil y acceso a verdades que aún no se revelan del todo.', palabras_clave: ['intuición', 'misterio', 'secreto'], imagen: wikiImage('RWS_Tarot_02_High_Priestess.jpg') },
  { id: 'mayor-03', nombre: 'La Emperatriz', palo: 'Arcanos Mayores', significado_general: 'Abundancia creativa, nutrición emocional y conexión profunda con el cuerpo y la naturaleza.', palabras_clave: ['fertilidad', 'belleza', 'creación'], imagen: wikiImage('RWS_Tarot_03_Empress.jpg') },
  { id: 'mayor-04', nombre: 'El Emperador', palo: 'Arcanos Mayores', significado_general: 'Orden, autoridad estable y construcción de límites que sostienen una visión duradera.', palabras_clave: ['estructura', 'liderazgo', 'disciplina'], imagen: wikiImage('RWS_Tarot_04_Emperor.jpg') },
  { id: 'mayor-05', nombre: 'El Hierofante', palo: 'Arcanos Mayores', significado_general: 'Tradición, aprendizaje espiritual y búsqueda de guía dentro de sistemas compartidos.', palabras_clave: ['enseñanza', 'ritual', 'tradición'], imagen: wikiImage('RWS_Tarot_05_Hierophant.jpg') },
  { id: 'mayor-06', nombre: 'Los Enamorados', palo: 'Arcanos Mayores', significado_general: 'Elección desde el corazón, unión significativa y alineación entre deseo, valores y verdad.', palabras_clave: ['amor', 'decisión', 'armonía'], imagen: wikiImage('RWS_Tarot_06_Lovers.jpg') },
  { id: 'mayor-07', nombre: 'El Carro', palo: 'Arcanos Mayores', significado_general: 'Dirección decidida, avance victorioso y dominio de fuerzas opuestas mediante voluntad.', palabras_clave: ['avance', 'control', 'victoria'], imagen: wikiImage('RWS_Tarot_07_Chariot.jpg') },
  { id: 'mayor-08', nombre: 'La Fuerza', palo: 'Arcanos Mayores', significado_general: 'Coraje sereno, compasión activa y dominio interior sin recurrir a la imposición.', palabras_clave: ['valor', 'templanza', 'paciencia'], imagen: wikiImage('RWS_Tarot_08_Strength.jpg') },
  { id: 'mayor-09', nombre: 'El Ermitaño', palo: 'Arcanos Mayores', significado_general: 'Retiro consciente, búsqueda de sentido y guía que nace del silencio interior.', palabras_clave: ['introspección', 'soledad', 'sabiduría'], imagen: wikiImage('RWS_Tarot_09_Hermit.jpg') },
  { id: 'mayor-10', nombre: 'La Rueda de la Fortuna', palo: 'Arcanos Mayores', significado_general: 'Cambio de ciclo, movimiento del destino y oportunidad surgida de fuerzas mayores.', palabras_clave: ['ciclo', 'destino', 'cambio'], imagen: wikiImage('RWS_Tarot_10_Wheel_of_Fortune.jpg') },
  { id: 'mayor-11', nombre: 'La Justicia', palo: 'Arcanos Mayores', significado_general: 'Claridad ética, consecuencias de los actos y necesidad de equilibrio honesto.', palabras_clave: ['verdad', 'equilibrio', 'responsabilidad'], imagen: wikiImage('RWS_Tarot_11_Justice.jpg') },
  { id: 'mayor-12', nombre: 'El Colgado', palo: 'Arcanos Mayores', significado_general: 'Pausa necesaria, entrega voluntaria y cambio de perspectiva antes de actuar.', palabras_clave: ['rendición', 'pausa', 'perspectiva'], imagen: wikiImage('RWS_Tarot_12_Hanged_Man.jpg') },
  { id: 'mayor-13', nombre: 'La Muerte', palo: 'Arcanos Mayores', significado_general: 'Cierre transformador, desprendimiento profundo y renovación tras dejar atrás lo cumplido.', palabras_clave: ['transformación', 'final', 'renacimiento'], imagen: wikiImage('RWS_Tarot_13_Death.jpg') },
  { id: 'mayor-14', nombre: 'La Templanza', palo: 'Arcanos Mayores', significado_general: 'Integración paciente, sanación gradual y mezcla armónica de energías opuestas.', palabras_clave: ['armonía', 'moderación', 'sanación'], imagen: wikiImage('RWS_Tarot_14_Temperance.jpg') },
  { id: 'mayor-15', nombre: 'El Diablo', palo: 'Arcanos Mayores', significado_general: 'Apego, deseo intenso y conciencia de cadenas internas que pueden ser reconocidas.', palabras_clave: ['sombra', 'tentación', 'atadura'], imagen: wikiImage('RWS_Tarot_15_Devil.jpg') },
  { id: 'mayor-16', nombre: 'La Torre', palo: 'Arcanos Mayores', significado_general: 'Ruptura repentina, revelación incómoda y caída de estructuras que ya no sostienen.', palabras_clave: ['quiebre', 'revelación', 'liberación'], imagen: wikiImage('RWS_Tarot_16_Tower.jpg') },
  { id: 'mayor-17', nombre: 'La Estrella', palo: 'Arcanos Mayores', significado_general: 'Esperanza renovada, inspiración limpia y confianza en una guía luminosa después de la crisis.', palabras_clave: ['esperanza', 'inspiración', 'renovación'], imagen: wikiImage('RWS_Tarot_17_Star.jpg') },
  { id: 'mayor-18', nombre: 'La Luna', palo: 'Arcanos Mayores', significado_general: 'Sueños, ambigüedad emocional y tránsito por zonas donde la intuición supera a la razón.', palabras_clave: ['sueño', 'ilusión', 'subconsciente'], imagen: wikiImage('RWS_Tarot_18_Moon.jpg') },
  { id: 'mayor-19', nombre: 'El Sol', palo: 'Arcanos Mayores', significado_general: 'Vitalidad, claridad gozosa y expresión plena de una verdad que ilumina el camino.', palabras_clave: ['alegría', 'éxito', 'claridad'], imagen: wikiImage('RWS_Tarot_19_Sun.jpg') },
  { id: 'mayor-20', nombre: 'El Juicio', palo: 'Arcanos Mayores', significado_general: 'Llamado interior, revisión profunda y despertar a una nueva etapa de conciencia.', palabras_clave: ['despertar', 'llamado', 'renacer'], imagen: wikiImage('RWS_Tarot_20_Judgement.jpg') },
  { id: 'mayor-21', nombre: 'El Mundo', palo: 'Arcanos Mayores', significado_general: 'Culminación, integración de aprendizajes y sensación de totalidad alcanzada.', palabras_clave: ['plenitud', 'logro', 'integración'], imagen: wikiImage('RWS_Tarot_21_World.jpg') },
];

const significadosPorPalo: Record<Exclude<TarotSuit, 'Arcanos Mayores'>, string> = {
  Bastos: 'impulso creativo, deseo de acción y fuego interior',
  Copas: 'vida emocional, vínculos afectivos e intuición sensible',
  Espadas: 'pensamiento, palabra, tensión mental y claridad difícil',
  Oros: 'materia, recursos, cuerpo, trabajo y manifestación concreta',
};

const palabrasPorPalo: Record<Exclude<TarotSuit, 'Arcanos Mayores'>, string[]> = {
  Bastos: ['fuego', 'acción', 'creatividad'],
  Copas: ['emoción', 'intuición', 'vínculo'],
  Espadas: ['mente', 'verdad', 'decisión'],
  Oros: ['materia', 'valor', 'estabilidad'],
};

const imagenPorPalo: Record<Exclude<TarotSuit, 'Arcanos Mayores'>, string> = {
  Bastos: 'Wands',
  Copas: 'Cups',
  Espadas: 'Swords',
  Oros: 'Pents',
};

const rangosMenores = [
  { nombre: 'As', tema: 'semilla pura del palo, oportunidad inicial y potencial que comienza a despertar', clave: 'inicio' },
  { nombre: 'Dos', tema: 'dualidad, elección, equilibrio inicial y relación entre fuerzas complementarias', clave: 'dualidad' },
  { nombre: 'Tres', tema: 'expansión, colaboración, primera cosecha y crecimiento visible', clave: 'crecimiento' },
  { nombre: 'Cuatro', tema: 'estabilidad, pausa, estructura y necesidad de sostener lo construido', clave: 'base' },
  { nombre: 'Cinco', tema: 'conflicto, ajuste, pérdida parcial o tensión que obliga a evolucionar', clave: 'desafío' },
  { nombre: 'Seis', tema: 'armonización, recuperación, intercambio y movimiento hacia una forma más clara', clave: 'armonía' },
  { nombre: 'Siete', tema: 'prueba de voluntad, defensa de la posición y revisión estratégica', clave: 'prueba' },
  { nombre: 'Ocho', tema: 'movimiento, práctica, avance sostenido y concentración de energía', clave: 'avance' },
  { nombre: 'Nueve', tema: 'maduración, culminación interna y evaluación de lo recorrido', clave: 'madurez' },
  { nombre: 'Diez', tema: 'culminación del ciclo, carga completa y transición hacia otra etapa', clave: 'culminación' },
  { nombre: 'Sota', tema: 'curiosidad, aprendizaje, mensaje fresco y comienzo de una relación con el palo', clave: 'aprendizaje' },
  { nombre: 'Caballero', tema: 'movimiento activo, búsqueda intensa y expresión dinámica del palo', clave: 'movimiento' },
  { nombre: 'Reina', tema: 'dominio receptivo, sabiduría íntima y cuidado maduro de la energía del palo', clave: 'receptividad' },
  { nombre: 'Rey', tema: 'dominio consciente, liderazgo y expresión estable de la autoridad del palo', clave: 'maestría' },
] as const;

const palosMenores = ['Bastos', 'Copas', 'Espadas', 'Oros'] as const;

const arcanosMenores: TarotCard[] = palosMenores.flatMap((palo) =>
  rangosMenores.map((rango, index) => ({
    id: `${palo.toLowerCase()}-${String(index + 1).padStart(2, '0')}`,
    nombre: `${rango.nombre} de ${palo}`,
    palo,
    significado_general: `${rango.nombre} de ${palo}: ${rango.tema} dentro de ${significadosPorPalo[palo]}.`,
    palabras_clave:
      palo === 'Bastos' && rango.nombre === 'Nueve'
        ? ['Resiliencia', 'Persistencia', 'Defensa']
        : [rango.clave, ...palabrasPorPalo[palo].slice(0, 2)],
    imagen:
      palo === 'Bastos' && rango.nombre === 'Nueve'
        ? wikiImage('RWS1909_-_Wands_09.jpeg')
        : wikiImage(`${imagenPorPalo[palo]}${String(index + 1).padStart(2, '0')}.jpg`),
  })),
);

export const tarotData: TarotCard[] = [...arcanosMayores, ...arcanosMenores];
