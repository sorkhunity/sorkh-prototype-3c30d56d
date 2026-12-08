import React from "react";
import { Menu, Bell, Search, Sparkles } from "lucide-react";

interface NavbarProps {
  onToggleSidebar: () => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onOpenAiModal: () => void;
  unreadCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar, searchTerm, setSearchTerm, onOpenAiModal, unreadCount }) => {
  return (
    <header className="sticky top-0 z-30 bg-[#7C3AED]/90 backdrop-blur-md border-b border-white/10 px-4 lg:px-8 py-3.5 transition-all">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            aria-label="باز کردن منو"
            className="lg:hidden p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="relative hidden sm:block w-72">
            <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-white/70">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm?.(e.target.value)}
              placeholder="جستجو در پروژه‌ها، وظایف و..."
              className="w-full bg-black/20 border border-white/20 rounded-xl pr-10 pl-4 py-2 text-sm text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#C084FC]"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenAiModal}
            className="flex items-center gap-2 bg-[#C084FC] hover:bg-[#C084FC]/90 text-[#0F172A] px-3.5 py-2 rounded-xl text-sm font-bold transition-all shadow-md hover:scale-[1.02]"
          >
            <Sparkles className="w-4 h-4 text-[#0F172A]" />
            <span className="hidden sm:inline">مشاور هوشمند AI</span>
          </button>

          <div className="relative">
            <button
              aria-label="اعلانات"
              className="p-2.5 rounded-xl bg-white/10 text-white hover:bg-white/25 transition-colors relative"
            >
              <Bell className="w-5 h-5 text-white" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-[11px] font-bold rounded-full flex items-center justify-center border-2 border-[#7C3AED]">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
