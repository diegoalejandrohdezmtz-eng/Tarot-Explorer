import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, Coins, Compass, Heart, HelpCircle, Layers3, Sparkles, X } from 'lucide-react';
import { placeholderTarotImage, tarotData, type TarotCard } from '@/lib/tarot-data';

type AppSection = 'diccionario' | 'consultas';
type ReadingMethod = 'three' | 'celtic' | 'yesno';
type ThreeFocus = 'pastPresentFuture' | 'situationObstacleAdvice' | 'mindBodySpirit';

type ReadingPosition = {
  id: string;
  label: string;
  meaning: string;
  celticClass?: string;
};

const detailForCard = (card: TarotCard) => ({
  amor: `${card.nombre} invita a observar los vínculos desde ${card.palabras_clave[0].toLowerCase()}, cuidando la honestidad emocional y la escucha profunda.`,
  dinero: `En lo material, esta carta sugiere actuar con ${card.palabras_clave[1].toLowerCase()} antes de comprometer recursos, acuerdos o decisiones de valor.`,
  salud: `Para el bienestar, señala la importancia de equilibrar energía y descanso, atendiendo las señales del cuerpo con ${card.palabras_clave[2].toLowerCase()}.`,
  consejo: `Consejo del día: deja que la energía de ${card.nombre} te guíe con calma; elige una acción concreta y sostenida en lugar de forzar el resultado.`,
});

const getDailyCard = () => {
  const dayKey = new Date().toISOString().slice(0, 10);
  const hash = dayKey.split('').reduce((total, character) => total * 31 + character.charCodeAt(0), 7);
  return tarotData[Math.abs(hash) % tarotData.length];
};

const modalSections = [
  { key: 'significado', title: 'Significado General', icon: Sparkles },
  { key: 'amor', title: 'Amor', icon: Heart },
  { key: 'dinero', title: 'Dinero', icon: Coins },
  { key: 'salud', title: 'Salud', icon: Activity },
  { key: 'consejo', title: 'Consejo del día', icon: Compass },
] as const;

const threeFocusOptions: Record<ThreeFocus, { label: string; positions: ReadingPosition[] }> = {
  pastPresentFuture: {
    label: 'Pasado / Presente / Futuro',
    positions: [
      { id: 'pasado', label: 'Pasado', meaning: 'la raíz energética que todavía influye en tu presente' },
      { id: 'presente', label: 'Presente', meaning: 'la fuerza principal que está activa ahora mismo' },
      { id: 'futuro', label: 'Futuro', meaning: 'la tendencia que puede desarrollarse si continúas este camino' },
    ],
  },
  situationObstacleAdvice: {
    label: 'Situación / Obstáculo / Consejo',
    positions: [
      { id: 'situacion', label: 'Situación', meaning: 'el tema central que pide tu atención' },
      { id: 'obstaculo', label: 'Obstáculo', meaning: 'la resistencia o bloqueo que necesita ser comprendido' },
      { id: 'consejo', label: 'Consejo', meaning: 'la acción sabia que puede ayudarte a avanzar' },
    ],
  },
  mindBodySpirit: {
    label: 'Mente / Cuerpo / Espíritu',
    positions: [
      { id: 'mente', label: 'Mente', meaning: 'el patrón mental que está dando forma a tu lectura' },
      { id: 'cuerpo', label: 'Cuerpo', meaning: 'la señal física o práctica que conviene escuchar' },
      { id: 'espiritu', label: 'Espíritu', meaning: 'la guía profunda que sostiene el proceso' },
    ],
  },
};

