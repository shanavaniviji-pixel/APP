import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Room } from '../../types';
import {
  Search,
  Calendar,
  Users,
  Sparkles,
  Star,
  ArrowRight,
  ShieldCheck,
  Waves,
  Utensils,
  Dumbbell,
  Bot,
  Percent,
  Check,
  ChevronRight,
  MapPin,
  Clock,
  PhoneCall,
} from 'lucide-react';

export const CustomerHomeScreen: React.FC = () => {
  const {
    t,
    rooms,
    hotelInfo,
    setCustomerTab,
    setSelectedRoomForDetail,
    setBookingModalRoom,
    currentUser,
    setLanguageModalOpen,
  } = useApp();

  const [searchCheckIn, setSearchCheckIn] = useState('2026-08-25');
  const [searchCheckOut, setSearchCheckOut] = useState('2026-08-28');
  const [searchAdults, setSearchAdults] = useState(2);

  const featuredRooms = rooms.slice(0, 3);

  const handleSearchRooms = (e: React.FormEvent) => {
    e.preventDefault();
    setCustomerTab('rooms');
  };

  return (
    <div className="flex-1 pb-20 space-y-6 animate-in fade-in duration-300">
      {/* Hero Banner with Professional Luxury Styling */}
      <section className="relative w-full h-[270px] sm:h-[310px] overflow-hidden rounded-b-[28px] border-b border-white/10">
        <img
          src="https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&auto=format&fit=crop&q=80"
          alt="ARISE Luxury Resort Ocean View"
          className="w-full h-full object-cover brightness-[0.70]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-[#0A0B0D]/50 to-transparent flex flex-col justify-between p-5 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#15171C]/80 backdrop-blur-md border border-[#C5A059]/30 text-[11px] font-semibold text-[#C5A059]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>5-Star Coastal Sanctuary</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] uppercase tracking-widest text-[#8E9299] block font-medium">
                Welcome back
              </span>
              <span className="text-sm font-semibold text-[#C5A059]">{currentUser.name}</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="accent-pill inline-block mb-1">Exclusive Collection</div>
            <h1 className="text-2xl sm:text-3xl font-light tracking-tight text-white leading-tight">
              Discover <span className="font-medium text-[#C5A059]">Pinnacle Luxury</span>
            </h1>
            <p className="text-xs text-[#8E9299] line-clamp-2 max-w-md font-normal">
              {hotelInfo.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Quick Stay Search Bento Card */}
      <section className="px-4 -mt-10 relative z-20">
        <div className="bento-card p-4 shadow-2xl border border-white/10 space-y-3 bg-[#15171C]">
          <div className="flex items-center justify-between text-xs font-semibold text-white pb-2.5 border-b border-white/10">
            <span className="flex items-center gap-1.5 text-[#C5A059]">
              <Search className="w-3.5 h-3.5" />
              {t.searchRoomsPrompt}
            </span>
            <span className="text-[11px] text-[#8E9299] font-normal">Best Rate Guarantee</span>
          </div>

          <form onSubmit={handleSearchRooms} className="grid grid-cols-2 gap-2.5">
            <div className="p-2.5 rounded-xl bg-[#0A0B0D] border border-white/10">
              <label className="block text-[10px] font-bold text-[#8E9299] uppercase tracking-wider">
                {t.checkIn}
              </label>
              <input
                type="date"
                value={searchCheckIn}
                onChange={(e) => setSearchCheckIn(e.target.value)}
                className="w-full text-xs font-semibold bg-transparent text-white focus:outline-hidden mt-0.5"
              />
            </div>

            <div className="p-2.5 rounded-xl bg-[#0A0B0D] border border-white/10">
              <label className="block text-[10px] font-bold text-[#8E9299] uppercase tracking-wider">
                {t.checkOut}
              </label>
              <input
                type="date"
                value={searchCheckOut}
                onChange={(e) => setSearchCheckOut(e.target.value)}
                className="w-full text-xs font-semibold bg-transparent text-white focus:outline-hidden mt-0.5"
              />
            </div>

            <div className="col-span-2 flex items-center gap-2">
              <div className="flex-1 p-2.5 rounded-xl bg-[#0A0B0D] border border-white/10 flex items-center justify-between">
                <span className="text-xs font-medium text-[#8E9299]">
                  {t.guests}: <strong className="text-white">{searchAdults} {t.adults}</strong>
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSearchAdults(Math.max(1, searchAdults - 1))}
                    className="w-6 h-6 rounded-lg bg-[#15171C] text-white hover:bg-white/10 border border-white/10 flex items-center justify-center text-xs font-bold transition-colors cursor-pointer"
                  >
                    -
                  </button>
                  <button
                    type="button"
                    onClick={() => setSearchAdults(Math.min(6, searchAdults + 1))}
                    className="w-6 h-6 rounded-lg bg-[#15171C] text-white hover:bg-white/10 border border-white/10 flex items-center justify-center text-xs font-bold transition-colors cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                type="submit"
                id="btn-home-search-now"
                className="px-5 py-3 rounded-xl bg-[#C5A059] hover:bg-[#D4AF37] text-black font-bold text-xs flex items-center gap-1.5 shadow-lg active:scale-95 transition-all cursor-pointer"
              >
                <span>{t.search}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* AI Concierge Teaser Bento Card */}
      <section className="px-4">
        <div
          onClick={() => setCustomerTab('chat')}
          className="bento-card p-4 flex items-center justify-between cursor-pointer group hover:border-[#C5A059]/50 transition-all bg-gradient-to-br from-[#15171C] to-[#1E2128]"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#C5A059]/15 text-[#C5A059] border border-[#C5A059]/30 flex items-center justify-center shadow-md">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xs font-bold text-white">
                  {t.askAssistant}
                </h2>
                <span className="accent-pill text-[9px] py-0.5 px-2">
                  24/7 Concierge
                </span>
              </div>
              <p className="text-[11px] text-[#8E9299] mt-0.5">
                Instant dining reservations, spa bookings & multilingual guidance
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#C5A059] group-hover:translate-x-1 transition-transform" />
        </div>
      </section>

      {/* Featured Luxury Suites */}
      <section className="px-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-lg text-white">
              Featured Luxury Suites
            </h2>
            <p className="text-xs text-[#8E9299]">
              Handcrafted for elegance and serenity
            </p>
          </div>
          <button
            onClick={() => setCustomerTab('rooms')}
            className="text-xs font-semibold text-[#C5A059] flex items-center gap-0.5 hover:text-[#D4AF37] transition-colors"
          >
            <span>View All ({rooms.length})</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-4">
          {featuredRooms.map((room) => (
            <div
              key={room.id}
              className="bento-card overflow-hidden group hover:border-[#C5A059]/40 transition-all bg-[#15171C]"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={room.images[0]}
                  alt={room.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 accent-pill bg-black/60 backdrop-blur-md">
                  {room.category}
                </div>
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#15171C]/90 border border-white/10 text-white text-xs font-bold flex items-center gap-1 shadow-sm">
                  <Star className="w-3 h-3 fill-[#C5A059] text-[#C5A059]" />
                  <span>{room.rating}</span>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-sm text-white leading-snug">
                      {room.title}
                    </h3>
                    <p className="text-[11px] text-[#8E9299] flex items-center gap-2 mt-0.5">
                      <span>{room.sizeSqFt} sq.ft</span>
                      <span>•</span>
                      <span>{room.viewType}</span>
                      <span>•</span>
                      <span>Max {room.capacity.adults} Adults</span>
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-base font-bold text-[#C5A059]">
                      ₹{room.pricePerNight.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-[#8E9299] block">{t.perNight}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {room.amenities.slice(0, 3).map((amenity, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 rounded-lg bg-[#0A0B0D] border border-white/5 text-[#8E9299] text-[10px] font-medium"
                    >
                      {amenity}
                    </span>
                  ))}
                  {room.amenities.length > 3 && (
                    <span className="px-2.5 py-0.5 rounded-lg bg-[#0A0B0D] border border-white/5 text-[#8E9299] text-[10px]">
                      +{room.amenities.length - 3} more
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                  <button
                    onClick={() => setSelectedRoomForDetail(room)}
                    className="flex-1 py-2.5 rounded-xl bg-[#0A0B0D] hover:bg-white/10 border border-white/10 text-white text-xs font-semibold transition-colors"
                  >
                    {t.viewDetails}
                  </button>
                  <button
                    onClick={() => setBookingModalRoom(room)}
                    className="flex-1 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#D4AF37] text-black text-xs font-bold shadow-md transition-colors"
                  >
                    {t.bookNow}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Special Promotional Offers Bento */}
      <section className="px-4 space-y-3">
        <h2 className="font-semibold text-lg text-white">
          Exclusive Resort Privileges
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bento-card p-4 relative overflow-hidden bg-gradient-to-br from-[#1E2128] to-[#15171C] border-[#C5A059]/30">
            <div className="relative z-10 space-y-1.5">
              <span className="accent-pill inline-block">
                Code: WELCOME20
              </span>
              <h3 className="font-bold text-sm text-white pt-1">20% Off Your First Stay</h3>
              <p className="text-xs text-[#8E9299]">
                Includes daily gourmet breakfast and complimentary airport EV transfer.
              </p>
            </div>
          </div>

          <div className="bento-card p-4 relative overflow-hidden bg-gradient-to-br from-[#15171C] to-[#1E2128]">
            <div className="relative z-10 space-y-1.5">
              <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-white text-[10px] font-bold uppercase tracking-wider inline-block">
                Code: ARISE10
              </span>
              <h3 className="font-bold text-sm text-white pt-1">10% Instant Wellness Privilege</h3>
              <p className="text-xs text-[#8E9299]">
                Applicable on all Suite & Villa stays with complimentary spa voucher.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hotel Amenities Grid */}
      <section className="px-4 space-y-3">
        <h2 className="font-semibold text-lg text-white">
          {t.amenities}
        </h2>
        <div className="grid grid-cols-2 gap-2.5">
          {hotelInfo.amenities.slice(0, 4).map((amenity, idx) => (
            <div
              key={idx}
              className="bento-card p-3.5 space-y-1.5 hover:border-[#C5A059]/30 transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-[#C5A059]/15 text-[#C5A059] flex items-center justify-center border border-[#C5A059]/20">
                <Waves className="w-4 h-4" />
              </div>
              <h3 className="text-xs font-semibold text-white">{amenity.name}</h3>
              <p className="text-[10px] text-[#8E9299] line-clamp-2 leading-tight">
                {amenity.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Hotel Contact & Location Footer */}
      <footer className="px-4 pt-4 border-t border-white/10 text-[#8E9299] text-xs space-y-2">
        <div className="flex items-start gap-2">
          <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
          <p className="text-[11px]">{hotelInfo.address}, {hotelInfo.city}, {hotelInfo.state}</p>
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
            Check-In: 2 PM | Check-Out: 11 AM
          </span>
          <span className="flex items-center gap-1">
            <PhoneCall className="w-3.5 h-3.5 text-[#C5A059]" />
            {hotelInfo.phone}
          </span>
        </div>
      </footer>
    </div>
  );
};
