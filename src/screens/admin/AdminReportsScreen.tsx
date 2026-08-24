import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  BarChart3,
  TrendingUp,
  PieChart,
  Calendar,
  DollarSign,
  Download,
  Users,
  Star,
} from 'lucide-react';

export const AdminReportsScreen: React.FC = () => {
  const { bookings, rooms, hotelInfo } = useApp();

  const totalRev = bookings
    .filter((b) => b.bookingStatus !== 'cancelled')
    .reduce((acc, b) => acc + b.totalAmount, 0);

  return (
    <div className="flex-1 pb-20 p-4 space-y-4 animate-in fade-in duration-300">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
            Resort Financial & Yield Analytics
          </h2>
          <p className="text-xs text-stone-500">
            Performance Metrics & Trends
          </p>
        </div>
      </div>

      {/* Revenue Breakdown by Suite Type */}
      <div className="p-4 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-3">
        <h3 className="font-bold text-xs text-stone-900 dark:text-stone-100 flex items-center gap-1.5">
          <DollarSign className="w-4 h-4 text-amber-600" />
          <span>Revenue Contribution by Category</span>
        </h3>

        <div className="space-y-2.5 text-xs">
          <div>
            <div className="flex justify-between text-[11px] pb-1">
              <span>Presidential & Executive Suites</span>
              <strong className="font-mono">₹1,85,000 (54%)</strong>
            </div>
            <div className="w-full h-2 bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden">
              <div className="w-[54%] h-full bg-rose-600 rounded-full" />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] pb-1">
              <span>Ocean View Villas & Cottages</span>
              <strong className="font-mono">₹1,12,800 (33%)</strong>
            </div>
            <div className="w-full h-2 bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden">
              <div className="w-[33%] h-full bg-amber-600 rounded-full" />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] pb-1">
              <span>Deluxe King & Family Suites</span>
              <strong className="font-mono">₹45,000 (13%)</strong>
            </div>
            <div className="w-full h-2 bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden">
              <div className="w-[13%] h-full bg-emerald-600 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Average Length of Stay & Lead Time */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="p-3.5 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">
            Avg. Length of Stay
          </span>
          <span className="text-2xl font-extrabold text-stone-900 dark:text-stone-100 block">
            3.2 Nights
          </span>
          <span className="text-[10px] text-emerald-500 font-semibold">+0.4 nights YoY</span>
        </div>

        <div className="p-3.5 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">
            Avg. Daily Rate (ADR)
          </span>
          <span className="text-2xl font-extrabold text-amber-600 block">
            ₹18,450
          </span>
          <span className="text-[10px] text-stone-400 font-semibold">Luxury benchmark</span>
        </div>
      </div>

      {/* Guest Satisfaction Scores */}
      <div className="p-4 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-xs text-stone-900 dark:text-stone-100 flex items-center gap-1.5">
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span>Guest Rating Index: 4.9 / 5.0</span>
          </h3>
          <span className="text-[10px] text-stone-400">128 Verified Ratings</span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs text-stone-600 dark:text-stone-300">
          <div className="p-2 rounded-xl bg-stone-50 dark:bg-stone-800">
            <span className="text-[10px] text-stone-400 block">Cleanliness & Hygiene</span>
            <strong>4.98 ★</strong>
          </div>
          <div className="p-2 rounded-xl bg-stone-50 dark:bg-stone-800">
            <span className="text-[10px] text-stone-400 block">Hospitality & Staff</span>
            <strong>4.95 ★</strong>
          </div>
          <div className="p-2 rounded-xl bg-stone-50 dark:bg-stone-800">
            <span className="text-[10px] text-stone-400 block">Dining & Cuisine</span>
            <strong>4.88 ★</strong>
          </div>
          <div className="p-2 rounded-xl bg-stone-50 dark:bg-stone-800">
            <span className="text-[10px] text-stone-400 block">Ayurvedic Spa</span>
            <strong>4.92 ★</strong>
          </div>
        </div>
      </div>
    </div>
  );
};
