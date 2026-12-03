import React from 'react';
import { ArrowRight, Car, Key, ShieldCheck, Bike, Wrench, Smartphone, Unlock } from 'lucide-react';
import { navigateTo } from '../data';

interface RelatedServicesProps {
  currentPath: string;
}

const ALL_SERVICES = [
  {
    path: '/automotivo',
    title: 'Chaveiro Automotivo 24h',
    description: 'Soluções completas para carros nacionais e importados com chave original.',
    icon: Car
  },
  {
    path: '/abertura-de-veiculos',
    title: 'Abertura de Veículos sem Danos',
    description: 'Chave trancada dentro do carro ou porta-malas? Abertura técnica sem riscos.',
    icon: Unlock
  },
  {
    path: '/chaves-codificadas',
    title: 'Chaves Codificadas',
    description: 'Cópia e confecção de chave codificada com transponder e garantia.',
    icon: Key
  },
  {
    path: '/chave-canivete',
    title: 'Chave Canivete Original',
    description: 'Confecção, cópia e conversão para chave canivete com telecomando.',
    icon: ShieldCheck
  },
  {
    path: '/chave-presencial',
    title: 'Chave Presencial (Smart Key)',
    description: 'Cópia e confecção de chave de presença Start/Stop original com teste na hora.',
    icon: Smartphone
  },
  {
    path: '/motos',
    title: 'Chaveiro para Motos',
    description: 'Chaves codificadas, Smart Key e abertura de baús para todas as marcas.',
    icon: Bike
  },
  {
    path: '/troca-de-fechaduras',
    title: 'Troca de Fechaduras',
    description: 'Cilindros, segredos, fechaduras tetra, multiponto e digitais 24 horas.',
    icon: Wrench
  }
];

export const RelatedServices: React.FC<RelatedServicesProps> = ({ currentPath }) => {
  const filtered = ALL_SERVICES.filter((s) => s.path !== currentPath);

  return (
    <section className="py-16 bg-[#040812]/80 border-t border-white/10 relative" aria-labelledby="related-services-heading">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-10">
          <span className="text-xs font-black uppercase tracking-[0.2em] text-brand-orange block mb-2">
            Soluções Completas em São Paulo Capital
          </span>
          <h2 id="related-services-heading" className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
            Outros Serviços do <span className="text-brand-orange">Chaveiro Galvão</span>
          </h2>
        </div>

        <nav aria-label="Serviços relacionados" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((service) => {
            const Icon = service.icon;
            return (
              <a
                key={service.path}
                href={service.path}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(service.path);
                }}
                className="group p-5 rounded-2xl bg-slate-950/70 border border-white/10 hover:border-brand-orange/50 transition-all duration-300 flex flex-col justify-between hover:-translate-y-0.5"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-brand-orange/10 border border-brand-orange/25 text-brand-orange flex items-center justify-center mb-4 group-hover:bg-brand-orange group-hover:text-slate-950 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base md:text-lg font-black text-white uppercase tracking-tight mb-1.5 group-hover:text-brand-orange transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-brand-orange">
                  Ver serviço <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </a>
            );
          })}
        </nav>
      </div>
    </section>
  );
};

export default RelatedServices;
