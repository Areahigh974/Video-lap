import React from "react";
import { Video, AdSetting } from "../types";
import InlineAd from "./InlineAd";
import { Download, Calendar, ShieldCheck, HardDrive, Film, ArrowRight } from "lucide-react";

interface DownloadHistoryItem {
  video: Video;
  downloadedAt: string;
}

interface DownloadsPageProps {
  downloads: DownloadHistoryItem[];
  inlineAd: AdSetting;
  onVideoClick: (video: Video) => void;
  onClearHistory: () => void;
}

export default function DownloadsPage({
  downloads,
  inlineAd,
  onVideoClick,
  onClearHistory,
}: DownloadsPageProps) {
  return (
    <div className="space-y-6 max-w-5xl mx-auto px-4 py-4">
      {/* Title block with inline ads notice */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-gray-100 pb-4 gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-1.5">
            <Download className="w-5 h-5 text-indigo-600 animate-bounce" />
            <span>ဒေါင်းလုဒ် ပြုလုပ်ပြီးသော ဖိုင်များ</span>
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            သင်ဒေါင်းလုဒ်ဆွဲထားသည့် ဗီဒီယိုဖိုင်များစာရင်းနှင့် အခြေအနေကို ပြန်လည်ကြည့်ရှုနိုင်သည်။
          </p>
        </div>
        
        {downloads.length > 0 && (
          <button
            onClick={onClearHistory}
            className="text-xs font-bold text-rose-600 hover:text-rose-700 hover:bg-rose-50 px-3 py-1.5 rounded-lg border border-rose-100 transition-colors"
          >
            ဒေါင်းလုဒ်မှတ်တမ်း ဖျက်ရန်
          </button>
        )}
      </div>

      {/* Top Banner Ad as requested in Image 2 */}
      {inlineAd && inlineAd.enabled && (
        <div className="space-y-1 animate-in fade-in duration-300">
          <InlineAd ad={inlineAd} type="top" />
        </div>
      )}

      {/* List of downloaded items */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Main download history list (2 cols on md+) */}
        <div className="md:col-span-2 space-y-4">
          {downloads.length > 0 ? (
            <div className="space-y-3">
              {downloads.map((item, index) => (
                <div
                  key={`${item.video.id}-${index}`}
                  className="bg-white border border-gray-100 hover:border-gray-200 rounded-2xl p-4 flex items-center justify-between gap-4 shadow-xs hover:shadow-md transition-all duration-200 animate-in slide-in-from-bottom-2"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {/* Tiny video thumbnail */}
                    <div 
                      onClick={() => onVideoClick(item.video)}
                      className="w-16 h-10 rounded-lg bg-gray-50 overflow-hidden relative shrink-0 cursor-pointer"
                    >
                      <img
                        src={item.video.thumbnailUrl}
                        alt={item.video.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute bottom-0 right-0 bg-black/60 text-[8px] px-1 text-white rounded">
                        {item.video.resolution}
                      </span>
                    </div>

                    <div className="min-w-0 text-left">
                      <h4 
                        onClick={() => onVideoClick(item.video)}
                        className="text-xs font-bold text-gray-800 line-clamp-1 hover:text-indigo-600 cursor-pointer"
                      >
                        {item.video.title}
                      </h4>
                      
                      <div className="flex flex-wrap items-center gap-2 text-[10px] text-gray-400 mt-1 font-semibold">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-indigo-400" />
                          {new Date(item.downloadedAt).toLocaleDateString()}
                        </span>
                        <span>•</span>
                        <span className="bg-green-50 text-green-700 px-1.5 py-0.2 rounded-sm font-bold">
                          COMPLETED
                        </span>
                        <span>•</span>
                        <span className="font-mono text-gray-500">
                          {item.video.resolution} ({item.video.duration})
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions right */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onVideoClick(item.video)}
                      className="p-1.5 rounded-lg text-indigo-600 hover:bg-indigo-50 border border-indigo-100 transition-colors shrink-0"
                      title="ဗီဒီယိုကြည့်ရှုရန်"
                    >
                      <Film className="w-4 h-4" />
                    </button>
                    <a
                      href={item.video.downloadUrl || "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition-colors shrink-0 flex items-center justify-center"
                      title="တိုက်ရိုက်ဒေါင်းလုဒ်ပြန်ဆွဲရန်"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white border border-gray-200 rounded-2xl p-8 max-w-sm mx-auto space-y-4 shadow-xs">
              <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto text-indigo-600 border border-indigo-100">
                <Download className="w-8 h-8 animate-bounce" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-gray-800 font-sans">ဒေါင်းလုဒ်မှတ်တမ်း မရှိသေးပါ</h3>
                <p className="text-xs text-gray-400 max-w-xs mx-auto font-sans">
                  ဗီဒီယိုများဆွဲရန် Home စာမျက်နှာရှိ ဇာတ်ကားများပေါ်က Download ခလုတ်ကို နှိပ်ပြီး ၅ စက္ကန့် ကြည့်ပေးပါ။
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Info panel + inline ads (1 col on md+) */}
        <div className="space-y-4">
          {/* Storage Information Widget */}
          <div className="bg-white border border-gray-200 rounded-2xl p-4 space-y-3 shadow-xs text-left">
            <h4 className="text-xs font-bold text-gray-800 flex items-center gap-1.5 border-b border-gray-100 pb-2">
              <HardDrive className="w-4 h-4 text-indigo-600" />
              <span>သိုလှောင်မှု အချက်အလက်</span>
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between font-semibold text-gray-600">
                <span>စုစုပေါင်း ဆွဲထားသမျှ</span>
                <span className="font-mono text-indigo-600">{downloads.length} ဖိုင်</span>
              </div>
              <div className="flex justify-between font-semibold text-gray-600">
                <span>ဒေါင်းလုဒ် အမြန်နှုန်း</span>
                <span className="font-mono text-green-600">အကန့်အသတ်မရှိ (Unlimited)</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-green-600 bg-green-50 border border-green-100 p-2.5 rounded-xl font-medium mt-1">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>ဖိုင်အားလုံးမှာ ဗိုင်းရပ်စ်နှင့် ကြော်ငြာအန္တရာယ် ကင်းစင်ပါသည်။</span>
              </div>
            </div>
          </div>

          {/* Secondary Inline Ad Card */}
          {inlineAd && inlineAd.enabled && (
            <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-xs">
              <InlineAd ad={inlineAd} type="inline" />
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
