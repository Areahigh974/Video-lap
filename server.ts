import express from "express";
import path from "path";
import AdmZip from "adm-zip";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { fileURLToPath } from "url";

// Define __dirname and __filename for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

const DATA_FILE = path.join(process.cwd(), "data.json");

// Define initial seed data matching screenshots exactly
const INITIAL_DATA = {
  videos: [
    {
      id: "vid-1",
      title: "young boy's love",
      streamwishId: "8u0f1e0m0z6p", // Streamwish video ID example
      views: "1.1M views",
      duration: "20min",
      resolution: "1080p",
      thumbnailUrl: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=600&auto=format&fit=crop&q=60",
      category: "Romance",
      addedAt: new Date().toISOString(),
      downloadUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      description: "A heart-warming and nostalgic high school romance story of a young boy's first love, filled with innocence, laughter, and sweet moments.",
      tags: "love, romance, school, sweet, youth",
      downloadCount: 15
    },
    {
      id: "vid-2",
      title: "In the forest",
      streamwishId: "9y7f2r9x1c8b",
      views: "643k views",
      duration: "30:15min",
      resolution: "1080p",
      thumbnailUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&auto=format&fit=crop&q=60",
      category: "Nature",
      addedAt: new Date().toISOString(),
      downloadUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      description: "Immersive nature walk video through deep green forests and beautiful sunny landscapes. Perfect for relaxation and calming the mind.",
      tags: "nature, green, forest, relax, beauty",
      downloadCount: 8
    },
    {
      id: "vid-3",
      title: "my friend and me",
      streamwishId: "5t6y7u8i9o0p",
      views: "780k views",
      duration: "15min",
      resolution: "360p",
      thumbnailUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=60",
      category: "Friendship",
      addedAt: new Date().toISOString(),
      downloadUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      description: "A touching documentary about childhood best friends reunited after years, showcasing life journeys, sweet memories, and lasting bonds.",
      tags: "friendship, documentary, bond, memories, love",
      downloadCount: 22
    },
    {
      id: "vid-4",
      title: "byebye, hereis my uu",
      streamwishId: "7q1w2e3r4t5y",
      views: "25k views",
      duration: "1:28:35",
      resolution: "1080p",
      thumbnailUrl: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&auto=format&fit=crop&q=60",
      category: "Drama",
      addedAt: new Date().toISOString(),
      downloadUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      description: "A dramatic visual art film about saying goodbye, let's cherish every single second together.",
      tags: "drama, goodbye, sad, artistic",
      downloadCount: 4
    },
    {
      id: "vid-5",
      title: "lovis is where",
      streamwishId: "1a2s3d4f5g6h",
      views: "9.0M views",
      duration: "49min",
      resolution: "480p",
      thumbnailUrl: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600&auto=format&fit=crop&q=60",
      category: "Romance",
      addedAt: new Date().toISOString(),
      downloadUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      description: "A short movie exploring how love is hidden in the smallest details of our daily lives.",
      tags: "love, romance, sweet, life",
      downloadCount: 39
    }
  ],
  users: [
    {
      email: "tuntango79@gmail.com",
      name: "Tuntango Owner",
      registeredAt: new Date().toISOString(),
      lastActiveAt: new Date().toISOString()
    }
  ],
  ads: {
    ownerEmail: "tuntango79@gmail.com",
    adminPin: "998877", // Default secure security PIN
    adsterraCpm: 2.50,
    streamwishCpm: 1.20,
    customAdsCpm: 1.80,
    topBannerAd: {
      imageUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=60",
      linkUrl: "https://mpt.com.mm",
      title: "MPT - Get a new 8GB pack! Dial *555# or use the MPT4U app to redeem.",
      enabled: true
    },
    inlineAd: {
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60",
      linkUrl: "https://google.com",
      title: "🔥 Special Inline Sponsor Ad (အမြဲပေါ်) - Click here to explore premium content!",
      enabled: true
    },
    downloadAd: {
      imageUrl: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop&q=60",
      linkUrl: "https://fastdownload.com",
      title: "⚡ Ultra Speed Premium Downloader - Ads will close in 5 seconds to initiate direct file auto-download",
      countdownSec: 5,
      enabled: true
    },
    playAd: {
      imageUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=60",
      linkUrl: "https://mpt.com.mm",
      title: "Play Pre-roll Ad (၅ စက္ကန့် စောင့်ပါ။) - Special Sponsor Premium Clip",
      countdownSec: 5,
      enabled: true
    }
  },
  categories: ["Romance", "Nature", "Solo", "Friendship", "Drama", "Action"]
};

