"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, Flame, Droplet, Wheat } from "lucide-react";

export default function MacrosCalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [goal, setGoal] = useState<"cut" | "bulk" | "maintain">("maintain");
  const [activity, setActivity] = useState("1.2");
  
  const [results, setResults] = useState<{
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
  } | null>(null);

  const calculateMacros = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!weight || !height || !age) return;

    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);
    const act = parseFloat(activity);

    // Mifflin-St Jeor Equation
    let bmr = (10 * w) + (6.25 * h) - (5 * a);
    bmr += gender === "male" ? 5 : -161;

    let tdee = bmr * act;

    // Adjust for goal
    if (goal === "cut") tdee -= 500;
    if (goal === "bulk") tdee += 500;

    const calories = Math.round(tdee);

    // Macro breakdown (varies by goal, keeping it simple for template)
    // Protein: 2.2g per kg of bodyweight
    const protein = Math.round(w * 2.2);
    // Fats: 25% of total calories
    const fats = Math.round((calories * 0.25) / 9);
    // Carbs: rest of the calories
    const carbs = Math.round((calories - (protein * 4) - (fats * 9)) / 4);

    setResults({ calories, protein, carbs, fats });
  };

  return (
    <section className="py-24 bg-black relative overflow-hidden" id="calculator">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-gold)]/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--color-gold)]/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            احسب <span className="text-[var(--color-gold)]">سعراتك</span> مجاناً
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            أدخل بياناتك وسيتم حساب السعرات الحرارية والماكروز المناسبة لهدفك فوراً
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-8">
          {/* Form Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 bg-[var(--color-dark-card)] p-8 rounded-2xl border border-[var(--color-dark-border)] shadow-xl"
          >
            <form onSubmit={calculateMacros} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-2">الجنس</label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setGender("male")}
                      className={`flex-1 py-3 rounded-lg border transition-all ${gender === "male" ? 'border-[var(--color-gold)] bg-[var(--color-gold)]/10 text-[var(--color-gold)]' : 'border-[var(--color-dark-border)] text-gray-400 hover:border-gray-500'}`}
                    >
                      ذكر
                    </button>
                    <button
                      type="button"
                      onClick={() => setGender("female")}
                      className={`flex-1 py-3 rounded-lg border transition-all ${gender === "female" ? 'border-[var(--color-gold)] bg-[var(--color-gold)]/10 text-[var(--color-gold)]' : 'border-[var(--color-dark-border)] text-gray-400 hover:border-gray-500'}`}
                    >
                      أنثى
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-gray-400 text-sm mb-2">الهدف</label>
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value as any)}
                    className="w-full bg-black border border-[var(--color-dark-border)] rounded-lg py-3 px-4 text-white focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                  >
                    <option value="cut">تنشيف وحرق دهون</option>
                    <option value="maintain">ثبات</option>
                    <option value="bulk">تضخيم وبناء عضل</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-2">الوزن (kg)</label>
                  <input
                    type="number"
                    required
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full bg-black border border-[var(--color-dark-border)] rounded-lg py-3 px-4 text-white focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                    placeholder="75"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 text-sm mb-2">الطول (cm)</label>
                  <input
                    type="number"
                    required
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="w-full bg-black border border-[var(--color-dark-border)] rounded-lg py-3 px-4 text-white focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                    placeholder="175"
                  />
                </div>
                <div className="col-span-2 md:col-span-1">
                  <label className="block text-gray-400 text-sm mb-2">العمر</label>
                  <input
                    type="number"
                    required
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full bg-black border border-[var(--color-dark-border)] rounded-lg py-3 px-4 text-white focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                    placeholder="25"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-400 text-sm mb-2">مستوى النشاط</label>
                <select
                  value={activity}
                  onChange={(e) => setActivity(e.target.value)}
                  className="w-full bg-black border border-[var(--color-dark-border)] rounded-lg py-3 px-4 text-white focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                >
                  <option value="1.2">قليل النشاط (لا أتمرن)</option>
                  <option value="1.375">نشاط خفيف (تمرين 1-3 أيام)</option>
                  <option value="1.55">نشاط متوسط (تمرين 3-5 أيام)</option>
                  <option value="1.725">نشيط جداً (تمرين 6-7 أيام)</option>
                  <option value="1.9">رياضي محترف / عمل شاق</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-gold-hover)] text-black font-bold text-lg py-4 rounded-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all duration-300"
              >
                احسب احتياجي
              </button>
            </form>
          </motion.div>

          {/* Results Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`w-full lg:w-1/2 p-8 rounded-2xl border transition-all duration-500 flex flex-col justify-center ${
              results 
                ? 'bg-gradient-to-br from-[#111] to-[#0a0a0a] border-[var(--color-gold)] shadow-[0_0_30px_rgba(212,175,55,0.15)]' 
                : 'bg-[var(--color-dark-card)] border-[var(--color-dark-border)] items-center text-center'
            }`}
          >
            {!results ? (
              <div className="opacity-50">
                <Activity size={64} className="mx-auto mb-4 text-gray-500" />
                <p className="text-xl text-gray-400">النتائج ستظهر هنا بعد إدخال بياناتك</p>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full"
              >
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">احتياجك اليومي</h3>
                  <div className="text-5xl font-black text-[var(--color-gold)] drop-shadow-[0_0_10px_rgba(212,175,55,0.3)]">
                    {results.calories} <span className="text-xl text-gray-400 font-normal">سعرة</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-black/50 p-4 rounded-xl border border-[var(--color-dark-border)] flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center mb-3 text-red-500">
                      <Flame size={20} />
                    </div>
                    <span className="text-gray-400 text-sm mb-1">البروتين</span>
                    <span className="text-2xl font-bold text-white">{results.protein}<span className="text-sm text-gray-500 ml-1">g</span></span>
                  </div>
                  
                  <div className="bg-black/50 p-4 rounded-xl border border-[var(--color-dark-border)] flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center mb-3 text-blue-500">
                      <Wheat size={20} />
                    </div>
                    <span className="text-gray-400 text-sm mb-1">الكاربوهيدرات</span>
                    <span className="text-2xl font-bold text-white">{results.carbs}<span className="text-sm text-gray-500 ml-1">g</span></span>
                  </div>

                  <div className="bg-black/50 p-4 rounded-xl border border-[var(--color-dark-border)] flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center mb-3 text-yellow-500">
                      <Droplet size={20} />
                    </div>
                    <span className="text-gray-400 text-sm mb-1">الدهون الصحية</span>
                    <span className="text-2xl font-bold text-white">{results.fats}<span className="text-sm text-gray-500 ml-1">g</span></span>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[var(--color-dark-border)] text-center">
                  <p className="text-gray-400 mb-4">هذه الأرقام تقريبية. للحصول على خطة دقيقة ومخصصة لجسمك، اشترك في باقات المتابعة ووفر وقتك ومجهودك.</p>
                  <a href="#pricing" className="text-[var(--color-gold)] font-bold hover:underline inline-flex items-center gap-2">
                    عرض باقات المتابعة
                    <span className="text-xl">←</span>
                  </a>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
