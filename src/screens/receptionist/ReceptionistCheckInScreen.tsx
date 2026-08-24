import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { hotelRepository } from '../../services/api';
import {
  LogIn,
  Search,
  Key,
  ShieldCheck,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  User,
} from 'lucide-react';

export const ReceptionistCheckInScreen: React.FC = () => {
  const { bookings, refreshData, showToast } = useApp();

  const [searchRef, setSearchRef] = useState('');
  const [selectedBookingId, setSelectedBookingId] = useState<string>('');
  const [idVerified, setIdVerified] = useState(true);
  const [securityDepositCollected, setSecurityDepositCollected] = useState(true);
  const [keyCardNumber, setKeyCardNumber] = useState('KEY-101');
  const [isProcessing, setIsProcessing] = useState(false);

  const pendingBookings = bookings.filter((b) => b.bookingStatus === 'confirmed');

  const selectedBooking = bookings.find((b) => b.id === selectedBookingId) || pendingBookings[0];

  const handlePerformCheckIn = async () => {
    if (!selectedBooking) {
      showToast('No booking selected for check-in', 'error');
      return;
    }
    setIsProcessing(true);
    try {
      await hotelRepository.checkInGuest(selectedBooking.id);
      await refreshData();
      showToast(
        `Check-in complete for ${selectedBooking.guestInfo.fullName} in Suite #${selectedBooking.roomNumber}. Keycard ${keyCardNumber} active!`,
        'success'
      );
    } catch (e: any) {
      showToast(e.message || 'Check-in failed', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex-1 pb-20 p-4 space-y-4 animate-in fade-in duration-300">
      <div className="p-4 rounded-3xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between">
        <div>
          <h2 className="font-serif font-bold text-base text-emerald-950 dark:text-emerald-200">
            Guest Arrival & Check-In Desk
          </h2>
          <p className="text-xs text-emerald-800 dark:text-emerald-300">
            {pendingBookings.length} guest{pendingBookings.length !== 1 ? 's' : ''} awaiting check-in
          </p>
        </div>
        <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
          <LogIn className="w-5 h-5" />
        </div>
      </div>

      {/* Select Pending Guest */}
      <div className="space-y-2">
        <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
          Select Arrival from Queue
        </label>
        {pendingBookings.length === 0 ? (
          <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-center text-xs text-stone-400">
            All arrivals for today have been checked in!
          </div>
        ) : (
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {pendingBookings.map((b) => (
              <div
                key={b.id}
                onClick={() => {
                  setSelectedBookingId(b.id);
                  setKeyCardNumber(`KEY-${b.roomNumber}`);
                }}
                className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  (selectedBooking?.id === b.id)
                    ? 'bg-emerald-500/15 border-emerald-500'
                    : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800'
                }`}
              >
                <div>
                  <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100">
                    {b.guestInfo.fullName}
                  </h4>
                  <p className="text-[11px] text-stone-500">
                    {b.roomTitle} • Suite #{b.roomNumber}
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-stone-400">
                  Ref: {b.bookingReference}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Selected Guest Check-in Form */}
      {selectedBooking && (
        <div className="bg-white dark:bg-stone-900 rounded-3xl p-4 shadow-xs border border-stone-200 dark:border-stone-800 space-y-4">
          <h3 className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100 pb-2 border-b border-stone-100 dark:border-stone-800">
            Check-In Verification: {selectedBooking.guestInfo.fullName}
          </h3>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-xl bg-stone-50 dark:bg-stone-800">
              <span className="text-[10px] text-stone-400 block">Suite Allocated</span>
              <strong className="text-emerald-600">Room #{selectedBooking.roomNumber}</strong>
            </div>
            <div className="p-2.5 rounded-xl bg-stone-50 dark:bg-stone-800">
              <span className="text-[10px] text-stone-400 block">Payment Status</span>
              <strong className="text-emerald-600">Paid (₹{selectedBooking.totalAmount.toLocaleString('en-IN')})</strong>
            </div>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-medium text-stone-700 dark:text-stone-300 cursor-pointer">
              <input
                type="checkbox"
                checked={idVerified}
                onChange={(e) => setIdVerified(e.target.checked)}
                className="w-4 h-4 accent-emerald-600"
              />
              <span>Government Photo ID Verified ({selectedBooking.guestInfo.idType})</span>
            </label>

            <label className="flex items-center gap-2 text-xs font-medium text-stone-700 dark:text-stone-300 cursor-pointer">
              <input
                type="checkbox"
                checked={securityDepositCollected}
                onChange={(e) => setSecurityDepositCollected(e.target.checked)}
                className="w-4 h-4 accent-emerald-600"
              />
              <span>Incidental / Mini-bar pre-authorization secured</span>
            </label>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1">
              Physical / RFID Keycard Assigned
            </label>
            <input
              type="text"
              value={keyCardNumber}
              onChange={(e) => setKeyCardNumber(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-xs font-mono font-bold"
            />
          </div>

          <button
            onClick={handlePerformCheckIn}
            disabled={isProcessing}
            className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isProcessing ? 'Activating Keycard...' : 'Complete Check-In & Handover Key'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
