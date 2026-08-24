import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Room } from '../../types';
import {
  ArrowLeft,
  Star,
  ShieldCheck,
  Check,
  Calendar,
  Sparkles,
  Users,
  Maximize2,
  Bed,
  Eye,
  Clock,
  Waves,
  Heart,
  Share2,
} from 'lucide-react';

export const RoomDetailScreen: React.FC = () => {
  const {
    selectedRoomForDetail,
    setSelectedRoomForDetail,
    setBookingModalRoom,
    t,
    hotelInfo,
    showToast,
  } = useApp();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isSaved, setIsSaved] = useState(false);

  if (!selectedRoomForDetail) return null;

  const room = selectedRoomForDetail;

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Suite link copied to clipboard!', 'info');
  };

  return (
    <div className="fixed inset-0 z-40 bg-[#0A0B0D] text-white flex flex-col overflow-y-auto pb-24 animate-in slide-in-from-right-8 duration-300">
      {/* Top Floating Bar */}
      <div className="sticky top-0 z-50 px-4 py-3 bg-[#15171C]/90 backdrop-blur-xl flex items-center justify-between border-b border-white/10">
        <button
          onClick={() => setSelectedRoomForDetail(null)}
          className="p-2 rounded-xl bg-[#0A0B0D] border border-white/10 hover:bg-white/10 text-white cursor-pointer transition-colors"
          aria-label="Back to rooms list"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <h2 className="font-semibold text-sm text-white truncate max-w-[200px]">
          {room.title}
        </h2>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => {
              setIsSaved(!isSaved);
              showToast(isSaved ? 'Removed from favorites' : 'Saved to favorites!', 'info');
            }}
            className="p-2 rounded-xl bg-[#0A0B0D] border border-white/10 text-[#8E9299] hover:text-white cursor-pointer transition-colors"
            aria-label="Favorite suite"
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>
          <button
            onClick={handleShare}
            className="p-2 rounded-xl bg-[#0A0B0D] border border-white/10 text-[#8E9299] hover:text-white cursor-pointer transition-colors"
            aria-label="Share suite"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Image Gallery Carousel */}
      <div className="relative w-full h-72 sm:h-80 bg-black">
        <img
          src={room.images[selectedImageIndex] || room.images[0]}
          alt={room.title}
          className="w-full h-full object-cover transition-all duration-300"
        />
        <div className="absolute top-4 left-4 accent-pill bg-black/60 backdrop-blur-md">
          {room.category}
        </div>

        {/* Thumbnail Selector */}
        {room.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 p-1.5 rounded-2xl bg-black/70 backdrop-blur-md border border-white/10">
            {room.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImageIndex(idx)}
                className={`w-12 h-8 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                  selectedImageIndex === idx
                    ? 'border-[#C5A059] scale-105'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content Body */}
      <div className="p-4 sm:p-6 space-y-6 max-w-2xl mx-auto w-full">
        {/* Title, Rating & Price Header */}
        <div className="space-y-2 border-b border-white/10 pb-4">
          <div className="flex items-center justify-between">
            <span className="accent-pill text-[10px]">
              Suite #{room.roomNumber} • Floor {room.floor}
            </span>
            <div className="flex items-center gap-1 text-sm font-bold text-white">
              <Star className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" />
              <span>{room.rating}</span>
              <span className="text-xs text-[#8E9299] font-normal">
                ({room.reviewsCount} verified reviews)
              </span>
            </div>
          </div>

          <h1 className="text-2xl font-light tracking-tight text-white">
            {room.title}
          </h1>

          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-[#C5A059]">
              ₹{room.pricePerNight.toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-[#8E9299]">{t.perNight} (Excl. taxes)</span>
            {room.originalPrice && (
              <span className="text-xs text-[#8E9299] line-through">
                ₹{room.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
        </div>

        {/* Room Specifications Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="bento-card p-3 text-center space-y-1 bg-[#15171C]">
            <Maximize2 className="w-4 h-4 text-[#C5A059] mx-auto" />
            <span className="text-[10px] text-[#8E9299] block">Room Size</span>
            <strong className="text-xs text-white">{room.sizeSqFt} sq.ft</strong>
          </div>
          <div className="bento-card p-3 text-center space-y-1 bg-[#15171C]">
            <Bed className="w-4 h-4 text-[#C5A059] mx-auto" />
            <span className="text-[10px] text-[#8E9299] block">Bed Type</span>
            <strong className="text-xs text-white truncate block">{room.bedType}</strong>
          </div>
          <div className="bento-card p-3 text-center space-y-1 bg-[#15171C]">
            <Eye className="w-4 h-4 text-[#C5A059] mx-auto" />
            <span className="text-[10px] text-[#8E9299] block">View</span>
            <strong className="text-xs text-white truncate block">{room.viewType}</strong>
          </div>
          <div className="bento-card p-3 text-center space-y-1 bg-[#15171C]">
            <Users className="w-4 h-4 text-[#C5A059] mx-auto" />
            <span className="text-[10px] text-[#8E9299] block">Guests</span>
            <strong className="text-xs text-white">
              {room.capacity.adults}A + {room.capacity.children}C
            </strong>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <h3 className="font-semibold text-base text-white">
            About this Suite
          </h3>
          <p className="text-xs text-[#8E9299] leading-relaxed">
            {room.description}
          </p>
        </div>

        {/* Included Amenities List */}
        <div className="space-y-3">
          <h3 className="font-semibold text-base text-white">
            Room Amenities & Privileges
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {room.amenities.map((amenity, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-[#15171C] border border-white/10 text-xs text-white"
              >
                <div className="w-5 h-5 rounded-full bg-[#C5A059]/15 text-[#C5A059] flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3" />
                </div>
                <span className="font-medium text-[11px]">{amenity}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Cancellation & Refund Policy Box */}
        <div className="bento-card p-4 bg-[#15171C] border-[#C5A059]/30 space-y-2">
          <div className="flex items-center gap-2 text-[#C5A059] font-bold text-xs">
            <ShieldCheck className="w-4 h-4" />
            <span>ARISE Flexible Cancellation Guarantee</span>
          </div>
          <ul className="text-[11px] text-[#8E9299] space-y-1.5 pl-5 list-disc">
            <li>
              <strong className="text-white">100% Full Refund:</strong> Cancel up to 48 hours before check-in (2:00 PM on arrival date).
            </li>
            <li>
              <strong className="text-white">50% Partial Refund:</strong> Cancel between 24 and 48 hours prior to check-in.
            </li>
            <li>
              <strong className="text-white">Non-refundable:</strong> Within 24 hours of check-in time.
            </li>
          </ul>
        </div>

        {/* Hotel Inclusions */}
        <div className="bento-card p-4 bg-[#15171C] border-white/10 space-y-2">
          <h4 className="font-bold text-xs text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#C5A059]" />
            <span>Complimentary Inclusions</span>
          </h4>
          <p className="text-[11px] text-[#8E9299] leading-relaxed">
            • Daily gourmet buffet breakfast at The Saffron Spice (6:30 AM - 10:30 AM)<br />
            • 24/7 Access to Infinity Sunset Pool & Technogym Fitness Center<br />
            • High-speed Wi-Fi 6 across all suites and private beach cabanas<br />
            • 24/7 Digital Concierge & AI Butler assistance
          </p>
        </div>
      </div>

      {/* Sticky Bottom Booking Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-[#15171C]/95 backdrop-blur-xl border-t border-white/10 flex items-center justify-between max-w-2xl mx-auto">
        <div>
          <span className="text-[10px] text-[#8E9299] uppercase tracking-wider block font-semibold">
            Rate per Night
          </span>
          <span className="text-xl font-bold text-[#C5A059]">
            ₹{room.pricePerNight.toLocaleString('en-IN')}
          </span>
        </div>

        <button
          onClick={() => {
            setSelectedRoomForDetail(null);
            setBookingModalRoom(room);
          }}
          className="px-6 py-3 rounded-xl bg-[#C5A059] hover:bg-[#D4AF37] text-black font-bold text-xs shadow-lg active:scale-95 transition-all cursor-pointer"
        >
          {t.bookNow}
        </button>
      </div>
    </div>
  );
};
