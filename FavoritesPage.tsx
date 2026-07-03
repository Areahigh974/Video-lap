import React from "react";
import { Video } from "../types";
import VideoCard from "./VideoCard";
import { Heart, Search, Film } from "lucide-react";

interface FavoritesPageProps {
  favoriteVideos: Video[];
  isFavorited: (video: Video) => boolean;
  onFavoriteToggle: (video: Video) => void;
  onDownloadClick: (video: Video) => void;
  onVideoClick: (video: Video) => void;
}

export default function FavoritesPage({
  favoriteVideos,
  isFavorited,
  onFavoriteToggle,
  onDownloadClick,
  onVideoClick,
}: FavoritesPageProps) {
  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 py-4">
      {/* Title Block */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-gray-100 pb-4 gap-2">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-1.5">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            <span>သင်သိမ်းဆည်းထားသော ဗီဒီယိုများ</span>
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            စိတ်ကြိုက် ရွေးချယ်ပြီး နောက်မှပြန်ကြည့်ရန် မှတ်သားထားသော ဗီဒီယိုစာရင်း ဖြစ်ပါသည်။
          </p>
        </div>
        <span className="bg-rose-50 text-rose-600 border border-rose-100 text-xs font-bold px-3 py-1 rounded-full">
          စုစုပေါင်း {favoriteVideos.length} ကား
        </span>
      </div>

      {/* Grid of Favorited Videos */}
      {favoriteVideos.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favoriteVideos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              isFavorited={isFavorited(video)}
              onFavoriteToggle={onFavoriteToggle}
              onDownloadClick={onDownloadClick}
              onVideoClick={onVideoClick}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white border border-gray-200 rounded-2xl p-8 max-w-md mx-auto space-y-4 shadow-xs">
          <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mx-auto text-rose-500 border border-rose-100 animate-pulse">
            <Heart className="w-8 h-8 fill-rose-50" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-sm font-bold text-gray-800">သိမ်းဆည်းထားသည်များ မရှိသေးပါ</h3>
            <p className="text-xs text-gray-400 max-w-xs mx-auto">
              ဗီဒီယိုကတ်များပေါ်ရှိ "Favorite" ကို နှိပ်ပြီး သင်နှစ်သက်သော ဇာတ်ကားများကို ဤနေရာတွင် စုစည်းသိမ်းဆည်းနိုင်ပါသည်။
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
