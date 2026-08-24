import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Booking } from '../../types';
import { hotelRepository } from '../../services/api';
import {
  CalendarCheck,
  Key,
  XCircle,
  Clock,
  CheckCircle2,
  DollarSign,
  AlertTriangle,
  FileText,
  Star,
  ChevronRight,
  ShieldAlert,
  Sparkles,
  QrCode,
  Lock,
  Unlock,
} from 'lucide-react';

export const MyBookingsScreen: React.FC = () => {
  const { bookings, currentUser, refreshData, showToast, t } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<'upcoming' | 'past' | 'cancelled'>('upcoming');
  const [selectedBookingForCancel, setSelectedBookingForCancel] = useState<Booking | null>(null);
  const [cancellationReason, setCancellationReason] = useState('Change of travel plans');
  const [isCancelling, setIsCancelling] = useState(false);

  // Digital Key Modal
  const [activeKeyModalBooking, setActiveKeyModalBooking] = useState<Booking | null>(null);
  const [isDoorUnlocked, setIsDoorUnlocked] = useState(false);

  // Feedback Modal
  const [feedbackBooking, setFeedbackBooking] = useState<Booking | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittingFeedback, setSubmittingFeedback] = useState(false);

  // Filter bookings for current user (or all if demo)
  const userBookings = bookings.filter(
    (b) => b.userId === currentUser.id || currentUser.role === 'admin'
  );

  const upcomingBookings = userBookings.filter(
    (b) => b.bookingStatus === 'confirmed' || b.bookingStatus === 'checked_in'
  );
  const pastBookings = userBookings.filter((b) => b.bookingStatus === 'checked_out');
  const cancelledBookings = userBookings.filter((b) => b.bookingStatus === 'cancelled');

  const calculatePreviewRefund = (booking: Booking) => {
    const now = new Date().getTime();
    const checkInTime = new Date(`${booking.checkInDate}T14:00:00`).getTime();
    const hoursUntilCheckIn = (checkInTime - now) / (1000 * 60 * 60);

    let refundPercent = 0;
    if (hoursUntilCheckIn >= 48) {
      refundPercent = 100;
    } else if (hoursUntilCheckIn >= 24) {
      refundPercent = 50;
    } else {
      refundPercent = 0;
    }

    const refundAmount = Math.round((booking.totalAmount * refundPercent) / 100);
    const cancellationFee = booking.totalAmount - refundAmount;

    return { hoursUntilCheckIn, refundPercent, refundAmount, cancellationFee };
  };

  const handleExecuteCancel = async () => {
    if (!selectedBookingForCancel) return;
    setIsCancelling(true);
    try {
      const res = await hotelRepository.cancelBooking(
        selectedBookingForCancel.id,
        cancellationReason
      );
      await refreshData();
      setSelectedBookingForCancel(null);
      showToast(
        `Booking cancelled. Refund of ₹${res.cancellation.refundAmount.toLocaleString('en-IN')} initiated.`,
        'info'
      );
    } catch (err: any) {
      showToast(err.message || 'Failed to cancel booking', 'error');
    } finally {
      setIsCancelling(false);
    }
  };

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackBooking) return;
    setSubmittingFeedback(true);
    try {
      await hotelRepository.submitFeedback({
        bookingId: feedbackBooking.id,
        userId: currentUser.id,
        guestName: currentUser.name,
        guestEmail: currentUser.email,
        rating,
        title: 'Guest Stay Review',
        category: 'overall',
        comment,
      });
      setFeedbackBooking(null);
      setComment('');
      showToast('Thank you for your generous feedback & review!', 'success');
    } catch (err: any) {
      showToast(err.message || 'Failed to submit feedback', 'error');
    } finally {
      setSubmittingFeedback(false);
    }
  };

  const currentList =
    activeSubTab === 'upcoming'
      ? upcomingBookings
      : activeSubTab === 'past'
      ? pastBookings
      : cancelledBookings;

  return (
    <div className="flex-1 pb-20 space-y-4 animate-in fade-in duration-300">
      {/* Sub Tabs */}
      <div className="sticky top-0 z-20 bg-[#0A0B0D]/95 backdrop-blur-xl p-4 border-b border-white/10">
        <div className="flex bg-[#15171C] rounded-xl p-1 border border-white/10">
          <button
            onClick={() => setActiveSubTab('upcoming')}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeSubTab === 'upcoming'
                ? 'bg-[#C5A059] text-black shadow-md'
                : 'text-[#8E9299] hover:text-white'
            }`}
          >
            Active & Upcoming ({upcomingBookings.length})
          </button>
          <button
            onClick={() => setActiveSubTab('past')}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeSubTab === 'past'
                ? 'bg-[#C5A059] text-black shadow-md'
                : 'text-[#8E9299] hover:text-white'
            }`}
          >
            Past Stays ({pastBookings.length})
          </button>
          <button
            onClick={() => setActiveSubTab('cancelled')}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeSubTab === 'cancelled'
                ? 'bg-[#C5A059] text-black shadow-md'
                : 'text-[#8E9299] hover:text-white'
            }`}
          >
            Refunds ({cancelledBookings.length})
          </button>
        </div>
      </div>

      {/* Bookings List */}
      <div className="px-4 space-y-4">
        {currentList.length === 0 ? (
          <div className="py-16 text-center space-y-2 bento-card p-6">
            <CalendarCheck className="w-10 h-10 text-[#8E9299] mx-auto opacity-50" />
            <h3 className="font-semibold text-base text-white">
              No {activeSubTab} Reservations
            </h3>
            <p className="text-xs text-[#8E9299] max-w-xs mx-auto">
              Your booked rooms, stay history, and refund statuses will be listed here.
            </p>
          </div>
        ) : (
          currentList.map((booking) => (
            <div
              key={booking.id}
              className="bento-card p-4 space-y-3 bg-[#15171C]"
            >
              {/* Header Info */}
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold text-[#8E9299]">
                    #{booking.bookingReference}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      booking.bookingStatus === 'confirmed'
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                        : booking.bookingStatus === 'checked_in'
                        ? 'bg-blue-500/15 text-blue-300 border border-blue-500/30'
                        : booking.bookingStatus === 'cancelled'
                        ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                        : 'bg-white/10 text-white'
                    }`}
                  >
                    {booking.bookingStatus.replace('_', ' ')}
                  </span>
                </div>
                <span className="text-xs font-bold text-[#C5A059]">
                  ₹{booking.totalAmount.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Room details */}
              <div className="flex items-center gap-3">
                <img
                  src={booking.roomImage}
                  alt={booking.roomTitle}
                  className="w-16 h-16 rounded-xl object-cover border border-white/10"
                />
                <div className="flex-1">
                  <h4 className="font-semibold text-sm text-white">
                    {booking.roomTitle}
                  </h4>
                  <p className="text-xs text-[#8E9299]">
                    Room #{booking.roomNumber} • {booking.nights} Night{booking.nights > 1 ? 's' : ''}
                  </p>
                  <p className="text-[11px] text-[#8E9299] mt-0.5">
                    📅 {booking.checkInDate} to {booking.checkOutDate}
                  </p>
                </div>
              </div>

              {/* Add-ons tag */}
              {booking.addons && booking.addons.length > 0 && (
                <div className="p-2.5 rounded-xl bg-[#0A0B0D] border border-white/5 text-[11px] text-[#8E9299]">
                  <strong className="text-white font-medium">Add-ons: </strong>
                  {booking.addons.map((a) => a.name).join(', ')}
                </div>
              )}

              {/* Live Refund Pipeline Tracker for Cancelled Bookings */}
              {booking.bookingStatus === 'cancelled' && booking.refundDetails && (
                <div className="p-3 rounded-xl bg-[#0A0B0D] border border-[#C5A059]/30 space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-[#C5A059]">
                      Refund Amount: ₹{booking.refundDetails.amount.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[#C5A059] uppercase text-[10px]">
                      {booking.refundDetails.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-[#8E9299] pt-1">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      Approved
                    </span>
                    <span>→</span>
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      Gateway Processed
                    </span>
                    <span>→</span>
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      Credited
                    </span>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                {/* Active / Upcoming buttons */}
                {booking.bookingStatus === 'confirmed' || booking.bookingStatus === 'checked_in' ? (
                  <>
                    <button
                      onClick={() => {
                        setActiveKeyModalBooking(booking);
                        setIsDoorUnlocked(false);
                      }}
                      className="flex-1 py-2 rounded-xl bg-[#C5A059]/15 hover:bg-[#C5A059]/25 text-[#C5A059] border border-[#C5A059]/30 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Key className="w-3.5 h-3.5" />
                      <span>Digital Room Key</span>
                    </button>

                    <button
                      onClick={() => setSelectedBookingForCancel(booking)}
                      className="px-4 py-2 rounded-xl border border-rose-500/40 text-rose-400 hover:bg-rose-950/40 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Cancel</span>
                    </button>
                  </>
                ) : booking.bookingStatus === 'checked_out' ? (
                  <button
                    onClick={() => setFeedbackBooking(booking)}
                    className="flex-1 py-2 rounded-xl bg-[#0A0B0D] hover:bg-white/10 border border-white/10 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Star className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Rate & Leave Feedback</span>
                  </button>
                ) : null}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Cancellation Workflow Modal */}
      {selectedBookingForCancel && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-md p-4">
          <div className="w-full max-w-md bg-[#15171C] rounded-2xl p-5 shadow-2xl space-y-4 animate-in slide-in-from-bottom-6 duration-300 border border-white/10">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <div className="flex items-center gap-2 text-rose-400">
                <ShieldAlert className="w-5 h-5" />
                <h3 className="font-semibold text-base text-white">
                  Cancel Reservation
                </h3>
              </div>
              <button
                onClick={() => setSelectedBookingForCancel(null)}
                className="p-1 rounded-full text-[#8E9299] hover:text-white cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Refund Calculation breakdown */}
            {(() => {
              const calc = calculatePreviewRefund(selectedBookingForCancel);
              return (
                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-[#0A0B0D] border border-white/10 space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#8E9299]">Booking Paid:</span>
                      <strong className="text-white">₹{selectedBookingForCancel.totalAmount.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#8E9299]">Cancellation Policy:</span>
                      <strong className="text-[#C5A059]">{calc.refundPercent}% Refund Applicable</strong>
                    </div>
                    <div className="flex justify-between text-emerald-400 font-bold pt-1.5 border-t border-white/10">
                      <span>Refund Payable to Account:</span>
                      <span>₹{calc.refundAmount.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-white mb-1">
                      Reason for Cancellation
                    </label>
                    <select
                      value={cancellationReason}
                      onChange={(e) => setCancellationReason(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-white/10 bg-[#0A0B0D] text-white text-xs focus:outline-hidden focus:border-[#C5A059]"
                    >
                      <option value="Change of travel plans" className="bg-[#15171C]">Change of travel plans</option>
                      <option value="Medical / Personal emergency" className="bg-[#15171C]">Medical / Personal emergency</option>
                      <option value="Found alternative accommodation" className="bg-[#15171C]">Found alternative accommodation</option>
                      <option value="Flight / Train rescheduled" className="bg-[#15171C]">Flight / Train rescheduled</option>
                      <option value="Other" className="bg-[#15171C]">Other reason</option>
                    </select>
                  </div>
                </div>
              );
            })()}

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedBookingForCancel(null)}
                className="flex-1 py-2.5 rounded-xl border border-white/10 bg-[#0A0B0D] text-white text-xs font-bold hover:bg-white/5 cursor-pointer"
              >
                Keep Booking
              </button>
              <button
                type="button"
                onClick={handleExecuteCancel}
                disabled={isCancelling}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md disabled:opacity-50 cursor-pointer"
              >
                {isCancelling ? 'Processing...' : 'Confirm Cancellation'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Digital Key NFC / RFID Card Simulation Modal */}
      {activeKeyModalBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-sm bg-[#15171C] rounded-3xl p-6 shadow-2xl border border-[#C5A059]/40 text-white text-center space-y-5">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <div className="flex items-center gap-1.5 text-[#C5A059] text-xs font-bold">
                <Sparkles className="w-4 h-4" />
                <span>ARISE Mobile Keycard</span>
              </div>
              <button
                onClick={() => setActiveKeyModalBooking(null)}
                className="p-1 text-[#8E9299] hover:text-white cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1">
              <h3 className="font-semibold text-lg text-white">
                Suite #{activeKeyModalBooking.roomNumber}
              </h3>
              <p className="text-xs text-[#8E9299]">{activeKeyModalBooking.roomTitle}</p>
            </div>

            {/* Simulated Smart Door Lock Key */}
            <div
              onClick={() => {
                setIsDoorUnlocked(true);
                showToast(`Door unlocked! Welcome to Suite #${activeKeyModalBooking.roomNumber}`, 'success');
              }}
              className={`w-36 h-36 rounded-full mx-auto flex flex-col items-center justify-center cursor-pointer transition-all duration-500 ${
                isDoorUnlocked
                  ? 'bg-emerald-500/20 border-2 border-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.4)] scale-105'
                  : 'bg-[#C5A059]/20 border-2 border-[#C5A059] shadow-[0_0_30px_rgba(197,160,89,0.3)] animate-pulse'
              }`}
            >
              {isDoorUnlocked ? (
                <>
                  <Unlock className="w-12 h-12 text-emerald-400" />
                  <span className="text-[11px] font-bold text-emerald-300 mt-1">UNLOCKED</span>
                </>
              ) : (
                <>
                  <Lock className="w-12 h-12 text-[#C5A059]" />
                  <span className="text-[11px] font-bold text-[#C5A059] mt-1">TAP TO UNLOCK</span>
                </>
              )}
            </div>

            <div className="p-3 rounded-xl bg-[#0A0B0D] border border-white/10 text-[11px] text-[#8E9299]">
              Hold device against the digital lock panel on Room #{activeKeyModalBooking.roomNumber}.
            </div>
          </div>
        </div>
      )}

      {/* Feedback Submission Modal */}
      {feedbackBooking && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-md p-4">
          <div className="w-full max-w-md bg-[#15171C] rounded-2xl p-5 shadow-2xl space-y-4 border border-white/10 animate-in slide-in-from-bottom-6 duration-300">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <h3 className="font-semibold text-base text-white">
                Rate Your Stay: {feedbackBooking.roomTitle}
              </h3>
              <button onClick={() => setFeedbackBooking(null)} className="p-1 text-[#8E9299] hover:text-white cursor-pointer">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitFeedback} className="space-y-3">
              <div className="flex justify-center gap-2 py-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 text-2xl cursor-pointer"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        star <= rating
                          ? 'fill-[#C5A059] text-[#C5A059]'
                          : 'text-[#8E9299]/40'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <textarea
                placeholder="Share your experience (staff hospitality, room cleanliness, food quality, spa)..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={3}
                className="w-full p-3 rounded-xl border border-white/10 bg-[#0A0B0D] text-white text-xs placeholder-[#8E9299] focus:outline-hidden focus:border-[#C5A059]"
                required
              />

              <button
                type="submit"
                disabled={submittingFeedback}
                className="w-full py-3 rounded-xl bg-[#C5A059] hover:bg-[#D4AF37] text-black font-bold text-xs shadow-md disabled:opacity-50 cursor-pointer transition-colors"
              >
                {submittingFeedback ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