function generateRandomViews() {
  const isMillions = Math.random() > 0.4;
  return isMillions 
    ? `${(Math.random() * 4 + 1).toFixed(1)}M views` 
    : `${Math.floor(Math.random() * 850 + 100)}k views`;
}

// Ensure data file exists with initial data
function loadData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, "utf-8");
      const parsed = JSON.parse(content);
      
      let modified = false;
      if (!parsed.users) {
        parsed.users = INITIAL_DATA.users;
        modified = true;
      }
      if (!parsed.ads.ownerEmail) {
        parsed.ads.ownerEmail = "tuntango79@gmail.com";
        modified = true;
      }
      if (!parsed.ads.playAd) {
        parsed.ads.playAd = INITIAL_DATA.ads.playAd;
        modified = true;
      }
      if (parsed.ads.adsterraCpm === undefined) {
        parsed.ads.adsterraCpm = 2.50;
        modified = true;
      }
      if (parsed.ads.streamwishCpm === undefined) {
        parsed.ads.streamwishCpm = 1.20;
        modified = true;
      }
      if (parsed.ads.customAdsCpm === undefined) {
        parsed.ads.customAdsCpm = 1.80;
        modified = true;
      }
      if (!parsed.ads.adminPin) {
        parsed.ads.adminPin = "998877";
        modified = true;
      }
      if (!parsed.categories) {
        parsed.categories = ["Romance", "Nature", "Solo", "Friendship", "Drama", "Action"];
        modified = true;
      }
      
      // Ensure existing videos have tags/description/downloadCount
      if (parsed.videos) {
        parsed.videos.forEach((v: any) => {
          if (v.downloadCount === undefined) {
            v.downloadCount = Math.floor(Math.random() * 10) + 1;
            modified = true;
          }
          if (v.description === undefined) {
            v.description = "ဗီဒီယိုအသေးစိတ်ဖော်ပြချက် မရှိသေးပါ။";
            modified = true;
          }
          if (v.tags === undefined) {
            v.tags = "video, streaming, free";
            modified = true;
          }
        });
      }
      
      if (modified) {
        saveData(parsed);
      }
      return parsed;
    }
  } catch (error) {
    console.error("Error reading data file, using default seeds:", error);
  }
  
  // Create file with initial data if doesn't exist
  fs.writeFileSync(DATA_FILE, JSON.stringify(INITIAL_DATA, null, 2), "utf-8");
  return INITIAL_DATA;
}

function saveData(data: any) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (error) {
    console.error("Error saving data:", error);
  }
}

// Ensure database is initialized
loadData();

// --- Security Middlewares & Anti-Spam protection ---

// Simple, robust memory-based rate limiting against bots and spammers
const requestTracker: Record<string, { count: number; lastRequest: number }> = {};

function rateLimitAndSpamCheck(req: express.Request, res: express.Response, next: express.NextFunction) {
  const ip = (req.headers["x-forwarded-for"] as string) || req.socket.remoteAddress || "unknown";
  const now = Date.now();
  
  if (!requestTracker[ip]) {
    requestTracker[ip] = { count: 0, lastRequest: now };
  }
  
  const track = requestTracker[ip];
  const diff = now - track.lastRequest;
  
  if (diff < 1000) {
    track.count += 1;
  } else {
    track.count = Math.max(0, track.count - Math.floor(diff / 2000));
  }
  
  track.lastRequest = now;
  
  if (track.count > 10) {
    return res.status(429).json({ 
      error: "Spam Blocked! Too many rapid actions. Please wait a few seconds and try again. (စပမ်းတားဆီးစနစ်က သင့်အား စက္ကန့်အနည်းငယ် ဆိုင်းငံ့ထားပါသည်)" 
    });
  }
  
  next();
}

// Strict Admin-Owner Access Verification by Security PIN
function verifyAdminPin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const data = loadData();
  const clientPin = req.headers["x-admin-pin"];
  const correctPin = data.ads.adminPin || "998877";

  if (!clientPin || clientPin !== correctPin) {
    return res.status(401).json({ 
      error: "Access Denied: Incorrect or missing Security PIN. ဟက်ကာများရန်မှကာကွယ်ရန် Security PIN မှန်ကန်မှသာ ဝင်ရောက်ခွင့်ပြုပါမည်။" 
    });
  }
  next();
}

// --- API Endpoints ---

