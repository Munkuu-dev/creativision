"use client";

import React, { useState } from "react";
import { PlayIcon } from "@/components/ui/Icons";

interface VideoEmbedProps {
  videoUrl?: string;
  videoTitle?: string;
}

export function VideoEmbed({ videoUrl, videoTitle }: VideoEmbedProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div id="video" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
      {videoTitle && (
        <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block animate-pulse" />
          <span>{videoTitle}</span>
        </h4>
      )}

      <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-900 flex items-center justify-center group shadow-inner">
        {isPlaying ? (
          <iframe
            src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1"
            title={videoTitle || "Laboratory Demonstration"}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        ) : (
          <div
            className="absolute inset-0 cursor-pointer flex flex-col items-center justify-center bg-cover bg-center transition-transform"
            style={{
              backgroundImage:
                "linear-gradient(rgba(15, 23, 42, 0.6), rgba(15, 23, 42, 0.7)), url('https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80')",
            }}
            onClick={() => setIsPlaying(true)}
          >
            <div className="w-16 h-16 rounded-full bg-rose-600 group-hover:bg-rose-500 text-white flex items-center justify-center shadow-2xl transition-transform group-hover:scale-110 active:scale-95 pl-1">
              <PlayIcon size={24} />
            </div>
            <span className="mt-3 text-xs font-semibold text-white tracking-wide">
              Click to Play Laboratory Demonstration Video
            </span>
          </div>
        )}
      </div>
      <div className="text-[11px] text-slate-600 flex items-center justify-between">
        <span>HD 1080p • Includes English & Mongolian Subtitles</span>
        <span className="font-mono">Duration: 06:45</span>
      </div>
    </div>
  );
}
