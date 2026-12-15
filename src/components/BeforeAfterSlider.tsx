import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { IMAGES } from '../data/ruhiData';

export function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(15, Math.min(85, Math.round(pct * 10) / 10)));
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((p) => Math.max(15, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((p) => Math.min(85, p + 5));
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Before and after skincare results comparison slider"
      aria-valuemin={15}
      aria-valuemax={85}
      aria-valuenow={Math.round(sliderPos)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className="relative w-full h-full min-h-[420px] sm:min-h-[500px] lg:min-h-[520px] rounded-2xl overflow-hidden bg-[#9A8777] select-none cursor-ew-resize touch-pan-y focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B502F]"
    >
      {/* Base Before/After natural composite image */}
      <img
        src={IMAGES.beforeAfter}
        alt="Before and after 12 weeks RUHI skincare routine showing visibly clearer skin"
        referrerPolicy="no-referrer"
        draggable={false}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />

      {/* Dynamic mirrored layer when slider moves off the 50% center split */}
      {sliderPos < 50 && (
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 50% 0 ${sliderPos}%)` }}
        >
          <img
            src={IMAGES.beforeAfter}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            draggable={false}
            className="w-full h-full object-cover object-top scale-x-[-1]"
          />
        </div>
      )}

      {sliderPos > 50 && (
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 50%)` }}
        >
          <img
            src={IMAGES.beforeAfter}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            draggable={false}
            className="w-full h-full object-cover object-top scale-x-[-1]"
          />
        </div>
      )}

      {/* Top Before / After Labels */}
      <div className="absolute top-3.5 left-3.5 z-20 pointer-events-none">
        <span className="inline-block bg-[#F7F3EE]/95 text-[#241D1A] text-[11px] font-medium px-3 py-1 rounded-md shadow-xs">
          Before
        </span>
      </div>
      <div className="absolute top-3.5 right-3.5 z-20 pointer-events-none">
        <span className="inline-block bg-[#F7F3EE]/95 text-[#241D1A] text-[11px] font-medium px-3 py-1 rounded-md shadow-xs">
          After
        </span>
      </div>

      {/* Vertical Divider Line + Handle */}
      <div
        className="absolute top-0 bottom-0 z-20 w-[1.5px] bg-white/90 shadow-sm pointer-events-none"
        style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white text-[#241D1A] shadow-md flex items-center justify-center border border-[#241D1A]/10">
          <ChevronLeft className="w-3.5 h-3.5 -mr-0.5" strokeWidth={2} />
          <ChevronRight className="w-3.5 h-3.5 -ml-0.5" strokeWidth={2} />
        </div>
      </div>

      {/* Bottom Frosted Caption Bar */}
      <div className="absolute inset-x-3 bottom-3 z-20 pointer-events-none rounded-xl bg-[#4E3C2F]/65 backdrop-blur-md px-5 py-3.5 text-center text-white border border-white/10">
        <p className="text-sm font-medium tracking-tight">Real Results, Real customer</p>
        <p className="text-[11px] text-white/80 mt-0.5 tabular-nums">12 Weeks | Acne Treatment</p>
      </div>
    </div>
  );
}
