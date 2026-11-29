import React from 'react';
import { m } from 'framer-motion';
import { Zap, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

interface EmergencyLockoutBannerProps {
  customMessage?: string;
  className?: string;
}

const EmergencyLockoutBanner: React.FC<EmergencyLockoutBannerProps> = ({
  customMessage = "Olá, preciso de atendimento da RM Chaveiro. Pode me ajudar?",
  className = ""
}) => {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(customMessage)}`;
  const imageUrl = "/assets/aistudio/chaveiro__1__a42b7bff.webp";

  return (
    <section className={`relative w-full overflow-hidden min-h-[460px] py-12 md:py-16 border-y border-white/10 select-none bg-slate-900 ${className}`}>
      {/* Background Image - with authentic darkened workshop feel */}
      <img
        src={imageUrl}
        alt="Atendimento real de chaveiro automotivo e residencial"
        className="absolute inset-0 w-full h-full object-cover object-center z-0 pointer-events-none opacity-25 filter grayscale-[30%]"
        loading="lazy"
        decoding="async"
        width="1920"
        height="800"
      />

      <div className="absolute inset-0 z-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/70" />

      {/* Main Content Container */}
      <div className="container mx-auto px-4 max-w-7xl relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left Headline */}
        <div className="max-w-xl text-left">
          <div className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase mb-4">
            <Zap className="w-3.5 h-3.5" /> URGÊNCIA 24 HORAS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight mb-4">
            Ficou trancado <span className="text-amber-400">para fora?</span>
          </h2>
          <p className="text-gray-300 text-base md:text-lg font-medium leading-relaxed mb-6">
            Não force a fechadura nem tente arrombar. Nosso técnico chega até você com equipamento pantográfico profissional para abrir sua porta ou veículo sem nenhum dano.
          </p>

          <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-semibold text-gray-200">
            <span className="flex items-center gap-1.5 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/10">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Sem danificar a porta
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/10">
              <Clock className="w-4 h-4 text-amber-400" /> Chegada ágil no local
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/10">
              <Zap className="w-4 h-4 text-yellow-400" /> Plantão dia e noite
            </span>
          </div>
        </div>

        {/* Right CTA */}
        <div className="w-full md:w-auto">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-green-600 text-white px-8 py-5 rounded-2xl font-black text-lg shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all whitespace-nowrap"
          >
            <WhatsAppIcon className="w-6 h-6 fill-current flex-shrink-0" />
            <span>SOLICITAR TÉCNICO AGORA</span>
            <ArrowRight className="w-5 h-5 flex-shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default EmergencyLockoutBanner;
