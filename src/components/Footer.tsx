import OrganizationServices from "./OrganizationServices";
import React from 'react';
import { Sparkles, Heart, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (route: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-[#7C3AED]/30 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#7C3AED] to-[#C084FC] flex items-center justify-center shadow-lg shadow-[#7C3AED]/40">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">باروین آکادمی</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              پلتفرم آموزش آنلاین وایب کدینگ؛ یادگیری برنامه‌نویسی با هوش مصنوعی بدون نیاز به دانش قبلی یا کدهای سنتی پیچیده. برای بازاریابان، مدیران محصول و کارآفرینان.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#C084FC] bg-[#7C3AED]/10 px-3 py-1.5 rounded-lg w-fit border border-[#7C3AED]/30">
              <ShieldCheck className="w-4 h-4" />
              <span>دارای گواهی کیفیت آموزشی هوش مصنوعی</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-bold mb-4 text-base">دسترسی سریع</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => onNavigate?.('#/')} className="hover:text-[#C084FC] transition-colors">
                  صفحه اصلی
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate?.('#/catalog')} className="hover:text-[#C084FC] transition-colors">
                  کاتالوگ دوره‌ها
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate?.('#/dashboard')} className="hover:text-[#C084FC] transition-colors">
                  داشبورد یادگیرنده (سارا)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate?.('#/pricing')} className="hover:text-[#C084FC] transition-colors">
                  تعرفه‌ها و اشتراک‌ها
                </button>
              </li>
            </ul>
          </div>

          {/* Popular courses */}
          <div>
            <h4 className="text-white font-bold mb-4 text-base">دوره‌های محبوب</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="text-slate-400 hover:text-white transition-colors cursor-pointer" onClick={() => onNavigate?.('#/catalog')}>
                مقدماتی Cursor و وایب کدینگ (سارا)
              </li>
              <li className="text-slate-400 hover:text-white transition-colors cursor-pointer" onClick={() => onNavigate?.('#/catalog')}>
                ساخت MVP استارتاپی با AI Agents (علی)
              </li>
              <li className="text-slate-400 hover:text-white transition-colors cursor-pointer" onClick={() => onNavigate?.('#/catalog')}>
                اتوماسیون بازاریابی با Bolt.new
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4 text-base">ارتباط با ما</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#C084FC] shrink-0" />
                <span>تهران، خیابان آزادی، برج فناوری نوآوری باروین</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C084FC] shrink-0" />
                <span dir="ltr">۰۲۱ - ۸۸۷۷۶۶۵۵</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#C084FC] shrink-0" />
                <span>support@barvin.academy</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© ۱۴۰۴ باروین آکادمی (Barvin Academy). تمامی حقوق محفوظ است.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>طراحی شده با عشق و هوش مصنوعی برای</span>
            <span className="text-[#C084FC] font-semibold">سارا و علی</span>
          </div>
        </div>
      <header className="flex min-h-16 items-center justify-end border-b border-border px-4"><OrganizationServices business={"آموزش وایب کدینگ"} /></header>
</div>
    </footer>
  );
};
