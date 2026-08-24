import React from 'react';
import { useApp } from '../context/AppContext';
import {
  ArrowLeft,
  Bell,
  Languages,
  Shield,
  Search,
  Sparkles,
  SlidersHorizontal,
} from 'lucide-react';

interface MaterialTopBarProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  actions?: React.ReactNode;
}

export const MaterialTopBar: React.FC<MaterialTopBarProps> = ({
  title,
  subtitle,
  showBack = false,
  onBack,
  actions,
}) => {
  const {
    userRole,
    setRoleSwitcherOpen,
    setLanguageModalOpen,
    setNotificationSheetOpen,
    unreadNotifsCount,
    language,
    themeMode,
  } = useApp();

  return (
    <div
      className={`sticky top-0 z-30 w-full px-4 py-3.5 flex items-center justify-between border-b transition-colors ${
        themeMode === 'dark'
          ? 'bg-[#15171C]/95 border-white/10 text-white backdrop-blur-xl'
          : 'bg-white/95 border-stone-200 text-stone-900 backdrop-blur-xl'
      }`}
    >
      <div className="flex items-center gap-3">
        {showBack && onBack ? (
          <button
            id="btn-topbar-back"
            onClick={onBack}
            className="p-2 rounded-full hover:bg-white/10 dark:hover:bg-white/10 transition-colors text-[#8E9299] hover:text-white"
            aria-label="Back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        ) : null}

        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#C5A059] flex items-center justify-center text-black font-bold text-sm shadow-sm">
            A
          </div>
          <div>
            <h1 className="font-semibold text-base leading-tight tracking-tight flex items-center gap-1.5 text-white">
              {title || (
                <>
                  <span>ARISE</span>
                  <span className="text-[#C5A059] font-light">LUXE</span>
                </>
              )}
            </h1>
            {subtitle && (
              <p className="text-[11px] text-[#8E9299] font-medium leading-none mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {actions}

        {/* Language selector icon */}
        <button
          id="btn-topbar-lang"
          onClick={() => setLanguageModalOpen(true)}
          className="p-2 rounded-full hover:bg-white/10 text-[#8E9299] hover:text-white transition-colors"
          title="Change Language"
        >
          <Languages className="w-4 h-4" />
        </button>

        {/* Notification Bell */}
        <button
          id="btn-topbar-notif"
          onClick={() => setNotificationSheetOpen(true)}
          className="relative p-2 rounded-full hover:bg-white/10 text-[#8E9299] hover:text-white transition-colors"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
          {unreadNotifsCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#C5A059] ring-2 ring-[#15171C]" />
          )}
        </button>

        {/* Role chip button */}
        <button
          id="btn-topbar-role"
          onClick={() => setRoleSwitcherOpen(true)}
          className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border border-[#C5A059]/40 bg-[#C5A059]/15 text-[#C5A059] hover:bg-[#C5A059]/25 transition-all"
        >
          <Shield className="w-2.5 h-2.5" />
          <span>{userRole}</span>
        </button>
      </div>
    </div>
  );
};
