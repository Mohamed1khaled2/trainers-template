import { Instagram, Facebook, Twitter, Youtube, Dumbbell } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-[var(--color-dark-border)] pt-20 pb-10">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6 text-white font-bold text-2xl">
              <Dumbbell className="text-[var(--color-gold)]" size={32} />
              <span>كابتن <span className="text-[var(--color-gold)]">X</span></span>
            </div>
            <p className="text-gray-400 max-w-md leading-relaxed mb-8">
              رحلتك للوصول للنسخة الأفضل من نفسك تبدأ هنا. خطط تدريب وتغذية مخصصة للوصول لأهدافك بشكل علمي وبدون حرمان.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-[var(--color-dark-card)] flex items-center justify-center text-gray-400 hover:bg-[var(--color-gold)] hover:text-black transition-colors border border-[var(--color-dark-border)]">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[var(--color-dark-card)] flex items-center justify-center text-gray-400 hover:bg-[var(--color-gold)] hover:text-black transition-colors border border-[var(--color-dark-border)]">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[var(--color-dark-card)] flex items-center justify-center text-gray-400 hover:bg-[var(--color-gold)] hover:text-black transition-colors border border-[var(--color-dark-border)]">
                <Youtube size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[var(--color-dark-card)] flex items-center justify-center text-gray-400 hover:bg-[var(--color-gold)] hover:text-black transition-colors border border-[var(--color-dark-border)]">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">روابط سريعة</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-[var(--color-gold)] transition-colors">الرئيسية</a></li>
              <li><a href="#transformations" className="text-gray-400 hover:text-[var(--color-gold)] transition-colors">قصص النجاح</a></li>
              <li><a href="#calculator" className="text-gray-400 hover:text-[var(--color-gold)] transition-colors">احسب سعراتك</a></li>
              <li><a href="#pricing" className="text-gray-400 hover:text-[var(--color-gold)] transition-colors">الباقات</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">تواصل معنا</h4>
            <ul className="space-y-4 text-gray-400">
              <li>support@captainx.com</li>
              <li dir="ltr" className="text-right">+20 100 000 0000</li>
              <li>القاهرة، مصر</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--color-dark-border)] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} كابتن X. جميع الحقوق محفوظة.
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">الشروط والأحكام</a>
            <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
