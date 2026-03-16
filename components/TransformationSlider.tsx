"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";

interface SliderProps {
  beforeImage: string;
  afterImage: string;
  duration: string;
}

export default function TransformationSlider({ beforeImage, afterImage, duration }: SliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDrag = (e: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    
    setSliderPosition(percent);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onMouseDown = () => {
      window.addEventListener("mousemove", handleDrag);
      window.addEventListener("mouseup", onMouseUp);
    };

    const onMouseUp = () => {
      window.removeEventListener("mousemove", handleDrag);
      window.removeEventListener("mouseup", onMouseUp);
    };

    const onTouchStart = () => {
      window.addEventListener("touchmove", handleDrag, { passive: false });
      window.addEventListener("touchend", onTouchEnd);
    };

    const onTouchEnd = () => {
      window.removeEventListener("touchmove", handleDrag);
      window.removeEventListener("touchend", onTouchEnd);
    };

    container.addEventListener("mousedown", onMouseDown);
    container.addEventListener("touchstart", onTouchStart, { passive: true });

    return () => {
      container.removeEventListener("mousedown", onMouseDown);
      container.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("mousemove", handleDrag);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchmove", handleDrag);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  return (
    <section className="py-20 bg-[var(--color-dark-card)]" id="transformations">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">نتائج حقيقية، تحولات <span className="text-[var(--color-gold)]">مذهلة</span></h2>
          <p className="text-gray-400 text-lg">شاهد نتائج المشتركين قبل وبعد المتابعة</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto relative rounded-2xl overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.8)] border border-[var(--color-dark-border)]"
        >
          {/* Duration Badge */}
          <div className="absolute top-4 right-4 z-30 bg-black/80 backdrop-blur-md text-[var(--color-gold)] px-4 py-2 rounded-full flex items-center gap-2 border border-[var(--color-gold)]/30 font-bold">
            <Clock size={18} />
            <span>المدة: {duration}</span>
          </div>

          <div 
            ref={containerRef}
            className="relative w-full aspect-[4/5] md:aspect-video cursor-ew-resize select-none touch-none"
          >
            {/* After Image (Background) */}
            <Image
              src={afterImage}
              alt="بعد"
              fill
              className="object-cover object-center"
            />

            {/* Before Image (Clipped) */}
            <div 
              className="absolute top-0 bottom-0 left-0 right-0 z-10 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <Image
                src={beforeImage}
                alt="قبل"
                fill
                className="object-cover object-center"
              />
            </div>

            {/* Slider Line */}
            <div 
              className="absolute top-0 bottom-0 z-20 w-1 bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)] cursor-ew-resize transform -translate-x-1/2 flex items-center justify-center"
              style={{ right: `${sliderPosition}%` }}
            >
              {/* Slider Handle */}
              <div className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-full flex items-center justify-center shadow-lg transform -translate-x-1/2">
                <div className="flex gap-1">
                  <div className="w-1 h-3 bg-gray-400 rounded-full" />
                  <div className="w-1 h-3 bg-gray-400 rounded-full" />
                </div>
              </div>
            </div>
            
            <div className="absolute bottom-4 left-4 z-20 bg-black/60 px-3 py-1 rounded text-white font-bold text-sm">بعد</div>
            <div className="absolute bottom-4 right-4 z-20 bg-black/60 px-3 py-1 rounded text-white font-bold text-sm">قبل</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
