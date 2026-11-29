"use client";

import React, { useState } from "react";
import { CopyIcon, ShareIcon } from "@/components/ui/Icons";
import { Toast } from "@/components/ui/Toast";
import { useLanguage } from "@/context/LanguageContext";

export function ShareButtons() {
  const { t } = useLanguage();
  const [toastOpen, setToastOpen] = useState(false);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setToastOpen(true);
    }
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2 pt-6 border-t border-slate-200">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5 mr-2">
          <ShareIcon size={14} />
          <span>{t("news.shareArticle")}:</span>
        </span>

        {/* Copy Link */}
        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors shadow-sm"
        >
          <CopyIcon size={14} />
          <span>{t("news.copyLink")}</span>
        </button>
      </div>

      <Toast
        message={t("news.linkCopied")}
        isOpen={toastOpen}
        onClose={() => setToastOpen(false)}
        type="success"
      />
    </>
  );
}
