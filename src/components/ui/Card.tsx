import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
}

export function Card({ className = "", hoverEffect = true, children, ...props }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-purple-500/20 bg-slate-900/90 p-6 text-slate-100 shadow-xl backdrop-blur-md transition-all ${
        hoverEffect ? "hover:border-purple-500/40 hover:shadow-2xl hover:translate-y-[-2px]" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
