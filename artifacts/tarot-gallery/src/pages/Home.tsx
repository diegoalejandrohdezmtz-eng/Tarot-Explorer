import { useState } from 'react';
import { placeholderTarotImage, tarotData } from '@/lib/tarot-data';

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<string>('Todos');
  const filters = ['Todos', 'Arcanos Mayores', 'Bastos', 'Copas', 'Espadas', 'Oros'];

  const filteredCards = tarotData.filter(card => {
    if (activeFilter === 'Todos') return true;
    return card.palo === activeFilter;
  });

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
          <div 
            key={card.id} 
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
                {card.palabras_clave.slice(0, 2).map((palabra, i) => (
                  <span key={i} className="text-[10px] uppercase tracking-wider bg-primary/20 text-primary px-2 py-1 rounded">
                    {palabra}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
