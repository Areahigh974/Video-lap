import React, { useState, useEffect } from "react";
import { AdSetting, Video } from "../types";
import { Clock, Download, ExternalLink, ShieldCheck, CheckCircle2, AlertCircle } from "lucide-react";

interface DownloadAdModalProps {
  isOpen: boolean;
  video: Video;
  ad: AdSetting & { countdownSec: number };
  onClose: () => void;
  onDownloadStarted: (video: Video) => void;
}

export default function DownloadAdModal({
  isOpen,
  video,
  ad,
  onClose,
  onDownloadStarted,
}: DownloadAdModalProps) {
  const [timeLeft, setTimeLeft] = useState(ad.countdownSec || 5);
  const [isFinished, setIsFinished] = useState(false);
  const [autoDownloadFired, setAutoDownloadFired] = useState(false);

  // Reset timer when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeLeft(ad.countdownSec || 5);
      setIsFinished(false);
      setAutoDownloadFired(false);
    }
  }, [isOpen, ad.countdownSec]);

  // Handle countdown logic
  useEffect(() => {
    if (!isOpen || timeLeft <= 0) {
      if (timeLeft === 0 && !isFinished) {
        setIsFinished(true);
      }
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, isOpen, isFinished]);

  // Auto-trigger download upon finish
  useEffect(() => {
    if (isFinished && !autoDownloadFired) {
      setAutoDownloadFired(true);
      triggerDownload();
    }
  }, [isFinished, autoDownloadFired]);

  const triggerDownload = () => {
    // 1. Fire onDownloadStarted to update parent app's download list/history
    onDownloadStarted(video);

    // 2. Perform actual browser file download
    const url = video.downloadUrl || "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";
    
    // Create an anchor tag to trigger real browser save file dialog
    const link = document.createElement("a");
    link.href = url;
    // Suggest a clean filename
    const cleanFileName = `${video.title.replace(/[^a-zA-Z0-9]/g, "_")}_${video.resolution}.pdf`;
    link.setAttribute("download", cleanFileName);
    link.setAttribute("target", "_blank");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Ad Indicator Banner */}
        <div className="bg-amber-50 border-b border-amber-100 px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-amber-800">
          <div className="flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4 text-amber-600 animate-pulse" />
            <span>စပွန်ဆာ ကြော်ငြာ (၅ စက္ကန့် ကြည့်ပေးပါ)</span>
          </div>
          <span className="font-mono bg-amber-100 px-2 py-0.5 rounded text-amber-900">
            SPONSOR AD
          </span>
        </div>

        {/* Ad Image / Interactive Banner Area */}
        <div className="relative aspect-video bg-gray-900 overflow-hidden group">
          <img
            src={ad.imageUrl}
            alt={ad.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
            <h4 className="text-white text-base md:text-lg font-bold leading-snug drop-shadow-sm">
              {ad.title}
            </h4>
            <a
              href={ad.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 self-start bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors shadow-lg"
            >
              <span>အသေးစိတ်ကြည့်ရန်</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Countdown Overlay top-right */}
          {!isFinished && (
            <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md text-white rounded-full px-4 py-2 flex items-center gap-2 border border-white/10 shadow-lg font-mono">
              <Clock className="w-4 h-4 text-amber-400 animate-spin" />
              <span className="text-sm font-bold">{timeLeft}s</span>
            </div>
          )}
        </div>

        {/* Bottom Actions and Status */}
        <div className="p-6 bg-gray-50 flex flex-col items-center text-center">
          {!isFinished ? (
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2 text-gray-600 font-medium">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
                </span>
                <span className="text-sm">ကြော်ငြာပြီးဆုံးပါက Auto-Download ပြုလုပ်ပေးပါမည်...</span>
              </div>
              <p className="text-xs text-gray-400 font-mono">
                Downloading: {video.title} ({video.resolution})
              </p>
            </div>
          ) : (
            <div className="w-full space-y-4">
              <div className="flex flex-col items-center space-y-2">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 border border-green-200">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-gray-800">ဒေါင်းလုဒ်ဖိုင် စတင်နေပါပြီ!</h3>
                <p className="text-xs text-gray-500 max-w-sm">
                  အကယ်၍ Auto-Download မဖြစ်ပါက အောက်ပါ "ဒေါင်းလုဒ်လုပ်ရန်" ခလုတ်ကို နှိပ်ပြီး ရယူနိုင်ပါသည်။
                </p>
              </div>

              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={triggerDownload}
                  className="bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-colors flex items-center gap-1.5 shadow-md shadow-green-100"
                >
                  <Download className="w-4 h-4" />
                  <span>ဒေါင်းလုဒ်လုပ်ရန်</span>
                </button>
                <button
                  onClick={onClose}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs font-bold px-5 py-2.5 rounded-xl transition-colors"
                >
                  ပိတ်မည်
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-xs text-gray-400 border-t border-gray-100 pt-3">
                <ShieldCheck className="w-4 h-4 text-green-500" />
                <span>လုံခြုံစိတ်ချစွာ ဒေါင်းလုဒ်ဆွဲပြီးပါပြီ</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
