import React, { useState } from 'react';
import { Persona } from '../types';
import { User, Sparkles, CheckCircle2 } from 'lucide-react';

interface PersonaSwitcherProps {
  currentPersona: Persona;
  personas: Persona[];
  onSelectPersona: (persona: Persona) => void;
}

export const PersonaSwitcher: React.FC<PersonaSwitcherProps> = ({ currentPersona = {}, personas = [], onSelectPersona }) => {
  return (
    <div className="bg-[#0F172A] border border-[#7C3AED]/40 rounded-xl p-3 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-[#7C3AED] flex items-center justify-center text-white font-bold text-sm shadow">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <span className="text-xs text-[#C084FC] block">دموی تعاملی پرسونای کاربران:</span>
          <span className="text-sm font-semibold text-white">
            شما هم‌اکنون به عنوان <span className="text-[#C084FC] underline decoration-[#7C3AED]">{currentPersona.name} ({currentPersona.roleTitle})</span> فعال هستید
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-300 hidden md:inline">تغییر پرسونا:</span>
        <div className="flex gap-1.5 bg-[#7C3AED]/20 p-1 rounded-lg border border-[#7C3AED]/30">
          {personas.map((p) => {
            const isSelected = p.id === currentPersona.id;
            return (
              <button
                key={p.id}
                onClick={() => onSelectPersona?.(p)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#7C3AED] text-white shadow'
                    : 'text-slate-200 hover:text-white hover:bg-[#7C3AED]/40'
                }`}
                aria-label={`تغییر به پرسونای ${p.name}`}
              >
                <img
                  src={p.avatar}
                  alt={p.name}
                  className="w-4 h-4 rounded-full object-cover border border-white/40"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                {p.name} ({p.roleTitle})
                {isSelected && <CheckCircle2 className="w-3 h-3 text-white" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
