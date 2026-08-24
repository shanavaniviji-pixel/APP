import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { hotelRepository } from '../../services/api';
import { Settings, Save, ShieldCheck, Phone, Mail, MapPin } from 'lucide-react';

export const AdminSettingsScreen: React.FC = () => {
  const { hotelInfo, setHotelInfo, showToast } = useApp();

  const [name, setName] = useState(hotelInfo.name);
  const [tagline, setTagline] = useState(hotelInfo.tagline);
  const [phone, setPhone] = useState(hotelInfo.phone);
  const [email, setEmail] = useState(hotelInfo.email);
  const [taxRatePercent, setTaxRatePercent] = useState(hotelInfo.taxRatePercent);
  const [cancellationFreeHours, setCancellationFreeHours] = useState(
    hotelInfo.cancellationFreeHours
  );

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const updated = await hotelRepository.updateHotelInfo({
        name,
        tagline,
        phone,
        email,
        taxRatePercent,
        cancellationFreeHours,
      });
      setHotelInfo(updated);
      showToast('Hotel settings & policy updated successfully!', 'success');
    } catch (err: any) {
      showToast(err.message || 'Failed to update settings', 'error');
    }
  };

  return (
    <div className="flex-1 pb-20 p-4 space-y-4 animate-in fade-in duration-300">
      <div>
        <h2 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
          Resort Policy & Configuration
        </h2>
        <p className="text-xs text-stone-500">
          Manage system tax rates, cancellation rules, and general information
        </p>
      </div>

      <form
        onSubmit={handleSaveSettings}
        className="bg-white dark:bg-stone-900 rounded-3xl p-5 shadow-xs border border-stone-200 dark:border-stone-800 space-y-4 text-xs"
      >
        <div>
          <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
            Resort Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-xs font-serif font-bold"
            required
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
            Brand Tagline
          </label>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-xs"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
              Contact Phone
            </label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-xs"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
              Reservations Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-xs"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-stone-100 dark:border-stone-800">
          <div>
            <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
              GST Tax Rate (%)
            </label>
            <input
              type="number"
              value={taxRatePercent}
              onChange={(e) => setTaxRatePercent(Number(e.target.value))}
              className="w-full p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-xs font-bold"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
              100% Refund Window (Hrs)
            </label>
            <input
              type="number"
              value={cancellationFreeHours}
              onChange={(e) => setCancellationFreeHours(Number(e.target.value))}
              className="w-full p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-xs font-bold"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>Update System Policy</span>
        </button>
      </form>
    </div>
  );
};