const celticPositions: ReadingPosition[] = [
  { id: 'celtic-1', label: 'Presente', meaning: 'el centro de la situación actual', celticClass: 'celtic-present' },
  { id: 'celtic-2', label: 'Desafío', meaning: 'la fuerza que cruza, desafía o tensiona el tema', celticClass: 'celtic-challenge' },
  { id: 'celtic-3', label: 'Raíz', meaning: 'la base inconsciente o profunda del asunto', celticClass: 'celtic-root' },
  { id: 'celtic-4', label: 'Pasado', meaning: 'la influencia que viene quedando atrás', celticClass: 'celtic-past' },
  { id: 'celtic-5', label: 'Corona', meaning: 'lo posible, lo visible o la aspiración superior', celticClass: 'celtic-crown' },
  { id: 'celtic-6', label: 'Futuro', meaning: 'la energía próxima que se aproxima', celticClass: 'celtic-future' },
  { id: 'celtic-7', label: 'Tú', meaning: 'tu postura interna ante la consulta', celticClass: 'celtic-self' },
  { id: 'celtic-8', label: 'Entorno', meaning: 'las circunstancias externas y el ambiente', celticClass: 'celtic-environment' },
  { id: 'celtic-9', label: 'Deseos y Miedos', meaning: 'lo que esperas, temes o proyectas', celticClass: 'celtic-hopes' },
  { id: 'celtic-10', label: 'Resultado', meaning: 'la síntesis probable de la lectura', celticClass: 'celtic-outcome' },
];

const yesNoPositions: ReadingPosition[] = [
  { id: 'yesno-1', label: 'Energía 1', meaning: 'la primera corriente que inclina la respuesta' },
  { id: 'yesno-2', label: 'Energía 2', meaning: 'la fuerza que confirma, matiza o contradice la primera señal' },
  { id: 'yesno-3', label: 'Energía 3', meaning: 'la síntesis que termina de orientar el sí o el no' },
];

const methodLabels: Record<ReadingMethod, string> = {
  three: 'Tirada de 3 Cartas',
  celtic: 'La Cruz Celta',
  yesno: 'Oráculo Sí/No',
};

const negativeMajorNames = new Set(['La Muerte', 'El Diablo', 'La Torre', 'La Luna']);
const challengingMinorIds = new Set([
  'bastos-05', 'bastos-09', 'bastos-10',
  'copas-05', 'copas-07', 'copas-08',
  'espadas-03', 'espadas-05', 'espadas-07', 'espadas-09', 'espadas-10',
  'oros-05',
]);

const pickRandomCard = (currentCards: Record<string, TarotCard>) => {
  const usedIds = new Set(Object.values(currentCards).map((card) => card.id));
  const availableCards = tarotData.filter((card) => !usedIds.has(card.id));
  const deck = availableCards.length > 0 ? availableCards : tarotData;
  return deck[Math.floor(Math.random() * deck.length)];
};

const cardEnergy = (card: TarotCard) => {
  if (card.palo === 'Arcanos Mayores') {
    return negativeMajorNames.has(card.nombre) ? -2 : 2;
  }

  return challengingMinorIds.has(card.id) ? -1 : 1;
};

const buildGuideText = (position: ReadingPosition | undefined, card: TarotCard | undefined) => {
  if (!position || !card) {
    return 'Haz clic en un espacio del tablero para revelar una carta. La guía se actualizará según la posición y el mensaje de la carta.';
  }

  return `En la posición de ${position.label.toUpperCase()}, la carta ${card.nombre} indica que ${position.meaning}. Su mensaje central habla de ${card.significado_general.toLowerCase()}`;
};