// Route to download the full project source code as a ZIP file
app.get("/api/download-zip", (req, res) => {
  try {
    const zip = new AdmZip();
    const workspaceRoot = process.cwd();
    
    // Read the directory contents
    const items = fs.readdirSync(workspaceRoot);
    
    for (const item of items) {
      // Exclude unnecessary or large directories
      if (
        item === "node_modules" ||
        item === "dist" ||
        item === ".git" ||
        item === ".cache" ||
        item === ".npm" ||
        item === ".upm" ||
        item.endsWith(".zip")
      ) {
        continue;
      }
      
      const fullPath = path.join(workspaceRoot, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        zip.addLocalFolder(fullPath, item);
      } else {
        zip.addLocalFile(fullPath);
      }
    }
    
    const zipBuffer = zip.toBuffer();
    
    res.setHeader("Content-Type", "application/zip");
    res.setHeader("Content-Disposition", "attachment; filename=areahub-project.zip");
    res.send(zipBuffer);
  } catch (error: any) {
    console.error("Error creating ZIP:", error);
    res.status(500).json({ error: "Failed to generate ZIP file: " + error.message });
  }
});

// Get all videos
app.get("/api/videos", (req, res) => {
  const data = loadData();
  res.json(data.videos);
});

// Get all categories
app.get("/api/categories", (req, res) => {
  const data = loadData();
  res.json(data.categories || ["Romance", "Nature", "Solo", "Friendship", "Drama", "Action"]);
});

// Update all categories (Protected)
app.post("/api/categories", verifyAdminPin, (req, res) => {
  const data = loadData();
  const { categories } = req.body;
  
  if (!categories || !Array.isArray(categories)) {
    return res.status(400).json({ error: "Invalid categories list. Array expected." });
  }

  // Sanitize values
  data.categories = categories.map(c => String(c).trim()).filter(Boolean);
  saveData(data);
  res.json(data.categories);
});

// Add a video
app.post("/api/videos", verifyAdminPin, (req, res) => {
  const data = loadData();
  const { title, streamwishId, views, duration, resolution, thumbnailUrl, category, downloadUrl, description, tags } = req.body;
  
  if (!title || !streamwishId) {
    return res.status(400).json({ error: "Title and Streamwish ID are required." });
  }

  // Views are automatically assigned if not provided - satisfies "admin panelမှာvd viewကautoသတ်မှတ်ရမယ်"
  const finalViews = views && views.trim() !== "" ? views : generateRandomViews();

  const newVideo = {
    id: `vid-${Date.now()}`,
    title,
    streamwishId,
    views: finalViews,
    duration: duration || "5:00min",
    resolution: resolution || "1080p",
    thumbnailUrl: thumbnailUrl || "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&auto=format&fit=crop&q=60",
    category: category || "General",
    addedAt: new Date().toISOString(),
    downloadUrl: downloadUrl || "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    description: description || "အထူးတင်ဆက်ထားသော ရုပ်ရှင်ဗီဒီယိုဖြစ်ပါသည်။ စိတ်ကြိုက်ဒေါင်းလုဒ်ဆွဲနိုင်ပါသည်။",
    tags: tags || "video, action, stream",
    downloadCount: 0
  };

  data.videos.unshift(newVideo); // add to top
  saveData(data);
  res.status(201).json(newVideo);
});

// Record a video download - satisfies download counting
app.post("/api/videos/:id/download", rateLimitAndSpamCheck, (req, res) => {
  const data = loadData();
  const { id } = req.params;
  const video = data.videos.find((v: any) => v.id === id);
  if (video) {
    video.downloadCount = (video.downloadCount || 0) + 1;
    saveData(data);
    return res.json({ success: true, downloadCount: video.downloadCount });
  }
  res.status(404).json({ error: "Video not found" });
});

// Register active user log / session tracking for registered users & DAU
app.post("/api/users/active", rateLimitAndSpamCheck, (req, res) => {
  const data = loadData();
  const { email, name } = req.body;

  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }

  const existingUser = data.users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
  const now = new Date().toISOString();

  if (existingUser) {
    existingUser.lastActiveAt = now;
    if (name && name !== existingUser.name) {
      existingUser.name = name;
    }
  } else {
    data.users.push({
      email: email.toLowerCase(),
      name: name || email.split("@")[0],
      registeredAt: now,
      lastActiveAt: now
    });
  }

  saveData(data);
  res.json({ success: true, user: existingUser || { email, name, registeredAt: now, lastActiveAt: now } });
});

