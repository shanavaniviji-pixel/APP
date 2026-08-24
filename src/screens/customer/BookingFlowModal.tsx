import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Room, BookingAddon, PaymentMethod } from '../../types';
import { hotelRepository } from '../../services/api';
import confetti from 'canvas-confetti';
import {
  X,
  Calendar,
  Users,
  CheckCircle2,
  AlertCircle,
  CreditCard,
  QrCode,
  Building,
  Sparkles,
  Tag,
  ArrowRight,
  ArrowLeft,
  Download,
  ShieldCheck,
} from 'lucide-react';

export const BookingFlowModal: React.FC = () => {
  const {
    bookingModalRoom,
    setBookingModalRoom,
    currentUser,
    userRole,
    hotelInfo,
    refreshData,
    setCustomerTab,
    showToast,
    t,
  } = useApp();

  const [step, setStep] = useState<number>(1);
  const [checkInDate, setCheckInDate] = useState('2026-08-25');
  const [checkOutDate, setCheckOutDate] = useState('2026-08-28');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  // Guest details
  const [fullName, setFullName] = useState(currentUser.name || '');
  const [email, setEmail] = useState(currentUser.email || '');
  const [phone, setPhone] = useState(currentUser.phone || '');
  const [idType, setIdType] = useState(currentUser.idType || 'Aadhaar');
  const [idNumber, setIdNumber] = useState(currentUser.idNumber || '');
  const [specialRequests, setSpecialRequests] = useState('');

  // Add-ons
  const [addons, setAddons] = useState<BookingAddon[]>([
    { id: 'ad-1', name: 'Airport Luxury EV Sedan Chauffeur Pickup', price: 2200, selected: false },
    { id: 'ad-2', name: 'Ananda Couples Ayurvedic Spa Rejuvenation (90m)', price: 7500, selected: false },
    { id: 'ad-3', name: 'Private Sunset Candlelight Beach Dinner for 2', price: 4800, selected: false },
    { id: 'ad-4', name: 'Executive Champagne & Fruit Basket on Arrival', price: 3500, selected: false },
  ]);

  // Promo code
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);

  // Payment
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8921');
  const [cardExpiry, setCardExpiry] = useState('09/28');
  const [cardCvv, setCardCvv] = useState('782');
  const [upiId, setUpiId] = useState('siddharth@oksbi');

  // Completed booking data
  const [confirmedBooking, setConfirmedBooking] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!bookingModalRoom) return null;

  const room = bookingModalRoom;

  // Calculate nights
  const start = new Date(checkInDate).getTime();
  const end = new Date(checkOutDate).getTime();
  const nights = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));

  const basePrice = room.pricePerNight * nights;
  const addonsPrice = addons.reduce((acc, a) => acc + (a.selected ? a.price : 0), 0);

  let discount = 0;
  if (appliedPromo === 'WELCOME20') discount = Math.round((basePrice + addonsPrice) * 0.2);
  else if (appliedPromo === 'ARISE10') discount = Math.round((basePrice + addonsPrice) * 0.1);
  else if (appliedPromo === 'LUXURY500') discount = 500;

  const taxableAmount = Math.max(0, basePrice + addonsPrice - discount);
  const taxes = Math.round(taxableAmount * (hotelInfo.taxRatePercent / 100));
  const totalAmount = taxableAmount + taxes;

  const handleApplyPromo = () => {
    const code = promoCodeInput.trim().toUpperCase();
    if (code === 'WELCOME20' || code === 'ARISE10' || code === 'LUXURY500') {
      setAppliedPromo(code);
      setErrorMessage(null);
      showToast(`Promo code ${code} applied successfully!`, 'success');
    } else {
      setErrorMessage('Invalid promo code. Try WELCOME20 or ARISE10');
    }
  };

  const toggleAddon = (id: string) => {
    setAddons((prev) =>
      prev.map((a) => (a.id === id ? { ...a, selected: !a.selected } : a))
    );
  };

  const handleConfirmReservation = async () => {
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const payload = {
        roomId: room.id,
        checkInDate,
        checkOutDate,
        adults,
        children,
        guestInfo: {
          fullName,
          email,
          phone,
          idType,
          idNumber,
          specialRequests,
        },
        addons,
        promoCode: appliedPromo,
        paymentMethod,
        userId: currentUser.id,
        userRole,
      };

      const newBooking = await hotelRepository.createBooking(payload);
      setConfirmedBooking(newBooking);
      await refreshData();

      // Trigger Celebration Confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (e) {
        // Safe fallback if canvas not available
      }

      setStep(4); // Success screen
      showToast('Reservation confirmed successfully!', 'success');
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to complete booking.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="w-full max-w-lg bg-[#15171C] rounded-t-3xl sm:rounded-3xl shadow-2xl border border-white/10 max-h-[92vh] flex flex-col overflow-hidden animate-in slide-in-from-bottom-8 duration-300 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-[#C5A059] tracking-wider">
              {step === 4 ? 'Booking Complete' : `Step ${step} of 3`}
            </span>
            <h2 className="font-semibold text-base text-white">
              {step === 1 && 'Dates & Guest Count'}
              {step === 2 && 'Guest Details & Luxury Add-ons'}
              {step === 3 && 'Payment & Review'}
              {step === 4 && 'Booking Confirmation'}
            </h2>
          </div>
          <button
            onClick={() => setBookingModalRoom(null)}
            className="p-1.5 rounded-full hover:bg-white/10 text-[#8E9299] hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Room Summary Header */}
          {step < 4 && (
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#0A0B0D] border border-white/10">
              <img
                src={room.images[0]}
                alt={room.title}
                className="w-16 h-14 rounded-xl object-cover"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-xs text-white">
                  {room.title}
                </h3>
                <p className="text-[11px] text-[#8E9299]">
                  {room.category} • Suite #{room.roomNumber}
                </p>
                <p className="text-xs font-bold text-[#C5A059] mt-0.5">
                  ₹{room.pricePerNight.toLocaleString('en-IN')}{' '}
                  <span className="text-[10px] font-normal text-[#8E9299]">/ night</span>
                </p>
              </div>
            </div>
          )}

          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* STEP 1: Dates & Occupants */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-2xl bg-[#0A0B0D] border border-white/10">
                  <label className="block text-[10px] font-bold text-[#8E9299] uppercase">
                    Check-In Date
                  </label>
                  <input
                    type="date"
                    value={checkInDate}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    className="w-full text-xs font-bold bg-transparent text-white focus:outline-hidden mt-1 [color-scheme:dark]"
                  />
                </div>

                <div className="p-3 rounded-2xl bg-[#0A0B0D] border border-white/10">
                  <label className="block text-[10px] font-bold text-[#8E9299] uppercase">
                    Check-Out Date
                  </label>
                  <input
                    type="date"
                    value={checkOutDate}
                    onChange={(e) => setCheckOutDate(e.target.value)}
                    className="w-full text-xs font-bold bg-transparent text-white focus:outline-hidden mt-1 [color-scheme:dark]"
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-between text-xs">
                <span className="font-medium text-white">
                  Duration of Stay:
                </span>
                <strong className="font-bold text-[#C5A059]">
                  {nights} Night{nights > 1 ? 's' : ''} (Check-in 2:00 PM, Check-out 11:00 AM)
                </strong>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-2xl bg-[#0A0B0D] border border-white/10">
                  <label className="block text-[10px] font-bold text-[#8E9299] uppercase mb-1">
                    Adults (12+ yrs)
                  </label>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      className="w-7 h-7 rounded-lg bg-white/10 text-white font-bold cursor-pointer hover:bg-white/20"
                    >
                      -
                    </button>
                    <span className="font-bold text-sm text-white">{adults}</span>
                    <button
                      type="button"
                      onClick={() => setAdults(Math.min(room.capacity.adults, adults + 1))}
                      className="w-7 h-7 rounded-lg bg-white/10 text-white font-bold cursor-pointer hover:bg-white/20"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#0A0B0D] border border-white/10">
                  <label className="block text-[10px] font-bold text-[#8E9299] uppercase mb-1">
                    Children (0-11 yrs)
                  </label>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setChildren(Math.max(0, children - 1))}
                      className="w-7 h-7 rounded-lg bg-white/10 text-white font-bold cursor-pointer hover:bg-white/20"
                    >
                      -
                    </button>
                    <span className="font-bold text-sm text-white">{children}</span>
                    <button
                      type="button"
                      onClick={() => setChildren(Math.min(room.capacity.children, children + 1))}
                      className="w-7 h-7 rounded-lg bg-white/10 text-white font-bold cursor-pointer hover:bg-white/20"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Guest Details & Add-ons */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="space-y-2.5">
                <h4 className="font-bold text-xs text-white">
                  Primary Guest Contact Information
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    placeholder="Full Name *"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="p-2.5 rounded-xl border border-white/10 bg-[#0A0B0D] text-xs text-white placeholder-[#8E9299] focus:border-[#C5A059] focus:outline-hidden"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email Address *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="p-2.5 rounded-xl border border-white/10 bg-[#0A0B0D] text-xs text-white placeholder-[#8E9299] focus:border-[#C5A059] focus:outline-hidden"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="p-2.5 rounded-xl border border-white/10 bg-[#0A0B0D] text-xs text-white placeholder-[#8E9299] focus:border-[#C5A059] focus:outline-hidden"
                    required
                  />
                  <div className="flex gap-1.5">
                    <select
                      value={idType}
                      onChange={(e) => setIdType(e.target.value)}
                      className="p-2.5 rounded-xl border border-white/10 bg-[#0A0B0D] text-xs font-medium w-28 text-white focus:outline-hidden"
                    >
                      <option value="Aadhaar" className="bg-[#15171C]">Aadhaar</option>
                      <option value="Passport" className="bg-[#15171C]">Passport</option>
                      <option value="Driving License" className="bg-[#15171C]">DL</option>
                      <option value="Voter ID" className="bg-[#15171C]">Voter ID</option>
                    </select>
                    <input
                      type="text"
                      placeholder="ID Proof Number"
                      value={idNumber}
                      onChange={(e) => setIdNumber(e.target.value)}
                      className="flex-1 p-2.5 rounded-xl border border-white/10 bg-[#0A0B0D] text-xs text-white placeholder-[#8E9299] focus:border-[#C5A059] focus:outline-hidden"
                    />
                  </div>
                </div>

                <textarea
                  placeholder="Special requests (e.g. Quiet room, High floor, Anniversary celebration, Dietary requests)..."
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  rows={2}
                  className="w-full p-2.5 rounded-xl border border-white/10 bg-[#0A0B0D] text-xs text-white placeholder-[#8E9299] focus:border-[#C5A059] focus:outline-hidden"
                />
              </div>

              {/* Luxury Add-ons */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <h4 className="font-bold text-xs text-white flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Curated Luxury Resort Add-ons</span>
                </h4>
                <div className="space-y-2">
                  {addons.map((a) => (
                    <div
                      key={a.id}
                      onClick={() => toggleAddon(a.id)}
                      className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                        a.selected
                          ? 'bg-[#C5A059]/15 border-[#C5A059] text-white'
                          : 'bg-[#0A0B0D] border-white/10 text-[#8E9299] hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-4 h-4 rounded-md border flex items-center justify-center ${
                            a.selected ? 'bg-[#C5A059] border-[#C5A059] text-black font-bold' : 'border-white/30'
                          }`}
                        >
                          {a.selected && <CheckCircle2 className="w-3 h-3 text-black" />}
                        </div>
                        <span className="text-xs font-medium text-white">{a.name}</span>
                      </div>
                      <span className="text-xs font-bold text-[#C5A059] shrink-0">
                        +₹{a.price.toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Payment & Summary */}
          {step === 3 && (
            <div className="space-y-4">
              {/* Promo code bar */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Promo code (e.g. WELCOME20, ARISE10)"
                  value={promoCodeInput}
                  onChange={(e) => setPromoCodeInput(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-xl border border-white/10 bg-[#0A0B0D] text-xs uppercase text-white placeholder-[#8E9299] focus:border-[#C5A059] focus:outline-hidden"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-4 py-2 rounded-xl bg-[#C5A059] text-black font-bold text-xs hover:bg-[#D4AF37] cursor-pointer"
                >
                  Apply
                </button>
              </div>

              {/* Price Calculation Table */}
              <div className="p-3.5 rounded-2xl bg-[#0A0B0D] border border-white/10 text-xs space-y-2">
                <div className="flex justify-between text-[#8E9299]">
                  <span>Room Rate ({nights} nights × ₹{room.pricePerNight.toLocaleString('en-IN')}):</span>
                  <span className="text-white">₹{basePrice.toLocaleString('en-IN')}</span>
                </div>
                {addonsPrice > 0 && (
                  <div className="flex justify-between text-[#8E9299]">
                    <span>Curated Add-ons:</span>
                    <span className="text-white">+₹{addonsPrice.toLocaleString('en-IN')}</span>
                  </div>
                )}
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>Promotional Savings ({appliedPromo}):</span>
                    <span>-₹{discount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#8E9299]">
                  <span>Taxes & Luxury Cess ({hotelInfo.taxRatePercent}% GST):</span>
                  <span className="text-white">+₹{taxes.toLocaleString('en-IN')}</span>
                </div>
                <div className="pt-2 border-t border-white/10 flex justify-between font-bold text-sm text-white">
                  <span>Grand Total Payable:</span>
                  <span className="text-[#C5A059] text-base font-bold">
                    ₹{totalAmount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-2.5">
                <h4 className="font-bold text-xs text-white">
                  Select Secure Payment Method
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-2xl border text-left flex items-center gap-2 text-xs font-semibold cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'bg-[#C5A059]/15 border-[#C5A059] text-white'
                        : 'bg-[#0A0B0D] border-white/10 text-[#8E9299]'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-[#C5A059]" />
                    <span>Card / Debit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-3 rounded-2xl border text-left flex items-center gap-2 text-xs font-semibold cursor-pointer ${
                      paymentMethod === 'upi'
                        ? 'bg-[#C5A059]/15 border-[#C5A059] text-white'
                        : 'bg-[#0A0B0D] border-white/10 text-[#8E9299]'
                    }`}
                  >
                    <QrCode className="w-4 h-4 text-[#C5A059]" />
                    <span>UPI / GPay</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('netbanking')}
                    className={`p-3 rounded-2xl border text-left flex items-center gap-2 text-xs font-semibold cursor-pointer ${
                      paymentMethod === 'netbanking'
                        ? 'bg-[#C5A059]/15 border-[#C5A059] text-white'
                        : 'bg-[#0A0B0D] border-white/10 text-[#8E9299]'
                    }`}
                  >
                    <Building className="w-4 h-4 text-[#C5A059]" />
                    <span>NetBanking</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('pay_at_hotel')}
                    className={`p-3 rounded-2xl border text-left flex items-center gap-2 text-xs font-semibold cursor-pointer ${
                      paymentMethod === 'pay_at_hotel'
                        ? 'bg-[#C5A059]/15 border-[#C5A059] text-white'
                        : 'bg-[#0A0B0D] border-white/10 text-[#8E9299]'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                    <span>Pay at Hotel</span>
                  </button>
                </div>

                {paymentMethod === 'card' && (
                  <div className="p-3 rounded-2xl bg-[#0A0B0D] border border-white/10 space-y-2">
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="Card Number"
                      className="w-full p-2 rounded-xl border border-white/10 bg-[#15171C] text-xs font-mono text-white focus:outline-hidden"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="w-1/2 p-2 rounded-xl border border-white/10 bg-[#15171C] text-xs font-mono text-white focus:outline-hidden"
                      />
                      <input
                        type="password"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="CVV"
                        className="w-1/2 p-2 rounded-xl border border-white/10 bg-[#15171C] text-xs font-mono text-white focus:outline-hidden"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 4: Success Screen */}
          {step === 4 && confirmedBooking && (
            <div className="py-4 text-center space-y-4 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-[#C5A059]/20 text-[#C5A059] flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h3 className="font-semibold text-xl text-white">
                  {t.bookingConfirmed}
                </h3>
                <p className="text-xs text-[#8E9299] mt-0.5">
                  We eagerly anticipate your arrival at ARISE Grand Luxury Resort!
                </p>
              </div>

              {/* Booking Reference Card */}
              <div className="p-4 rounded-2xl bg-[#0A0B0D] border border-white/10 text-left space-y-2.5">
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <span className="text-[10px] text-[#8E9299] uppercase font-bold">
                    Booking Reference ID
                  </span>
                  <span className="text-xs font-mono font-bold text-[#C5A059] px-2 py-0.5 rounded-lg bg-[#C5A059]/10">
                    {confirmedBooking.bookingReference}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-[10px] text-[#8E9299] block">Suite:</span>
                    <strong className="text-white">{confirmedBooking.roomTitle}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#8E9299] block">Dates:</span>
                    <strong className="text-white">{confirmedBooking.checkInDate} to {confirmedBooking.checkOutDate}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#8E9299] block">Guest:</span>
                    <strong className="text-white">{confirmedBooking.guestInfo.fullName}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#8E9299] block">Total Paid:</span>
                    <strong className="text-[#C5A059]">₹{confirmedBooking.totalAmount.toLocaleString('en-IN')}</strong>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setBookingModalRoom(null);
                    setCustomerTab('bookings');
                  }}
                  className="flex-1 py-3 rounded-xl bg-[#C5A059] hover:bg-[#D4AF37] text-black font-bold text-xs shadow-md transition-all cursor-pointer"
                >
                  View in My Bookings
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        {step < 4 && (
          <div className="px-5 py-3 border-t border-white/10 bg-[#0A0B0D] flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="px-4 py-2.5 rounded-xl border border-white/10 text-xs font-semibold text-[#8E9299] hover:text-white flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => {
                  if (step === 2 && (!fullName || !email || !phone)) {
                    setErrorMessage('Please fill in your name, email, and phone number.');
                    return;
                  }
                  setErrorMessage(null);
                  setStep(step + 1);
                }}
                className="px-6 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#D4AF37] text-black font-bold text-xs flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirmReservation}
                disabled={isSubmitting}
                className="px-6 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#D4AF37] text-black font-bold text-xs flex items-center gap-1.5 shadow-md disabled:opacity-50 cursor-pointer"
              >
                <span>{isSubmitting ? 'Processing...' : `Pay ₹${totalAmount.toLocaleString('en-IN')}`}</span>
                <CheckCircle2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
