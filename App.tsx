import React, { useState, useEffect } from "react";
import { Video, AdSettings, UserSession } from "./types";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import VideoCard from "./components/VideoCard";
import InlineAd from "./components/InlineAd";
import VideoDetail from "./components/VideoDetail";
import FavoritesPage from "./components/FavoritesPage";
import DownloadsPage from "./components/DownloadsPage";
import AdminPanel from "./components/AdminPanel";
import GoogleLoginModal from "./components/GoogleLoginModal";
import DownloadAdModal from "./components/DownloadAdModal";
import { Sparkles, Compass, AlertCircle, Heart, ShieldCheck, HeartCrack, ChevronRight, ShieldAlert } from "lucide-react";

export default function App() {
  // Page/Routing States
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [currentVideo, setCurrentVideo] = useState<Video | null>(null);
  
  // Data States
  const [videos, setVideos] = useState<Video[]>([]);
  const [ads, setAds] = useState<AdSettings | null>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Storage / Session States
  const [favorites, setFavorites] = useState<Video[]>(() => {
    const saved = localStorage.getItem("ah_favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const [downloads, setDownloads] = useState<{ video: Video; downloadedAt: string }[]>(() => {
    const saved = localStorage.getItem("ah_downloads");
    return saved ? JSON.parse(saved) : [];
  });

  const [session, setSession] = useState<UserSession>(() => {
    const saved = localStorage.getItem("ah_session");
    return saved ? JSON.parse(saved) : { email: "", name: "", avatar: "", loggedIn: false };
  });

  // Modal / Toggle States
  const [showSidebar, setShowSidebar] = useState<boolean>(false);
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);
  const [showDownloadAdModal, setShowDownloadAdModal] = useState<boolean>(false);
  const [downloadTargetVideo, setDownloadTargetVideo] = useState<Video | null>(null);

  // Security & Admin Authentication PIN states
  const [verifiedAdminPin, setVerifiedAdminPin] = useState<string>(() => {
    return sessionStorage.getItem("verified_admin_pin") || "";
  });
  const [pinInput, setPinInput] = useState<string>("");
  const [pinError, setPinError] = useState<string>("");
  const [isCheckingPin, setIsCheckingPin] = useState<boolean>(false);
  const [pinAttempts, setPinAttempts] = useState<number>(0);
  const [pinLockoutTime, setPinLockoutTime] = useState<number>(0);

  // Timer countdown effect for brute force block
  useEffect(() => {
    if (pinLockoutTime > 0) {
      const interval = setInterval(() => {
        if (Date.now() >= pinLockoutTime) {
          setPinLockoutTime(0);
          setPinError("");
          setPinAttempts(0);
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [pinLockoutTime]);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem("ah_favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("ah_downloads", JSON.stringify(downloads));
  }, [downloads]);

  useEffect(() => {
    localStorage.setItem("ah_session", JSON.stringify(session));
  }, [session]);

  // Fetch initial data from Express Backend API
  const fetchVideos = async () => {
    try {
      const res = await fetch("/api/videos");
      if (res.ok) {
        const data = await res.json();
        setVideos(data);
      }
    } catch (err) {
      console.error("Error fetching videos:", err);
    }
  };

  const fetchAds = async () => {
    try {
      const res = await fetch("/api/ads");
      if (res.ok) {
        const data = await res.json();
        setAds(data);
      }
    } catch (err) {
      console.error("Error fetching ads:", err);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/categories");
      if (res.ok) {
        const data = await res.json();
        setCategories(data);
      }
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  useEffect(() => {
    fetchVideos();
    fetchAds();
    fetchCategories();
  }, []);

  // Check URL parameters for direct video deep linking
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const videoId = params.get("video");
    if (videoId && videos.length > 0) {
      const target = videos.find((v) => v.id === videoId);
      if (target) {
        setCurrentVideo(target);
        setCurrentPage("video-detail");
      }
    }
  }, [videos]);

  // Protect "admin" page from non-admins and handle "/admin" URL routing
  useEffect(() => {
    const isOwner = session.loggedIn && session.email.toLowerCase() === (ads?.ownerEmail || "tuntango79@gmail.com").toLowerCase();
    
    if (window.location.pathname === "/admin" || window.location.pathname === "/admin/") {
      if (isOwner) {
        if (currentPage !== "admin") {
          setCurrentPage("admin");
          setCurrentVideo(null);
        }
      } else {
        // Redirect non-admin to home
        window.history.replaceState({}, "", "/");
        setCurrentPage("home");
      }
    } else if (currentPage === "admin" && !isOwner) {
      setCurrentPage("home");
    }
  }, [currentPage, session, ads]);

  // --- Actions & API Communications ---

  const handleAddVideo = async (videoData: Partial<Video>): Promise<boolean> => {
    try {
      const res = await fetch("/api/videos", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "x-admin-pin": verifiedAdminPin
        },
        body: JSON.stringify(videoData),
      });
      if (res.ok) {
        await fetchVideos();
        return true;
      }
    } catch (err) {
      console.error("Error adding video:", err);
    }
    return false;
  };

  const handleDeleteVideo = async (id: string) => {
    try {
      const res = await fetch(`/api/videos/${id}`, { 
        method: "DELETE",
        headers: {
          "x-admin-pin": verifiedAdminPin
        }
      });
      if (res.ok) {
        await fetchVideos();
        // Remove from current video view if active
        if (currentVideo?.id === id) {
          setCurrentVideo(null);
          setCurrentPage("home");
        }
        // Remove from favorites/downloads
        setFavorites((prev) => prev.filter((v) => v.id !== id));
      }
    } catch (err) {
      console.error("Error deleting video:", err);
    }
  };

  const handleUpdateAds = async (adsData: Partial<AdSettings>): Promise<boolean> => {
    try {
      const res = await fetch("/api/ads", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "x-admin-pin": verifiedAdminPin
        },
        body: JSON.stringify(adsData),
      });
      if (res.ok) {
        await fetchAds();
        return true;
      }
    } catch (err) {
      console.error("Error updating ads:", err);
    }
    return false;
  };

  const handleUpdateCategories = async (updatedCategories: string[]): Promise<boolean> => {
    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-pin": verifiedAdminPin
        },
        body: JSON.stringify({ categories: updatedCategories })
      });
      if (res.ok) {
        await fetchCategories();
        return true;
      }
    } catch (err) {
      console.error("Error updating categories:", err);
    }
    return false;
  };

  const handleVerifyPin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pinLockoutTime > 0 && Date.now() < pinLockoutTime) {
      setPinError(`စပမ်းမဖြစ်စေရန် ခေတ္တစောင့်ဆိုင်းပေးပါဦး။`);
      return;
    }

    setIsCheckingPin(true);
    setPinError("");

    try {
      const res = await fetch("/api/stats", {
        headers: {
          "x-admin-pin": pinInput
        }
      });

      if (res.ok) {
        setVerifiedAdminPin(pinInput);
        sessionStorage.setItem("verified_admin_pin", pinInput);
        setPinError("");
        setPinAttempts(0);
      } else {
        const nextAttempts = pinAttempts + 1;
        setPinAttempts(nextAttempts);
        if (nextAttempts >= 5) {
          const unlockTime = Date.now() + 30000; // 30 sec lockout
          setPinLockoutTime(unlockTime);
          setPinError("Security Warning: တိုင်ပတ်မှု ၅ ကြိမ်ထက်ကျော်သဖြင့် ၃၀ စက္ကန့် ခေတ္တပိတ်ဆို့ထားပါသည်။ (Locked for 30s due to many failed attempts)");
        } else {
          setPinError(`Security PIN အမှားဖြစ်နေပါသည်။ ကျန်ရှိသော အကြိမ်ရေ: ${5 - nextAttempts} ကြိမ် (Wrong PIN. Attempts remaining: ${5 - nextAttempts})`);
        }
      }
    } catch (err) {
      setPinError("ဆာဗာနှင့် ချိတ်ဆက်မှု မအောင်မြင်ပါ။ (Server connection failed)");
    } finally {
      setIsCheckingPin(false);
    }
  };

  // --- Interaction Logics ---

  const handleFavoriteToggle = (video: Video) => {
    const isFav = favorites.some((v) => v.id === video.id);
    if (isFav) {
      setFavorites((prev) => prev.filter((v) => v.id !== video.id));
    } else {
      setFavorites((prev) => [...prev, video]);
    }
  };

  const handleDownloadClick = (video: Video) => {
    // 1. To download, the user must be logged in with Google/Gmail Account
    if (!session.loggedIn) {
      setDownloadTargetVideo(video); // save context
      setShowLoginModal(true);
      return;
    }

    // 2. Open countdown sponsor advertisement popups
    setDownloadTargetVideo(video);
    setShowDownloadAdModal(true);
  };

  const handleLoginSuccess = (user: UserSession) => {
    setSession(user);
    showNotification(`မင်္ဂလာပါ ${user.name}! Login ဝင်ရောက်ခြင်း အောင်မြင်ပါသည်။`);
    
    // Resume download workflow if target was pre-selected
    if (downloadTargetVideo) {
      setTimeout(() => {
        setShowDownloadAdModal(true);
      }, 500);
    }
  };

  const handleLogout = () => {
    setSession({ email: "", name: "", avatar: "", loggedIn: false });
    showNotification("လော့ဂ်အောက် ထွက်လိုက်ပါပြီ။");
  };

  const handleDownloadStarted = (video: Video) => {
    // Register item to completed list
    const exists = downloads.some((d) => d.video.id === video.id);
    if (!exists) {
      setDownloads((prev) => [
        { video, downloadedAt: new Date().toISOString() },
        ...prev,
      ]);
    }
  };

  const showNotification = (msg: string) => {
    alert(msg);
  };

  // --- Helper Filters ---

  const filteredVideos = videos.filter((video) => {
    const matchesCategory =
      selectedCategory === "All" ||
      video.category.toLowerCase() === selectedCategory.toLowerCase();
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      video.title.toLowerCase().includes(query) ||
      video.category.toLowerCase().includes(query) ||
      (video.description && video.description.toLowerCase().includes(query)) ||
      (video.tags && video.tags.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  });

  const isFavorited = (video: Video) => favorites.some((v) => v.id === video.id);

  // Split videos to inject inline ads midway inside home list
  const getVideosWithInjectedAds = () => {
    const result: (Video | { isAdPlaceholder: boolean })[] = [];
    filteredVideos.forEach((video, index) => {
      result.push(video);
      // Inject inline banner ad after every 4th card
      if ((index + 1) % 4 === 0 && ads?.inlineAd?.enabled) {
        result.push({ isAdPlaceholder: true });
      }
    });
    return result;
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-gray-800 flex flex-col font-sans antialiased">
      
      {/* Top Header Section */}
      <Header
        onMenuToggle={() => setShowSidebar(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        session={session}
        onLoginClick={() => {
          setDownloadTargetVideo(null);
          setShowLoginModal(true);
        }}
        onLogoutClick={handleLogout}
        onNavigate={(page) => {
          setCurrentPage(page);
          setCurrentVideo(null);
        }}
        currentPage={currentPage}
        showAdminButton={session.loggedIn && session.email.toLowerCase() === (ads?.ownerEmail || "tuntango79@gmail.com").toLowerCase()}
      />

      {/* Slideout Sidebar drawer */}
      <Sidebar
        isOpen={showSidebar}
        onClose={() => setShowSidebar(false)}
        currentPage={currentPage}
        onNavigate={(page) => {
          setCurrentPage(page);
          setCurrentVideo(null);
        }}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        session={session}
        onLoginClick={() => setShowLoginModal(true)}
        showAdminButton={session.loggedIn && session.email.toLowerCase() === (ads?.ownerEmail || "tuntango79@gmail.com").toLowerCase()}
        categories={categories}
      />

      {/* Primary Page Canvas Switcher */}
      <main className="flex-1 pb-16">
        
        {/* --- PAGE: Home --- */}
        {currentPage === "home" && !currentVideo && (
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-6">
            
            {/* Sticky Top Banner Sponsor space */}
            {ads?.topBannerAd?.enabled && (
              <div className="sticky top-14 md:top-16 z-20 bg-slate-50/95 py-2 backdrop-blur-md rounded-2xl shadow-xs transition-all">
                <InlineAd ad={ads.topBannerAd} type="top" />
              </div>
            )}

            {/* Title Category Indicator */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-3">
              <div className="text-left">
                <h2 className="text-base font-bold text-gray-800 uppercase tracking-widest flex items-center gap-1.5">
                  <Compass className="w-5 h-5 text-indigo-600 animate-spin" style={{ animationDuration: "15s" }} />
                  <span>{selectedCategory} Category Videos</span>
                </h2>
                <p className="text-[11px] text-gray-400 font-semibold mt-0.5">
                  Area Hub မှ စိတ်ဝင်စားဖွယ်ရာ ဗီဒီယိုများကို အခမဲ့ ဒေါင်းဆွဲကြည့်ရှုနိုင်ပါသည်
                </p>
              </div>

              {/* Pill filter shortcut row */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
                {["All", "Romance", "Solo", "Drama"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-indigo-600 border-indigo-600 text-white shadow-xs"
                        : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Inline Sponsor Alert / Notification */}
            <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-3.5 flex items-start gap-2 text-xs text-amber-800 text-left">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">သတင်းကောင်း - </span>
                <span>ယခုအခါ Streamwish ဗီဒီယိုများကို လျင်မြန်စွာ ဒေါင်းလုဒ်ဆွဲရန် Google login ဝင်ပြီး ၅ စက္ကန့် ကြည့်ရုံဖြင့် တိုက်ရိုက် auto-download ရယူနိုင်ပါပြီ။</span>
              </div>
            </div>

            {/* Video Cards Grid with mid-injected Ads (Strictly 2 Columns) */}
            {filteredVideos.length > 0 ? (
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                {getVideosWithInjectedAds().map((item, index) => {
                  if ("isAdPlaceholder" in item) {
                    return (
                      <div key={`inline-ad-${index}`} className="col-span-2 self-center">
                        <InlineAd ad={ads!.inlineAd} type="inline" />
                      </div>
                    );
                  }

                  return (
                    <VideoCard
                      key={item.id}
                      video={item}
                      isFavorited={isFavorited(item)}
                      onFavoriteToggle={handleFavoriteToggle}
                      onDownloadClick={handleDownloadClick}
                      onVideoClick={(v) => {
                        setCurrentVideo(v);
                        setCurrentPage("video-detail");
                      }}
                    />
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-24 bg-white border border-gray-200 rounded-2xl max-w-md mx-auto space-y-4 p-8 shadow-xs">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-gray-400 border border-gray-200">
                  <HeartCrack className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-800">ရှာဖွေမှုမတွေ့ရှိပါ</h3>
                  <p className="text-xs text-gray-400 mt-1 max-w-xs mx-auto">
                    ရှာဖွေနေသော စကားလုံး သို့မဟုတ် အမျိုးအစားနှင့် ကိုက်ညီသော ဗီဒီယို မရှိသေးပါ။ ကျေးဇူးပြု၍ တခြားစကားလုံးဖြင့် ထပ်မံရှာဖွေကြည့်ပါ။
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* --- PAGE: Video Detail Streaming Mode --- */}
        {currentPage === "video-detail" && currentVideo && (
          <VideoDetail
            video={currentVideo}
            relatedVideos={videos.filter((v) => v.id !== currentVideo.id && (v.category === currentVideo.category || currentVideo.category === "All")).slice(0, 5)}
            isFavorited={isFavorited(currentVideo)}
            session={session}
            onBack={() => {
              setCurrentVideo(null);
              setCurrentPage("home");
            }}
            onFavoriteToggle={handleFavoriteToggle}
            onDownloadClick={handleDownloadClick}
            onVideoClick={(v) => setCurrentVideo(v)}
            playAd={ads?.playAd}
          />
        )}

        {/* --- PAGE: Favorites --- */}
        {currentPage === "favorites" && (
          <FavoritesPage
            favoriteVideos={favorites}
            isFavorited={isFavorited}
            onFavoriteToggle={handleFavoriteToggle}
            onDownloadClick={handleDownloadClick}
            onVideoClick={(v) => {
              setCurrentVideo(v);
              setCurrentPage("video-detail");
            }}
          />
        )}

        {/* --- PAGE: Downloads History --- */}
        {currentPage === "downloads" && (
          <DownloadsPage
            downloads={downloads}
            inlineAd={ads?.inlineAd || { imageUrl: "", linkUrl: "", title: "", enabled: false }}
            onVideoClick={(v) => {
              setCurrentVideo(v);
              setCurrentPage("video-detail");
            }}
            onClearHistory={() => {
              if (confirm("ဒေါင်းလုဒ်စာရင်းအားလုံးကို ဖျက်ပစ်ရန် သေချာပါသလား?")) {
                setDownloads([]);
              }
            }}
          />
        )}

        {/* --- PAGE: Admin Control Panel --- */}
        {currentPage === "admin" && ads && (
          (session.loggedIn && session.email.toLowerCase() === (ads.ownerEmail || "tuntango79@gmail.com").toLowerCase()) ? (
            !verifiedAdminPin ? (
              <div className="max-w-md mx-auto mt-12 p-8 bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl text-center text-white space-y-6 relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-amber-400 via-yellow-500 to-amber-600" />
                <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-500 border border-amber-500/20 mx-auto animate-pulse">
                  <ShieldAlert className="w-8 h-8" />
                </div>
                
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold tracking-tight">Security Verification Challenge</h3>
                  <p className="text-[11px] text-slate-400">အက်ဒမင်စနစ်လုံခြုံရေးသော့ စစ်ဆေးရန် (Anti-Hack & Spam Defense)</p>
                </div>

                <div className="p-3.5 bg-slate-800/80 rounded-xl text-[10px] text-slate-300 font-semibold leading-relaxed text-left border border-slate-700/50">
                  ⚠️ စနစ်ပိုင်ရှင်အီးမေးလ် ဖြစ်သော်လည်း ဟက်ကာများရန်မှ လုံးဝကာကွယ်နိုင်ရန်အတွက် အက်ဒမင်လုံခြုံရေးသော့ (Security PIN) ဖြည့်စွက်ပေးရပါမည်။ ၎င်းစနစ်သည် brute-force တိုက်ခိုက်မှုများကို ကာကွယ်ရန် တည်ဆောက်ထားပါသည်။
                </div>

                <form onSubmit={handleVerifyPin} className="space-y-4">
                  <div className="space-y-1 text-left">
                    <label className="block text-xs font-bold text-slate-300">Admin Security PIN</label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={pinInput}
                      disabled={isCheckingPin || Date.now() < pinLockoutTime}
                      onChange={(e) => setPinInput(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-800/90 border border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-amber-500 text-sm tracking-widest text-center text-amber-400 font-mono font-bold transition-all disabled:opacity-50"
                    />
                  </div>

                  {pinError && (
                    <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-[11px] font-bold text-left leading-relaxed">
                      {pinError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isCheckingPin || Date.now() < pinLockoutTime}
                    className="w-full bg-linear-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 disabled:from-slate-700 disabled:to-slate-800 text-slate-950 font-extrabold py-3 rounded-xl text-xs tracking-wider transition-all cursor-pointer shadow-lg shadow-amber-500/5 hover:scale-[1.01]"
                  >
                    {isCheckingPin ? "စစ်ဆေးနေပါသည် (Verifying...)" : "အက်ဒမင်ပန်နယ်သို့ ဝင်မည် (Unlock Admin)"}
                  </button>
                </form>

                <p className="text-[10px] text-slate-500">
                  စနစ်၏ Default PIN သည် <span className="text-amber-500/80 font-mono font-bold">998877</span> ဖြစ်ပါသည်။ ဝင်ရောက်ပြီးပါက ပိုင်ရှင်အကောင့်မှ စိတ်ကြိုက်ပြောင်းလဲနိုင်ပါသည်။
                </p>
              </div>
            ) : (
              <AdminPanel
                videos={videos}
                ads={ads}
                categories={categories}
                onAddVideo={handleAddVideo}
                onDeleteVideo={handleDeleteVideo}
                onUpdateAds={handleUpdateAds}
                onUpdateCategories={handleUpdateCategories}
                verifiedAdminPin={verifiedAdminPin}
              />
            )
          ) : (
            <div className="max-w-md mx-auto mt-12 p-8 bg-white border border-gray-200 rounded-2xl shadow-sm text-center space-y-4">
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-red-600 border border-red-100 mx-auto">
                <ShieldAlert className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-gray-800">ပိုင်ရှင်သာ ဝင်ရောက်ခွင့်ရှိသည် (Owner-Only Access)</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                ဤအပိုင်းသည် စနစ်ပိုင်ရှင် (Owner Email: <strong className="text-gray-700 font-mono">{ads.ownerEmail || "tuntango79@gmail.com"}</strong>) သာ ဝင်ရောက်စီမံနိုင်သည့် နေရာဖြစ်ပါသည်။
              </p>
              <div className="p-3 bg-gray-50 rounded-xl text-left text-[11px] text-gray-500 font-medium">
                {session.loggedIn ? (
                  <p>...လက်ရှိဝင်ထားသောအကောင့်: <span className="font-mono text-rose-600 font-bold">{session.email}</span> (ပိုင်ရှင်အကောင့် မဟုတ်ပါ)</p>
                ) : (
                  <p>လက်ရှိအချိန်အထိ လော့ဂ်အင်ဝင်ထားခြင်း မရှိသေးပါ။</p>
                )}
              </div>
              <button
                onClick={() => setShowLoginModal(true)}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-xl text-xs transition-all cursor-pointer shadow-md shadow-red-100"
              >
                Owner Account ဖြင့် Login ဝင်မည်
              </button>
            </div>
          )
        )}

      </main>

      {/* Permanent visual Footer with app details */}
      <footer className="bg-white border-t border-gray-100 py-6 text-center text-xs text-gray-400 mt-auto">
        <p className="font-semibold text-gray-500">© 2026 Area Hub Portal. All Rights Reserved.</p>
        <p className="mt-1 flex items-center justify-center gap-1.5 font-medium text-[10px]">
          <ShieldCheck className="w-4 h-4 text-green-500" />
          <span>Streamwish Direct Integration with Secure Ad Bypass Engine</span>
        </p>
      </footer>

      {/* --- Overlay Modals --- */}
      
      {/* 1. Google Authentication Sign in Simulator */}
      <GoogleLoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* 2. Download Countdown Advertisement Popup Player */}
      {downloadTargetVideo && ads && (
        <DownloadAdModal
          isOpen={showDownloadAdModal}
          video={downloadTargetVideo}
          ad={ads.downloadAd}
          onClose={() => {
            setShowDownloadAdModal(false);
            setDownloadTargetVideo(null);
          }}
          onDownloadStarted={handleDownloadStarted}
        />
      )}

    </div>
  );
}
