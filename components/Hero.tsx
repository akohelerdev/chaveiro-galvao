import React from 'react';
import { MessageCircle, Phone, ShieldCheck, Clock, MapPin, Key } from 'lucide-react';
import { COMPANY_INFO, GALLERY_IMAGES } from '../data';
import HeroPhotoCard from './HeroPhotoCard';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

interface HeroProps {
  cityLabel?: string;
  whatsappMessage?: string;
  proofLocationText?: string;
}

const Hero: React.FC<HeroProps> = ({
  cityLabel,
  whatsappMessage = COMPANY_INFO.whatsappMessage,
  proofLocationText = "Atendimento em toda SP"
}) => {
  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
  const phoneLink = `tel:${COMPANY_INFO.phone.replace(/\D/g, '')}`;

  return (
    <section 
      id="home" 
      className="relative min-h-[90vh] flex flex-col justify-center bg-transparent overflow-hidden pt-28 pb-8"
    >
      {/* Background with real automotive dark workshop atmosphere */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#030712] via-[#090e1a] to-[#030712]" />

      <div className="container mx-auto px-4 z-10 relative pb-8 md:pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-sm md:text-base font-bold uppercase tracking-wider mb-6">
              <Clock className="w-4 h-4 text-amber-400" />
              CHAVE ORIGINAL COM GARANTIA
            </div>

            <h1 className="font-bebas text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[5.5rem] font-normal leading-[0.88] tracking-tight uppercase mb-6 select-none drop-shadow-md">
              <span className="block text-[#FAF2E6]">
                CHAVEIRO 24 HORAS
              </span>
              <span className="block text-amber-400">
                {(cityLabel || COMPANY_INFO.city).toUpperCase()}
              </span>
            </h1>

            <p className="text-lg md:text-xl lg:text-2xl text-gray-200 mb-8 max-w-2xl lg:mx-0 mx-auto font-medium leading-relaxed">
              Atendimento de emergência no seu endereço. Confecção de <strong className="text-amber-300">chave original com garantia</strong>, abertura técnica sem danos e cópia para todas as marcas.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4.5 rounded-2xl text-lg font-black shadow-lg hover:bg-green-600 transition-all border-b-4 border-green-700 active:border-b-0 active:translate-y-1 hover:scale-[1.02] active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-6 h-6 fill-white" />
                ORÇAMENTO NO WHATSAPP
              </a>

              <a
                href={phoneLink}
                className="flex items-center justify-center gap-3 bg-white/5 border-2 border-white/15 hover:border-amber-400/50 hover:bg-white/10 text-white px-8 py-4.5 rounded-2xl text-lg font-black shadow-lg transition-all active:translate-y-1 backdrop-blur-md hover:scale-[1.02] active:scale-[0.98]"
              >
                <Phone className="w-5 h-5 text-amber-400" />
                LIGAR AGORA
              </a>
            </div>

            {/* Real local proofs */}
            <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start text-xs text-gray-300">
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Abertura sem riscos à lataria</span>
              <span className="flex items-center gap-1.5"><Key className="w-4 h-4 text-amber-400" /> Cópia com garantia</span>
              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-blue-400" /> {proofLocationText}</span>
            </div>
          </div>

          {/* Right Content: Modern Technical Showcase - Clean Gallery */}
          <div className="flex-1 relative w-full flex justify-center lg:justify-end">
            <HeroPhotoCard 
              images={GALLERY_IMAGES} 
              serviceTitle="Serviço de Chaveiro"
              serviceSubtitle="Chave Original com Garantia e Teste na Hora"
              badgeText="100% Original"
            />
          </div>

        </div>
      </div>

      {/* Pulsating Gold Label - Sealing the transition */}
      <div className="relative z-20 flex justify-center h-0 overflow-visible mt-auto">
        <div className="relative group -top-8 md:-top-10">
          <div className="absolute -inset-1 bg-gradient-to-r from-yellow-600 via-yellow-200 to-yellow-600 rounded-lg blur opacity-40 animate-pulse"></div>
          <span className="relative block px-8 py-3.5 bg-[#030712] border border-yellow-500/50 rounded-xl text-yellow-500 font-black uppercase tracking-[0.3em] text-[10px] md:text-xs animate-pulse shadow-[0_0_25px_rgba(234,179,8,0.4)]">
            Automotivo e residencial
          </span>
        </div>
      </div>

      <div className="w-full max-w-full relative z-0 overflow-hidden h-56 sm:h-72 md:h-80 lg:h-96 group">
        <div className="absolute inset-0 z-0 bg-[#030712] w-full h-full">
          <img 
            src="/assets/aistudio/Chaveiro_Automotivo_e_Residencial_e7831e4e.webp" 
            alt="Chaveiro Automotivo e Residencial" 
            className="w-full h-full object-cover object-center max-w-none opacity-100 block"
            loading="lazy"
            decoding="async"
          />
          {/* Smooth Vertical Transitions - UX Top */}
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#030712]/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#030712]/70 to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
