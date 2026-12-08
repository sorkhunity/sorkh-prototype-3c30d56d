import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  LayoutDashboard,
  CheckSquare,
  DollarSign,
  TrendingUp,
  Settings,
  Plus,
  Search,
  Filter,
  ArrowUpDown,
  MoreVertical,
  CheckCircle2,
  Clock,
  AlertCircle,
  Trash2,
  Edit,
  User,
  Shield,
  Sparkles,
  ChevronRight,
  Menu,
  X,
  Building,
  Briefcase,
  HelpCircle,
  Check,
  Zap,
  Globe,
  Bell,
  Activity,
  Calendar,
  Layers,
  ChevronDown
} from "lucide-react";
import { ItemRecord, ItemStatus, ItemPriority, AuditEvent, UserProfile, ChecklistStep } from "./types";

// Helper for Persian/Arabic normalization
export function normalizeStr(str: string): string {
  if (!str) return "";
  return str
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ة/g, "ه")
    .replace(/آ/g, "ا")
    .trim();
}

export const STATUS_LABELS: Record<ItemStatus, { label: string; bg: string; text: string; icon: any }> = {
  active: { label: "فعال", bg: "bg-emerald-500/10", text: "text-emerald-600", icon: Activity },
  pending: { label: "در انتظار", bg: "bg-amber-500/10", text: "text-amber-600", icon: Clock },
  completed: { label: "تکمیل شده", bg: "bg-purple-500/10", text: "text-purple-600", icon: CheckCircle2 },
  archived: { label: "بایگانی", bg: "bg-slate-500/10", text: "text-slate-600", icon: Trash2 },
};

export const PRIORITY_LABELS: Record<ItemPriority, { label: string; color: string }> = {
  high: { label: "فوری و مهم", color: "text-rose-600 bg-rose-500/10" },
  medium: { label: "متوسط", color: "text-amber-600 bg-amber-500/10" },
  low: { label: "عادی", color: "text-sky-600 bg-sky-500/10" },
};
