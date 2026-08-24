import React from 'react';
import { useApp } from '../context/AppContext';
import { Bell, CalendarCheck, DollarSign, LogIn, LogOut, Check, X, Sparkles } from 'lucide-react';

export const NotificationSheet: React.FC = () => {
  const {
    notificationSheetOpen,
    setNotificationSheetOpen,
    notifications,
    markNotificationAsRead,
    unreadNotifsCount,
    setCustomerTab,
    userRole,
  } = useApp();

  if (!notificationSheetOpen) return null;

  const getIcon = (type: string) => {
    switch (type) {
      case 'booking':
        return <CalendarCheck className="w-4 h-4 text-emerald-500" />;
      case 'refund':
        return <DollarSign className="w-4 h-4 text-amber-500" />;
      case 'checkin':
        return <LogIn className="w-4 h-4 text-blue-500" />;
      case 'checkout':
        return <LogOut className="w-4 h-4 text-purple-500" />;
      default:
        return <Sparkles className="w-4 h-4 text-stone-500" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="w-full max-w-md bg-[#15171C] rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl border border-white/10 max-h-[85vh] flex flex-col animate-in slide-in-from-bottom-6 duration-300 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#C5A059]/10 text-[#C5A059]">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-base text-white">
                Activity Notifications
              </h2>
              <p className="text-xs text-[#8E9299]">
                {unreadNotifsCount} unread update{unreadNotifsCount !== 1 ? 's' : ''}
              </p>
            </div>
          </div>
          <button
            id="btn-close-notifs-modal"
            onClick={() => setNotificationSheetOpen(false)}
            className="p-1.5 rounded-full hover:bg-white/10 text-[#8E9299] hover:text-white cursor-pointer"
            aria-label="Close notifications"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-3 space-y-2.5">
          {notifications.length === 0 ? (
            <div className="py-12 text-center text-[#8E9299] text-sm">
              No notifications yet. You will receive updates about bookings, check-ins, and refunds here.
            </div>
          ) : (
            notifications.map((notif) => (
              <div
                key={notif.id}
                onClick={() => {
                  if (!notif.read) markNotificationAsRead(notif.id);
                  if (userRole === 'customer') setCustomerTab('bookings');
                  setNotificationSheetOpen(false);
                }}
                className={`p-3 rounded-2xl border transition-all cursor-pointer flex gap-3 ${
                  !notif.read
                    ? 'bg-[#C5A059]/10 border-[#C5A059]/30'
                    : 'bg-[#0A0B0D] border-white/10 opacity-80'
                }`}
              >
                <div className="mt-0.5 p-2 rounded-xl bg-[#15171C] shadow-xs border border-white/10 flex items-center justify-center">
                  {getIcon(notif.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-white">
                      {notif.title}
                    </h4>
                    {!notif.read && (
                      <span className="w-2 h-2 rounded-full bg-[#C5A059]" />
                    )}
                  </div>
                  <p className="text-xs text-[#8E9299] mt-0.5 leading-relaxed">
                    {notif.message}
                  </p>
                  <span className="text-[10px] text-[#8E9299]/70 mt-1.5 block">
                    {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}, {new Date(notif.timestamp).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