function DailyCardWidget({ onOpenCard }: { onOpenCard: (card: TarotCard) => void }) {
  const dailyCard = useMemo(() => getDailyCard(), []);
  const details = detailForCard(dailyCard);

  return (
    <section className="mx-auto mb-14 max-w-6xl overflow-hidden rounded-[1.75rem] border border-primary/25 bg-[#070d1a]/78 shadow-[0_26px_100px_rgba(0,0,0,0.32)] backdrop-blur-xl">
      <div className="grid gap-6 p-5 md:grid-cols-[0.75fr_1.25fr] md:p-8 lg:gap-10">
        <button
          type="button"
          onClick={() => onOpenCard(dailyCard)}
          className="group relative mx-auto flex w-full max-w-[260px] items-center justify-center rounded-2xl border border-primary/30 bg-black/25 p-4 shadow-[0_0_38px_rgba(212,175,55,0.18)] transition-all duration-300 hover:border-primary hover:shadow-[0_0_58px_rgba(212,175,55,0.32)] md:max-w-none"
          aria-label={`Abrir carta del día: ${dailyCard.nombre}`}
        >
          <div className="absolute inset-3 rounded-xl bg-primary/10 blur-2xl transition-opacity duration-300 group-hover:opacity-80" />
          <img
            src={dailyCard.imagen}
            alt={`${dailyCard.nombre} — ${dailyCard.palo}`}
            loading="lazy"
            className="relative z-10 max-h-[380px] w-full rounded-lg object-contain shadow-[0_22px_60px_rgba(0,0,0,0.58)]"
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = placeholderTarotImage;
            }}
          />
        </button>

        <div className="flex flex-col justify-center">
          <span className="mb-3 text-xs uppercase tracking-[0.36em] text-primary/55">Tu Guía para Hoy</span>
          <h2 className="font-serif text-4xl text-primary md:text-5xl">{dailyCard.nombre}</h2>
          <p className="mt-2 text-sm uppercase tracking-[0.26em] text-primary/45">{dailyCard.palo}</p>

          <div className="mt-6 grid gap-4">
            <div className="rounded-xl border border-primary/15 bg-[#0c1325]/78 p-5">
              <h3 className="font-serif text-xl text-primary">Interpretación del día</h3>
              <p className="mt-2 text-sm leading-7 text-primary/78 md:text-base">
                Hoy, {dailyCard.nombre} marca una energía de {dailyCard.palabras_clave.join(', ').toLowerCase()}. {dailyCard.significado_general}
              </p>
            </div>
            <div className="rounded-xl border border-primary/15 bg-primary/10 p-5">
              <h3 className="font-serif text-xl text-primary">Consejo espiritual</h3>
              <p className="mt-2 text-sm leading-7 text-primary/78 md:text-base">
                {details.consejo} Respira antes de decidir y permite que esta carta ordene tu intuición durante las próximas horas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReadingCardSlot({
  position,
  card,
  onReveal,
  compact = false,
}: {
  position: ReadingPosition;
  card?: TarotCard;
  onReveal: () => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onReveal}
      className={`tarot-slot ${position.celticClass ?? ''} ${compact ? 'tarot-slot-compact' : ''}`}
      aria-label={`Revelar carta para ${position.label}`}
    >
      <span className="mb-2 block text-center text-[10px] uppercase tracking-[0.24em] text-primary/70">
        {position.label}
      </span>
      <div className="tarot-flip-shell">
        <motion.div
          className="tarot-flip-card"
          animate={{ rotateY: card ? 180 : 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="tarot-flip-face tarot-flip-back">
            <span className="font-serif text-2xl text-primary/75">Revelar</span>
            <span className="mt-2 text-[10px] uppercase tracking-[0.28em] text-primary/35">Arcano</span>
          </div>
          <div className="tarot-flip-face tarot-flip-front">
            {card && (
              <img
                src={card.imagen}
                alt={`${card.nombre} — ${card.palo}`}
                loading="lazy"
                className="h-full w-full rounded-md object-contain"
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = placeholderTarotImage;
                }}
              />
            )}
          </div>
        </motion.div>
      </div>
      {card && <span className="mt-2 block text-center font-serif text-sm text-primary">{card.nombre}</span>}
    </button>
  );
}

