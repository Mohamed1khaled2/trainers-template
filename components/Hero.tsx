"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image Setup */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" // Placeholder gym image
          alt="كابتن - ابدأ رحلتك"
          fill
          priority
          className="object-cover object-top opacity-60"
        />
        {/* Luxury gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-bold mb-6 text-white text-glow leading-tight"
        >
          ابدأ رحلة التحول اليوم مع <span className="text-[var(--color-gold)]">كابتن X</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto"
        >
          اكتشف النسخة الأفضل من نفسك. خطط تدريب وتغذية مخصصة للوصول لأهدافك في أسرع وقت.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <a
            href="#pricing"
            className="inline-block bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-gold-hover)] text-black font-bold text-lg md:text-xl py-4 px-10 rounded-full shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] hover:scale-105 transition-all duration-300"
          >
            اشترك الآن
          </a>
        </motion.div>
      </div>
    </section>
  );
}
