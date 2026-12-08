import React from "react";
import { 
  LayoutDashboard, 
  Database, 
  TrendingUp, 
  Settings, 
  HelpCircle,
  ShieldAlert,
  Sparkles
} from "lucide-react";

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  itemsCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab, mobileMenuOpen, setMobileMenuOpen, itemsCount }) => {
  const navItems = [
    { id: "dashboard", label: "داشبورد تحلیلی", icon: LayoutDashboard, badge: null },
    { id: "data", label: "مدیریت داده‌ها", icon: Database, badge: itemsCount > 0 ? itemsCount : null },
    { id: "ai", label: "تحلیلگر هوشمند AI", icon: Sparkles, badge: "ویژه" },
    { id: "pricing", label: "تعرفه‌ها و اشتراک", icon: TrendingUp, badge: null },
    { id: "settings", label: "تنظیمات سیستم", icon: Settings, badge: null },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div 
          onClick={() => setMobileMenuOpen?.(false)}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden transition-opacity"
        />
      )}

      <aside className={`
        fixed md:sticky top-16 z-40 h-[calc(100dvh-4rem)] w-64 bg-[#C084FC]/10 backdrop-blur-md border-e border-[#7C3AED]/20
        transition-transform duration-300 ease-in-out flex flex-col justify-between
        ${mobileMenuOpen ? "translate-x-0" : "translate-x-full md:translate-x-0"}
      `}>
        <div className="p-4 space-y-1.5 overflow-y-auto">
          <div className="text-xs font-semibold text-slate-500 uppercase px-3 py-2">منوی اصلی</div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab?.(item.id);
                  setMobileMenuOpen?.(false);
                }}
                className={`
                  w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition-all
                  ${isActive 
                    ? "bg-[#7C3AED] text-white shadow-md shadow-purple-500/20 font-semibold" 
                    : "text-slate-700 hover:bg-[#7C3AED]/10 hover:text-[#7C3AED]"
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-[#7C3AED]"}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== null && (
                  <span className={`text-xs px-2 py-0.5 rounded-full ${isActive ? "bg-white/20 text-white" : "bg-purple-100 text-[#7C3AED]"}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom card or helper */}
        <div className="p-4 m-3 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] text-white shadow-lg relative overflow-hidden">
          <div className="absolute -left-4 -bottom-4 w-20 h-20 bg-white/10 rounded-full blur-xl pointer-events-none" />
          <h4 className="font-bold text-sm mb-1 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-300" />
            هوش مصنوعی فعال
          </h4>
          <p className="text-xs text-purple-200 mb-3 leading-relaxed">
            آماده تحلیل خودکار داده‌ها و ارائه پیشنهادات بهینه‌سازی.
          </p>
          <button 
            onClick={() => setCurrentTab?.("ai")}
            className="w-full bg-white text-[#7C3AED] text-xs font-bold py-2 px-3 rounded-xl hover:bg-purple-50 transition-colors shadow"
          >
            شروع تحلیل هوشمند
          </button>
        </div>
      </aside>
    </>
  );
};