function ConsultasSection() {
  const [method, setMethod] = useState<ReadingMethod>('three');
  const [threeFocus, setThreeFocus] = useState<ThreeFocus>('pastPresentFuture');
  const [revealedCards, setRevealedCards] = useState<Record<string, TarotCard>>({});
  const [activePositionId, setActivePositionId] = useState<string | null>(null);

  const positions = useMemo(() => {
    if (method === 'three') return threeFocusOptions[threeFocus].positions;
    if (method === 'celtic') return celticPositions;
    return yesNoPositions;
  }, [method, threeFocus]);

  const activePosition = positions.find((position) => position.id === activePositionId) ?? positions.find((position) => revealedCards[position.id]);
  const activeCard = activePosition ? revealedCards[activePosition.id] : undefined;
  const revealedForCurrentMethod = positions.map((position) => revealedCards[position.id]).filter(Boolean) as TarotCard[];
  const allYesNoRevealed = method === 'yesno' && revealedForCurrentMethod.length === yesNoPositions.length;
  const yesNoScore = revealedForCurrentMethod.reduce((total, card) => total + cardEnergy(card), 0);
  const yesNoResult = yesNoScore > 1 ? 'Sí' : yesNoScore < -1 ? 'No' : 'Tal vez';

  const revealPosition = (position: ReadingPosition) => {
    setRevealedCards((current) => {
      if (current[position.id]) return current;
      return { ...current, [position.id]: pickRandomCard(current) };
    });
    setActivePositionId(position.id);
  };

  const changeMethod = (nextMethod: ReadingMethod) => {
    setMethod(nextMethod);
    setRevealedCards({});
    setActivePositionId(null);
  };

  const resetReading = () => {
    setRevealedCards({});
    setActivePositionId(null);
  };

  return (
    <section className="mx-auto max-w-7xl">
      <div className="mb-8 rounded-2xl border border-primary/20 bg-card/70 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.25)] md:p-7">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
            <Layers3 className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-serif text-3xl text-primary md:text-4xl">Consultas Interactivas</h2>
            <p className="text-sm text-primary/60">Elige una tirada, revela cartas y lee la guía según cada posición.</p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <label className="mb-2 block text-xs uppercase tracking-[0.28em] text-primary/55">Método</label>
            <div className="grid gap-3 md:grid-cols-3">
              {(Object.keys(methodLabels) as ReadingMethod[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => changeMethod(option)}
                  className={`rounded-xl border px-4 py-3 text-left transition-all duration-300 ${
                    method === option
                      ? 'border-primary bg-primary text-primary-foreground shadow-[0_0_20px_rgba(212,175,55,0.28)]'
                      : 'border-primary/25 bg-transparent text-primary/75 hover:border-primary hover:text-primary'
                  }`}
                >
                  <span className="font-serif text-lg">{methodLabels[option]}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={resetReading}
            className="rounded-full border border-primary/35 px-5 py-3 text-sm uppercase tracking-[0.22em] text-primary/80 transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            Nueva lectura
          </button>
        </div>

        {method === 'three' && (
          <div className="mt-5">
            <label className="mb-2 block text-xs uppercase tracking-[0.28em] text-primary/55">Enfoque</label>
            <div className="flex flex-wrap gap-3">
              {(Object.keys(threeFocusOptions) as ThreeFocus[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setThreeFocus(option);
                    setRevealedCards({});
                    setActivePositionId(null);
                  }}
                  className={`rounded-full border px-4 py-2 text-sm transition-all ${
                    threeFocus === option
                      ? 'border-primary bg-primary/20 text-primary'
                      : 'border-primary/20 text-primary/65 hover:border-primary hover:text-primary'
                  }`}
                >
                  {threeFocusOptions[option].label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className={method === 'celtic' ? 'celtic-board' : 'grid gap-5 md:grid-cols-3'}>
        {positions.map((position) => (
          <ReadingCardSlot
            key={position.id}
            position={position}
            card={revealedCards[position.id]}
            onReveal={() => revealPosition(position)}
            compact={method === 'celtic'}
          />
        ))}
      </div>

      <motion.div
        className="mt-8 rounded-2xl border border-primary/35 bg-[#090f1e]/90 p-6 shadow-[0_0_35px_rgba(212,175,55,0.12)]"
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <div className="mb-3 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
            <HelpCircle className="h-4 w-4" />
          </span>
          <h3 className="font-serif text-2xl text-primary">Guía de Lectura</h3>
        </div>
        <p className="text-base leading-8 text-primary/78">
          {buildGuideText(activePosition, activeCard)}
        </p>
        {allYesNoRevealed && (
          <div className="mt-5 rounded-xl border border-primary/25 bg-primary/10 p-4">
            <p className="text-sm uppercase tracking-[0.24em] text-primary/55">Resultado del Oráculo Sí/No</p>
            <p className="mt-2 font-serif text-4xl text-primary">{yesNoResult}</p>
            <p className="mt-2 text-sm leading-6 text-primary/70">
              La lectura suma una energía de {yesNoScore}. Las cartas mayores tienen más peso simbólico; las cartas menores afinan la respuesta con matices prácticos.
            </p>
          </div>
        )}
      </motion.div>
    </section>
  );
}

export default function Home() {
  const [activeSection, setActiveSection] = useState<AppSection>('diccionario');
  const [activeFilter, setActiveFilter] = useState<string>('Todos');
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null);
  const filters = ['Todos', 'Arcanos Mayores', 'Bastos', 'Copas', 'Espadas', 'Oros'];

  const filteredCards = tarotData.filter(card => {
    if (activeFilter === 'Todos') return true;
    return card.palo === activeFilter;
  });

  const selectedDetails = selectedCard ? detailForCard(selectedCard) : null;

  return (
    <div className="min-h-screen px-4 pb-16 pt-28 text-primary sm:px-6 md:px-12 lg:px-24">
      <nav className="fixed left-0 right-0 top-0 z-40 border-b border-primary/15 bg-[#050a14]/70 px-4 py-3 shadow-[0_16px_55px_rgba(0,0,0,0.34)] backdrop-blur-xl sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() => setActiveSection('diccionario')}
            className="text-left font-serif text-2xl tracking-[0.12em] text-primary sm:text-3xl"
          >
            Archivo del Tarot
          </button>
          <div className="grid grid-cols-2 rounded-full border border-primary/25 bg-[#091020]/72 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:min-w-[340px]">
            {(['diccionario', 'consultas'] as AppSection[]).map((section) => (
            <button
              key={section}
              type="button"
              onClick={() => setActiveSection(section)}
              className={`rounded-full px-4 py-2.5 text-xs uppercase tracking-[0.22em] transition-all duration-300 sm:px-6 sm:text-sm ${
                activeSection === section
                  ? 'bg-primary text-primary-foreground shadow-[0_0_18px_rgba(212,175,55,0.34)]'
                  : 'text-primary/65 hover:text-primary'
              }`}
            >
              {section === 'diccionario' ? 'Diccionario' : 'Consultas'}
            </button>
          ))}
          </div>
        </div>
      </nav>

      <header className="mx-auto mb-10 max-w-4xl text-center md:mb-14">
        <h1 className="mb-6 font-serif text-5xl tracking-wider text-primary md:text-7xl">
          Archivo del Tarot
        </h1>
        <p className="mx-auto max-w-2xl text-base font-light leading-relaxed text-primary/60 md:text-lg">
          Un compendio místico de sabiduría antigua. Explora los arcanos, consulta tiradas y recibe una guía diaria bajo la luz dorada del mazo.
        </p>
      </header>

      <AnimatePresence mode="wait">
        {activeSection === 'diccionario' ? (
          <motion.section
            key="diccionario"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            <DailyCardWidget onOpenCard={setSelectedCard} />

            <div className="mb-12 flex flex-wrap justify-center gap-3 md:mb-16 md:gap-4">
            {filters.map(filter => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full border transition-all duration-300 ${
                  activeFilter === filter 
                    ? 'bg-primary text-primary-foreground border-primary shadow-[0_0_15px_rgba(212,175,55,0.4)]' 
                    : 'bg-transparent text-primary/70 border-primary/30 hover:border-primary hover:text-primary'
                }`}
              >
                {filter}
              </button>
            ))}
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-8 lg:grid-cols-4 xl:grid-cols-5">
            {filteredCards.map(card => (
              <button
                type="button"
                key={card.id} 
                onClick={() => setSelectedCard(card)}
                className="group relative flex flex-col items-center bg-card border border-card-border p-3 sm:p-6 rounded-lg gold-glow cursor-pointer aspect-[2/3] overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                
                <div className="w-full h-full border border-primary/20 rounded flex items-center justify-center p-4 relative z-0 transition-transform duration-500 group-hover:scale-105">
                  <img
                    src={card.imagen}
                    alt={`${card.nombre} — ${card.palo}`}
                    loading="lazy"
                    className="h-full w-full rounded-sm object-contain shadow-[0_18px_45px_rgba(0,0,0,0.45)]"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = placeholderTarotImage;
                    }}
                  />
                </div>
                
                <div className="absolute inset-0 z-20 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                  <span className="text-xs uppercase tracking-widest text-primary/80 mb-1">{card.palo}</span>
                  <h3 className="font-serif text-xl font-bold text-primary mb-2">{card.nombre}</h3>
                  <p className="text-sm text-primary/90 leading-snug line-clamp-3 mb-3">
                    {card.significado_general}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {card.palabras_clave.slice(0, 3).map((palabra, i) => (
                      <span key={i} className="text-[10px] uppercase tracking-wider bg-primary/20 text-primary px-2 py-1 rounded">
                        {palabra}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
            </div>
          </motion.section>
        ) : (
          <motion.section
            key="consultas"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            <ConsultasSection />
          </motion.section>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedCard && selectedDetails && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#02040b]/85 px-4 py-8 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={() => setSelectedCard(null)}
          >
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-labelledby="tarot-modal-title"
              className="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-2xl border border-primary/70 bg-[#070c18]/95 shadow-[0_0_55px_rgba(212,175,55,0.22)]"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="absolute inset-0 pointer-events-none rounded-2xl bg-[radial-gradient(circle_at_top_left,rgba(212,175,55,0.16),transparent_34%),linear-gradient(135deg,rgba(212,175,55,0.08),transparent_40%)]" />
              <button
                type="button"
                aria-label="Cerrar detalle"
                onClick={() => setSelectedCard(null)}
                className="absolute right-4 top-4 z-20 rounded-full border border-primary/40 bg-background/60 p-2 text-primary transition-all duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative z-10 border-b border-primary/25 px-7 py-6 md:px-10">
                <span className="text-xs uppercase tracking-[0.42em] text-primary/55">
                  {selectedCard.palo}
                </span>
                <h2 id="tarot-modal-title" className="mt-2 pr-12 font-serif text-4xl text-primary md:text-6xl">
                  {selectedCard.nombre}
                </h2>
              </div>

              <div className="relative z-10 grid gap-8 p-7 md:grid-cols-[1.12fr_0.88fr] md:p-10">
                <div className="space-y-4">
                  {modalSections.map(({ key, title, icon: Icon }) => {
                    const content =
                      key === 'significado'
                        ? selectedCard.significado_general
                        : selectedDetails[key];

                    return (
                      <div
                        key={key}
                        className="rounded-xl border border-primary/15 bg-[#0c1325]/78 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                      >
                        <div className="mb-2 flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
                            <Icon className="h-4 w-4" />
                          </span>
                          <h3 className="font-serif text-xl text-primary">{title}</h3>
                        </div>
                        <p className="text-sm leading-7 text-primary/80 md:text-base">
                          {content}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-center rounded-xl border border-primary/20 bg-black/20 p-5">
                  <img
                    src={selectedCard.imagen}
                    alt={`${selectedCard.nombre} — ${selectedCard.palo}`}
                    loading="lazy"
                    className="max-h-[68vh] w-full rounded-md object-contain shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = placeholderTarotImage;
                    }}
                  />
                </div>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
