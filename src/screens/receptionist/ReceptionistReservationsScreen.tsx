import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Booking, BookingStatus } from '../../types';
import { hotelRepository } from '../../services/api';
import {
  CalendarDays,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  LogIn,
  LogOut,
  Phone,
  Mail,
  User,
  Key,
} from 'lucide-react';

export const ReceptionistReservationsScreen: React.FC = () => {
  const { bookings, refreshData, showToast } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const filteredBookings = bookings.filter((b) => {
    if (statusFilter !== 'all' && b.bookingStatus !== statusFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchName = b.guestInfo.fullName.toLowerCase().includes(q);
      const matchRef = b.bookingReference.toLowerCase().includes(q);
      const matchRoom = b.roomNumber.toLowerCase().includes(q);
      const matchPhone = b.guestInfo.phone.toLowerCase().includes(q);
      if (!matchName && !matchRef && !matchRoom && !matchPhone) return false;
    }
    return true;
  });

  const handleAction = async (action: 'checkin' | 'checkout' | 'cancel', b: Booking) => {
    try {
      if (action === 'checkin') {
        await hotelRepository.checkInGuest(b.id);
        showToast(`Guest in Room #${b.roomNumber} checked in.`, 'success');
      } else if (action === 'checkout') {
        await hotelRepository.checkOutGuest(b.id);
        showToast(`Guest in Room #${b.roomNumber} checked out.`, 'success');
      } else if (action === 'cancel') {
        await hotelRepository.cancelBooking(b.id, 'Cancelled by Front Desk Staff');
        showToast(`Booking #${b.bookingReference} cancelled.`, 'info');
      }
      await refreshData();
      setSelectedBooking(null);
    } catch (e: any) {
      showToast(e.message || 'Action failed', 'error');
    }
  };

  return (
    <div className="flex-1 pb-20 p-4 space-y-4 animate-in fade-in duration-300">
      {/* Search & Filter Top Bar */}
      <div className="space-y-2">
        <div className="relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by guest, phone, room, or ref ID..."
            className="w-full pl-9 pr-4 py-2.5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-hidden focus:ring-2 focus:ring-amber-500"
          />
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-1">
          {['all', 'confirmed', 'checked_in', 'checked_out', 'cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap capitalize ${
                statusFilter === st
                  ? 'bg-amber-600 text-white'
                  : 'bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-400 border border-stone-200 dark:border-stone-800'
              }`}
            >
              {st.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Bookings List */}
      <div className="space-y-3">
        {filteredBookings.length === 0 ? (
          <div className="py-12 text-center text-xs text-stone-400">
            No reservations found matching query.
          </div>
        ) : (
          filteredBookings.map((b) => (
            <div
              key={b.id}
              onClick={() => setSelectedBooking(b)}
              className="p-3.5 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-2xs hover:border-amber-500 transition-all cursor-pointer space-y-2"
            >
              <div className="flex items-center justify-between pb-1.5 border-b border-stone-100 dark:border-stone-800">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] font-bold text-stone-400">
                    #{b.bookingReference}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      b.bookingStatus === 'confirmed'
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : b.bookingStatus === 'checked_in'
                        ? 'bg-blue-500/15 text-blue-700 dark:text-blue-300'
                        : b.bookingStatus === 'cancelled'
                        ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                        : 'bg-stone-200 text-stone-700'
                    }`}
                  >
                    {b.bookingStatus.replace('_', ' ')}
                  </span>
                </div>
                <span className="text-xs font-bold text-amber-600">
                  ₹{b.totalAmount.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-bold text-xs text-stone-900 dark:text-stone-100">
                    {b.guestInfo.fullName}
                  </h4>
                  <p className="text-[11px] text-stone-500">
                    {b.roomTitle} • Room #{b.roomNumber}
                  </p>
                  <p className="text-[10px] text-stone-400 mt-0.5">
                    {b.checkInDate} to {b.checkOutDate} ({b.nights} nights)
                  </p>
                </div>
                <div className="text-right text-[11px] text-stone-500">
                  <span>{b.adults} Adults, {b.children} Child</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Reservation Detail Sheet */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <div className="w-full max-w-md bg-white dark:bg-stone-900 rounded-3xl p-5 shadow-2xl space-y-4 border border-stone-200 dark:border-stone-800 animate-in slide-in-from-bottom-6">
            <div className="flex items-center justify-between pb-2 border-b border-stone-200 dark:border-stone-800">
              <div>
                <span className="text-[10px] uppercase font-bold text-stone-400">
                  Reservation Details
                </span>
                <h3 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
                  #{selectedBooking.bookingReference}
                </h3>
              </div>
              <button
                onClick={() => setSelectedBooking(null)}
                className="p-1 rounded-full text-stone-400"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-2xl bg-stone-50 dark:bg-stone-800 space-y-1">
                <div className="flex justify-between">
                  <span className="text-stone-500">Guest Name:</span>
                  <strong>{selectedBooking.guestInfo.fullName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Contact:</span>
                  <span>{selectedBooking.guestInfo.phone} • {selectedBooking.guestInfo.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">ID Proof:</span>
                  <span>{selectedBooking.guestInfo.idType} ({selectedBooking.guestInfo.idNumber || 'Verified on Arrival'})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Dates:</span>
                  <span>{selectedBooking.checkInDate} → {selectedBooking.checkOutDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Room:</span>
                  <strong>{selectedBooking.roomTitle} (Suite #{selectedBooking.roomNumber})</strong>
                </div>
                <div className="flex justify-between text-amber-600 font-bold pt-1 border-t border-stone-200 dark:border-stone-700">
                  <span>Total Amount Paid:</span>
                  <span>₹{selectedBooking.totalAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {selectedBooking.guestInfo.specialRequests && (
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-[11px] text-amber-900 dark:text-amber-200">
                  <strong>Special Requests: </strong>
                  {selectedBooking.guestInfo.specialRequests}
                </div>
              )}
            </div>

            {/* Actions for Front Desk */}
            <div className="grid grid-cols-2 gap-2 pt-2">
              {selectedBooking.bookingStatus === 'confirmed' && (
                <button
                  onClick={() => handleAction('checkin', selectedBooking)}
                  className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Execute Check In</span>
                </button>
              )}

              {selectedBooking.bookingStatus === 'checked_in' && (
                <button
                  onClick={() => handleAction('checkout', selectedBooking)}
                  className="py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Execute Check Out</span>
                </button>
              )}

              {selectedBooking.bookingStatus !== 'cancelled' && (
                <button
                  onClick={() => handleAction('cancel', selectedBooking)}
                  className="py-2.5 rounded-xl border border-rose-400 text-rose-600 font-bold text-xs flex items-center justify-center gap-1"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  <span>Cancel Booking</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
