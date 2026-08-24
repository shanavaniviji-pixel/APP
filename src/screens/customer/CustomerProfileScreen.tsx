import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  User,
  Shield,
  Award,
  Languages,
  Moon,
  Sun,
  Bell,
  PhoneCall,
  Mail,
  MapPin,
  LogOut,
  ChevronRight,
  Sparkles,
  CreditCard,
} from 'lucide-react';

export const CustomerProfileScreen: React.FC = () => {
  const {
    currentUser,
    hotelInfo,
    language,
    setLanguageModalOpen,
    themeMode,
    setThemeMode,
    setNotificationSheetOpen,
    setRoleSwitcherOpen,
    t,
    showToast,
  } = useApp();

  return (
    <div className="flex-1 pb-20 p-4 space-y-4 animate-in fade-in duration-300">
      {/* Profile Header & Loyalty Card */}
      <div className="bento-card p-5 bg-[#15171C] text-white shadow-xl relative overflow-hidden space-y-4 border-[#C5A059]/30">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Award className="w-36 h-36 text-[#C5A059]" />
        </div>

        <div className="relative z-10 flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-xl bg-[#C5A059] text-black font-bold text-xl flex items-center justify-center shadow-lg border border-[#C5A059]/40">
            {currentUser.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-lg text-white">
                {currentUser.name}
              </h2>
              <span className="accent-pill text-[9px]">
                Platinum Elite
              </span>
            </div>
            <p className="text-xs text-[#8E9299]">{currentUser.email}</p>
            <p className="text-[11px] text-[#8E9299]">{currentUser.phone}</p>
          </div>
        </div>

        {/* Loyalty Points Bar */}
        <div className="relative z-10 p-3.5 rounded-xl bg-[#0A0B0D] border border-white/10 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-[#8E9299] flex items-center gap-1.5 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              Resort Loyalty Points
            </span>
            <strong className="text-[#C5A059] font-mono font-bold">3,450 PTS</strong>
          </div>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div className="w-3/4 h-full bg-[#C5A059] rounded-full" />
          </div>
          <p className="text-[10px] text-[#8E9299]">
            Earn 10 pts per ₹100 spent • Redeemable for Spa vouchers & Suite upgrades
          </p>
        </div>
      </div>

      {/* Account Settings Section */}
      <div className="bento-card p-4 space-y-1 bg-[#15171C]">
        <h3 className="text-xs font-bold text-[#8E9299] uppercase tracking-wider px-2 pb-2">
          Preferences & Controls
        </h3>

        <button
          onClick={() => setLanguageModalOpen(true)}
          className="w-full p-3 rounded-xl flex items-center justify-between hover:bg-white/5 transition-colors text-xs cursor-pointer"
        >
          <div className="flex items-center gap-3 text-white font-medium">
            <Languages className="w-4 h-4 text-[#C5A059]" />
            <span>App Language ({language.toUpperCase()})</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#8E9299]" />
        </button>

        <button
          onClick={() => setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          className="w-full p-3 rounded-xl flex items-center justify-between hover:bg-white/5 transition-colors text-xs cursor-pointer"
        >
          <div className="flex items-center gap-3 text-white font-medium">
            {themeMode === 'dark' ? (
              <Sun className="w-4 h-4 text-[#C5A059]" />
            ) : (
              <Moon className="w-4 h-4 text-[#8E9299]" />
            )}
            <span>Dark Appearance</span>
          </div>
          <span className="text-[11px] text-[#8E9299] capitalize">{themeMode}</span>
        </button>

        <button
          onClick={() => setNotificationSheetOpen(true)}
          className="w-full p-3 rounded-xl flex items-center justify-between hover:bg-white/5 transition-colors text-xs cursor-pointer"
        >
          <div className="flex items-center gap-3 text-white font-medium">
            <Bell className="w-4 h-4 text-[#C5A059]" />
            <span>Notifications & Stay Reminders</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#8E9299]" />
        </button>

        <button
          onClick={() => setRoleSwitcherOpen(true)}
          className="w-full p-3 rounded-xl flex items-center justify-between hover:bg-white/5 transition-colors text-xs text-[#C5A059] font-bold cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <Shield className="w-4 h-4 text-[#C5A059]" />
            <span>Switch Role (Receptionist / Admin)</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#C5A059]" />
        </button>
      </div>

      {/* Resort Concierge & Emergency Desk Card */}
      <div className="bento-card p-4 space-y-3 bg-[#15171C]">
        <h3 className="text-xs font-bold text-[#8E9299] uppercase tracking-wider">
          Resort Contact & Assistance
        </h3>
        <div className="space-y-2.5 text-xs text-white">
          <div className="flex items-center gap-2.5">
            <PhoneCall className="w-4 h-4 text-[#C5A059] shrink-0" />
            <span>24/7 Front Desk: <strong className="text-white">{hotelInfo.phone}</strong></span>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
            <span>Reservations: <strong className="text-white">{hotelInfo.email}</strong></span>
          </div>
          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-[#C5A059] shrink-0" />
            <span className="text-[#8E9299]">{hotelInfo.address}, {hotelInfo.city}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
