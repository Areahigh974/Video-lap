import React from "react";
import { Menu, Search, LogIn, LogOut, ShieldAlert, Heart, Download } from "lucide-react";
import { UserSession } from "../types";

interface HeaderProps {
  onMenuToggle: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  session: UserSession;
  onLoginClick: () => void;
  onLogoutClick: () => void;
  onNavigate: (page: string) => void;
  currentPage: string;
  showAdminButton?: boolean;
}

export default function Header({
  onMenuToggle,
  searchQuery,
  setSearchQuery,
  session,
  onLoginClick,
  onLogoutClick,
  onNavigate,
  currentPage,
  showAdminButton = false,
}: HeaderProps) {
  return (
    <header className="sticky top-0 bg-white border-b border-gray-200 z-40 shadow-xs">
      {/* Top Banner Bar */}
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        
        {/* Left Section: Menu Toggle & Brand Name */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuToggle}
            className="p-1.5 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            id="btn-sidebar-toggle"
            aria-label="Toggle Navigation Sidebar"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div 
            onClick={() => onNavigate("home")}
            className="cursor-pointer select-none"
          >
            <h1 className="text-2xl font-serif tracking-wide text-gray-800" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              <span className="text-pink-500">A</span>rea <span className="text-indigo-600">hub</span>
            </h1>
          </div>
        </div>

        {/* Middle Section: Global Search (Desktop/Tablet) */}
        <div className="hidden sm:flex items-center flex-1 max-w-md relative">
          <div className="absolute left-3.5 text-gray-400 pointer-events-none">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Area hub videos..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            id="input-desktop-search"
          />
        </div>

        {/* Right Section: Auth & Admin Buttons */}
        <div className="flex items-center gap-2">
          {/* Favorites Shortcut */}
          <button
            onClick={() => onNavigate("favorites")}
            className={`p-2 rounded-lg relative transition-colors ${
              currentPage === "favorites"
                ? "bg-rose-50 text-rose-600"
                : "text-gray-600 hover:bg-gray-100"
            }`}
            title="Favorites"
          >
            <Heart className="w-5 h-5" />
          </button>

          {/* Downloads Shortcut */}
          <button
            onClick={() => onNavigate("downloads")}
            className={`p-2 rounded-lg relative transition-colors ${
              currentPage === "downloads"
                ? "bg-indigo-50 text-indigo-600"
                : "text-gray-600 hover:bg-gray-100"
            }`}
            title="Downloads"
          >
            <Download className="w-5 h-5" />
          </button>

          {/* Admin Toggle */}
          {showAdminButton && (
            <button
              onClick={() => onNavigate("admin")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                currentPage === "admin"
                  ? "bg-amber-500 text-white shadow-xs"
                  : "bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200"
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Admin Panel</span>
            </button>
          )}

          {/* Divider */}
          <div className="w-px h-6 bg-gray-200 mx-1" />

          {/* Google Sign In status */}
          {session.loggedIn ? (
            <div className="flex items-center gap-2">
              <div className="text-right hidden md:block">
                <p className="text-xs font-semibold text-gray-700">{session.name}</p>
                <p className="text-[10px] text-gray-400 font-mono">{session.email}</p>
              </div>
              <img
                src={session.avatar}
                alt={session.name}
                className="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-200 p-0.5 object-cover"
                title={`${session.name} (${session.email})`}
                referrerPolicy="no-referrer"
              />
              <button
                onClick={onLogoutClick}
                className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onLoginClick}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-3 py-1.5 md:px-4 md:py-2 rounded-lg transition-all flex items-center gap-1.5 shadow-xs"
            >
              <LogIn className="w-4 h-4" />
              <span>Google Login</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Search Bar (under header for small devices) */}
      <div className="block sm:hidden px-4 py-2 border-t border-gray-100 bg-gray-50/50">
        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center text-gray-400 pointer-events-none">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Area hub videos..."
            className="w-full pl-9 pr-4 py-1.5 bg-white border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
            id="input-mobile-search"
          />
        </div>
      </div>
    </header>
  );
}
