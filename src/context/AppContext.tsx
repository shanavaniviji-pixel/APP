import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  UserRole,
  LanguageCode,
  Room,
  Booking,
  AppNotification,
  HotelInfo,
} from '../types';
import { hotelRepository } from '../services/api';
import { translations, Translations } from '../i18n/translations';
import { initialHotelInfo, initialUsers } from '../data/initialData';

interface AppContextType {
  currentUser: User;
  setCurrentUser: (user: User) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: Translations;
  hotelInfo: HotelInfo;
  setHotelInfo: (info: HotelInfo) => void;
  rooms: Room[];
  bookings: Booking[];
  notifications: AppNotification[];
  unreadNotifsCount: number;
  refreshData: () => Promise<void>;
  markNotificationAsRead: (id: string) => Promise<void>;
  
  // Navigation tabs
  customerTab: 'home' | 'rooms' | 'bookings' | 'chat' | 'profile';
  setCustomerTab: (tab: 'home' | 'rooms' | 'bookings' | 'chat' | 'profile') => void;
  receptionistTab: 'dashboard' | 'reservations' | 'checkin' | 'checkout' | 'rooms' | 'guests';
  setReceptionistTab: (tab: 'dashboard' | 'reservations' | 'checkin' | 'checkout' | 'rooms' | 'guests') => void;
  adminTab: 'dashboard' | 'bookings' | 'rooms' | 'users' | 'reports' | 'settings';
  setAdminTab: (tab: 'dashboard' | 'bookings' | 'rooms' | 'users' | 'reports' | 'settings') => void;
  
  // UI states
  selectedRoomForDetail: Room | null;
  setSelectedRoomForDetail: (room: Room | null) => void;
  bookingModalRoom: Room | null;
  setBookingModalRoom: (room: Room | null) => void;
  roleSwitcherOpen: boolean;
  setRoleSwitcherOpen: (open: boolean) => void;
  languageModalOpen: boolean;
  setLanguageModalOpen: (open: boolean) => void;
  notificationSheetOpen: boolean;
  setNotificationSheetOpen: (open: boolean) => void;
  phoneFrameEnabled: boolean;
  setPhoneFrameEnabled: (enabled: boolean | ((prev: boolean) => boolean)) => void;
  themeMode: 'light' | 'dark';
  setThemeMode: (mode: 'light' | 'dark' | ((prev: 'light' | 'dark') => 'light' | 'dark')) => void;
  
  // Toast notifications
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(initialUsers[0]);
  const [userRole, setUserRole] = useState<UserRole>('customer');
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [hotelInfo, setHotelInfo] = useState<HotelInfo>(initialHotelInfo);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  
  // Tabs
  const [customerTab, setCustomerTab] = useState<'home' | 'rooms' | 'bookings' | 'chat' | 'profile'>('home');
  const [receptionistTab, setReceptionistTab] = useState<'dashboard' | 'reservations' | 'checkin' | 'checkout' | 'rooms' | 'guests'>('dashboard');
  const [adminTab, setAdminTab] = useState<'dashboard' | 'bookings' | 'rooms' | 'users' | 'reports' | 'settings'>('dashboard');

  // Modals & Frame
  const [selectedRoomForDetail, setSelectedRoomForDetail] = useState<Room | null>(null);
  const [bookingModalRoom, setBookingModalRoom] = useState<Room | null>(null);
  const [roleSwitcherOpen, setRoleSwitcherOpen] = useState(false);
  const [languageModalOpen, setLanguageModalOpen] = useState(false);
  const [notificationSheetOpen, setNotificationSheetOpen] = useState(false);
  const [phoneFrameEnabled, setPhoneFrameEnabled] = useState(true);
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>('light');

  // Toast state
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3800);
  };

  const t = translations[language] || translations.en;

  const refreshData = async () => {
    try {
      const [hInfo, rList, bList, nList] = await Promise.all([
        hotelRepository.getHotelInfo(),
        hotelRepository.getRooms(),
        hotelRepository.getBookings(),
        hotelRepository.getNotifications(userRole, currentUser?.id),
      ]);
      setHotelInfo(hInfo);
      setRooms(rList);
      setBookings(bList);
      setNotifications(nList);
    } catch (e) {
      console.error('Error refreshing data:', e);
    }
  };

  useEffect(() => {
    refreshData();
  }, [userRole, currentUser?.id]);

  const markNotificationAsRead = async (id: string) => {
    await hotelRepository.markNotificationRead(id);
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const unreadNotifsCount = notifications.filter((n) => !n.read).length;

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        userRole,
        setUserRole,
        language,
        setLanguage,
        t,
        hotelInfo,
        setHotelInfo,
        rooms,
        bookings,
        notifications,
        unreadNotifsCount,
        refreshData,
        markNotificationAsRead,
        customerTab,
        setCustomerTab,
        receptionistTab,
        setReceptionistTab,
        adminTab,
        setAdminTab,
        selectedRoomForDetail,
        setSelectedRoomForDetail,
        bookingModalRoom,
        setBookingModalRoom,
        roleSwitcherOpen,
        setRoleSwitcherOpen,
        languageModalOpen,
        setLanguageModalOpen,
        notificationSheetOpen,
        setNotificationSheetOpen,
        phoneFrameEnabled,
        setPhoneFrameEnabled,
        themeMode,
        setThemeMode,
        showToast,
      }}
    >
      {children}

      {/* Global Toast Notification */}
      {toast && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[9999] max-w-sm w-[90%] pointer-events-none animate-in fade-in slide-in-from-top-4 duration-300">
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl text-sm font-medium border ${
              toast.type === 'success'
                ? 'bg-emerald-950/90 text-emerald-100 border-emerald-500/40 backdrop-blur-md'
                : toast.type === 'error'
                ? 'bg-rose-950/90 text-rose-100 border-rose-500/40 backdrop-blur-md'
                : 'bg-stone-900/90 text-stone-100 border-stone-700/50 backdrop-blur-md'
            }`}
          >
            <div
              className={`w-2 h-2 rounded-full ${
                toast.type === 'success'
                  ? 'bg-emerald-400 animate-pulse'
                  : toast.type === 'error'
                  ? 'bg-rose-400'
                  : 'bg-amber-400'
              }`}
            />
            <span className="flex-1">{toast.message}</span>
          </div>
        </div>
      )}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
