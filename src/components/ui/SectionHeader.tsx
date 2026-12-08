import React from "react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({ title, subtitle, action, className = "" }: SectionHeaderProps) {
  return (
    <div className={`flex flex-col gap-2 md:flex-row md:items-center md:justify-between mb-8 ${className}`}>
      <div>
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">{title}</h2>
        {subtitle && <p className="mt-1 text-sm md:text-base text-slate-300">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
