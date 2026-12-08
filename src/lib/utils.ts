import React from "react";

export function normalizePersian(str: string): string {
  if (!str) return "";
  return str
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ة/g, "ه")
    .replace(/َ/g, "")
    .replace(/ً/g, "")
    .replace(/ُ/g, "")
    .replace(/ٌ/g, "")
    .replace(/ِ/g, "")
    .replace(/ٍ/g, "")
    .replace(/ْ/g, "")
    .replace(/ّ/g, "")
    .trim()
    .toLowerCase();
}

export function formatToman(amount: number): string {
  return new Intl.NumberFormat("fa-IR").format(amount || 0) + " تومان";
}

export const STATUS_LABELS: Record<string, { label: string; bg: string; text: string }> = {
  active: { label: "فعال", bg: "bg-purple-900/40", text: "text-purple-300" },
  pending: { label: "در انتظار", bg: "bg-amber-900/40", text: "text-amber-300" },
  completed: { label: "تکمیل شده", bg: "bg-emerald-900/40", text: "text-emerald-300" },
  archived: { label: "بایگانی شده", bg: "bg-slate-800/60", text: "text-slate-400" },
};

export const PRIORITY_LABELS: Record<string, { label: string; color: string }> = {
  high: { label: "فوری و بالا", color: "text-rose-400 border-rose-500/40" },
  medium: { label: "متوسط", color: "text-amber-400 border-amber-500/40" },
  low: { label: "عادی", color: "text-purple-300 border-purple-500/40" },
};

export const CATEGORIES = [
  { id: "strategy", label: "استراتژی و برنامه" },
  { id: "development", label: "توسعه فنی" },
  { id: "marketing", label: "بازاریابی و رشد" },
  { id: "design", label: "طراحی محصول" },
  { id: "operations", label: "عملیات و زیرساخت" },
];
