import React from 'react';
import { MapPin, Car, Clock, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, TATUAPE_WHATSAPP_MESSAGE } from '../data';

const TATUAPE_KEYWORDS = [
  "chaveiro tatuape perto de mim",
  "chaveiro tatuape sp",
  "chaveiro tatuape",
  "chaveiro tatuape abertos agora",
  "chaveiro tatuape 24 horas",
  "chaveiro tatuape dentro de 400 m",
  "chaveiro tatuape dentro de 800 m",
  "chaveiro automotivo tatuape",
  "chaveiro automotivo tatuapé são paulo",
  "chaveiro aberto tatuapé são paulo",
  "chaveiro carro tatuape",
  "chaveiro na região do tatuapé",
  "chaveiro em tatuape",
  "chaveiro 24 horas tatuapé são paulo",
  "chaveiro 24 horas tatuape sp",
  "chaveiro no tatuapé",
  "chaveiro no tatuape sp",
  "chaveiro automotivo no tatuapé",
  "chaveiro 24h no tatuape",
  "chaveiro tatuapé são paulo",
  "chaveiro 24h tatuapé são paulo",
  "chaveiro shopping tatuapé",
  "chaveiro de carro tatuape",
  "chaveiro perto de mim tatuape",
  "chaveiro 24 tatuape"
];

const TatuapeSeoSection: React.FC = () => {
  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(TATUAPE_WHATSAPP_MESSAGE)}`;

  return (
    <section className="py-16 bg-transparent relative border-t border-white/5">
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center mb-12">
          <span className="text-brand-orange text-xs font-black uppercase tracking-[0.2em] block mb-2">
            Plantão Local na Zona Leste
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Chaveiro no <span className="text-brand-orange">Tatuapé - SP</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto font-medium text-sm sm:text-base leading-relaxed">
            Atendimento móvel especializado para quem precisa de <strong className="text-white">chaveiro no Tatuapé</strong>,{' '}
            <strong className="text-white">chaveiro 24 horas tatuapé são paulo</strong> e{' '}
            <strong className="text-white">chaveiro automotivo no tatuapé</strong> com chegada ágil no seu endereço.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="p-8 rounded-[2rem] bg-slate-950/50 border border-white/5 backdrop-blur-sm hover:border-brand-orange/30 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center text-brand-orange mb-5">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-white uppercase tracking-tight mb-3">
              Plantão 24h no Tatuapé
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed font-medium">
              Equipe de <strong className="text-white">chaveiro 24h tatuapé são paulo</strong> e{' '}
              <strong className="text-white">chaveiro tatuape 24 horas</strong> de prontidão dia e noite. Para quem busca{' '}
              <strong className="text-white">chaveiro tatuape abertos agora</strong> ou{' '}
              <strong className="text-white">chaveiro aberto tatuapé são paulo</strong>, atendemos residências, apartamentos e comércios em toda a região.
            </p>
          </div>

          <div className="p-8 rounded-[2rem] bg-slate-950/50 border border-white/5 backdrop-blur-sm hover:border-brand-orange/30 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center text-brand-orange mb-5">
              <Car className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-white uppercase tracking-tight mb-3">
              Automotivo e Shopping Tatuapé
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed font-medium">
              Referência como <strong className="text-white">chaveiro automotivo tatuape</strong> e{' '}
              <strong className="text-white">chaveiro automotivo tatuapé são paulo</strong>. Realizamos abertura técnica sem riscos, cópia de chave codificada, canivete e Smart Key para quem precisa de{' '}
              <strong className="text-white">chaveiro carro tatuape</strong>,{' '}
              <strong className="text-white">chaveiro de carro tatuape</strong> ou{' '}
              <strong className="text-white">chaveiro shopping tatuapé</strong>.
            </p>
          </div>

          <div className="p-8 rounded-[2rem] bg-slate-950/50 border border-white/5 backdrop-blur-sm hover:border-brand-orange/30 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center text-brand-orange mb-5">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-white uppercase tracking-tight mb-3">
              Perto de Você na Região
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed font-medium">
              Bases móveis estratégicas para atender <strong className="text-white">chaveiro tatuape perto de mim</strong>,{' '}
              <strong className="text-white">chaveiro perto de mim tatuape</strong>,{' '}
              <strong className="text-white">chaveiro tatuape dentro de 400 m</strong> e{' '}
              <strong className="text-white">chaveiro tatuape dentro de 800 m</strong>, cobrindo todo o{' '}
              <strong className="text-white">chaveiro na região do tatuapé</strong>, Anália Franco, Carrão e Parque São Jorge.
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-8 rounded-[2rem] bg-slate-950/40 border border-white/5 backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-brand-orange flex-shrink-0" />
              <h4 className="text-sm sm:text-base font-black uppercase tracking-wider text-white">
                Atendimento Especializado em Todo o Tatuapé - SP
              </h4>
            </div>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-black uppercase tracking-widest text-brand-orange hover:text-amber-300 transition-colors"
            >
              Chamar Chaveiro no Tatuapé →
            </a>
          </div>

          <div className="flex flex-wrap gap-2">
            {TATUAPE_KEYWORDS.map((kw) => (
              <span
                key={kw}
                className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300 text-xs font-medium"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TatuapeSeoSection;
