import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, Coins, Compass, Heart, Sparkles, X } from 'lucide-react';
import { placeholderTarotImage, tarotData, type TarotCard } from '@/lib/tarot-data';

const detailForCard = (card: TarotCard) => ({
  amor: `${card.nombre} invita a observar los vínculos desde ${card.palabras_clave[0].toLowerCase()}, cuidando la honestidad emocional y la escucha profunda.`,
  dinero: `En lo material, esta carta sugiere actuar con ${card.palabras_clave[1].toLowerCase()} antes de comprometer recursos, acuerdos o decisiones de valor.`,
  salud: `Para el bienestar, señala la importancia de equilibrar energía y descanso, atendiendo las señales del cuerpo con ${card.palabras_clave[2].toLowerCase()}.`,
  consejo: `Consejo del día: deja que la energía de ${card.nombre} te guíe con calma; elige una acción concreta y sostenida en lugar de forzar el resultado.`,
});

const modalSections = [
  { key: 'significado', title: 'Significado General', icon: Sparkles },
  { key: 'amor', title: 'Amor', icon: Heart },
  { key: 'dinero', title: 'Dinero', icon: Coins },
  { key: 'salud', title: 'Salud', icon: Activity },
  { key: 'consejo', title: 'Consejo del día', icon: Compass },
] as const;

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<string>('Todos');
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null);
  const filters = ['Todos', 'Arcanos Mayores', 'Bastos', 'Copas', 'Espadas', 'Oros'];

  const filteredCards = tarotData.filter(card => {
    if (activeFilter === 'Todos') return true;
    return card.palo === activeFilter;
  });

  const selectedDetails = selectedCard ? detailForCard(selectedCard) : null;

  return (
    <div className="min-h-screen py-16 px-6 md:px-12 lg:px-24">
      <header className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-serif mb-6 tracking-wider text-primary">
          Archivo del Tarot
        </h1>
        <p className="text-lg text-muted-foreground font-light max-w-2xl mx-auto leading-relaxed">
          Un compendio místico de sabiduría antigua. Explora los arcanos y descubre los mensajes que aguardan en la oscuridad.
        </p>
      </header>

      <div className="flex flex-wrap justify-center gap-4 mb-16">
        {filters.map(filter => (
          <button
            key={filter}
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

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {filteredCards.map(card => (
          <button
            type="button"
            key={card.id} 
            onClick={() => setSelectedCard(card)}
            className="group relative flex flex-col items-center bg-card border border-card-border p-6 rounded-lg gold-glow cursor-pointer aspect-[2/3] overflow-hidden"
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
