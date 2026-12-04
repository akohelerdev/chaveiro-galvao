import React from 'react';
import { MapPin, Car, Clock, Home } from 'lucide-react';
import { COMPANY_INFO, TATUAPE_WHATSAPP_MESSAGE } from '../data';

const TatuapeSeoSection: React.FC = () => {
  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(TATUAPE_WHATSAPP_MESSAGE)}`;

  return (
    <section className="py-16 bg-transparent relative border-t border-white/5">
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center mb-12">
          <span className="text-brand-orange text-xs font-black uppercase tracking-[0.2em] block mb-2">
            Atendimento Local na Zona Leste
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Chaveiro no <span className="text-brand-orange">Tatuapé - SP</span>
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto font-medium text-sm sm:text-base leading-relaxed">
            O Chaveiro Galvão oferece atendimento móvel especializado como{' '}
            <strong className="text-white">chaveiro Tatuapé São Paulo</strong> para residências, condomínios, comércios e veículos.
            Nossas equipes circulam pela região para atender quem busca um{' '}
            <strong className="text-white">chaveiro perto de mim no Tatuapé</strong> com rapidez, transparência no orçamento e garantia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 rounded-[2rem] bg-slate-950/50 border border-white/5 backdrop-blur-sm hover:border-brand-orange/30 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center text-brand-orange mb-5">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-white uppercase tracking-tight mb-3">
              Plantão 24 Horas no Tatuapé SP
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed font-medium">
              Imprevistos não têm hora para acontecer. Por isso mantemos plantão contínuo de{' '}
              <strong className="text-white">chaveiro Tatuapé 24 horas</strong> e{' '}
              <strong className="text-white">chaveiro 24h no Tatuapé</strong>, inclusive de madrugada, finais de semana e feriados.
              Se você precisa de um <strong className="text-white">chaveiro aberto Tatuapé São Paulo</strong> ou procura{' '}
              <strong className="text-white">chaveiro Tatuapé abertos agora</strong>, nossa equipe sai imediatamente até o seu endereço.
            </p>
          </div>

          <div className="p-8 rounded-[2rem] bg-slate-950/50 border border-white/5 backdrop-blur-sm hover:border-brand-orange/30 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center text-brand-orange mb-5">
              <Car className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-white uppercase tracking-tight mb-3">
              Chaveiro Automotivo e Shopping Tatuapé
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed font-medium">
              Atuamos como <strong className="text-white">chaveiro automotivo Tatuapé São Paulo</strong> para carros nacionais e importados,
              realizando abertura técnica sem riscos na lataria, cópia de chave codificada, chave canivete e Smart Key.
              Precisando de <strong className="text-white">chaveiro de carro Tatuapé</strong> em estacionamentos ou na rua, prestamos socorro inclusive como{' '}
              <strong className="text-white">chaveiro Shopping Tatuapé</strong> (Metrô Tatuapé e Boulevard Tatuapé), sem necessidade de guincho.
            </p>
          </div>

          <div className="p-8 rounded-[2rem] bg-slate-950/50 border border-white/5 backdrop-blur-sm hover:border-brand-orange/30 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center text-brand-orange mb-5">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-white uppercase tracking-tight mb-3">
              Cobertura Local na Região do Tatuapé
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed font-medium">
              Com bases móveis próximas à Radial Leste, Avenida Celso Garcia, Rua Tuiuti, Rua Serra de Bragança e Praça Silvio Romero,
              atendemos quem busca <strong className="text-white">chaveiro Tatuapé dentro de 400 m</strong> ou{' '}
              <strong className="text-white">chaveiro Tatuapé dentro de 800 m</strong> das estações Tatuapé e Carrão.
              Cobrimos todo o <strong className="text-white">chaveiro na região do Tatuapé</strong>, Jardim Anália Franco, Vila Gomes Cardim e Parque São Jorge.
            </p>
          </div>

          <div className="p-8 rounded-[2rem] bg-slate-950/50 border border-white/5 backdrop-blur-sm hover:border-brand-orange/30 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center text-brand-orange mb-5">
                <Home className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight mb-3">
                Residências, Condomínios e Comércios
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed font-medium mb-6">
                Além do atendimento automotivo, nosso <strong className="text-white">chaveiro em Tatuapé</strong> realiza abertura de portas residenciais e comerciais sem danos,
                troca de segredo para mudança de apartamento, instalação de fechaduras digitais, biométricas, tetra e multiponto em todo o{' '}
                <strong className="text-white">Tatuapé SP</strong>.
              </p>
            </div>
            <div>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-brand-orange hover:text-amber-300 transition-colors"
              >
                Solicitar Atendimento no Tatuapé →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TatuapeSeoSection;
