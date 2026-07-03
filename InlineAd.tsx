import React from "react";
import { AdSetting } from "../types";
import { Megaphone, ExternalLink } from "lucide-react";

interface InlineAdProps {
  ad: AdSetting;
  type?: "top" | "inline";
}

export default function InlineAd({ ad, type = "inline" }: InlineAdProps) {
  if (!ad || !ad.enabled) return null;

  if (type === "top") {
    return (
      <div className="w-full bg-linear-to-r from-indigo-50 to-pink-50 border border-indigo-100 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xs animate-pulse" style={{ animationDuration: '8s' }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
            <Megaphone className="w-5 h-5" />
          </div>
          <div>
            <span className="bg-indigo-100 text-indigo-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Featured Ad
            </span>
            <p className="text-sm font-semibold text-gray-800 mt-1 leading-snug">
              {ad.title}
            </p>
          </div>
        </div>
        <a
          href={ad.linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center gap-1.5 transition-colors shrink-0"
        >
          <span>အခုပဲဝင်ကြည့်မည်</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div className="w-full bg-white border border-gray-200 rounded-xl p-4 flex flex-col items-center text-center gap-3 shadow-xs">
      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
        inline ads (အမြဲပေါ်)
      </div>
      
      {ad.imageUrl ? (
        <a 
          href={ad.linkUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-full relative aspect-16/5 overflow-hidden rounded-lg group block border border-gray-100"
        >
          <img
            src={ad.imageUrl}
            alt={ad.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
            <span className="bg-white text-gray-900 text-xs font-bold px-3 py-1.5 rounded-lg shadow-md flex items-center gap-1">
              <span>Visit Link</span>
              <ExternalLink className="w-3 h-3" />
            </span>
          </div>
        </a>
      ) : null}

      <p className="text-xs font-semibold text-gray-700 hover:text-indigo-600 transition-colors">
        {ad.title}
      </p>
      
      <a
        href={ad.linkUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[11px] font-bold text-indigo-600 hover:underline flex items-center gap-1"
      >
        <span>Sponsor Link သို့သွားရန်</span>
        <ExternalLink className="w-3 h-3" />
      </a>
    </div>
  );
}
