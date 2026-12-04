import React, { useState, useEffect } from 'react';
import { Clock, Phone } from 'lucide-react';
import { m, AnimatePresence } from 'framer-motion';
import { COMPANY_INFO } from '../data';

// Custom WhatsApp Icon
const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const getFormattedTime = (): string => {
  try {
    return new Date().toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  } catch {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    return `${h}:${m}`;
  }
};

interface FloatingWhatsAppProps {
  whatsappMessage?: string;
}

const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ whatsappMessage = COMPANY_INFO.whatsappMessage }) => {
  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
  const phoneLink = `tel:${COMPANY_INFO.phone.replace(/\D/g, '')}`;
  
  // Independent clock state
  const [currentTime, setCurrentTime] = useState<string>(getFormattedTime);
  
  // Independent scroll visibility state (invisível por padrão no carregamento)
  const [isVisible, setIsVisible] = useState<boolean>(false);

  // Alternância de mensagens dinâmicas
  const [messageIndex, setMessageIndex] = useState<number>(0);

  // Alterna a mensagem a cada 3.5 segundos suavemente
  useEffect(() => {
    const msgTimer = setInterval(() => {
      setMessageIndex((prev) => (prev === 0 ? 1 : 0));
    }, 3500);
    return () => clearInterval(msgTimer);
  }, []);

  // Relógio atualiza a cada segundo, sem interferir na visibilidade da barra
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(getFormattedTime());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Monitora o primeiro scroll real do visitante para exibir a barra
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <m.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed bottom-3 sm:bottom-5 inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 z-40 max-w-lg w-[calc(100%-1.5rem)] sm:w-full"
        >
          {/* Sutil glow de fundo */}
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600/20 via-blue-500/20 to-emerald-600/20 rounded-3xl blur-md opacity-70 pointer-events-none" />

          <div
            className="relative bg-gradient-to-b from-[#11224D]/95 via-[#0D1B3E]/95 to-[#0A1633]/95 backdrop-blur-md p-3 sm:p-3.5 rounded-3xl border-2 border-blue-400/40 shadow-[0_12px_40px_rgba(0,0,0,0.7)] select-none"
          >
            {/* Linha Superior: Relógio + Mensagem */}
            <div className="flex items-center gap-2.5 sm:gap-3 mb-2.5 px-0.5">
              {/* Badge Relógio com ponto de status pulsante */}
              <div className="flex items-center gap-1.5 bg-amber-500/15 border border-amber-400/60 text-amber-300 font-mono text-xs sm:text-sm font-bold px-2.5 py-1 rounded-full flex-shrink-0 shadow-[0_0_12px_rgba(245,158,11,0.25)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </span>
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300" />
                <span className="tracking-wider">{currentTime}</span>
              </div>

              {/* Texto com transição suave alternando as mensagens */}
              <div className="text-gray-100 text-xs sm:text-sm font-medium leading-tight h-5 overflow-hidden flex items-center">
                <AnimatePresence mode="wait">
                  {messageIndex === 0 ? (
                    <m.div
                      key="msg-1"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                    >
                      <span className="text-gray-200">Chaveiro de plantão, </span>
                      <strong className="font-extrabold text-white">resolva agora</strong>
                    </m.div>
                  ) : (
                    <m.div
                      key="msg-2"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                    >
                      <strong className="font-extrabold text-white">Orçamento exato </strong>
                      <span className="text-amber-300 font-semibold">em 1 minuto</span>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Linha Inferior: Botão Duplo 50% LIGAR AGORA / 50% WHATSAPP */}
            <div className="grid grid-cols-2 gap-2 w-full">
              {/* Botão 1: LIGAR AGORA (Azul / Vermelho com ícone) */}
              <a
                href={phoneLink}
                aria-label="Ligar agora para o chaveiro"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white py-2.5 sm:py-3 px-3 rounded-2xl font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_4px_16px_rgba(37,99,235,0.4)] ring-1 ring-blue-400/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 fill-white flex-shrink-0" />
                <span className="truncate">LIGAR AGORA</span>
              </a>

              {/* Botão 2: WHATSAPP (Verde oficial com ícone) */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chaveiro agora pelo WhatsApp"
                className="w-full bg-gradient-to-r from-[#22c55e] to-[#16a34a] hover:from-[#25d366] hover:to-[#1ebb5b] text-white py-2.5 sm:py-3 px-3 rounded-2xl font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_4px_16px_rgba(34,197,94,0.4)] ring-1 ring-emerald-400/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current flex-shrink-0" />
                <span className="truncate">WHATSAPP</span>
              </a>
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingWhatsApp;