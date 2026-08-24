import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Home,
  BedDouble,
  CalendarCheck,
  Bot,
  User,
  LayoutDashboard,
  CalendarDays,
  LogIn,
  LogOut,
  DoorOpen,
  Users,
  BarChart3,
  Settings,
} from 'lucide-react';

export const MaterialBottomNav: React.FC = () => {
  const {
    userRole,
    customerTab,
    setCustomerTab,
    receptionistTab,
    setReceptionistTab,
    adminTab,
    setAdminTab,
    t,
    themeMode,
    bookings,
  } = useApp();

  const activeCustomerBookings = bookings.filter(
    (b) => b.bookingStatus === 'confirmed' || b.bookingStatus === 'checked_in'
  ).length;

  if (userRole === 'customer') {
    const navItems: { id: 'home' | 'rooms' | 'bookings' | 'chat' | 'profile'; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[] = [
      { id: 'home', label: t.navHome, icon: Home },
      { id: 'rooms', label: t.navRooms, icon: BedDouble },
      { id: 'bookings', label: t.navBookings, icon: CalendarCheck, badge: activeCustomerBookings > 0 ? activeCustomerBookings : undefined },
      { id: 'chat', label: t.navChat, icon: Bot },
      { id: 'profile', label: t.navProfile, icon: User },
    ];

    return (
      <nav
        aria-label="Customer Navigation"
        className={`sticky bottom-0 z-30 w-full px-3 py-2 flex items-center justify-around border-t transition-colors select-none ${
          themeMode === 'dark'
            ? 'bg-[#15171C]/95 border-white/10 text-[#8E9299] backdrop-blur-xl'
            : 'bg-white/95 border-stone-200 text-stone-600 backdrop-blur-xl'
        }`}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = customerTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-customer-${item.id}`}
              onClick={() => setCustomerTab(item.id)}
              className={`flex-1 flex flex-col items-center justify-center py-1 group cursor-pointer transition-all ${
                isActive ? 'text-[#C5A059]' : 'text-[#8E9299] hover:text-white'
              }`}
            >
              <div className="relative px-3 py-1 flex items-center justify-center">
                <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110 text-[#C5A059]' : ''}`} />
                {item.badge !== undefined && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#C5A059] text-black text-[9px] font-bold flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] uppercase font-bold tracking-wider mt-0.5 transition-colors ${
                  isActive ? 'text-[#C5A059]' : 'text-[#8E9299]'
                }`}
              >
                {item.label}
              </span>
              {isActive && (
                <div className="w-1 h-1 rounded-full bg-[#C5A059] mt-0.5" />
              )}
            </button>
          );
        })}
      </nav>
    );
  }

  if (userRole === 'receptionist') {
    const navItems = [
      { id: 'dashboard', label: t.navDashboard, icon: LayoutDashboard },
      { id: 'reservations', label: t.navReservations, icon: CalendarDays },
      { id: 'checkin', label: t.navCheckIn, icon: LogIn },
      { id: 'checkout', label: t.navCheckOut, icon: LogOut },
      { id: 'rooms', label: t.roomStatus, icon: DoorOpen },
      { id: 'guests', label: t.navGuests, icon: Users },
    ] as const;

    return (
      <nav
        aria-label="Receptionist Navigation"
        className={`sticky bottom-0 z-30 w-full px-1 py-1.5 flex items-center justify-around border-t transition-colors select-none ${
          themeMode === 'dark'
            ? 'bg-[#15171C]/95 border-white/10 text-[#8E9299] backdrop-blur-xl'
            : 'bg-white/95 border-stone-200 text-stone-600 backdrop-blur-xl'
        }`}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = receptionistTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-reception-${item.id}`}
              onClick={() => setReceptionistTab(item.id)}
              className={`flex-1 flex flex-col items-center justify-center py-1 group cursor-pointer transition-all ${
                isActive ? 'text-[#C5A059]' : 'text-[#8E9299] hover:text-white'
              }`}
            >
              <div className="px-2 py-0.5 flex items-center justify-center">
                <Icon className={`w-4 h-4 transition-transform ${isActive ? 'scale-110 text-[#C5A059]' : ''}`} />
              </div>
              <span
                className={`text-[9px] uppercase tracking-wider font-semibold mt-0.5 truncate max-w-[56px] text-center ${
                  isActive ? 'text-[#C5A059]' : 'text-[#8E9299]'
                }`}
              >
                {item.label}
              </span>
              {isActive && <div className="w-1 h-1 rounded-full bg-[#C5A059] mt-0.5" />}
            </button>
          );
        })}
      </nav>
    );
  }

  // Admin Navigation
  const navItems = [
    { id: 'dashboard', label: t.navDashboard, icon: LayoutDashboard },
    { id: 'bookings', label: t.navBookings, icon: CalendarDays },
    { id: 'rooms', label: t.navRooms, icon: BedDouble },
    { id: 'users', label: t.navUsers, icon: Users },
    { id: 'reports', label: t.navReports, icon: BarChart3 },
    { id: 'settings', label: t.navSettings, icon: Settings },
  ] as const;

  return (
    <nav
      aria-label="Admin Navigation"
      className={`sticky bottom-0 z-30 w-full px-1 py-1.5 flex items-center justify-around border-t transition-colors select-none ${
        themeMode === 'dark'
          ? 'bg-[#15171C]/95 border-white/10 text-[#8E9299] backdrop-blur-xl'
          : 'bg-white/95 border-stone-200 text-stone-600 backdrop-blur-xl'
      }`}
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = adminTab === item.id;
        return (
          <button
            key={item.id}
            id={`nav-admin-${item.id}`}
            onClick={() => setAdminTab(item.id)}
            className={`flex-1 flex flex-col items-center justify-center py-1 group cursor-pointer transition-all ${
              isActive ? 'text-[#C5A059]' : 'text-[#8E9299] hover:text-white'
            }`}
          >
            <div className="px-2 py-0.5 flex items-center justify-center">
              <Icon className={`w-4 h-4 transition-transform ${isActive ? 'scale-110 text-[#C5A059]' : ''}`} />
            </div>
            <span
              className={`text-[9px] uppercase tracking-wider font-semibold mt-0.5 truncate max-w-[56px] text-center ${
                isActive ? 'text-[#C5A059]' : 'text-[#8E9299]'
              }`}
            >
              {item.label}
            </span>
            {isActive && <div className="w-1 h-1 rounded-full bg-[#C5A059] mt-0.5" />}
          </button>
        );
      })}
    </nav>
  );
};