// Get global administrative dashboard statistics
app.get("/api/stats", verifyAdminPin, (req, res) => {
  const data = loadData();
  
  // Calculate Daily Active Users (active today in current calendar day YYYY-MM-DD)
  const todayStr = new Date().toISOString().substring(0, 10);
  const activeToday = data.users.filter((u: any) => u.lastActiveAt && u.lastActiveAt.startsWith(todayStr));
  const dauCount = activeToday.length;

  // Calculate total download clicks across all videos
  const totalDownloads = data.videos.reduce((sum: number, v: any) => sum + (v.downloadCount || 0), 0);

  // Parse and calculate total video views across all items
  let totalViews = 0;
  if (data.videos) {
    data.videos.forEach((v: any) => {
      let viewsStr = v.views || "0";
      let clean = viewsStr.toLowerCase().replace(/views/g, "").replace(/,/g, "").trim();
      let val = 0;
      if (clean.includes("m")) {
        val = Math.round(parseFloat(clean.replace("m", "")) * 1000000);
      } else if (clean.includes("k")) {
        val = Math.round(parseFloat(clean.replace("k", "")) * 1000);
      } else {
        let parsed = parseInt(clean);
        val = isNaN(parsed) ? 0 : parsed;
      }
      totalViews += val;
    });
  }

  // Retrieve CPM configurations
  const adsterraCpm = data.ads.adsterraCpm !== undefined ? Number(data.ads.adsterraCpm) : 2.50;
  const streamwishCpm = data.ads.streamwishCpm !== undefined ? Number(data.ads.streamwishCpm) : 1.20;
  const customAdsCpm = data.ads.customAdsCpm !== undefined ? Number(data.ads.customAdsCpm) : 1.80;

  // Calculate earnings using realistic industrial CPM models based on database impressions
  // 1. Adsterra popunders / social bar: roughly 1.5 impressions per pageview, 2 per download action
  const adsterraImpressions = (totalViews * 1.5) + (totalDownloads * 2.0);
  const adsterraEarnings = Math.round(((adsterraImpressions * adsterraCpm) / 1000) * 100) / 100;

  // 2. Streamwish embedded video player ads: 1 play view = 1 streamwish impression
  const streamwishImpressions = totalViews;
  const streamwishEarnings = Math.round(((streamwishImpressions * streamwishCpm) / 1000) * 100) / 100;

  // 3. Custom connected direct banner ads (top, inline, play, download modals): roughly 1.2 impressions per view/download
  const customAdsImpressions = (totalViews * 1.0) + (totalDownloads * 1.5);
  const customAdsEarnings = Math.round(((customAdsImpressions * customAdsCpm) / 1000) * 100) / 100;

  const totalEarnings = Math.round((adsterraEarnings + streamwishEarnings + customAdsEarnings) * 100) / 100;

  res.json({
    totalUsers: data.users.length,
    dau: dauCount > 0 ? dauCount : 1, // ensure at least 1 for owner testing
    totalDownloads,
    totalViews,
    adsterraEarnings,
    streamwishEarnings,
    customAdsEarnings,
    totalEarnings,
    adsterraCpm,
    streamwishCpm,
    customAdsCpm
  });
});

// Delete a video
app.delete("/api/videos/:id", verifyAdminPin, (req, res) => {
  const data = loadData();
  const { id } = req.params;
  const initialLength = data.videos.length;
  data.videos = data.videos.filter((v: any) => v.id !== id);
  
  if (data.videos.length === initialLength) {
    return res.status(404).json({ error: "Video not found." });
  }

  saveData(data);
  res.json({ success: true, message: "Video deleted successfully." });
});

// Get ad settings
app.get("/api/ads", (req, res) => {
  const data = loadData();
  res.json(data.ads);
});

// Update ad settings
app.post("/api/ads", verifyAdminPin, (req, res) => {
  const data = loadData();
  const { topBannerAd, inlineAd, downloadAd, playAd, ownerEmail, adsterraCpm, streamwishCpm, customAdsCpm, adminPin } = req.body;

  if (topBannerAd) data.ads.topBannerAd = { ...data.ads.topBannerAd, ...topBannerAd };
  if (inlineAd) data.ads.inlineAd = { ...data.ads.inlineAd, ...inlineAd };
  if (downloadAd) data.ads.downloadAd = { ...data.ads.downloadAd, ...downloadAd };
  if (playAd) data.ads.playAd = { ...data.ads.playAd, ...playAd };
  if (ownerEmail !== undefined) data.ads.ownerEmail = ownerEmail.trim();
  if (adsterraCpm !== undefined) data.ads.adsterraCpm = Number(adsterraCpm);
  if (streamwishCpm !== undefined) data.ads.streamwishCpm = Number(streamwishCpm);
  if (customAdsCpm !== undefined) data.ads.customAdsCpm = Number(customAdsCpm);
  if (adminPin !== undefined) data.ads.adminPin = String(adminPin).trim();

  saveData(data);
  res.json(data.ads);
});

// --- Vite Middleware or Static Production Build ---

async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

setupServer();
