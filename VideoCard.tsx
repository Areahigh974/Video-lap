import React, { useState } from "react";
import { Video } from "../types";
import { Heart, Download, Play, MoreVertical, Share2, Trash2 } from "lucide-react";

interface VideoCardProps {
  key?: string | number;
  video: Video;
  isFavorited: boolean;
  onFavoriteToggle: (video: Video) => void;
  onDownloadClick: (video: Video) => void;
  onVideoClick: (video: Video) => void;
  isAdmin?: boolean;
  onDeleteClick?: (id: string) => void;
}

export default function VideoCard({
  video,
  isFavorited,
  onFavoriteToggle,
  onDownloadClick,
  onVideoClick,
  isAdmin = false,
  onDeleteClick,
}: VideoCardProps) {
  const [showMenu, setShowMenu] = useState(false);

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${window.location.origin}/?video=${video.id}`);
    alert("ဗီဒီယိုလင့်ခ်ကို Clipboard သို့ ကူးယူပြီးပါပြီ!");
    setShowMenu(false);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-all duration-200 flex flex-col group relative">
      
      {/* Thumbnail area with exact overlays */}
      <div 
        onClick={() => onVideoClick(video)}
        className="relative aspect-video bg-gray-100 cursor-pointer overflow-hidden"
      >
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Play Overlay Hover Icon */}
        <div className="absolute inset-0 bg-black/25 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-12 h-12 bg-white/90 backdrop-blur-xs rounded-full flex items-center justify-center text-indigo-600 shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-200">
            <Play className="w-5 h-5 fill-indigo-600 ml-1" />
          </div>
        </div>

        {/* Resolution Badge - Top Right */}
        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm">
          {video.resolution}
        </div>

        {/* 3-Dot Options Trigger (Top Left) */}
        <div className="absolute top-2 left-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
            className="p-1 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
          
          {showMenu && (
            <div className="absolute left-0 mt-1 w-32 bg-white rounded-lg shadow-xl border border-gray-100 py-1 z-30 animate-in fade-in slide-in-from-top-2 duration-150">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onFavoriteToggle(video);
                  setShowMenu(false);
                }}
                className="w-full px-3 py-1.5 text-left text-xs text-gray-700 hover:bg-gray-100 flex items-center gap-1.5 font-semibold"
              >
                <Heart className={`w-3.5 h-3.5 ${isFavorited ? "text-rose-500 fill-rose-500" : "text-gray-400"}`} />
                <span>{isFavorited ? "Unfavorite" : "Favorite"}</span>
              </button>
              <button
                onClick={handleShare}
                className="w-full px-3 py-1.5 text-left text-xs text-gray-700 hover:bg-gray-100 flex items-center gap-1.5 font-semibold"
              >
                <Share2 className="w-3.5 h-3.5 text-gray-400" />
                <span>Share URL</span>
              </button>
              {isAdmin && onDeleteClick && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (confirm("ဤဗီဒီယိုကို ဖျက်ရန် သေချာပါသလား?")) {
                      onDeleteClick(video.id);
                    }
                    setShowMenu(false);
                  }}
                  className="w-full px-3 py-1.5 text-left text-xs text-red-600 hover:bg-red-50 flex items-center gap-1.5 font-bold border-t border-gray-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>ဗီဒီယိုဖျက်မည်</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Bottom overlays: Left Side = views, Right Side = duration */}
        <div className="absolute bottom-1.5 left-2 bg-black/60 backdrop-blur-xs text-white text-[10px] px-1.5 py-0.5 rounded-sm font-semibold">
          {video.views}
        </div>
        
        <div className="absolute bottom-1.5 right-2 bg-black/60 backdrop-blur-xs text-white text-[10px] px-1.5 py-0.5 rounded-sm font-semibold font-mono">
          {video.duration}
        </div>
      </div>

      {/* Card Body & Title */}
      <div className="p-3.5 flex flex-col flex-1 justify-between gap-2.5">
        <div onClick={() => onVideoClick(video)} className="cursor-pointer">
          <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 hover:text-indigo-600 transition-colors">
            {video.title}
          </h3>
          <p className="text-[10px] text-gray-400 mt-1 font-semibold tracking-wider uppercase">
            {video.category}
          </p>
        </div>

        {/* Quick Footer Action Row */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-2 text-xs">
          <button
            onClick={() => onFavoriteToggle(video)}
            className={`flex items-center gap-1 px-2 py-1 rounded-md transition-colors ${
              isFavorited
                ? "text-rose-600 hover:bg-rose-50"
                : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorited ? "fill-rose-500 text-rose-500" : ""}`} />
            <span className="font-semibold text-[11px]">{isFavorited ? "Favorited" : "Favorite"}</span>
          </button>

          <button
            onClick={() => onDownloadClick(video)}
            className="flex items-center gap-1 text-indigo-600 hover:bg-indigo-50 px-2 py-1 rounded-md transition-all font-bold"
          >
            <Download className="w-4 h-4 animate-bounce" style={{ animationDuration: '3s' }} />
            <span className="text-[11px]">Download</span>
          </button>
        </div>
      </div>
    </div>
  );
}
