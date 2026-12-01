import React, { useState, useRef } from 'react';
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
  const [isMouseDown, setIsMouseDown] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);

  if (!images || images.length === 0) return null;

  const scrollToIndex = (index: number) => {
    const clampedIndex = (index + images.length) % images.length;
    setCurrentIndex(clampedIndex);
    if (containerRef.current) {
      containerRef.current.scrollTo({
        left: clampedIndex * containerRef.current.clientWidth,
        behavior: 'smooth'
      });
    }
  };

  const prevImage = () => scrollToIndex(currentIndex - 1);
  const nextImage = () => scrollToIndex(currentIndex + 1);

  const handleScroll = () => {
    if (!containerRef.current) return;
    const { scrollLeft, clientWidth } = containerRef.current;
    if (clientWidth > 0) {
      const idx = Math.round(scrollLeft / clientWidth);
      if (idx !== currentIndex && idx >= 0 && idx < images.length) {
        setCurrentIndex(idx);
      }
    }
  };

  // Arrastar com o mouse no desktop
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    setIsMouseDown(true);
    startXRef.current = e.pageX - containerRef.current.offsetLeft;
    scrollLeftRef.current = containerRef.current.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDown || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.4;
    containerRef.current.scrollLeft = scrollLeftRef.current - walk;
  };

  const handleMouseUpOrLeave = () => {
    setIsMouseDown(false);
  };

  return (
    <div className="w-full max-w-lg lg:max-w-xl">
      <div className="relative rounded-2xl bg-gradient-to-b from-white/10 to-white/[0.02] p-[1px] shadow-2xl">
        <div className="bg-[#0b1120] rounded-2xl overflow-hidden border border-white/10">

          {/* Main Image Frame - Rolagem horizontal manual (sem autoplay) */}
          <div className="relative aspect-[16/11] w-full bg-black overflow-hidden group select-none">
            <div
              ref={containerRef}
              onScroll={handleScroll}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUpOrLeave}
              onMouseLeave={handleMouseUpOrLeave}
              className={`flex w-full h-full overflow-x-auto snap-x snap-mandatory scroll-smooth hide-scrollbar ${
                isMouseDown ? 'cursor-grabbing' : 'cursor-grab'
              }`}
              style={{ WebkitOverflowScrolling: 'touch' }}
            >
              {images.map((img, idx) => (
                <div
                  key={idx}
                  className="w-full h-full flex-shrink-0 snap-center relative"
                >
                  <img
                    src={img}
                    alt={`${serviceSubtitle} - Foto ${idx + 1}`}
                    className="w-full h-full object-cover pointer-events-none"
                    draggable={false}
                    fetchpriority={idx === 0 ? "high" : "auto"}
                    loading={idx === 0 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </div>
              ))}
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/15 pointer-events-none z-10" />

            {/* Minimalist Navigation Arrows */}
            <button
              type="button"
              onClick={prevImage}
              aria-label="Foto anterior"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-black/60 hover:bg-black/90 border border-white/20 text-white flex items-center justify-center backdrop-blur-md transition-all hover:scale-105 active:scale-95 z-20"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              type="button"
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
                type="button"
                onClick={() => scrollToIndex(idx)}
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
