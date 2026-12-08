import React from "react";

interface ToastProps {
  message: string;
  type?: "success" | "error" | "info";
  onClose?: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = "success", onClose }) => {
  const bgColors = {
    success: "bg-emerald-600 text-white",
    error: "bg-rose-600 text-white",
    info: "bg-[#7C3AED] text-white",
  };

  return (
    <div className={`fixed bottom-6 end-6 z-50 px-4 py-3 rounded-xl shadow-lg flex items-center gap-3 animate-slide-up text-sm font-medium ${bgColors[type]}`}>
      <span>{message}</span>
      {onClose && (
        <button onClick={onClose} aria-label="بستن" className="opacity-80 hover:opacity-100 text-xs px-1">
          ✕
        </button>
      )}
    </div>
  );
};
