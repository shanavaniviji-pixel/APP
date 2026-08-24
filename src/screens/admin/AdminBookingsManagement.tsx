import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Booking } from '../../types';
import { hotelRepository } from '../../services/api';
import {
  CalendarCheck,
  Search,
  DollarSign,
  Download,
  AlertCircle,
  CheckCircle2,
  XCircle,
  RefreshCw,
} from 'lucide-react';

export const AdminBookingsManagement: React.FC = () => {
  const { bookings, refreshData, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = bookings.filter((b) => {
    if (statusFilter !== 'all' && b.bookingStatus !== statusFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      const matchName = b.guestInfo.fullName.toLowerCase().includes(q);
      const matchRef = b.bookingReference.toLowerCase().includes(q);
      const matchRoom = b.roomNumber.toLowerCase().includes(q);
      if (!matchName && !matchRef && !matchRoom) return false;
    }
    return true;
  });

  const handleAdminOverrideCancel = async (b: Booking) => {
    if (confirm(`Admin Action: Cancel booking #${b.bookingReference} and issue full administrative refund?`)) {
      try {
        await hotelRepository.cancelBooking(b.id, 'Administrative cancellation');
        await refreshData();
        showToast(`Booking #${b.bookingReference} cancelled with refund approved.`, 'info');
      } catch (err: any) {
        showToast(err.message || 'Action failed', 'error');
      }
    }
  };

  const handleExportCSV = () => {
    const headers = 'Reference,Guest Name,Phone,Room,CheckIn,CheckOut,Amount,Status\n';
    const rows = filtered
      .map(
        (b) =>
          `"${b.bookingReference}","${b.guestInfo.fullName}","${b.guestInfo.phone}","${b.roomNumber}","${b.checkInDate}","${b.checkOutDate}","${b.totalAmount}","${b.bookingStatus}"`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `arise-bookings-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    showToast('Exported bookings report CSV', 'success');
  };

  return (
    <div className="flex-1 pb-20 p-4 space-y-4 animate-in fade-in duration-300">
      {/* Top Header & Export */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
            Master Reservations Ledger
          </h2>
          <p className="text-xs text-stone-500">
            {bookings.length} Total Bookings on Record
          </p>
        </div>
        <button
          onClick={handleExportCSV}
          className="px-3 py-2 rounded-2xl bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 font-bold text-xs flex items-center gap-1 shadow-xs"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="space-y-2">
        <div className="relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search booking ref, guest, or room..."
            className="w-full pl-9 pr-4 py-2.5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-hidden focus:ring-2 focus:ring-rose-500"
          />
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-1">
          {['all', 'confirmed', 'checked_in', 'checked_out', 'cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap capitalize ${
                statusFilter === st
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-400 border border-stone-200 dark:border-stone-800'
              }`}
            >
              {st.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Bookings Ledger */}
      <div className="space-y-3">
        {filtered.map((b) => (
          <div
            key={b.id}
            className="p-3.5 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-2xs space-y-2"
          >
            <div className="flex items-center justify-between pb-1.5 border-b border-stone-100 dark:border-stone-800">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-stone-500 dark:text-stone-400">
                  #{b.bookingReference}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                    b.bookingStatus === 'confirmed'
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : b.bookingStatus === 'checked_in'
                      ? 'bg-blue-500/15 text-blue-700 dark:text-blue-300'
                      : b.bookingStatus === 'cancelled'
                      ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                      : 'bg-stone-200 text-stone-700'
                  }`}
                >
                  {b.bookingStatus}
                </span>
              </div>
              <span className="text-xs font-extrabold text-stone-900 dark:text-stone-100">
                ₹{b.totalAmount.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="flex justify-between items-start text-xs">
              <div>
                <h4 className="font-bold text-stone-900 dark:text-stone-100">
                  {b.guestInfo.fullName}
                </h4>
                <p className="text-[11px] text-stone-500">
                  {b.roomTitle} (Suite #{b.roomNumber})
                </p>
                <p className="text-[10px] text-stone-400 mt-0.5">
                  {b.checkInDate} → {b.checkOutDate} ({b.nights} nights)
                </p>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-stone-400 block">Payment Method</span>
                <span className="text-xs font-mono uppercase font-bold text-amber-600">
                  {b.paymentMethod}
                </span>
              </div>
            </div>

            {b.bookingStatus !== 'cancelled' && (
              <div className="pt-2 border-t border-stone-100 dark:border-stone-800 flex justify-end">
                <button
                  onClick={() => handleAdminOverrideCancel(b)}
                  className="px-2.5 py-1 rounded-lg border border-rose-300 dark:border-rose-900 text-rose-600 text-[10px] font-bold hover:bg-rose-50 dark:hover:bg-rose-950/40"
                >
                  Admin Cancel & Refund
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
