import React, { useState, useEffect } from "react";
import { Video, AdSettings } from "../types";
import { 
  PlusCircle, Settings, Film, Trash2, CheckCircle2, Megaphone, Link, Sparkles, Clock, 
  Users, DownloadCloud, Activity, FileText, Tag, Mail, ShieldAlert
} from "lucide-react";

interface AdminPanelProps {
  videos: Video[];
  ads: AdSettings;
  categories: string[];
  onAddVideo: (videoData: Partial<Video>) => Promise<boolean>;
  onDeleteVideo: (id: string) => Promise<void>;
  onUpdateAds: (adsData: Partial<AdSettings>) => Promise<boolean>;
  onUpdateCategories: (categories: string[]) => Promise<boolean>;
  verifiedAdminPin: string;
}

export default function AdminPanel({
  videos,
  ads,
  categories = [],
  onAddVideo,
  onDeleteVideo,
  onUpdateAds,
  onUpdateCategories,
  verifiedAdminPin,
}: AdminPanelProps) {
  // Tabs for sub-sections
  const [activeTab, setActiveTab] = useState<"videos" | "ads" | "categories">("videos");
  const [successMsg, setSuccessMsg] = useState("");

  // Stats State
  const [stats, setStats] = useState<{
    totalUsers: number;
    dau: number;
    totalDownloads: number;
    totalViews?: number;
    adsterraEarnings?: number;
    streamwishEarnings?: number;
    customAdsEarnings?: number;
    totalEarnings?: number;
    adsterraCpm?: number;
    streamwishCpm?: number;
    customAdsCpm?: number;
  }>({
    totalUsers: 1,
    dau: 1,
    totalDownloads: 0,
    totalViews: 0,
    adsterraEarnings: 0,
    streamwishEarnings: 0,
    customAdsEarnings: 0,
    totalEarnings: 0
  });

  useEffect(() => {
    if (!verifiedAdminPin) return;
    fetch("/api/stats", {
      headers: {
        "x-admin-pin": verifiedAdminPin
      }
    })
      .then((res) => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.json();
      })
      .then((data) => setStats(data))
      .catch((err) => console.error("Error loading admin stats:", err));
  }, [videos, ads, verifiedAdminPin]);

  // Video Form state
  const [vTitle, setVTitle] = useState("");
  const [vStreamwish, setVStreamwish] = useState("");
  const [vDuration, setVDuration] = useState("20:00min");
  const [vResolution, setVResolution] = useState("1080p");
  const [vViews, setVViews] = useState(""); // empty by default for Auto Views setting
  const [vCategory, setVCategory] = useState("Romance");
  const [vThumbnail, setVThumbnail] = useState("");
  const [vDownload, setVDownload] = useState("");
  const [vDescription, setVDescription] = useState("");
  const [vTags, setVTags] = useState("");
  const [adminPinInput, setAdminPinInput] = useState(ads.adminPin || "998877");

  // Categories Tab internal states
  const [newCatInput, setNewCatInput] = useState("");
  const [editingCatIndex, setEditingCatIndex] = useState<number | null>(null);
  const [editingCatValue, setEditingCatValue] = useState("");

  // Sync default category when dynamic list loads
  useEffect(() => {
    if (categories && categories.length > 0 && !categories.includes(vCategory)) {
      setVCategory(categories[0]);
    }
  }, [categories]);

  // CPM settings state
  const [adsterraCpm, setAdsterraCpm] = useState(ads.adsterraCpm ?? 2.50);
  const [streamwishCpm, setStreamwishCpm] = useState(ads.streamwishCpm ?? 1.20);
  const [customAdsCpm, setCustomAdsCpm] = useState(ads.customAdsCpm ?? 1.80);

  // Owner settings state
  const [ownerEmail, setOwnerEmail] = useState(ads.ownerEmail || "tuntango79@gmail.com");

  // Ads Form state initialized from props
  const [topImg, setTopImg] = useState(ads.topBannerAd?.imageUrl || "");
  const [topLink, setTopLink] = useState(ads.topBannerAd?.linkUrl || "");
  const [topTitle, setTopTitle] = useState(ads.topBannerAd?.title || "");
  const [topEnabled, setTopEnabled] = useState(ads.topBannerAd?.enabled ?? true);

  const [inlineImg, setInlineImg] = useState(ads.inlineAd?.imageUrl || "");
  const [inlineLink, setInlineLink] = useState(ads.inlineAd?.linkUrl || "");
  const [inlineTitle, setInlineTitle] = useState(ads.inlineAd?.title || "");
  const [inlineEnabled, setInlineEnabled] = useState(ads.inlineAd?.enabled ?? true);

  const [downImg, setDownImg] = useState(ads.downloadAd?.imageUrl || "");
  const [downLink, setDownLink] = useState(ads.downloadAd?.linkUrl || "");
  const [downTitle, setDownTitle] = useState(ads.downloadAd?.title || "");
  const [downSec, setDownSec] = useState(ads.downloadAd?.countdownSec || 5);
  const [downEnabled, setDownEnabled] = useState(ads.downloadAd?.enabled ?? true);

  // Play Ad state
  const [playImg, setPlayImg] = useState(ads.playAd?.imageUrl || "");
  const [playLink, setPlayLink] = useState(ads.playAd?.linkUrl || "");
  const [playTitle, setPlayTitle] = useState(ads.playAd?.title || "");
  const [playSec, setPlaySec] = useState(ads.playAd?.countdownSec || 5);
  const [playEnabled, setPlayEnabled] = useState(ads.playAd?.enabled ?? true);

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  const handleVideoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vTitle || !vStreamwish) {
      alert("Title နှင့် Streamwish ID ဖြည့်သွင်းရန် လိုအပ်ပါသည်။");
      return;
    }

    const success = await onAddVideo({
      title: vTitle,
      streamwishId: vStreamwish,
      duration: vDuration,
      resolution: vResolution,
      views: vViews, // empty views triggers auto view generation on the server
      category: vCategory,
      thumbnailUrl: vThumbnail || `https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&auto=format&fit=crop&q=60`,
      downloadUrl: vDownload || "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      description: vDescription || "အထူးတင်ဆက်ထားသော ရုပ်ရှင်ဗီဒီယိုဖြစ်ပါသည်။ စိတ်ကြိုက်ဒေါင်းလုဒ်ဆွဲနိုင်ပါသည်။",
      tags: vTags || "video, play, free"
    });

    if (success) {
      showSuccess("ဗီဒီယိုအသစ်ကို အောင်မြင်စွာ တင်ပြီးပါပြီ! (Views အား အလိုအလျောက် သတ်မှတ်ပြီးဖြစ်ပါသည်)");
      setVTitle("");
      setVStreamwish("");
      setVThumbnail("");
      setVDownload("");
      setVDescription("");
      setVTags("");
      setVViews("");
    }
  };

  const handleAdsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const success = await onUpdateAds({
      ownerEmail: ownerEmail.trim(),
      topBannerAd: {
        imageUrl: topImg,
        linkUrl: topLink,
        title: topTitle,
        enabled: topEnabled
      },
      inlineAd: {
        imageUrl: inlineImg,
        linkUrl: inlineLink,
        title: inlineTitle,
        enabled: inlineEnabled
      },
      downloadAd: {
        imageUrl: downImg,
        linkUrl: downLink,
        title: downTitle,
        countdownSec: Number(downSec),
        enabled: downEnabled
      },
      playAd: {
        imageUrl: playImg,
        linkUrl: playLink,
        title: playTitle,
        countdownSec: Number(playSec),
        enabled: playEnabled
      },
      adsterraCpm: Number(adsterraCpm),
      streamwishCpm: Number(streamwishCpm),
      customAdsCpm: Number(customAdsCpm),
      adminPin: adminPinInput.trim()
    });

    if (success) {
      showSuccess("ကြော်ငြာစနစ်များနှင့် ပိုင်ရှင်အချက်အလက်များကို အောင်မြင်စွာ သိမ်းဆည်းပြီးပါပြီ!");
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-4 space-y-6">
      
      {/* Header with Title and Settings Switcher */}
      <div className="bg-linear-to-r from-amber-500 to-amber-600 rounded-2xl p-6 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-md">
        <div className="space-y-1">
          <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2">
            <Settings className="w-6 h-6 animate-spin" style={{ animationDuration: "12s" }} />
            <span>Area Hub - Admin Control Panel</span>
          </h2>
          <p className="text-xs text-amber-100">
            အပလီကေးရှင်းရှိ ဗီဒီယိုများနှင့် ကြော်ငြာများကို ဤနေရာတွင် စိတ်ကြိုက် ပြင်ဆင်စီမံနိုင်ပါသည်။
          </p>
        </div>
        
        {/* Navigation Tabs */}
        <div className="flex bg-white/10 rounded-xl p-1 gap-1 shrink-0 self-stretch md:self-auto">
          <button
            onClick={() => setActiveTab("videos")}
            className={`flex-1 md:flex-none px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "videos" ? "bg-white text-amber-700 shadow-xs" : "hover:bg-white/10"
            }`}
          >
            ဗီဒီယိုများ စီမံရန်
          </button>
          <button
            onClick={() => setActiveTab("ads")}
            className={`flex-1 md:flex-none px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "ads" ? "bg-white text-amber-700 shadow-xs" : "hover:bg-white/10"
            }`}
          >
            ကြော်ငြာစနစ် စီမံရန်
          </button>
          <button
            onClick={() => setActiveTab("categories")}
            className={`flex-1 md:flex-none px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "categories" ? "bg-white text-amber-700 shadow-xs" : "hover:bg-white/10"
            }`}
          >
            ကဏ္ဍများ စီမံရန်
          </button>
          
          <a
            href="/api/download-zip"
            download="areahub-project.zip"
            className="flex-1 md:flex-none px-4 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition-all flex items-center justify-center gap-1"
          >
            📥 Source Code (.ZIP) ရယူရန်
          </a>
        </div>
      </div>

      {/* Statistics Dashboard Bento Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-4 shadow-xs">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div className="text-left">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Total Users</p>
            <p className="text-xl font-bold text-gray-800 font-mono mt-0.5">{stats.totalUsers} ယောက်</p>
            <p className="text-[9px] text-gray-400 mt-0.5">စုစုပေါင်း အသုံးပြုသူစာရင်း</p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-4 shadow-xs">
          <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-green-600 shrink-0">
            <Activity className="w-6 h-6 animate-pulse" />
          </div>
          <div className="text-left">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Daily Active (DAU)</p>
            <p className="text-xl font-bold text-green-600 font-mono mt-0.5">{stats.dau} ယောက်</p>
            <p className="text-[9px] text-gray-400 mt-0.5">ယနေ့ ဝင်ရောက်သုံးစွဲသူအရေအတွက်</p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-4 shadow-xs">
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
            <DownloadCloud className="w-6 h-6" />
          </div>
          <div className="text-left">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Total Downloads</p>
            <p className="text-xl font-bold text-gray-800 font-mono mt-0.5">{stats.totalDownloads} ကြိမ်</p>
            <p className="text-[9px] text-gray-400 mt-0.5">ဗီဒီယိုဒေါင်းလုဒ်ဆွဲမှု စုစုပေါင်း</p>
          </div>
        </div>
      </div>

      {/* Monetization & Earnings Dashboard Section */}
      <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 space-y-4 shadow-xs text-left">
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-200 pb-3 gap-2">
          <div className="space-y-0.5">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
              <span>ကြော်ငြာဝင်ငွေနှင့် ဘဏ္ဍာရေးတွက်ချက်မှုပြခန်း (Ad Revenue & Financials)</span>
            </h3>
            <p className="text-[10px] text-gray-500 font-semibold">
              စနစ်ရှိ ကြော်ငြာများနှင့် ချိတ်ဆက်ထားသော ပလက်ဖောင်းများမှ ခန့်မှန်းရရှိသော ဝင်ငွေအသေးစိတ်ပြဇယား။
            </p>
          </div>
          <div className="self-start md:self-auto">
            <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-900 text-[10px] font-bold px-2.5 py-1 rounded-full font-mono">
              Live Estimated
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          
          {/* Card 1: Adsterra Popunder */}
          <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col justify-between shadow-xs relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 rounded-full translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform" />
            <div className="space-y-1">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Adsterra Earnings</span>
              <p className="text-xl font-extrabold text-blue-600 font-mono">
                ${(stats.adsterraEarnings ?? 0).toFixed(2)}
              </p>
              <p className="text-[10px] font-medium text-gray-500 leading-relaxed font-semibold">
                ≈ {((stats.adsterraEarnings ?? 0) * 4500).toLocaleString(undefined, {maximumFractionDigits: 0})} ကျပ်
              </p>
            </div>
            <div className="border-t border-gray-100 pt-2.5 mt-2.5 flex items-center justify-between text-[10px] text-gray-400 font-semibold">
              <span>Popunder Ads</span>
              <span className="text-blue-600 font-mono bg-blue-50 px-1.5 py-0.5 rounded text-[9px] font-bold">
                CPM: ${(stats.adsterraCpm ?? 2.50).toFixed(2)}
              </span>
            </div>
          </div>

          {/* Card 2: Streamwish Ads */}
          <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col justify-between shadow-xs relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-rose-500/5 rounded-full translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform" />
            <div className="space-y-1">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Streamwish Ads</span>
              <p className="text-xl font-extrabold text-rose-500 font-mono">
                ${(stats.streamwishEarnings ?? 0).toFixed(2)}
              </p>
              <p className="text-[10px] font-medium text-gray-500 leading-relaxed font-semibold">
                ≈ {((stats.streamwishEarnings ?? 0) * 4500).toLocaleString(undefined, {maximumFractionDigits: 0})} ကျပ်
              </p>
            </div>
            <div className="border-t border-gray-100 pt-2.5 mt-2.5 flex items-center justify-between text-[10px] text-gray-400 font-semibold">
              <span>Player Views</span>
              <span className="text-rose-600 font-mono bg-rose-50 px-1.5 py-0.5 rounded text-[9px] font-bold">
                CPM: ${(stats.streamwishCpm ?? 1.20).toFixed(2)}
              </span>
            </div>
          </div>

          {/* Card 3: Connected Direct Ads */}
          <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col justify-between shadow-xs relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 rounded-full translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform" />
            <div className="space-y-1">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Direct Sponsor Ads</span>
              <p className="text-xl font-extrabold text-emerald-600 font-mono">
                ${(stats.customAdsEarnings ?? 0).toFixed(2)}
              </p>
              <p className="text-[10px] font-medium text-gray-500 leading-relaxed font-semibold">
                ≈ {((stats.customAdsEarnings ?? 0) * 4500).toLocaleString(undefined, {maximumFractionDigits: 0})} ကျပ်
              </p>
            </div>
            <div className="border-t border-gray-100 pt-2.5 mt-2.5 flex items-center justify-between text-[10px] text-gray-400 font-semibold">
              <span>Banner & Popups</span>
              <span className="text-emerald-600 font-mono bg-emerald-50 px-1.5 py-0.5 rounded text-[9px] font-bold">
                CPM: ${(stats.customAdsCpm ?? 1.80).toFixed(2)}
              </span>
            </div>
          </div>

          {/* Card 4: Total Revenue (Gold Glow highlight!) */}
          <div className="bg-linear-to-br from-amber-500 to-amber-600 text-white border border-amber-600 rounded-xl p-4 flex flex-col justify-between shadow-md relative overflow-hidden group">
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="space-y-1">
              <span className="text-[9px] font-bold text-amber-100 uppercase tracking-wider block">စုစုပေါင်း ခန့်မှန်းရရှိငွေ (Total Revenue)</span>
              <p className="text-2xl font-extrabold font-mono tracking-tight text-white drop-shadow-xs">
                ${(stats.totalEarnings ?? 0).toFixed(2)}
              </p>
              <p className="text-xs font-bold text-amber-50 leading-relaxed">
                ≈ {((stats.totalEarnings ?? 0) * 4500).toLocaleString(undefined, {maximumFractionDigits: 0})} ကျပ်
              </p>
            </div>
            <div className="border-t border-amber-400/40 pt-2.5 mt-2.5 flex items-center justify-between text-[10px] text-amber-100 font-semibold">
              <span>1 USD ≈ 4,500 MMK</span>
              <span className="bg-white/20 text-white px-2 py-0.5 rounded-full text-[9px] font-bold font-mono">
                Total Net
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Success Notification Alert */}
      {successMsg && (
        <div className="p-4 bg-green-50 border border-green-100 text-green-700 rounded-xl text-xs font-bold flex items-center gap-2 shadow-xs animate-in fade-in duration-200">
          <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* --- Tab 1: Video Uploads & Listing --- */}
      {activeTab === "videos" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Block: Add Video Form (1 col span on lg) */}
          <div className="lg:col-span-1 bg-white border border-gray-200 rounded-2xl p-5 space-y-4 shadow-xs h-fit">
            <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1.5 border-b border-gray-100 pb-2.5">
              <PlusCircle className="w-4 h-4 text-amber-600" />
              <span>ဗီဒီယိုအသစ် တင်ရန်</span>
            </h3>

            <form onSubmit={handleVideoSubmit} className="space-y-4 text-xs font-medium text-gray-700">
              <div className="space-y-1">
                <label className="block font-semibold">ဗီဒီယို ခေါင်းစဉ် (Title) *</label>
                <input
                  type="text"
                  required
                  value={vTitle}
                  onChange={(e) => setVTitle(e.target.value)}
                  placeholder="ဥပမာ: young boy's love"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-amber-500 bg-gray-50/50 focus:bg-white transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-semibold">Streamwish Embed ID *</label>
                <input
                  type="text"
                  required
                  value={vStreamwish}
                  onChange={(e) => setVStreamwish(e.target.value)}
                  placeholder="ဥပမာ: 8u0f1e0m0z6p"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-amber-500 bg-gray-50/50 focus:bg-white transition-all"
                />
                <span className="text-[10px] text-gray-400 block">
                  Streamwish embed link ရှိ ID ကို ထည့်ပါ (https://streamwish.to/e/[ID])
                </span>
              </div>

              <div className="space-y-1">
                <label className="block font-semibold flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5 text-gray-400" />
                  ဗီဒီယိုဖော်ပြချက် (Description)
                </label>
                <textarea
                  value={vDescription}
                  onChange={(e) => setVDescription(e.target.value)}
                  placeholder="ဒီဗီဒီယိုနဲ့ ပတ်သက်တဲ့ အသေးစိတ်ဖော်ပြချက် ရေးသားရန်..."
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-amber-500 bg-gray-50/50 focus:bg-white transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-semibold flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5 text-gray-400" />
                  ရှာဖွေရေး တဂ်များ (Tags - ကော်မာခြားပါ)
                </label>
                <input
                  type="text"
                  value={vTags}
                  onChange={(e) => setVTags(e.target.value)}
                  placeholder="love, romance, nature, solo, active"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-amber-500 bg-gray-50/50 focus:bg-white transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block font-semibold">ကြာချိန် (Duration)</label>
                  <input
                    type="text"
                    value={vDuration}
                    onChange={(e) => setVDuration(e.target.value)}
                    placeholder="20:00min"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-amber-500 bg-gray-50/50 focus:bg-white transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-semibold">ကြည်လင်မှု (Resolution)</label>
                  <select
                    value={vResolution}
                    onChange={(e) => setVResolution(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-amber-500 bg-gray-50/50 focus:bg-white transition-all"
                  >
                    <option value="1080p">1080p</option>
                    <option value="720p">720p</option>
                    <option value="480p">480p</option>
                    <option value="360p">360p</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block font-semibold">Views (ချန်ထားပါက Auto) *</label>
                  <input
                    type="text"
                    value={vViews}
                    onChange={(e) => setVViews(e.target.value)}
                    placeholder="e.g. 150k views (သို့မဟုတ် ချန်ထားပါ)"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-amber-500 bg-gray-50/50 focus:bg-white transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-semibold">အမျိုးအစား (Category)</label>
                  <select
                    value={vCategory}
                    onChange={(e) => setVCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-amber-500 bg-gray-50/50 focus:bg-white transition-all"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block font-semibold">Thumbnail ပုံလင့်ခ် (Image URL)</label>
                <input
                  type="url"
                  value={vThumbnail}
                  onChange={(e) => setVThumbnail(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-amber-500 bg-gray-50/50 focus:bg-white transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-semibold">ဒေါင်းလုဒ်လင့်ခ် (Download URL)</label>
                <input
                  type="url"
                  value={vDownload}
                  onChange={(e) => setVDownload(e.target.value)}
                  placeholder="တိုက်ရိုက်ဒေါင်းလုဒ်လင့်ခ် ထည့်ရန်"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-amber-500 bg-gray-50/50 focus:bg-white transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-2.5 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1 shadow-md shadow-amber-100"
              >
                <PlusCircle className="w-4 h-4" />
                <span>တင်မည်</span>
              </button>
            </form>
          </div>

          {/* Right Block: Active Video List & Deletions (2 cols span on lg) */}
          <div className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl p-5 space-y-4 shadow-xs flex flex-col">
            <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1.5 border-b border-gray-100 pb-2.5 shrink-0">
              <Film className="w-4 h-4 text-amber-600 animate-pulse" />
              <span>လက်ရှိတင်ထားသော ဗီဒီယိုများ ({videos.length})</span>
            </h3>

            <div className="overflow-y-auto max-h-[500px] pr-1 space-y-3 flex-1 scrollbar-thin">
              {videos.length > 0 ? (
                videos.map((vid) => (
                  <div
                    key={vid.id}
                    className="border border-gray-100 rounded-xl p-3 flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-16 h-10 rounded-md bg-gray-100 overflow-hidden shrink-0 relative">
                        <img
                          src={vid.thumbnailUrl}
                          alt={vid.title}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute bottom-0 right-0 bg-black/60 text-[8px] px-1 text-white rounded">
                          {vid.resolution}
                        </span>
                      </div>
                      <div className="min-w-0 text-left">
                        <h4 className="text-xs font-bold text-gray-800 line-clamp-1">
                          {vid.title}
                        </h4>
                        <p className="text-[10px] text-gray-400 font-semibold mt-0.5 font-mono">
                          Category: {vid.category} | Duration: {vid.duration} | Views: {vid.viewsCount || vid.views || "0"} | Downloads: {vid.downloadCount || 0} ကြိမ်
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        if (confirm("ဤဗီဒီယိုကို အပြီးတိုင် ဖျက်ပစ်မည်လား?")) {
                          onDeleteVideo(vid.id);
                          showSuccess("ဗီဒီယိုကို အောင်မြင်စွာ ဖျက်ပစ်လိုက်ပါပြီ!");
                        }
                      }}
                      className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 hover:text-rose-700 transition-colors cursor-pointer shrink-0"
                      title="ဗီဒီယိုဖျက်ရန်"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-gray-400">
                  တင်ထားသော ဗီဒီယိုများ မရှိသေးပါ။
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- Tab 2: Ads Customizer Configuration --- */}
      {activeTab === "ads" && (
        <form onSubmit={handleAdsSubmit} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs space-y-6 text-xs text-gray-700 font-medium">
          
          <div className="border-b border-gray-100 pb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
              <Megaphone className="w-4 h-4 text-amber-600 animate-bounce" style={{ animationDuration: '3s' }} />
              <span>ကြော်ငြာစနစ်များ စိတ်ကြိုက်ပြောင်းလဲရန်</span>
            </h3>
            <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
              LIVE EDITING
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* AD 1: Top Header Banner Ad */}
            <div className="border border-gray-100 rounded-xl p-4 space-y-4 bg-gray-50/50">
              <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                <span className="font-bold text-indigo-800 flex items-center gap-1">
                  <Sparkles className="w-4 h-4" />
                  Top Header Ad
                </span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={topEnabled}
                    onChange={(e) => setTopEnabled(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-7 h-4 bg-gray-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-amber-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-amber-600"></div>
                </label>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="block font-semibold">ကြော်ငြာစာသား (Ad Title/Text)</label>
                  <textarea
                    value={topTitle}
                    onChange={(e) => setTopTitle(e.target.value)}
                    rows={2}
                    className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg outline-none focus:border-amber-500"
                    placeholder="Ad message text..."
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-semibold">ပုံလင့်ခ် (Banner Image URL)</label>
                  <input
                    type="url"
                    value={topImg}
                    onChange={(e) => setTopImg(e.target.value)}
                    className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg outline-none focus:border-amber-500"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-semibold">ရည်ညွှန်းလင့်ခ် (Destination Link URL)</label>
                  <input
                    type="url"
                    value={topLink}
                    onChange={(e) => setTopLink(e.target.value)}
                    className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg outline-none focus:border-amber-500"
                    placeholder="https://advertiser.com"
                  />
                </div>
              </div>
            </div>

            {/* AD 2: Inline Grid Ad */}
            <div className="border border-gray-100 rounded-xl p-4 space-y-4 bg-gray-50/50">
              <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                <span className="font-bold text-pink-800 flex items-center gap-1">
                  <Link className="w-4 h-4" />
                  Inline Grid Ad (အမြဲပေါ်)
                </span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inlineEnabled}
                    onChange={(e) => setInlineEnabled(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-7 h-4 bg-gray-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-amber-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-amber-600"></div>
                </label>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="block font-semibold">ကြော်ငြာစာသား (Ad Title/Text)</label>
                  <textarea
                    value={inlineTitle}
                    onChange={(e) => setInlineTitle(e.target.value)}
                    rows={2}
                    className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg outline-none focus:border-amber-500"
                    placeholder="Ad message text..."
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-semibold">ပုံလင့်ခ် (Banner Image URL)</label>
                  <input
                    type="url"
                    value={inlineImg}
                    onChange={(e) => setInlineImg(e.target.value)}
                    className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg outline-none focus:border-amber-500"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-semibold">ရည်ညွှန်းလင့်ခ် (Destination Link URL)</label>
                  <input
                    type="url"
                    value={inlineLink}
                    onChange={(e) => setInlineLink(e.target.value)}
                    className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg outline-none focus:border-amber-500"
                    placeholder="https://advertiser.com"
                  />
                </div>
              </div>
            </div>

            {/* AD 3: Download Countdown Popup Ad */}
            <div className="border border-gray-100 rounded-xl p-4 space-y-4 bg-gray-50/50">
              <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                <span className="font-bold text-amber-800 flex items-center gap-1">
                  <Clock className="w-4 h-4 animate-bounce" />
                  Download 5s Countdown Ad
                </span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={downEnabled}
                    onChange={(e) => setDownEnabled(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-7 h-4 bg-gray-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-amber-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-amber-600"></div>
                </label>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="block font-semibold">စောင့်ဆိုင်းချိန် (Countdown Seconds)</label>
                  <input
                    type="number"
                    min="1"
                    max="60"
                    value={downSec}
                    onChange={(e) => setDownSec(Number(e.target.value))}
                    className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg outline-none focus:border-amber-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-semibold">ကြော်ငြာစာသား (Ad Title/Text)</label>
                  <textarea
                    value={downTitle}
                    onChange={(e) => setDownTitle(e.target.value)}
                    rows={2}
                    className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg outline-none focus:border-amber-500"
                    placeholder="Ad message text..."
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-semibold">ပုံလင့်ခ် (Banner Image URL)</label>
                  <input
                    type="url"
                    value={downImg}
                    onChange={(e) => setDownImg(e.target.value)}
                    className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg outline-none focus:border-amber-500"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-semibold">ရည်ညွှန်းလင့်ခ် (Destination Link URL)</label>
                  <input
                    type="url"
                    value={downLink}
                    onChange={(e) => setDownLink(e.target.value)}
                    className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg outline-none focus:border-amber-500"
                    placeholder="https://advertiser.com"
                  />
                </div>
              </div>
            </div>

            {/* AD 4: Play Pre-roll 5s Ad */}
            <div className="border border-gray-100 rounded-xl p-4 space-y-4 bg-gray-50/50">
              <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                <span className="font-bold text-amber-800 flex items-center gap-1">
                  <Film className="w-4 h-4 animate-bounce" />
                  Play Video Pre-roll 5s Ad (ဗီဒီယိုဖွင့်ချိန်ကြော်ငြာ)
                </span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={playEnabled}
                    onChange={(e) => setPlayEnabled(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-7 h-4 bg-gray-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-amber-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-amber-600"></div>
                </label>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="block font-semibold">စောင့်ဆိုင်းချိန် (Countdown Seconds)</label>
                  <input
                    type="number"
                    min="1"
                    max="60"
                    value={playSec}
                    onChange={(e) => setPlaySec(Number(e.target.value))}
                    className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg outline-none focus:border-amber-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-semibold">ကြော်ငြာစာသား (Ad Title/Text)</label>
                  <textarea
                    value={playTitle}
                    onChange={(e) => setPlayTitle(e.target.value)}
                    rows={2}
                    className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg outline-none focus:border-amber-500"
                    placeholder="Ad message text..."
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-semibold">ပုံလင့်ခ် (Ad Image URL)</label>
                  <input
                    type="url"
                    value={playImg}
                    onChange={(e) => setPlayImg(e.target.value)}
                    className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg outline-none focus:border-amber-500"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-semibold">ရည်ညွှန်းလင့်ခ် (Destination Link URL)</label>
                  <input
                    type="url"
                    value={playLink}
                    onChange={(e) => setPlayLink(e.target.value)}
                    className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg outline-none focus:border-amber-500"
                    placeholder="https://advertiser.com"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* CPM RATE SETTINGS */}
          <div className="bg-slate-50 border border-gray-200 rounded-2xl p-5 space-y-4 text-left">
            <h4 className="text-xs font-bold text-gray-800 flex items-center gap-1.5 border-b border-gray-100 pb-2">
              <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
              <span>Ad Monetization CPM Rate Configurations (ကြော်ငြာဝင်ငွေနှုန်းထားများ သတ်မှတ်ရန်)</span>
            </h4>
            <p className="text-[10px] text-gray-500 leading-relaxed font-semibold">
              အောက်ပါကွက်လပ်များတွင် CPM (ကြည့်ရှုသူ ၁၀၀၀ ရှိလျှင်ရမည့် ဒေါ်လာနှုန်းထား) များကို စိတ်ကြိုက် ပြင်ဆင်နိုင်ပါသည်။ ၎င်းနှုန်းထားများအပေါ် မူတည်၍ ဝင်ငွေများကို အချိန်နှင့်တပြေးညီ တွက်ချက်ပြသပေးမည် ဖြစ်ပါသည်။
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-700">Adsterra Popunder CPM ($)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0.1"
                  required
                  value={adsterraCpm}
                  onChange={(e) => setAdsterraCpm(Number(e.target.value))}
                  placeholder="e.g. 2.50"
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-400 text-xs text-gray-800 font-mono font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-700">Streamwish Video Player CPM ($)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0.1"
                  required
                  value={streamwishCpm}
                  onChange={(e) => setStreamwishCpm(Number(e.target.value))}
                  placeholder="e.g. 1.20"
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-400 text-xs text-gray-800 font-mono font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-700">Direct Sponsor Ads CPM ($)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0.1"
                  required
                  value={customAdsCpm}
                  onChange={(e) => setCustomAdsCpm(Number(e.target.value))}
                  placeholder="e.g. 1.80"
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-400 text-xs text-gray-800 font-mono font-bold"
                />
              </div>
            </div>
          </div>

          {/* OWNER ACCESS CONTROLLER */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-3">
            <h4 className="text-xs font-bold text-amber-800 flex items-center gap-1.5">
              <Mail className="w-4 h-4" />
              <span>Owner Access Control Settings (ပိုင်ရှင်အီးမေးလ်နှင့် လုံခြုံရေးသော့ သတ်မှတ်ရန်)</span>
            </h4>
            <p className="text-[10px] text-amber-700 leading-relaxed font-semibold">
              ဤနေရာတွင် သတ်မှတ်ထားသော Gmail အီးမေးလ်ရှိသူသာလျှင် Admin Control Panel သို့ ဝင်ရောက်နိုင်ခွင့်ရှိမည် ဖြစ်ပါသည်။ ၎င်းအပြင် စနစ်တစ်ခုလုံး၏ APIs များကို လုံခြုံရေးသော့ဖြင့် ကာကွယ်ထားပါသည်။
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1 text-left">
                <label className="block font-bold text-amber-800">Owner Gmail Address</label>
                <input
                  type="email"
                  required
                  value={ownerEmail}
                  onChange={(e) => setOwnerEmail(e.target.value)}
                  placeholder="e.g. owner@gmail.com"
                  className="w-full px-3 py-2 bg-white border border-amber-300 rounded-xl outline-none focus:ring-2 focus:ring-amber-400 text-xs text-gray-800 font-mono font-bold"
                />
              </div>

              <div className="space-y-1 text-left">
                <label className="block font-bold text-amber-800">Admin Security PIN (အက်ဒမင် လုံခြုံရေးသော့)</label>
                <input
                  type="text"
                  required
                  maxLength={15}
                  value={adminPinInput}
                  onChange={(e) => setAdminPinInput(e.target.value)}
                  placeholder="e.g. 998877"
                  className="w-full px-3 py-2 bg-white border border-amber-300 rounded-xl outline-none focus:ring-2 focus:ring-amber-400 text-xs text-gray-800 font-mono font-bold"
                />
                <p className="text-[9px] text-amber-700 font-medium">စနစ်အား ဟက်ကာများရန်မှ တားဆီးရန် ဤသော့နံပါတ်ကို လုံခြုံအောင်ထားပါ။ (Default: 998877)</p>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full max-w-xs mx-auto block bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 rounded-xl transition-colors cursor-pointer text-center"
          >
            ကြော်ငြာစနစ်များနှင့် ပိုင်ရှင်အီးမေးလ်ကို သိမ်းဆည်းမည်
          </button>
        </form>
      )}

      {/* --- Tab 3: Categories Manager --- */}
      {activeTab === "categories" && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs space-y-6">
          <div className="border-b border-gray-100 pb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
              <Tag className="w-4 h-4 text-indigo-600" />
              <span>ကဏ္ဍများ စီမံခန့်ခွဲရန် (Manage Categories)</span>
            </h3>
            <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
              Category Settings
            </span>
          </div>

          {/* Add Category Section */}
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!newCatInput.trim()) return;
              const normalized = newCatInput.trim();
              if (categories.some((c) => c.toLowerCase() === normalized.toLowerCase())) {
                alert("ဤကဏ္ဍသည် ရှိနှင့်ပြီးသား ဖြစ်ပါသည်။ (Category already exists!)");
                return;
              }
              const updated = [...categories, normalized];
              const ok = await onUpdateCategories(updated);
              if (ok) {
                setNewCatInput("");
                showSuccess("ကဏ္ဍအသစ်ကို အောင်မြင်စွာ ထည့်သွင်းပြီးပါပြီ!");
              }
            }}
            className="flex items-center gap-2 max-w-md text-xs font-semibold"
          >
            <input
              type="text"
              required
              placeholder="ကဏ္ဍအမည်သစ် (e.g. Action, Romance)"
              value={newCatInput}
              onChange={(e) => setNewCatInput(e.target.value)}
              className="flex-1 px-3 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-xs text-gray-800 font-bold"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 shrink-0"
            >
              <PlusCircle className="w-4 h-4" />
              <span>ထည့်သွင်းမည် (Add)</span>
            </button>
          </form>

          {/* Category List */}
          <div className="border border-gray-100 rounded-xl overflow-hidden divide-y divide-gray-100">
            {categories && categories.length > 0 ? (
              categories.map((cat, index) => (
                <div key={cat} className="flex items-center justify-between p-3 hover:bg-slate-50 transition-colors gap-4">
                  {editingCatIndex === index ? (
                    <div className="flex-1 flex items-center gap-2">
                      <input
                        type="text"
                        value={editingCatValue}
                        onChange={(e) => setEditingCatValue(e.target.value)}
                        className="flex-1 max-w-xs px-2.5 py-1 bg-white border border-indigo-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-xs font-semibold text-gray-800"
                        autoFocus
                      />
                      <button
                        type="button"
                        onClick={async () => {
                          const normalized = editingCatValue.trim();
                          if (!normalized) return;
                          if (normalized === cat) {
                            setEditingCatIndex(null);
                            return;
                          }
                          const updated = [...categories];
                          updated[index] = normalized;
                          const ok = await onUpdateCategories(updated);
                          if (ok) {
                            setEditingCatIndex(null);
                            showSuccess("ကဏ္ဍအမည်ကို အောင်မြင်စွာ ပြောင်းလဲပြီးပါပြီ!");
                          }
                        }}
                        className="px-2 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingCatIndex(null)}
                        className="px-2 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs font-bold text-gray-700 font-mono">{cat}</span>
                  )}

                  <div className="flex items-center gap-1 shrink-0">
                    {/* Move Up */}
                    <button
                      type="button"
                      onClick={async () => {
                        if (index === 0) return;
                        const updated = [...categories];
                        const temp = updated[index];
                        updated[index] = updated[index - 1];
                        updated[index - 1] = temp;
                        const ok = await onUpdateCategories(updated);
                        if (ok) {
                          showSuccess("ကဏ္ဍများ အစီအစဉ် ပြောင်းလဲပြီးပါပြီ!");
                        }
                      }}
                      disabled={index === 0}
                      className="p-1 rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-30 cursor-pointer"
                      title="Move Up"
                    >
                      ▲
                    </button>
                    
                    {/* Move Down */}
                    <button
                      type="button"
                      onClick={async () => {
                        if (index === categories.length - 1) return;
                        const updated = [...categories];
                        const temp = updated[index];
                        updated[index] = updated[index + 1];
                        updated[index + 1] = temp;
                        const ok = await onUpdateCategories(updated);
                        if (ok) {
                          showSuccess("ကဏ္ဍများ အစီအစဉ် ပြောင်းလဲပြီးပါပြီ!");
                        }
                      }}
                      disabled={index === categories.length - 1}
                      className="p-1 rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-30 cursor-pointer"
                      title="Move Down"
                    >
                      ▼
                    </button>

                    {/* Edit */}
                    {editingCatIndex !== index && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCatIndex(index);
                          setEditingCatValue(cat);
                        }}
                        className="px-2 py-1 bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200 rounded-lg text-[10px] font-bold transition-colors cursor-pointer"
                      >
                        ပြင်မည် (Edit)
                      </button>
                    )}

                    {/* Delete */}
                    <button
                      type="button"
                      onClick={async () => {
                        if (confirm(`"${cat}" ကဏ္ဍကို ဖျက်ပစ်ရန် သေချာပါသလား?`)) {
                          const updated = categories.filter((c) => c !== cat);
                          const ok = await onUpdateCategories(updated);
                          if (ok) {
                            showSuccess("ကဏ္ဍကို အောင်မြင်စွာ ဖျက်သိမ်းပြီးပါပြီ!");
                          }
                        }
                      }}
                      className="p-1 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                      title="Delete Category"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-gray-400 text-xs">
                ဖန်တီးထားသော ကဏ္ဍများ မရှိသေးပါ။
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
