import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Room, RoomCategoryType } from '../../types';
import {
  Search,
  Filter,
  Star,
  Users,
  CheckCircle2,
  AlertCircle,
  SlidersHorizontal,
  X,
  BedDouble,
  Maximize2,
  Eye,
} from 'lucide-react';

export const RoomBrowserScreen: React.FC = () => {
  const {
    rooms,
    bookings,
    t,
    setSelectedRoomForDetail,
    setBookingModalRoom,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(35000);
  const [adultsFilter, setAdultsFilter] = useState<number>(1);
  const [sortBy, setSortBy] = useState<'featured' | 'price_low' | 'price_high' | 'rating'>('featured');
  const [checkInDate, setCheckInDate] = useState<string>('2026-08-25');
  const [checkOutDate, setCheckOutDate] = useState<string>('2026-08-28');
  const [showFiltersModal, setShowFiltersModal] = useState<boolean>(false);

  const categories: { label: string; value: string }[] = [
    { label: 'All Rooms', value: 'all' },
    { label: 'Deluxe King', value: 'Deluxe King Room' },
    { label: 'Ocean Villa', value: 'Ocean View Villa' },
    { label: 'Executive Club', value: 'Executive Club Suite' },
    { label: 'Presidential Suite', value: 'Presidential Luxury Suite' },
    { label: 'Garden Cottage', value: 'Garden Cottage' },
    { label: 'Family Suite', value: 'Family Suite' },
  ];

  // Check if room has overlapping confirmed or checked-in bookings for selected dates
  const isRoomBookedForDates = (roomId: string) => {
    if (!checkInDate || !checkOutDate) return false;
    const aStart = new Date(checkInDate).getTime();
    const aEnd = new Date(checkOutDate).getTime();

    return bookings.some((b) => {
      if (b.roomId !== roomId) return false;
      if (b.bookingStatus === 'cancelled' || b.bookingStatus === 'checked_out') return false;
      const bStart = new Date(b.checkInDate).getTime();
      const bEnd = new Date(b.checkOutDate).getTime();
      return aStart < bEnd && aEnd > bStart;
    });
  };

  const filteredRooms = useMemo(() => {
    let result = rooms.filter((room) => {
      if (selectedCategory !== 'all' && room.category !== selectedCategory) return false;
      if (room.pricePerNight > maxPrice) return false;
      if (room.capacity.adults < adultsFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = room.title.toLowerCase().includes(q);
        const matchesCategory = room.category.toLowerCase().includes(q);
        const matchesAmenity = room.amenities.some((a) => a.toLowerCase().includes(q));
        if (!matchesTitle && !matchesCategory && !matchesAmenity) return false;
      }
      return true;
    });

    if (sortBy === 'price_low') {
      result.sort((a, b) => a.pricePerNight - b.pricePerNight);
    } else if (sortBy === 'price_high') {
      result.sort((a, b) => b.pricePerNight - a.pricePerNight);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [rooms, selectedCategory, maxPrice, adultsFilter, searchQuery, sortBy]);

  return (
    <div className="flex-1 pb-20 space-y-4 animate-in fade-in duration-300">
      {/* Top Search & Filter Bar */}
      <div className="sticky top-0 z-20 bg-[#0A0B0D]/95 backdrop-blur-xl p-4 space-y-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-[#8E9299] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by suite, villa, or amenity..."
              className="w-full pl-9.5 pr-4 py-2.5 rounded-xl bg-[#15171C] border border-white/10 text-xs font-medium text-white placeholder-[#8E9299] focus:outline-hidden focus:border-[#C5A059]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8E9299] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            onClick={() => setShowFiltersModal(true)}
            className="p-2.5 rounded-xl bg-[#15171C] border border-white/10 text-[#8E9299] hover:text-white cursor-pointer relative"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>

        {/* Date Availability Bar */}
        <div className="flex items-center gap-2 text-xs bg-[#15171C] p-2.5 rounded-xl border border-white/10">
          <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-wider shrink-0">
            Dates:
          </span>
          <input
            type="date"
            value={checkInDate}
            onChange={(e) => setCheckInDate(e.target.value)}
            className="text-xs bg-transparent text-white font-semibold focus:outline-hidden"
          />
          <span className="text-[#8E9299]">→</span>
          <input
            type="date"
            value={checkOutDate}
            onChange={(e) => setCheckOutDate(e.target.value)}
            className="text-xs bg-transparent text-white font-semibold focus:outline-hidden"
          />
        </div>

        {/* Category Horizontal Scroll Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat.value
                  ? 'bg-[#C5A059] text-black shadow-md'
                  : 'bg-[#15171C] text-[#8E9299] border border-white/10 hover:border-[#C5A059]/40 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Summary & Count */}
      <div className="px-4 flex items-center justify-between text-xs text-[#8E9299]">
        <span>
          Showing <strong className="text-white">{filteredRooms.length}</strong> available suite{filteredRooms.length !== 1 ? 's' : ''}
        </span>
        <select
          value={sortBy}
          onChange={(e: any) => setSortBy(e.target.value)}
          className="bg-transparent text-xs font-semibold text-white border-b border-white/20 pb-0.5 focus:outline-hidden cursor-pointer"
        >
          <option value="featured" className="bg-[#15171C] text-white">Sort: Featured</option>
          <option value="price_low" className="bg-[#15171C] text-white">Price: Low to High</option>
          <option value="price_high" className="bg-[#15171C] text-white">Price: High to Low</option>
          <option value="rating" className="bg-[#15171C] text-white">Highest Rated</option>
        </select>
      </div>

      {/* Room Cards List */}
      <div className="px-4 space-y-4">
        {filteredRooms.length === 0 ? (
          <div className="py-16 text-center space-y-2 bento-card p-6">
            <BedDouble className="w-10 h-10 text-[#8E9299] mx-auto opacity-50" />
            <h3 className="font-semibold text-base text-white">
              No Suites Match Your Filters
            </h3>
            <p className="text-xs text-[#8E9299] max-w-xs mx-auto">
              Try adjusting your price range, guest count, or category filter to discover available rooms.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setMaxPrice(35000);
                setSearchQuery('');
              }}
              className="mt-2 px-4 py-2 rounded-xl bg-[#C5A059] text-black text-xs font-bold"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          filteredRooms.map((room) => {
            const isBooked = isRoomBookedForDates(room.id);
            return (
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
                  {/* Category Pill */}
                  <div className="absolute top-3 left-3 accent-pill bg-black/60 backdrop-blur-md">
                    {room.category}
                  </div>

                  {/* Availability Badge */}
                  <div className="absolute top-3 right-3">
                    {isBooked ? (
                      <div className="px-2.5 py-1 rounded-full bg-rose-950/80 backdrop-blur-md text-rose-300 border border-rose-500/40 text-[10px] font-bold flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>Booked on Dates</span>
                      </div>
                    ) : (
                      <div className="px-2.5 py-1 rounded-full bg-emerald-950/80 backdrop-blur-md text-emerald-300 border border-emerald-500/40 text-[10px] font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Available</span>
                      </div>
                    )}
                  </div>

                  {/* Rating Badge */}
                  <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded-lg bg-[#15171C]/90 border border-white/10 text-white text-xs font-bold flex items-center gap-1">
                    <Star className="w-3 h-3 fill-[#C5A059] text-[#C5A059]" />
                    <span>{room.rating}</span>
                    <span className="text-[10px] text-[#8E9299]">({room.reviewsCount})</span>
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-base text-white">
                        {room.title}
                      </h3>
                      <p className="text-xs text-[#8E9299] line-clamp-1 mt-0.5">
                        {room.description}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-lg font-bold text-[#C5A059]">
                        ₹{room.pricePerNight.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[10px] text-[#8E9299] block">{t.perNight}</span>
                    </div>
                  </div>

                  {/* Specifications grid */}
                  <div className="grid grid-cols-3 gap-2 py-2.5 px-3 rounded-xl bg-[#0A0B0D] border border-white/5 text-[11px] text-[#8E9299]">
                    <div>
                      <span className="text-[10px] text-[#8E9299] block font-medium">Space</span>
                      <strong className="text-white">{room.sizeSqFt} sq.ft</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#8E9299] block font-medium">Capacity</span>
                      <strong className="text-white">
                        {room.capacity.adults} Adults, {room.capacity.children} Child
                      </strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#8E9299] block font-medium">View</span>
                      <strong className="text-white truncate block">
                        {room.viewType}
                      </strong>
                    </div>
                  </div>

                  {/* Amenities Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {room.amenities.slice(0, 4).map((a, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-lg bg-[#0A0B0D] border border-white/5 text-[#8E9299] text-[10px]"
                      >
                        {a}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => setSelectedRoomForDetail(room)}
                      className="flex-1 py-2.5 rounded-xl bg-[#0A0B0D] hover:bg-white/10 border border-white/10 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{t.viewDetails}</span>
                    </button>
                    <button
                      onClick={() => setBookingModalRoom(room)}
                      disabled={isBooked}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                        isBooked
                          ? 'bg-[#1E2128] text-[#8E9299] border border-white/5 cursor-not-allowed'
                          : 'bg-[#C5A059] hover:bg-[#D4AF37] text-black shadow-md'
                      }`}
                    >
                      <span>{isBooked ? 'Unavailable' : t.bookNow}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Filter Bottom Sheet Modal */}
      {showFiltersModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-md">
          <div className="w-full max-w-md bg-[#15171C] rounded-t-3xl p-5 shadow-2xl space-y-4 border-t border-white/10">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <h3 className="font-semibold text-base text-white">
                Filter Luxury Suites
              </h3>
              <button
                onClick={() => setShowFiltersModal(false)}
                className="p-1 rounded-full text-[#8E9299] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-white mb-1">
                  Maximum Price per Night: ₹{maxPrice.toLocaleString('en-IN')}
                </label>
                <input
                  type="range"
                  min="5000"
                  max="35000"
                  step="1000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#C5A059]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white mb-1">
                  Minimum Adults Capacity
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setAdultsFilter(num)}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                        adultsFilter === num
                          ? 'bg-[#C5A059] text-black border-[#C5A059]'
                          : 'bg-[#0A0B0D] text-[#8E9299] border-white/10 hover:text-white'
                      }`}
                    >
                      {num}+
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowFiltersModal(false)}
              className="w-full py-3 rounded-xl bg-[#C5A059] hover:bg-[#D4AF37] text-black font-bold text-xs shadow-md transition-colors"
            >
              Apply Filters ({filteredRooms.length} Suites)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
