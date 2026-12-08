import React from "react";
import { LayoutDashboard, CheckSquare, Layers, ShieldCheck, CreditCard, Settings, LogOut, Bell, Sparkles } from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const menuItems = [
    { id: "dashboard", label: "داشبورد مدیریت", icon: LayoutDashboard },
    { id: "items", label: "مدیریت پروژه‌ها", icon: Layers },
    { id: "checklist", label: "چک‌لیست راه‌اندازی", icon: CheckSquare },
    { id: "pricing", label: "تعرفه‌ها و اشتراک", icon: CreditCard },
    { id: "audit", label: "تاریخچه رویدادها", icon: ShieldCheck },
    { id: "settings", label: "تنظیمات کاربری", icon: Settings },
  ];

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen?.(false)}
        />
      )}
      <aside className={`
        fixed top-0 bottom-0 right-0 z-50 w-72 bg-[#7C3AED] text-white flex flex-col shadow-2xl transition-transform duration-300 ease-in-out
        lg:translate-x-0 ${isOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"}
      `}>
        <div className="p-6 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white font-black text-xl shadow-inner">
              ✨
            </div>
            <div>
              <h1 className="font-extrabold text-lg tracking-tight text-white">پروژهپلاس</h1>
              <p className="text-xs text-[#C084FC]">سامانه هوشمند مدیریت</p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen?.(false)}
            aria-label="بستن منو"
            className="lg:hidden text-white/80 hover:text-white p-1 rounded-lg"
          >
            ✕
          </button>
        </div>

        <div className="p-4 mx-4 mt-4 bg-white/10 rounded-xl border border-white/10 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#C084FC] flex items-center justify-center text-[#0F172A] font-bold">
            مد
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white truncate">مدیر سیستم</p>
            <p className="text-xs text-[#C084FC] truncate">owner@projeplus.ir</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab?.(item.id);
                  setIsOpen?.(false);
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200
                  ${isActive 
                    ? "bg-[#C084FC] text-[#0F172A] font-bold shadow-lg shadow-black/10" 
                    : "text-white/90 hover:bg-white/10 hover:text-white"}
                `}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-[#0F172A]" : "text-[#C084FC]"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="bg-black/20 p-4 rounded-xl text-center">
            <Sparkles className="w-6 h-6 text-[#C084FC] mx-auto mb-2 animate-pulse" />
            <p className="text-xs font-medium text-white mb-1">دستیار هوشمند فعال</p>
            <p className="text-[11px] text-[#C084FC]">آماده تحلیل و بهینه‌سازی فرآیندها</p>
          </div>
        </div>
      </aside>
    </>
  );
};
