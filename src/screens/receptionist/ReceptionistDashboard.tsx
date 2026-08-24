import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { hotelRepository } from '../../services/api';
import {
  LayoutDashboard,
  DoorOpen,
  LogIn,
  LogOut,
  Sparkles,
  Users,
  CheckCircle2,
  Clock,
  Search,
  Key,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';

export const ReceptionistDashboard: React.FC = () => {
  const {
    rooms,
    bookings,
    refreshData,
    setReceptionistTab,
    showToast,
    t,
  } = useApp();

  const totalRooms = rooms.length;
  const occupiedRooms = rooms.filter((r) => r.status === 'occupied').length;
  const availableRooms = rooms.filter((r) => r.status === 'available').length;
  const cleaningRooms = rooms.filter((r) => r.status === 'cleaning' || r.status === 'maintenance').length;

  const todayStr = '2026-08-25'; // Current system demo date

  // Today's arrivals and departures
  const todaysArrivals = bookings.filter((b) => b.bookingStatus === 'confirmed');
  const todaysDepartures = bookings.filter((b) => b.bookingStatus === 'checked_in');

  const handleQuickCheckIn = async (bookingId: string) => {
    try {
      await hotelRepository.checkInGuest(bookingId);
      await refreshData();
      showToast('Guest successfully checked in & keycard activated!', 'success');
    } catch (err: any) {
      showToast(err.message || 'Check-in failed', 'error');
    }
  };

  const handleQuickCheckOut = async (bookingId: string) => {
    try {
      await hotelRepository.checkOutGuest(bookingId);
      await refreshData();
      showToast('Guest checked out. Room dispatched for housekeeping.', 'success');
    } catch (err: any) {
      showToast(err.message || 'Check-out failed', 'error');
    }
  };

  return (
    <div className="flex-1 pb-20 p-4 space-y-4 animate-in fade-in duration-300">
      {/* Metrics Bento Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="bento-card p-3.5 flex flex-col justify-between">
          <span className="text-[10px] uppercase font-bold text-[#C5A059] block">
            Available Rooms
          </span>
          <div className="flex items-baseline justify-between mt-1.5">
            <span className="text-2xl font-bold text-white">{availableRooms}</span>
            <span className="text-[10px] text-[#8E9299] font-medium">of {totalRooms}</span>
          </div>
        </div>

        <div className="bento-card p-3.5 flex flex-col justify-between">
          <span className="text-[10px] uppercase font-bold text-emerald-400 block">
            Occupied
          </span>
          <div className="flex items-baseline justify-between mt-1.5">
            <span className="text-2xl font-bold text-white">{occupiedRooms}</span>
            <span className="text-[10px] text-[#8E9299] font-medium">
              {Math.round((occupiedRooms / totalRooms) * 100)}% Occ.
            </span>
          </div>
        </div>

        <div className="bento-card p-3.5 flex flex-col justify-between">
          <span className="text-[10px] uppercase font-bold text-amber-400 block">
            Housekeeping
          </span>
          <div className="flex items-baseline justify-between mt-1.5">
            <span className="text-2xl font-bold text-white">{cleaningRooms}</span>
            <span className="text-[10px] text-[#8E9299] font-medium">Cleaning</span>
          </div>
        </div>

        <div className="bento-card p-3.5 flex flex-col justify-between">
          <span className="text-[10px] uppercase font-bold text-purple-400 block">
            Pending Arrivals
          </span>
          <div className="flex items-baseline justify-between mt-1.5">
            <span className="text-2xl font-bold text-white">{todaysArrivals.length}</span>
            <span className="text-[10px] text-[#8E9299] font-medium">Today</span>
          </div>
        </div>
      </div>

      {/* Quick Actions Shortcuts Bento */}
      <div className="grid grid-cols-3 gap-2.5">
        <button
          onClick={() => setReceptionistTab('checkin')}
          className="bento-card p-3.5 text-center hover:border-[#C5A059]/40 transition-all cursor-pointer group active:scale-98"
        >
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto mb-1.5 group-hover:scale-110 transition-transform">
            <LogIn className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold text-white block">
            New Check-in
          </span>
        </button>

        <button
          onClick={() => setReceptionistTab('checkout')}
          className="bento-card p-3.5 text-center hover:border-[#C5A059]/40 transition-all cursor-pointer group active:scale-98"
        >
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center mx-auto mb-1.5 group-hover:scale-110 transition-transform">
            <LogOut className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold text-white block">
            Check-out
          </span>
        </button>

        <button
          onClick={() => setReceptionistTab('rooms')}
          className="bento-card p-3.5 text-center hover:border-[#C5A059]/40 transition-all cursor-pointer group active:scale-98"
        >
          <div className="w-8 h-8 rounded-lg bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center mx-auto mb-1.5 group-hover:scale-110 transition-transform">
            <DoorOpen className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold text-white block">
            Room Board
          </span>
        </button>
      </div>

      {/* Today's Expected Arrivals Queue */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-sm text-white flex items-center gap-2">
            <LogIn className="w-4 h-4 text-[#C5A059]" />
            <span>Arrivals Queue ({todaysArrivals.length})</span>
          </h3>
          <button
            onClick={() => setReceptionistTab('reservations')}
            className="text-xs text-[#C5A059] font-medium hover:underline cursor-pointer"
          >
            All Bookings
          </button>
        </div>

        {todaysArrivals.length === 0 ? (
          <div className="bento-card p-5 text-center text-xs text-[#8E9299]">
            No pending arrivals in queue.
          </div>
        ) : (
          todaysArrivals.map((booking) => (
            <div
              key={booking.id}
              className="bento-card p-3.5 space-y-2"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-bold text-xs text-white">
                    {booking.guestInfo.fullName}
                  </h4>
                  <p className="text-[11px] text-[#8E9299] mt-0.5">
                    {booking.roomTitle} • Room #{booking.roomNumber}
                  </p>
                  <p className="text-[10px] text-[#8E9299]/70 font-mono mt-0.5">
                    Ref: {booking.bookingReference} • {booking.guestInfo.phone}
                  </p>
                </div>
                <button
                  onClick={() => handleQuickCheckIn(booking.id)}
                  className="px-3 py-1.5 rounded-lg bg-[#C5A059] hover:bg-[#D4AF37] text-black font-bold text-xs shadow-xs active:scale-95 transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Key className="w-3 h-3" />
                  <span>Check In</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Today's In-House Guests / Departures */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-sm text-white flex items-center gap-2">
            <LogOut className="w-4 h-4 text-blue-400" />
            <span>In-House Guests / Departures ({todaysDepartures.length})</span>
          </h3>
        </div>

        {todaysDepartures.length === 0 ? (
          <div className="bento-card p-5 text-center text-xs text-[#8E9299]">
            No active in-house guests currently.
          </div>
        ) : (
          todaysDepartures.map((booking) => (
            <div
              key={booking.id}
              className="bento-card p-3.5 space-y-2"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-bold text-xs text-white">
                    {booking.guestInfo.fullName}
                  </h4>
                  <p className="text-[11px] text-[#8E9299] mt-0.5">
                    {booking.roomTitle} • Room #{booking.roomNumber}
                  </p>
                  <p className="text-[10px] text-[#8E9299]/70 mt-0.5">
                    Check-out: {booking.checkOutDate} • Paid: ₹{booking.totalAmount.toLocaleString('en-IN')}
                  </p>
                </div>
                <button
                  onClick={() => handleQuickCheckOut(booking.id)}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-xs active:scale-95 transition-all flex items-center gap-1 cursor-pointer"
                >
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Check Out</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
