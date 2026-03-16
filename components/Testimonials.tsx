"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Image from "next/image";

export default function Testimonials() {
  const testimonials = [
    {
      name: "أحمد مصطفى",
      role: "مشترك باقة المحترفين",
      image: "https://i.pravatar.cc/150?img=11",
      content: "أفضل استثمار عملته في نفسي. الكابتن متابع معايا خطوة بخطوة، والنتيجة ظهرت من أول شهر. النظام الغذائي مشبع جداً ومفيش حرمان خالص.",
      rating: 5,
    },
    {
      name: "محمود سعيد",
      role: "مشترك बाقة النخبة",
      image: "https://i.pravatar.cc/150?img=12",
      content: "غيرت شكل جسمي تماماً في 3 شهور. المتابعة كانت دقيقة جداً وأي سؤال بيترد عليه فوراً. شكراً يا كوتش على مجهودك.",
      rating: 5,
    },
    {
      name: "طارق كمال",
      role: "مشترك الباقة الأساسية",
      image: "https://i.pravatar.cc/150?img=60",
      content: "جدول التمارين ممتاز ومناسب لوقتي الضيق، الفيديوهات التوضيحية خلتني ألعب صح من غير ما أحتاج مدرب الجيم.",
      rating: 5,
    },
  ];

  return (
    <section className="py-24 bg-[var(--color-background)]" id="testimonials">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">اقرأ تجارب <span className="text-[var(--color-gold)]">الأبطال</span></h2>
          <p className="text-gray-400 text-lg">
            آراء المشتركين اللي وصلوا لأهدافهم وحققوا التحول
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[var(--color-dark-card)] p-8 rounded-2xl border border-[var(--color-dark-border)] relative group hover:border-[var(--color-gold)]/50 transition-colors duration-300"
            >
              {/* Decorative Quote Icon */}
              <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote size={80} className="text-[var(--color-gold)]" />
              </div>

              <div className="flex gap-1 mb-6 relative z-10">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-[var(--color-gold)] text-[var(--color-gold)]" />
                ))}
              </div>

              <p className="text-gray-300 text-lg leading-relaxed mb-8 relative z-10">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4 relative z-10 border-t border-[var(--color-dark-border)] pt-6">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={50}
                  height={50}
                  className="rounded-full border-2 border-[var(--color-gold)]"
                />
                <div>
                  <h4 className="font-bold text-white mb-1">{testimonial.name}</h4>
                  <p className="text-xs text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
