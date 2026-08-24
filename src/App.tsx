import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AndroidFrame } from './components/AndroidFrame';
import { MaterialTopBar } from './components/MaterialTopBar';
import { MaterialBottomNav } from './components/MaterialBottomNav';
import { RoleSwitcherSheet } from './components/RoleSwitcherSheet';
import { LanguageSelectorModal } from './components/LanguageSelectorModal';
import { NotificationSheet } from './components/NotificationSheet';

// Customer Screens
import { CustomerHomeScreen } from './screens/customer/CustomerHomeScreen';
import { RoomBrowserScreen } from './screens/customer/RoomBrowserScreen';
import { RoomDetailScreen } from './screens/customer/RoomDetailScreen';
import { BookingFlowModal } from './screens/customer/BookingFlowModal';
import { MyBookingsScreen } from './screens/customer/MyBookingsScreen';
import { ChatAssistantScreen } from './screens/customer/ChatAssistantScreen';
import { CustomerProfileScreen } from './screens/customer/CustomerProfileScreen';

// Receptionist Screens
import { ReceptionistDashboard } from './screens/receptionist/ReceptionistDashboard';
import { ReceptionistReservationsScreen } from './screens/receptionist/ReceptionistReservationsScreen';
import { ReceptionistCheckInScreen } from './screens/receptionist/ReceptionistCheckInScreen';
import { ReceptionistCheckOutScreen } from './screens/receptionist/ReceptionistCheckOutScreen';
import { ReceptionistRoomStatusScreen } from './screens/receptionist/ReceptionistRoomStatusScreen';
import { ReceptionistGuestsScreen } from './screens/receptionist/ReceptionistGuestsScreen';

// Admin Screens
import { AdminDashboard } from './screens/admin/AdminDashboard';
import { AdminBookingsManagement } from './screens/admin/AdminBookingsManagement';
import { AdminRoomsManagement } from './screens/admin/AdminRoomsManagement';
import { AdminUsersScreen } from './screens/admin/AdminUsersScreen';
import { AdminReportsScreen } from './screens/admin/AdminReportsScreen';
import { AdminSettingsScreen } from './screens/admin/AdminSettingsScreen';

const MainAppContent: React.FC = () => {
  const {
    userRole,
    customerTab,
    receptionistTab,
    adminTab,
    selectedRoomForDetail,
    bookingModalRoom,
    t,
  } = useApp();

  const getTopBarTitle = () => {
    if (userRole === 'customer') {
      switch (customerTab) {
        case 'home':
          return { title: 'ARISE Grand Luxury', subtitle: 'Sanctuary & Private Resort' };
        case 'rooms':
          return { title: 'Luxury Suites & Villas', subtitle: 'Browse Available Rooms' };
        case 'bookings':
          return { title: 'My Reservations', subtitle: 'Active Stays & Digital Keys' };
        case 'chat':
          return { title: 'AI Concierge Desk', subtitle: '24/7 Multilingual Butler' };
        case 'profile':
          return { title: 'Guest Profile', subtitle: 'Platinum Elite Privileges' };
      }
    } else if (userRole === 'receptionist') {
      switch (receptionistTab) {
        case 'dashboard':
          return { title: 'Front Desk Overview', subtitle: 'Live Arrivals & Departures' };
        case 'reservations':
          return { title: 'Reservations Desk', subtitle: 'Master Stay Records' };
        case 'checkin':
          return { title: 'Guest Arrival Desk', subtitle: 'Keycard Handover' };
        case 'checkout':
          return { title: 'Departure & Billing', subtitle: 'Settlement & Housekeeping' };
        case 'rooms':
          return { title: 'Room Status Board', subtitle: 'Housekeeping & Occupancy' };
        case 'guests':
          return { title: 'Guest Directory', subtitle: 'VIP & Loyalty Profiles' };
      }
    } else {
      // Admin
      switch (adminTab) {
        case 'dashboard':
          return { title: 'Executive Overview', subtitle: 'Yield & Revenue Insights' };
        case 'bookings':
          return { title: 'Audit Ledger', subtitle: 'Master Bookings & Refunds' };
        case 'rooms':
          return { title: 'Suite Inventory', subtitle: 'Pricing & Catalog Setup' };
        case 'users':
          return { title: 'Staff Access Control', subtitle: 'Roles & Permissions' };
        case 'reports':
          return { title: 'Financial Analytics', subtitle: 'Performance & Reviews' };
        case 'settings':
          return { title: 'Resort Policy', subtitle: 'Taxes & Cancellation Rules' };
      }
    }
    return { title: 'ARISE Grand Luxury', subtitle: '' };
  };

  const topBarMeta = getTopBarTitle();

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden select-none">
      {/* Material Top App Bar */}
      <MaterialTopBar title={topBarMeta.title} subtitle={topBarMeta.subtitle} />

      {/* Main Screen Content Body */}
      <div className="flex-1 flex flex-col overflow-y-auto overflow-x-hidden">
        {userRole === 'customer' && (
          <>
            {customerTab === 'home' && <CustomerHomeScreen />}
            {customerTab === 'rooms' && <RoomBrowserScreen />}
            {customerTab === 'bookings' && <MyBookingsScreen />}
            {customerTab === 'chat' && <ChatAssistantScreen />}
            {customerTab === 'profile' && <CustomerProfileScreen />}
          </>
        )}

        {userRole === 'receptionist' && (
          <>
            {receptionistTab === 'dashboard' && <ReceptionistDashboard />}
            {receptionistTab === 'reservations' && <ReceptionistReservationsScreen />}
            {receptionistTab === 'checkin' && <ReceptionistCheckInScreen />}
            {receptionistTab === 'checkout' && <ReceptionistCheckOutScreen />}
            {receptionistTab === 'rooms' && <ReceptionistRoomStatusScreen />}
            {receptionistTab === 'guests' && <ReceptionistGuestsScreen />}
          </>
        )}

        {userRole === 'admin' && (
          <>
            {adminTab === 'dashboard' && <AdminDashboard />}
            {adminTab === 'bookings' && <AdminBookingsManagement />}
            {adminTab === 'rooms' && <AdminRoomsManagement />}
            {adminTab === 'users' && <AdminUsersScreen />}
            {adminTab === 'reports' && <AdminReportsScreen />}
            {adminTab === 'settings' && <AdminSettingsScreen />}
          </>
        )}
      </div>

      {/* Material 3 Bottom Navigation Bar */}
      <MaterialBottomNav />

      {/* Global Modals & Overlays */}
      {selectedRoomForDetail && <RoomDetailScreen />}
      {bookingModalRoom && <BookingFlowModal />}
      <RoleSwitcherSheet />
      <LanguageSelectorModal />
      <NotificationSheet />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AndroidFrame>
        <MainAppContent />
      </AndroidFrame>
    </AppProvider>
  );
}

export default App;
