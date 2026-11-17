"use client";

import React, { useEffect } from "react";
import { CheckIcon, AlertCircleIcon, CloseIcon } from "./Icons";

interface ToastProps {
  message: string;
  type?: "success" | "info" | "error";
  isOpen: boolean;
  onClose: () => void;
  duration?: number;
}

export function Toast({ message, type = "success", isOpen, onClose, duration = 3500 }: ToastProps) {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose, duration]);

  if (!isOpen) return null;

  const bgStyles = {
    success: "bg-emerald-600 text-white",
    info: "bg-sky-600 text-white",
    error: "bg-rose-600 text-white",
  }[type];

  const Icon = type === "error" ? AlertCircleIcon : CheckIcon;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center space-x-3 rounded-xl px-4 py-3 shadow-xl backdrop-blur-md animate-fade-in transition-all">
      <div className={`flex items-center space-x-2 rounded-lg px-4 py-2.5 font-medium text-sm shadow-md ${bgStyles}`}>
        <Icon size={18} />
        <span>{message}</span>
        <button
          onClick={onClose}
          className="ml-2 rounded p-0.5 hover:bg-white/20 transition-colors"
          aria-label="Dismiss toast"
        >
          <CloseIcon size={16} />
        </button>
      </div>
    </div>
  );
}
