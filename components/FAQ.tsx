"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // Keep first open by default

  const faqs = [
    {
      question: "هل المتابعة تكون يومية؟",
      answer: "نعم، في باقة المحترفين وباقة النخبة تكون المتابعة يومية عبر الواتساب للإجابة على أي استفسارات وتعديل الخطة إذا لزم الأمر، بينما باقة الأساسي تتضمن الرد خلال 24 ساعة.",
    },
    {
      question: "إزاي ببعت الصور والمقاسات؟",
      answer: "يتم إرسال صور التحديث والمقاسات والوزن كل أسبوع في يوم محدد (عادة الجمعة أو السبت) عبر الواتساب على شكل ملف أو صور واضحة بناءً على تعليمات أرسلها لك في بداية الاشتراك.",
    },
    {
      question: "هل النظام الغذائي هيكون فيه حرمان؟",
      answer: "إطلاقاً، النظام يعتمد على المرونة والماكروز. تقدر تاكل الأكل اللي بتحبه ضمن احتياجك من السعرات والبروتين، وبوفر لك بدائل لكل وجبة عشان متزهقش.",
    },
    {
      question: "أنا مبتدئ ومعرفش أسماء التمارين، هل ده هيأثر؟",
      answer: "لا يهم مستواك الحالي. جدول التمارين بيوصلك مع فيديوهات توضيحية لكل تمرين بالظبط (الأداء الصحيح، الأخطاء الشائعة)، ولو في جهاز مش متاح في الجيم بتاعك بوفر لك البديل فوراً.",
    },
    {
      question: "إمتى أقدر أشوف نتيجة واضحة؟",
      answer: "تختلف من شخص لآخر حسب الالتزام، لكن معظم المشتركين بيلاحظوا فرق واضح في المقاسات والشكل في أول 3-4 أسابيع من الالتزام التام بالخطة.",
    },
  ];

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-black" id="faq">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            الأسئلة <span className="text-[var(--color-gold)]">الشائعة</span>
          </h2>
          <p className="text-gray-400 text-lg">
            إجابات لأكثر الأسئلة اللي بتوصلنا بخصوص المتابعة
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] rounded-xl overflow-hidden"
            >
              <button
                onClick={() => toggleOpen(index)}
                className="w-full flex items-center justify-between p-6 text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
              >
                <span className="font-bold text-lg text-white">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openIndex === index ? 'bg-[var(--color-gold)]/20 text-[var(--color-gold)]' : 'bg-black/50 text-gray-400'}`}
                >
                  <ChevronDown size={20} />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-[var(--color-dark-border)] mt-2 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
