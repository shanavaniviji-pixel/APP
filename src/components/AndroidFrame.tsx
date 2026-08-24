import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  Wifi,
  Battery,
  Smartphone,
  Maximize2,
  Moon,
  Sun,
  Shield,
  Languages,
  Bell,
  Sparkles,
} from 'lucide-react';

export const AndroidFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    phoneFrameEnabled,
    setPhoneFrameEnabled,
    themeMode,
    setThemeMode,
    userRole,
    setRoleSwitcherOpen,
    setLanguageModalOpen,
    setNotificationSheetOpen,
    unreadNotifsCount,
    language,
  } = useApp();

  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  const roleBadgeColor =
    userRole === 'admin'
      ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
      : userRole === 'receptionist'
      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
      : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';

  return (
    <div
      className={`min-h-screen w-full flex flex-col items-center justify-center transition-colors duration-300 ${
        themeMode === 'dark'
          ? 'bg-[#0A0B0D] text-[#FFFFFF]'
          : 'bg-[#F4F5F7] text-[#15171C]'
      }`}
    >
      {/* Top Controls Toolbar for preview */}
      <header className="w-full max-w-5xl py-3 px-6 flex flex-wrap items-center justify-between gap-3 text-xs border-b border-white/10 dark:border-white/10 z-30 backdrop-blur-md bg-[#0A0B0D]/80">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#C5A059] flex items-center justify-center text-black shadow-md font-bold text-base">
            A
          </div>
          <div>
            <span className="font-semibold tracking-tight text-white flex items-center gap-1.5">
              ARISE <span className="text-[#C5A059] font-light">LUXE</span>
            </span>
            <span className="hidden sm:inline text-[#8E9299] text-[11px]">
              • Professional Polish Edition
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Quick Role Switcher Button */}
          <button
            id="btn-quick-role-switch"
            onClick={() => setRoleSwitcherOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#C5A059]/40 bg-[#C5A059]/15 text-[#C5A059] text-xs font-semibold cursor-pointer transition-all hover:bg-[#C5A059]/25 active:scale-95"
          >
            <Shield className="w-3.5 h-3.5" />
            <span className="capitalize">{userRole} Mode</span>
            <span className="text-[10px] opacity-70 underline ml-0.5">Switch</span>
          </button>

          {/* Language button */}
          <button
            id="btn-quick-language"
            onClick={() => setLanguageModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#15171C] text-[#8E9299] hover:text-white border border-white/10 text-xs font-medium cursor-pointer transition-colors"
          >
            <Languages className="w-3.5 h-3.5" />
            <span className="uppercase font-semibold text-xs">{language}</span>
          </button>

          {/* Notifications button */}
          <button
            id="btn-quick-notifs"
            onClick={() => setNotificationSheetOpen(true)}
            className="relative p-2 rounded-full bg-[#15171C] text-[#8E9299] hover:text-white border border-white/10 cursor-pointer transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-3.5 h-3.5" />
            {unreadNotifsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#C5A059] text-black font-bold text-[9px] flex items-center justify-center">
                {unreadNotifsCount}
              </span>
            )}
          </button>

          {/* Theme Toggle */}
          <button
            id="btn-theme-toggle"
            onClick={() => setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            className="p-2 rounded-full bg-[#15171C] text-[#8E9299] hover:text-white border border-white/10 cursor-pointer transition-colors"
            aria-label="Toggle Theme"
          >
            {themeMode === 'dark' ? <Sun className="w-3.5 h-3.5 text-[#C5A059]" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          {/* Frame Toggle */}
          <button
            id="btn-frame-toggle"
            onClick={() => setPhoneFrameEnabled((prev) => !prev)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#C5A059] hover:bg-[#D4AF37] text-black text-xs font-bold transition-all cursor-pointer shadow-sm"
          >
            {phoneFrameEnabled ? (
              <>
                <Maximize2 className="w-3 h-3" />
                <span className="hidden md:inline">Full Width</span>
              </>
            ) : (
              <>
                <Smartphone className="w-3 h-3" />
                <span className="hidden md:inline">Android Viewport</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Container: Android Phone Chassis vs Responsive Full View */}
      <main className="w-full flex-1 flex items-center justify-center p-0 sm:p-4 md:p-6 overflow-hidden">
        {phoneFrameEnabled ? (
          <div className="relative w-full max-w-[430px] h-[92vh] max-h-[890px] min-h-[640px] bg-[#0A0B0D] rounded-[48px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] border-[10px] border-[#15171C] flex flex-col overflow-hidden ring-1 ring-white/10">
            {/* Phone Screen Edge Reflection */}
            <div className="absolute inset-0 rounded-[38px] pointer-events-none border border-white/10 z-50" />

            {/* Android Status Bar */}
            <div className="w-full h-9 bg-[#15171C]/90 backdrop-blur-md px-6 flex items-center justify-between text-white text-xs font-semibold z-40 select-none border-b border-white/5">
              <span className="tracking-wide text-xs">{currentTime || '12:00'}</span>

              {/* Camera Punch Hole */}
              <div className="w-4 h-4 rounded-full bg-black ring-2 ring-white/10 shadow-inner flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#15171C]" />
              </div>

              <div className="flex items-center gap-1.5 text-[#8E9299]">
                <span className="text-[10px] font-mono font-bold tracking-tighter">5G</span>
                <Wifi className="w-3.5 h-3.5" />
                <Battery className="w-4 h-4" />
              </div>
            </div>

            {/* Android App Viewport */}
            <div
              className={`w-full flex-1 flex flex-col overflow-y-auto overflow-x-hidden relative ${
                themeMode === 'dark' ? 'bg-[#0A0B0D] text-white' : 'bg-[#F8F9FA] text-[#15171C]'
              }`}
            >
              {children}
            </div>

            {/* Android Navigation Gesture Bar */}
            <div className="w-full h-4 bg-[#15171C] flex items-center justify-center z-40 select-none">
              <div className="w-32 h-1 bg-[#8E9299]/50 rounded-full" />
            </div>
          </div>
        ) : (
          <div
            className={`w-full max-w-6xl min-h-[85vh] rounded-2xl shadow-2xl border border-white/10 overflow-hidden flex flex-col ${
              themeMode === 'dark' ? 'bg-[#0A0B0D] text-white' : 'bg-[#F8F9FA] text-[#15171C]'
            }`}
          >
            {children}
          </div>
        )}
      </main>
    </div>
  );
};
