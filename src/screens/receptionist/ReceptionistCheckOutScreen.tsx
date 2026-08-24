import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { hotelRepository } from '../../services/api';
import {
  LogOut,
  CheckCircle2,
  Receipt,
  FileCheck,
  AlertCircle,
  Sparkles,
} from 'lucide-react';

export const ReceptionistCheckOutScreen: React.FC = () => {
  const { bookings, refreshData, showToast } = useApp();

  const activeGuests = bookings.filter((b) => b.bookingStatus === 'checked_in');
  const [selectedBookingId, setSelectedBookingId] = useState<string>('');
  const [minibarCharges, setMinibarCharges] = useState(0);
  const [roomInspected, setRoomInspected] = useState(true);
  const [keyReturned, setKeyReturned] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);

  const selectedBooking = bookings.find((b) => b.id === selectedBookingId) || activeGuests[0];

  const handlePerformCheckOut = async () => {
    if (!selectedBooking) {
      showToast('No active stay selected for checkout', 'error');
      return;
    }
    setIsProcessing(true);
    try {
      await hotelRepository.checkOutGuest(selectedBooking.id);
      await refreshData();
      showToast(
        `Departure complete for ${selectedBooking.guestInfo.fullName} in Suite #${selectedBooking.roomNumber}. Housekeeping alerted.`,
        'success'
      );
    } catch (e: any) {
      showToast(e.message || 'Check-out failed', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex-1 pb-20 p-4 space-y-4 animate-in fade-in duration-300">
      <div className="p-4 rounded-3xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-between">
        <div>
          <h2 className="font-serif font-bold text-base text-blue-950 dark:text-blue-200">
            Guest Departure & Bill Settlement
          </h2>
          <p className="text-xs text-blue-800 dark:text-blue-300">
            {activeGuests.length} in-house guest{activeGuests.length !== 1 ? 's' : ''} eligible for checkout
          </p>
        </div>
        <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
          <LogOut className="w-5 h-5" />
        </div>
      </div>

      {/* Select In-house Guest */}
      <div className="space-y-2">
        <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
          Select In-House Room for Check-Out
        </label>
        {activeGuests.length === 0 ? (
          <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-center text-xs text-stone-400">
            No in-house guests currently checked in.
          </div>
        ) : (
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {activeGuests.map((b) => (
              <div
                key={b.id}
                onClick={() => setSelectedBookingId(b.id)}
                className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  selectedBooking?.id === b.id
                    ? 'bg-blue-500/15 border-blue-500'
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
                <span className="text-xs font-mono font-bold text-blue-600">
                  Checked In: {b.checkInDate}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Checkout Form */}
      {selectedBooking && (
        <div className="bg-white dark:bg-stone-900 rounded-3xl p-4 shadow-xs border border-stone-200 dark:border-stone-800 space-y-4">
          <h3 className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100 pb-2 border-b border-stone-100 dark:border-stone-800">
            Final Clearance: {selectedBooking.guestInfo.fullName} (Suite #{selectedBooking.roomNumber})
          </h3>

          <div className="space-y-2.5">
            <div>
              <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1">
                Mini-bar / Restaurant Room Charges (₹)
              </label>
              <input
                type="number"
                value={minibarCharges}
                onChange={(e) => setMinibarCharges(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-xs font-semibold"
                placeholder="0"
              />
            </div>

            <div className="space-y-2 pt-2">
              <label className="flex items-center gap-2 text-xs font-medium text-stone-700 dark:text-stone-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={roomInspected}
                  onChange={(e) => setRoomInspected(e.target.checked)}
                  className="w-4 h-4 accent-blue-600"
                />
                <span>Room Inspection cleared by floor supervisor</span>
              </label>

              <label className="flex items-center gap-2 text-xs font-medium text-stone-700 dark:text-stone-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={keyReturned}
                  onChange={(e) => setKeyReturned(e.target.checked)}
                  className="w-4 h-4 accent-blue-600"
                />
                <span>Physical RFID Keycard returned & deactivated</span>
              </label>
            </div>
          </div>

          <button
            onClick={handlePerformCheckOut}
            disabled={isProcessing}
            className="w-full py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isProcessing ? 'Generating Final Invoice...' : 'Complete Check-Out & Release Suite'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
