export interface Video {
  id: string;
  title: string;
  streamwishId: string; // Streamwish video ID or full embed URL
  views: string; // e.g. "1.1M views"
  viewsCount?: number;
  duration: string; // e.g. "20:15min"
  resolution: string; // e.g. "1080p", "720p", "480p", "360p"
  thumbnailUrl: string; // thumbnail image URL
  category: string; // e.g. "Myanmar Romance", "Action", "Drama", "Solo"
  addedAt: string;
  downloadUrl?: string; // custom download link
  description?: string; // custom description
  tags?: string; // tags comma-separated, e.g. "love, romance, action"
  downloadCount?: number; // tracks direct download actions
}

export interface AdSetting {
  imageUrl: string;
  linkUrl: string;
  title: string;
  enabled: boolean;
}

export interface AdSettings {
  ownerEmail: string; // registered admin email to restrict admin access
  topBannerAd: AdSetting;
  inlineAd: AdSetting;
  downloadAd: AdSetting & { countdownSec: number };
  playAd: AdSetting & { countdownSec: number }; // 5s play ad inside player
  adsterraCpm?: number; // Adsterra CPM (Cost per 1000 views/popunder)
  streamwishCpm?: number; // Streamwish embedded video player CPM
  customAdsCpm?: number; // Connected custom banner/inline ad CPM
  adminPin?: string; // Admin Security PIN to lock API routes & admin panel
}

export interface UserSession {
  email: string;
  name: string;
  avatar: string;
  loggedIn: boolean;
}

