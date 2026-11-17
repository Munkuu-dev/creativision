"use client";

import React, { useState } from "react";
import {
  CopyIcon,
  CheckIcon,
  SocialTwitterIcon,
  SocialLinkedinIcon,
  SocialFacebookIcon,
  ShareIcon,
} from "@/components/ui/Icons";
import { Toast } from "@/components/ui/Toast";
import { useLanguage } from "@/context/LanguageContext";

export function ShareButtons({ title }: { title: string }) {
  const { t } = useLanguage();
  const [toastOpen, setToastOpen] = useState(false);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setToastOpen(true);
    }
  };

  const getUrl = () => (typeof window !== "undefined" ? window.location.href : "");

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

        {/* Twitter */}
        <a
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(getUrl())}`}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-sky-50 hover:text-sky-600 text-slate-700 transition-colors shadow-sm"
          aria-label="Share on Twitter"
        >
          <SocialTwitterIcon size={14} />
        </a>

        {/* LinkedIn */}
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(getUrl())}`}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-sky-50 hover:text-sky-700 text-slate-700 transition-colors shadow-sm"
          aria-label="Share on LinkedIn"
        >
          <SocialLinkedinIcon size={14} />
        </a>

        {/* Facebook */}
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(getUrl())}`}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-blue-50 hover:text-blue-600 text-slate-700 transition-colors shadow-sm"
          aria-label="Share on Facebook"
        >
          <SocialFacebookIcon size={14} />
        </a>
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
