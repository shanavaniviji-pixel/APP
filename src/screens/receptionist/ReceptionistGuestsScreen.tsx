import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { initialUsers } from '../../data/initialData';
import { Users, Search, Phone, Mail, Award, Calendar } from 'lucide-react';

export const ReceptionistGuestsScreen: React.FC = () => {
  const { bookings } = useApp();
  const [search, setSearch] = useState('');

  // Merge registered demo users + booking guests
  const guestList = [
    {
      id: 'g-1',
      name: 'Siddharth Rao',
      email: 'siddharth.rao@example.com',
      phone: '+91 98450 12345',
      tier: 'Platinum Elite',
      stays: 5,
      notes: 'Prefers high floor ocean suite, non-dairy almond milk.',
    },
    {
      id: 'g-2',
      name: 'Priya Sharma',
      email: 'priya.sharma@example.com',
      phone: '+91 98200 54321',
      tier: 'Gold Member',
      stays: 2,
      notes: 'Allergic to feather pillows, anniversary celebration.',
    },
    {
      id: 'g-3',
      name: 'Arjun Menon',
      email: 'arjun.menon@example.com',
      phone: '+91 94470 98765',
      tier: 'Silver Member',
      stays: 1,
      notes: 'Late checkout requested.',
    },
  ];

  const filtered = guestList.filter(
    (g) =>
      g.name.toLowerCase().includes(search.toLowerCase()) ||
      g.phone.includes(search) ||
      g.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex-1 pb-20 p-4 space-y-4 animate-in fade-in duration-300">
      <div className="relative">
        <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search guest directory by name or phone..."
          className="w-full pl-9 pr-4 py-2.5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-hidden focus:ring-2 focus:ring-amber-500"
        />
      </div>

      <div className="space-y-3">
        {filtered.map((guest) => (
          <div
            key={guest.id}
            className="p-4 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-2xs space-y-2.5"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-amber-600/20 text-amber-600 dark:text-amber-400 font-bold flex items-center justify-center text-sm">
                  {guest.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-xs text-stone-900 dark:text-stone-100">
                    {guest.name}
                  </h4>
                  <span className="px-2 py-0.2 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300 text-[10px] font-bold">
                    {guest.tier}
                  </span>
                </div>
              </div>
              <span className="text-[11px] text-stone-400 font-medium">
                {guest.stays} Total Stays
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs text-stone-600 dark:text-stone-300 pt-1">
              <div className="flex items-center gap-1.5 truncate">
                <Phone className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                <span className="truncate">{guest.phone}</span>
              </div>
              <div className="flex items-center gap-1.5 truncate">
                <Mail className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                <span className="truncate">{guest.email}</span>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-stone-50 dark:bg-stone-800/50 text-[11px] text-stone-600 dark:text-stone-400">
              <strong className="text-stone-700 dark:text-stone-300">Preferences: </strong>
              {guest.notes}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
