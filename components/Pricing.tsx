"use client";

import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "باقة الأساسي",
      price: "1500",
      currency: "ج.م",
      period: "شهرياً",
      description: "للمبتدئين اللي محتاجين خطة واضحة ومتابعة بسيطة",
      features: [
        "جدول تمارين مخصص",
        "جدول تغذية دقيق",
        "تحديث أسبوعي للنتائج",
        "رد على الاستفسارات خلال 24 ساعة",
      ],
      highlight: false,
    },
    {
      name: "باقة المحترفين",
      price: "2500",
      currency: "ج.م",
      period: "شهرياً",
      description: "الأكثر طلباً للوصول لأفضل نتيجة في أقل وقت",
      features: [
        "جدول تمارين مخصص مع فيديوهات توضيحية",
        "جدول تغذية مرن مع خيارات بديلة",
        "متابعة واتساب يومية",
        "تعديل الخطة حسب الاستجابة",
        "جلسة فيديو كول نصف شهرية",
      ],
      highlight: true,
      badge: "الأكثر طلباً",
    },
    {
      name: "باقة النخبة (VIP)",
      price: "4000",
      currency: "ج.م",
      period: "شهرياً",
      description: "मتابعة شخصية ودقيقة جداً للرياضيين والبطولات",
      features: [
        "كل مميزات باقة المحترفين",
        "تحليل دوري للدم والهرمونات (استشارة)",
        "تصميم كورسات مكملات احترافية",
        "مكالمة أسبوعية لتقييم الأداء",
        "رد فوري على الواتساب 24/7",
      ],
      highlight: false,
    },
  ];

  return (
    <section className="py-24 bg-[var(--color-background)]" id="pricing">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">اختر خطة <span className="text-[var(--color-gold)]">التحول</span> المناسبة لك</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            استثمارك في صحتك هو الأهم. اختر الباقة اللي تناسب هدفك وميزانيتك.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-2 ${
                plan.highlight 
                  ? 'bg-gradient-to-b from-[#1a1a1a] to-[#0d0d0d] border-2 border-[var(--color-gold)] shadow-[0_0_40px_rgba(212,175,55,0.15)] lg:scale-105 z-10' 
                  : 'bg-[var(--color-dark-card)] border border-[var(--color-dark-border)]'
              }`}
            >
              {plan.badge && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-[var(--color-gold)] text-black px-4 py-1 rounded-full font-bold text-sm flex items-center gap-1">
                  <Star size={14} className="fill-black" />
                  {plan.badge}
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm h-10 mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-1 mb-2">
                  <span className={`text-5xl font-black ${plan.highlight ? 'text-[var(--color-gold)] text-glow' : 'text-white'}`}>
                    {plan.price}
                  </span>
                  <div className="flex flex-col items-start translate-y-1">
                    <span className="text-sm font-bold text-gray-300">{plan.currency}</span>
                    <span className="text-xs text-gray-500">/{plan.period}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className={`mt-1 bg-black/50 rounded-full p-1 border ${plan.highlight ? 'border-[var(--color-gold)]/50 text-[var(--color-gold)]' : 'border-[var(--color-dark-border)] text-gray-400'}`}>
                      <Check size={14} className="stroke-[3]" />
                    </div>
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                className={`w-full py-4 rounded-xl font-bold transition-all duration-300 ${
                  plan.highlight
                    ? 'bg-[var(--color-gold)] text-black hover:bg-[var(--color-gold-hover)] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]'
                    : 'bg-black text-white border border-[var(--color-dark-border)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]'
                }`}
              >
                اشترك في {plan.name}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
