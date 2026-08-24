import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  DollarSign,
  TrendingUp,
  BedDouble,
  Users,
  CalendarCheck,
  Percent,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Settings,
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { rooms, bookings, hotelInfo, setAdminTab } = useApp();

  const totalRevenue = bookings
    .filter((b) => b.bookingStatus !== 'cancelled')
    .reduce((acc, b) => acc + b.totalAmount, 0);

  const totalBookings = bookings.length;
  const confirmedBookings = bookings.filter((b) => b.bookingStatus !== 'cancelled').length;
  const cancelledBookings = bookings.filter((b) => b.bookingStatus === 'cancelled').length;
  const cancellationRate =
    totalBookings > 0 ? Math.round((cancelledBookings / totalBookings) * 100) : 0;

  const totalRooms = rooms.length;
  const occupiedRooms = rooms.filter((r) => r.status === 'occupied').length;
  const occupancyRate = totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 100) : 0;

  return (
    <div className="flex-1 pb-20 p-4 space-y-4 animate-in fade-in duration-300">
      {/* Top Revenue Bento Card */}
      <div className="bento-card p-5 space-y-3 relative overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase font-bold tracking-wider text-[#C5A059] flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4" />
            Executive Revenue Summary
          </span>
          <span className="accent-pill text-[10px]">
            FY 2026-27
          </span>
        </div>

        <div>
          <span className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </span>
          <p className="text-xs text-[#8E9299] mt-1 flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-emerald-400 font-bold">+18.4%</span> vs previous month
          </p>
        </div>
      </div>

      {/* KPI Bento Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="bento-card p-3.5 space-y-1">
          <span className="text-[10px] font-bold text-[#8E9299] uppercase">
            Occupancy Rate
          </span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold text-white">
              {occupancyRate}%
            </span>
            <span className="text-[11px] text-[#8E9299] font-medium">
              {occupiedRooms}/{totalRooms} Suites
            </span>
          </div>
        </div>

        <div className="bento-card p-3.5 space-y-1">
          <span className="text-[10px] font-bold text-[#8E9299] uppercase">
            Total Reservations
          </span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold text-white">
              {totalBookings}
            </span>
            <span className="text-[11px] text-[#C5A059] font-bold">
              {confirmedBookings} Active
            </span>
          </div>
        </div>

        <div className="bento-card p-3.5 space-y-1">
          <span className="text-[10px] font-bold text-[#8E9299] uppercase">
            Cancellation Rate
          </span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold text-rose-400">
              {cancellationRate}%
            </span>
            <span className="text-[11px] text-[#8E9299] font-medium">
              {cancelledBookings} Total
            </span>
          </div>
        </div>

        <div className="bento-card p-3.5 space-y-1">
          <span className="text-[10px] font-bold text-[#8E9299] uppercase">
            GST & Cess Rate
          </span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold text-[#C5A059]">
              {hotelInfo.taxRatePercent}%
            </span>
            <span className="text-[11px] text-[#8E9299] font-medium">
              Luxury Slab
            </span>
          </div>
        </div>
      </div>

      {/* Admin Shortcuts Bento */}
      <div className="space-y-2">
        <h3 className="font-semibold text-sm text-white">
          Administrative Modules
        </h3>
        <div className="grid grid-cols-3 gap-2.5">
          <button
            onClick={() => setAdminTab('rooms')}
            className="bento-card p-3.5 text-center hover:border-[#C5A059]/40 transition-all cursor-pointer group active:scale-98"
          >
            <div className="w-8 h-8 rounded-lg bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center mx-auto mb-1.5 group-hover:scale-110 transition-transform">
              <BedDouble className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-white block">
              Suites
            </span>
          </button>

          <button
            onClick={() => setAdminTab('bookings')}
            className="bento-card p-3.5 text-center hover:border-[#C5A059]/40 transition-all cursor-pointer group active:scale-98"
          >
            <div className="w-8 h-8 rounded-lg bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center mx-auto mb-1.5 group-hover:scale-110 transition-transform">
              <CalendarCheck className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-white block">
              Bookings
            </span>
          </button>

          <button
            onClick={() => setAdminTab('reports')}
            className="bento-card p-3.5 text-center hover:border-[#C5A059]/40 transition-all cursor-pointer group active:scale-98"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto mb-1.5 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-white block">
              Analytics
            </span>
          </button>
        </div>
      </div>

      {/* Recent High Value Bookings */}
      <div className="space-y-2.5">
        <h3 className="font-semibold text-sm text-white">
          Recent Reservations Audit
        </h3>
        <div className="space-y-2">
          {bookings.slice(0, 4).map((b) => (
            <div
              key={b.id}
              className="bento-card p-3 flex items-center justify-between text-xs"
            >
              <div>
                <h4 className="font-bold text-white">
                  {b.guestInfo.fullName}
                </h4>
                <p className="text-[10px] text-[#8E9299] font-mono mt-0.5">
                  #{b.bookingReference} • {b.roomTitle}
                </p>
              </div>
              <div className="text-right">
                <span className="font-bold text-[#C5A059] block">
                  ₹{b.totalAmount.toLocaleString('en-IN')}
                </span>
                <span
                  className={`text-[9px] font-bold uppercase ${
                    b.bookingStatus === 'cancelled'
                      ? 'text-rose-400'
                      : 'text-emerald-400'
                  }`}
                >
                  {b.bookingStatus}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
