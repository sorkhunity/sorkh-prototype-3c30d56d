import React, { useEffect, useRef } from "react";
import { X, AlertCircle } from "lucide-react";

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  isDestructive?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

export function ConfirmDialog({ isOpen, title, message, confirmText = "تایید", cancelText = "انصراف", isDestructive = false, onConfirm, onClose }: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const confirmBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") {
        onClose?.();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    if (isOpen) {
      confirmBtnRef.current?.focus();
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl bg-[#1e1b4b] border border-purple-500/30 p-6 shadow-2xl text-start space-y-4 text-slate-100"
      >
        <div className="flex items-start gap-3">
          <div className={`p-3 rounded-xl ${isDestructive ? "bg-rose-500/20 text-rose-400" : "bg-purple-500/20 text-purple-300"}`}>
            <AlertCircle className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-white">{title}</h3>
            <p className="text-sm text-slate-300 mt-1 leading-relaxed">{message}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="بستن"
            className="text-slate-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:bg-white/10 transition-colors"
          >
            {cancelText}
          </button>
          <button
            ref={confirmBtnRef}
            type="button"
            onClick={() => {
              onConfirm?.();
              onClose?.();
            }}
            className={`px-5 py-2 rounded-xl text-sm font-semibold transition-colors shadow-lg ${
              isDestructive
                ? "bg-rose-600 hover:bg-rose-500 text-white shadow-rose-900/40"
                : "bg-purple-600 hover:bg-purple-500 text-white shadow-purple-900/40"
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

interface ToastProps {
  message: string;
  type?: "success" | "error" | "info";
  onClose: () => void;
}

export function Toast({ message, type = "success", onClose }: ToastProps) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  const bg =
    type === "success"
      ? "bg-emerald-950/90 border-emerald-500/40 text-emerald-200"
      : type === "error"
      ? "bg-rose-950/90 border-rose-500/40 text-rose-200"
      : "bg-purple-950/90 border-purple-500/40 text-purple-200";

  return (
    <div className="fixed bottom-6 end-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl border shadow-xl backdrop-blur-md animate-slideUp">
      <div className={`p-2 rounded-lg ${bg}`}>
        <AlertCircle className="w-5 h-5" />
      </div>
      <span className="text-sm font-medium">{message}</span>
      <button
        onClick={onClose}
        aria-label="بستن پیام"
        className="text-slate-400 hover:text-white p-1 ms-2"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
