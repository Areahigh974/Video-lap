import React from "react";
import { UserSession } from "../types";
import { Home, Heart, Download, ShieldAlert, Film, HelpCircle, X, ChevronRight, LogIn } from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentPage: string;
  onNavigate: (page: string) => void;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  session: UserSession;
  onLoginClick: () => void;
  showAdminButton?: boolean;
  categories: string[];
}

export default function Sidebar({
  isOpen,
  onClose,
  currentPage,
  onNavigate,
  selectedCategory,
  onSelectCategory,
  session,
  onLoginClick,
  showAdminButton = false,
  categories,
}: SidebarProps) {
  if (!isOpen) return null;

  const allCategories = ["All", ...categories];

  const handlePageClick = (page: string) => {
    onNavigate(page);
    onClose();
  };

  const handleCategoryClick = (cat: string) => {
    onSelectCategory(cat);
    onNavigate("home");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Black backdrop overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs animate-fade-in"
      />

      {/* Drawer content */}
      <div className="relative flex flex-col w-72 max-w-xs h-full bg-white shadow-2xl border-r border-gray-100 animate-in slide-in-from-left duration-200">
        
        {/* Top Drawer Header with Brand and Close */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-slate-50">
          <div onClick={() => handlePageClick("home")} className="cursor-pointer">
            <h2 className="text-xl font-serif text-gray-800" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              <span className="text-pink-500">A</span>rea <span className="text-indigo-600">hub</span>
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Navigation Lists */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin">
          
          {/* Section 1: Main Pages */}
          <div className="space-y-1.5">
            <h3 className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-left">
              Menu Screens
            </h3>
            
            <button
              onClick={() => handlePageClick("home")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                currentPage === "home"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-100"
                  : "text-gray-700 hover:bg-slate-50"
              }`}
            >
              <Home className="w-4 h-4 shrink-0" />
              <span>ပင်မစာမျက်နှာ (Home)</span>
              <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-70" />
            </button>

            <button
              onClick={() => handlePageClick("favorites")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                currentPage === "favorites"
                  ? "bg-rose-600 text-white shadow-md shadow-rose-100"
                  : "text-gray-700 hover:bg-slate-50"
              }`}
            >
              <Heart className="w-4 h-4 shrink-0" />
              <span>စိတ်ကြိုက်ဗီဒီယို (Favorites)</span>
              <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-70" />
            </button>

            <button
              onClick={() => handlePageClick("downloads")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                currentPage === "downloads"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-100"
                  : "text-gray-700 hover:bg-slate-50"
              }`}
            >
              <Download className="w-4 h-4 shrink-0 animate-pulse" />
              <span>ဒေါင်းလုဒ်ဖိုင်များ (Downloads)</span>
              <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-70" />
            </button>

            {showAdminButton && (
              <button
                onClick={() => handlePageClick("admin")}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                  currentPage === "admin"
                    ? "bg-amber-500 text-white shadow-md shadow-amber-100"
                    : "text-gray-700 hover:bg-slate-50"
                }`}
              >
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>ဗီဒီယိုတင်ရန် (Admin Panel)</span>
                <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-70" />
              </button>
            )}
          </div>

          {/* Section 2: Video Categories */}
          <div className="space-y-1.5">
            <h3 className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-left">
              Video Categories
            </h3>
            
            <div className="grid grid-cols-1 gap-1">
              {allCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className={`w-full flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold text-left transition-all ${
                    selectedCategory === cat
                      ? "bg-indigo-50 text-indigo-700 border-l-4 border-indigo-600"
                      : "text-gray-600 hover:bg-slate-50"
                  }`}
                >
                  <Film className="w-3.5 h-3.5 opacity-60" />
                  <span>{cat}</span>
                  {selectedCategory === cat && (
                    <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full ml-auto" />
                  )}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom User status overlay inside Drawer */}
        <div className="p-4 border-t border-gray-100 bg-slate-50 shrink-0 text-left">
          {session.loggedIn ? (
            <div className="flex items-center gap-3">
              <img
                src={session.avatar}
                alt={session.name}
                className="w-10 h-10 rounded-full border border-indigo-100 bg-white"
                referrerPolicy="no-referrer"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-gray-800 truncate">{session.name}</p>
                <p className="text-[10px] text-gray-400 font-mono truncate">{session.email}</p>
              </div>
            </div>
          ) : (
            <button
              onClick={() => {
                onClose();
                onLoginClick();
              }}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 shadow-xs"
            >
              <LogIn className="w-4 h-4" />
              <span>Gmail ဖြင့်ဝင်ရန် (Login)</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
