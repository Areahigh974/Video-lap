import React, { useState, useEffect } from "react";
import { Video, UserSession } from "../types";
import { 
  ArrowLeft, Heart, Download, Flame, Eye, Film, ShieldCheck, Share2, 
  Play, Clock, ExternalLink, AlertCircle
} from "lucide-react";

interface VideoDetailProps {
  video: Video;
  relatedVideos: Video[];
  isFavorited: boolean;
  session: UserSession;
  onBack: () => void;
  onFavoriteToggle: (video: Video) => void;
  onDownloadClick: (video: Video) => void;
  onVideoClick: (video: Video) => void;
  playAd?: {
    enabled: boolean;
    countdownSec: number;
    title: string;
    imageUrl: string;
    linkUrl: string;
  };
}

export default function VideoDetail({
  video,
  relatedVideos,
  isFavorited,
  session,
  onBack,
  onFavoriteToggle,
  onDownloadClick,
  onVideoClick,
  playAd,
}: VideoDetailProps) {
  // Pre-roll player states
  const [isPlaying, setIsPlaying] = useState(false);
  const [adActive, setAdActive] = useState(false);
  const [adCountdown, setAdCountdown] = useState(5);

  // Reset play state if the video changes
  useEffect(() => {
    setIsPlaying(false);
    setAdActive(false);
    setAdCountdown(playAd?.countdownSec || 5);
  }, [video, playAd]);

  // Handle play ad countdown tick
  useEffect(() => {
    if (!adActive || adCountdown <= 0) {
      if (adActive && adCountdown === 0) {
        setAdActive(false);
        setIsPlaying(true);
      }
      return;
    }

    const timer = setTimeout(() => {
      setAdCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [adActive, adCountdown]);

  const handlePlayClick = () => {
    if (playAd?.enabled) {
      setAdCountdown(playAd.countdownSec || 5);
      setAdActive(true);
    } else {
      setIsPlaying(true);
    }
  };
  
  const handleCopyLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}/?video=${video.id}`);
    alert("ဗီဒီယိုလင့်ခ်ကို ကူးယူပြီးပါပြီ!");
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto px-4 py-4">
      {/* Back navigation & Quick bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-indigo-600 bg-white border border-gray-200 rounded-lg px-3 py-1.5 shadow-xs transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ပင်မစာမျက်နှာသို့</span>
        </button>
        
        <span className="text-[11px] font-bold px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-100 uppercase tracking-wide">
          Streaming Mode
        </span>
      </div>

      {/* Primary Video Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Player & Metadata (2 cols span on desktop) */}
        <div className="lg:col-span-2 space-y-4">
          {/* Streamwish Player Iframe wrapper with Integrated Inline Pre-roll Ad */}
          <div className="relative aspect-video bg-black rounded-2xl overflow-hidden shadow-lg border border-gray-200">
            {video.streamwishId ? (
              <>
                {/* STATE 1: Sponsor Pre-roll Ad Counting Down (Screenမဖုံးဘဲ Video frame ထဲ၌သာပြသ) */}
                {adActive && playAd && (
                  <div className="absolute inset-0 z-10 bg-slate-900 flex flex-col justify-between overflow-hidden animate-in fade-in duration-300">
                    {/* Header bar of internal ad */}
                    <div className="bg-amber-50/95 border-b border-amber-100 px-4 py-2 flex items-center justify-between text-[11px] font-bold text-amber-900 shadow-xs">
                      <div className="flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
                        <span>ဗီဒီယိုစတင်ရန် စောင့်ဆိုင်းနေပါသည် (၅ စက္ကန့် ကြော်ငြာ)</span>
                      </div>
                      <div className="flex items-center gap-1 bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-mono">
                        <Clock className="w-3 h-3 animate-spin" />
                        <span>{adCountdown}s</span>
                      </div>
                    </div>

                    {/* Ad Artwork & CTA */}
                    <div className="flex-1 relative group bg-gray-900">
                      <img
                        src={playAd.imageUrl || video.thumbnailUrl}
                        alt={playAd.title || "Sponsor Ad"}
                        className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-103"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-4">
                        <p className="text-white text-xs md:text-sm font-bold line-clamp-2 leading-relaxed max-w-xl">
                          {playAd.title || "အထူးစပွန်ဆာပေးထားသော ကြော်ငြာဖြစ်ပါသည်။ စိတ်ဝင်စားပါက နှိပ်၍ ကြည့်ရှုနိုင်ပါသည်။"}
                        </p>
                        
                        <div className="flex items-center gap-3 mt-2.5">
                          <a
                            href={playAd.linkUrl || "https://advertiser.com"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold px-3.5 py-1.5 rounded-lg transition-colors shadow-lg"
                          >
                            <span>ကြော်ငြာကြည့်ရန်</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                          <span className="text-[10px] text-gray-300 font-semibold font-mono">
                            Auto starts in {adCountdown} seconds...
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* STATE 2: Video Playback Mode (Reveal actual stream after ad finishes) */}
                {isPlaying ? (
                  <iframe
                    src={`https://streamwish.to/e/${video.streamwishId}`}
                    title={video.title}
                    className="absolute inset-0 w-full h-full z-0"
                    frameBorder="0"
                    scrolling="no"
                    allowFullScreen
                  />
                ) : (
                  /* STATE 3: Default Pre-play Poster with Click to Play Button */
                  !adActive && (
                    <div className="absolute inset-0 z-5 bg-gray-950 flex flex-col items-center justify-center cursor-pointer group" onClick={handlePlayClick}>
                      {/* Video Thumbnail Background */}
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-40 transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors" />

                      {/* Play Button Icon */}
                      <div className="relative z-10 w-16 h-16 rounded-full bg-indigo-600 group-hover:bg-indigo-700 text-white flex items-center justify-center shadow-2xl transition-all group-hover:scale-110 active:scale-95 animate-pulse border-4 border-white/20">
                        <Play className="w-7 h-7 fill-white translate-x-0.5" />
                      </div>
                      
                      <span className="relative z-10 mt-3 text-xs font-bold text-white uppercase tracking-wider bg-black/60 backdrop-blur-xs px-3 py-1 rounded-full border border-white/10 group-hover:bg-indigo-600/80 transition-all">
                        {playAd?.enabled ? "Play & Watch 5s Ad" : "Play Video"}
                      </span>
                    </div>
                  )
                )}
              </>
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 p-4 text-center">
                <Film className="w-12 h-12 text-gray-500 mb-2 animate-bounce" />
                <p className="text-sm font-semibold">ဗီဒီယိုဖွင့်ရန် မရနိုင်သေးပါ</p>
                <p className="text-xs text-gray-500 mt-1">Streamwish ID မှားယွင်းနေပုံရပါသည်</p>
              </div>
            )}
          </div>

          {/* Video Information */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4 shadow-xs">
            <div className="space-y-1.5">
              <h2 className="text-lg md:text-xl font-bold text-gray-800 leading-snug">
                {video.title}
              </h2>
              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 font-medium">
                <span className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" />
                  {video.views}
                </span>
                <span>•</span>
                <span>Category: <strong className="text-indigo-600">{video.category}</strong></span>
                <span>•</span>
                <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase">
                  {video.resolution}
                </span>
                <span>•</span>
                <span className="font-mono text-[11px] bg-gray-50 text-gray-600 px-1.5 py-0.5 rounded">
                  {video.duration}
                </span>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-b border-gray-100 py-3">
              <div className="flex items-center gap-2">
                {/* Favorite Button */}
                <button
                  onClick={() => onFavoriteToggle(video)}
                  className={`inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl border transition-all ${
                    isFavorited
                      ? "bg-rose-50 border-rose-200 text-rose-600"
                      : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? "fill-rose-500 text-rose-500" : ""}`} />
                  <span>{isFavorited ? "Added to Favorites" : "Add to Favorites"}</span>
                </button>

                {/* Share Button */}
                <button
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 transition-all"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
              </div>

              {/* Download Button */}
              <button
                onClick={() => onDownloadClick(video)}
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl shadow-xs transition-all animate-pulse"
                style={{ animationDuration: "3s" }}
              >
                <Download className="w-4 h-4" />
                <span>ဖိုင်ဒေါင်းလုဒ်လုပ်ရန်</span>
              </button>
            </div>

            {/* Streamwish Instruction note */}
            <div className="flex gap-2.5 items-start bg-slate-50 border border-slate-100 rounded-xl p-3.5">
              <ShieldCheck className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600 space-y-1">
                <p className="font-semibold text-slate-800">Streamwish Player သတိပြုရန်</p>
                <p>ဗီဒီယိုကြည့်ရှုရာတွင် Streamwish ပလေယာ၏ ကြော်ငြာများကို ပိတ်ပြီး ကြည့်ရှုပေးပါ။</p>
                <p className="text-[10px] text-slate-400">ဗီဒီယိုလင့်ခ်များကို Admin Panel မှတစ်ဆင့် လွယ်ကူစွာ စီမံနိုင်ပါသည်။</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Related Videos / Next up */}
        <div className="space-y-4">
          <div className="flex items-center gap-1.5 text-xs font-bold text-gray-800 tracking-wider uppercase border-b border-gray-100 pb-2">
            <Flame className="w-4 h-4 text-orange-500 animate-bounce" />
            <span>တူညီသော ဗီဒီယိုများ</span>
          </div>

          <div className="space-y-3.5">
            {relatedVideos.length > 0 ? (
              relatedVideos.map((item) => (
                <div
                  key={item.id}
                  onClick={() => onVideoClick(item)}
                  className="bg-white border border-gray-100 hover:border-gray-200 hover:shadow-xs rounded-xl p-2.5 flex gap-3 cursor-pointer transition-all duration-200 group"
                >
                  <div className="relative w-24 aspect-video bg-gray-50 rounded-lg overflow-hidden shrink-0">
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-1 right-1 bg-black/60 text-[8px] font-bold text-white px-1 py-0.5 rounded">
                      {item.duration}
                    </span>
                  </div>
                  
                  <div className="flex flex-col justify-between py-0.5">
                    <h4 className="text-xs font-bold text-gray-800 line-clamp-2 leading-snug group-hover:text-indigo-600 transition-colors">
                      {item.title}
                    </h4>
                    <div className="flex items-center gap-1 text-[9px] text-gray-400 font-semibold uppercase">
                      <span>{item.views}</span>
                      <span>•</span>
                      <span>{item.resolution}</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-gray-400 text-center py-6">ဆက်စပ်ဗီဒီယိုများ မရှိသေးပါ။</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
