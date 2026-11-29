import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';

interface HeroPhotoCardProps {
  images: string[];
  serviceTitle?: string;
  serviceSubtitle?: string;
  badgeText?: string;
}

export const HeroPhotoCard: React.FC<HeroPhotoCardProps> = ({
  images,
  serviceTitle = "Serviço de Chaveiro",
  serviceSubtitle = "Chave Original com Garantia e Teste na Hora",
  badgeText = "100% Original"
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  if (!images || images.length === 0) return null;

  return (
    <div className="w-full max-w-lg lg:max-w-xl">
      <div className="relative rounded-2xl bg-gradient-to-b from-white/10 to-white/[0.02] p-[1px] shadow-2xl">
        <div className="bg-[#0b1120] rounded-2xl overflow-hidden border border-white/10">

          {/* Main Image Frame - Edge to Edge */}
          <div className="relative aspect-[16/11] w-full bg-black overflow-hidden group select-none">
            <img 
              src={images[currentIndex]} 
              alt={serviceSubtitle} 
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              fetchpriority="high"
              decoding="async"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/15 pointer-events-none" />

            {/* Minimalist Navigation Arrows */}
            <button 
              onClick={prevImage}
              aria-label="Foto anterior"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-black/60 hover:bg-black/90 border border-white/20 text-white flex items-center justify-center backdrop-blur-md transition-all hover:scale-105 active:scale-95 z-20"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button 
              onClick={nextImage}
              aria-label="Próxima foto"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-black/60 hover:bg-black/90 border border-white/20 text-white flex items-center justify-center backdrop-blur-md transition-all hover:scale-105 active:scale-95 z-20"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Spec Sheet */}
          <div className="p-4 bg-[#070c18] border-t border-white/10 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block">{serviceTitle}</span>
              <p className="text-white text-base md:text-lg font-semibold tracking-tight">{serviceSubtitle}</p>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs md:text-sm font-bold">
              <ShieldCheck className="w-4 h-4" /> {badgeText}
            </div>
          </div>

          {/* Mini Thumbnails Strip */}
          <div className="px-3 py-2.5 bg-[#050811] border-t border-white/5 flex gap-2 overflow-x-auto hide-scrollbar">
            {images.slice(0, 8).map((img, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`relative w-14 h-10 rounded-lg overflow-hidden flex-shrink-0 border transition-all ${
                  currentIndex === idx ? 'border-amber-400 ring-2 ring-amber-400/40 scale-105' : 'border-white/10 opacity-50 hover:opacity-100'
                }`}
              >
                <img src={img} alt="Miniatura" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default HeroPhotoCard;
