import OrganizationServices from "./OrganizationServices";
import React from 'react';
import { Sparkles, BookOpen, User, CreditCard, LayoutDashboard, Home } from 'lucide-react';
import { Persona } from '../types';
import { PersonaSwitcher } from './PersonaSwitcher';

interface HeaderProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  currentPersona: Persona;
  personas: Persona[];
  onSelectPersona: (persona: Persona) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentRoute, onNavigate, currentPersona = {}, personas, onSelectPersona }) => {
  return (
    <header className="sticky top-0 z-50 bg-[#0F172A]/95 backdrop-blur border-b border-[#7C3AED]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate?.('landing')}>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#7C3AED] to-[#C084FC] flex items-center justify-center text-white shadow-lg shadow-[#7C3AED]/40">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold text-white tracking-tight">باروین آکادمی</span>
                <span className="bg-[#7C3AED]/30 text-[#C084FC] text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#7C3AED]/50">
                  Vibe Coding AI
                </span>
              </div>
              <p className="text-xs text-slate-300">برنامه‌نویسی و ساخت ابزار با هوش مصنوعی</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-[#7C3AED]/10 p-1.5 rounded-xl border border-[#7C3AED]/20">
            <button
              onClick={() => onNavigate?.('landing')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                currentRoute === 'landing'
                  ? 'bg-[#7C3AED] text-white shadow'
                  : 'text-slate-200 hover:text-white hover:bg-[#7C3AED]/20'
              }`}
            >
              <Home className="w-4 h-4" />
              صفحه اصلی
            </button>
            <button
              onClick={() => onNavigate?.('catalog')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                currentRoute === 'catalog'
                  ? 'bg-[#7C3AED] text-white shadow'
                  : 'text-slate-200 hover:text-white hover:bg-[#7C3AED]/20'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              کاتالوگ دوره‌ها
            </button>
            <button
              onClick={() => onNavigate?.('dashboard')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                currentRoute === 'dashboard'
                  ? 'bg-[#7C3AED] text-white shadow'
                  : 'text-slate-200 hover:text-white hover:bg-[#7C3AED]/20'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              داشبورد یادگیرنده
            </button>
            <button
              onClick={() => onNavigate?.('pricing')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                currentRoute === 'pricing'
                  ? 'bg-[#7C3AED] text-white shadow'
                  : 'text-slate-200 hover:text-white hover:bg-[#7C3AED]/20'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              قیمت‌گذاری
            </button>
          </nav>

          {/* CTA & Profile Quick Switch */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate?.('dashboard')}
              className="hidden lg:flex items-center gap-2 bg-[#C084FC] hover:bg-[#7C3AED] text-[#0F172A] hover:text-white font-bold px-4 py-2.5 rounded-xl transition-all shadow-md shadow-[#C084FC]/20"
            >
              <User className="w-4 h-4" />
              <span>پروفایل {currentPersona.name}</span>
            </button>
          </div>
        </div>

        {/* Persona Switcher Bar */}
        <div className="pb-3 pt-1 border-t border-[#7C3AED]/20">
          <PersonaSwitcher
            currentPersona={currentPersona}
            personas={personas}
            onSelectPersona={onSelectPersona}
          />
        </div>
      </div>
    <OrganizationServices business={"آموزش وایب کدینگ"} />
</header>
  );
};
