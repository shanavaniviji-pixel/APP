import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { initialUsers } from '../../data/initialData';
import { User, UserRole } from '../../types';
import { Users, UserPlus, Shield, KeyRound, Check, X } from 'lucide-react';

export const AdminUsersScreen: React.FC = () => {
  const { showToast } = useApp();
  const [usersList, setUsersList] = useState<User[]>(initialUsers);
  const [showAddModal, setShowAddModal] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<UserRole>('receptionist');

  const handleCreateStaff = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      phone,
      role,
      joinedDate: new Date().toISOString().slice(0, 10),
    };
    setUsersList((prev) => [newUser, ...prev]);
    setShowAddModal(false);
    showToast(`Staff account created for ${name} (${role.toUpperCase()})`, 'success');
  };

  return (
    <div className="flex-1 pb-20 p-4 space-y-4 animate-in fade-in duration-300">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
            Staff & User Access Control
          </h2>
          <p className="text-xs text-stone-500">
            {usersList.length} Active System Accounts
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-3.5 py-2 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1 shadow-md transition-all cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          <span>New Staff</span>
        </button>
      </div>

      <div className="space-y-3">
        {usersList.map((u) => (
          <div
            key={u.id}
            className="p-3.5 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-2xs flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-2xl font-bold flex items-center justify-center text-sm ${
                  u.role === 'admin'
                    ? 'bg-rose-500/20 text-rose-600 dark:text-rose-400'
                    : u.role === 'receptionist'
                    ? 'bg-amber-500/20 text-amber-600 dark:text-amber-400'
                    : 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                }`}
              >
                {u.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-xs text-stone-900 dark:text-stone-100">
                  {u.name}
                </h4>
                <p className="text-[11px] text-stone-500">{u.email}</p>
                <p className="text-[10px] text-stone-400">Joined {u.joinedDate}</p>
              </div>
            </div>

            <span
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                u.role === 'admin'
                  ? 'bg-rose-500/10 text-rose-600 border-rose-500/30'
                  : u.role === 'receptionist'
                  ? 'bg-amber-500/10 text-amber-600 border-amber-500/30'
                  : 'bg-emerald-500/10 text-emerald-600 border-emerald-500/30'
              }`}
            >
              {u.role}
            </span>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <form
            onSubmit={handleCreateStaff}
            className="w-full max-w-md bg-white dark:bg-stone-900 rounded-3xl p-5 shadow-2xl space-y-4 border border-stone-200 dark:border-stone-800 animate-in slide-in-from-bottom-6"
          >
            <div className="flex items-center justify-between pb-2 border-b border-stone-200 dark:border-stone-800">
              <h3 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
                Create Staff Account
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-full text-stone-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              <div>
                <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
                  Staff Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
                  Account Role
                </label>
                <select
                  value={role}
                  onChange={(e: any) => setRole(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs"
                >
                  <option value="receptionist">Receptionist (Front Desk)</option>
                  <option value="admin">Administrator (Manager)</option>
                  <option value="customer">Customer Account</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              Provision Account
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
