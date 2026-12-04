import React from 'react';
import { MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data';

interface MapSectionProps {
  cityTitle?: string;
  mapQuery?: string;
}

const MapSection: React.FC<MapSectionProps> = ({
  cityTitle = "Atendemos em Toda São Paulo - SP",
  mapQuery = "Sao+Paulo+SP+Brasil"
}) => {
  return (
    <section className="py-12 relative bg-slate-950 border-t border-white/10" id="localizacao">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-8">
          <span className="text-amber-400 text-xs font-bold uppercase tracking-widest block mb-2">Raio de Atendimento</span>
          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">{cityTitle}</h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto mt-2">Bases operacionais móveis prontas para deslocamento imediato até o seu endereço.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 text-center mb-8">
          {['Zona Sul', 'Zona Oeste', 'Zona Norte', 'Zona Leste', 'Centro', 'Paulista'].map((regiao, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-3 text-sm font-bold text-gray-200">
              <MapPin className="w-4 h-4 text-amber-400 mx-auto mb-1" />
              {regiao}
            </div>
          ))}
        </div>

        <div className="relative h-80 w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <iframe 
            width="100%" 
            height="100%" 
            frameBorder="0" 
            scrolling="no" 
            marginHeight={0} 
            marginWidth={0} 
            src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=11&ie=UTF8&iwloc=&output=embed`}
            className="w-full h-full filter invert-[90%] hue-rotate-180 contrast-120"
            title="Mapa de Atendimento São Paulo - Chaveiro Galvão"
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
