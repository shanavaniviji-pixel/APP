import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { initialUsers } from '../data/initialData';
import {
  Shield,
  User,
  KeyRound,
  CheckCircle2,
  X,
  Sparkles,
  Lock,
  ArrowRight,
  UserCheck,
} from 'lucide-react';

export const RoleSwitcherSheet: React.FC = () => {
  const {
    roleSwitcherOpen,
    setRoleSwitcherOpen,
    userRole,
    setUserRole,
    currentUser,
    setCurrentUser,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'demo' | 'login'>('demo');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [selectedRoleForLogin, setSelectedRoleForLogin] = useState<UserRole>('customer');

  if (!roleSwitcherOpen) return null;

  const handleSelectDemoRole = (role: UserRole) => {
    const user = initialUsers.find((u) => u.role === role) || initialUsers[0];
    setUserRole(role);
    setCurrentUser(user);
    setRoleSwitcherOpen(false);
    showToast(`Switched to ${role.toUpperCase()} mode: ${user.name}`, 'success');
  };

  const handleCustomLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail) {
      showToast('Please enter your email', 'error');
      return;
    }
    const matchedUser = initialUsers.find((u) => u.role === selectedRoleForLogin) || {
      id: `user-${Date.now()}`,
      name: loginEmail.split('@')[0],
      email: loginEmail,
      phone: '+91 98000 00000',
      role: selectedRoleForLogin,
      joinedDate: '2026-08-23',
    };
    setUserRole(selectedRoleForLogin);
    setCurrentUser(matchedUser);
    setRoleSwitcherOpen(false);
    showToast(`Logged in as ${matchedUser.name} (${selectedRoleForLogin})`, 'success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="w-full max-w-md bg-[#15171C] rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl border border-white/10 max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-8 duration-300 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#C5A059]/10 text-[#C5A059]">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-lg text-white">
                Switch Role & Account
              </h2>
              <p className="text-xs text-[#8E9299]">
                Experience the app from different user permissions
              </p>
            </div>
          </div>
          <button
            id="btn-close-role-switcher"
            onClick={() => setRoleSwitcherOpen(false)}
            className="p-1.5 rounded-full hover:bg-white/10 text-[#8E9299] hover:text-white cursor-pointer"
            aria-label="Close role switcher"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex bg-[#0A0B0D] border border-white/10 rounded-xl p-1 my-4">
          <button
            id="tab-role-demo"
            onClick={() => setActiveTab('demo')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === 'demo'
                ? 'bg-[#C5A059] text-black font-bold shadow-xs'
                : 'text-[#8E9299] hover:text-white'
            }`}
          >
            Instant 1-Tap Demo
          </button>
          <button
            id="tab-role-login"
            onClick={() => setActiveTab('login')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === 'login'
                ? 'bg-[#C5A059] text-black font-bold shadow-xs'
                : 'text-[#8E9299] hover:text-white'
            }`}
          >
            Custom Sign In
          </button>
        </div>

        {activeTab === 'demo' ? (
          <div className="space-y-3">
            {/* Customer Role */}
            <div
              id="demo-role-customer"
              onClick={() => handleSelectDemoRole('customer')}
              className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                userRole === 'customer'
                  ? 'bg-[#C5A059]/15 border-[#C5A059]'
                  : 'bg-[#0A0B0D] border-white/10 hover:border-[#C5A059]/40'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/30 flex items-center justify-center font-bold text-sm">
                  C
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-sm text-white">
                      Customer (Guest)
                    </span>
                    <span className="accent-pill text-[9px]">
                      Platinum
                    </span>
                  </div>
                  <p className="text-xs text-[#8E9299]">
                    Siddharth Rao • Book rooms, view bookings, chat with AI
                  </p>
                </div>
              </div>
              {userRole === 'customer' ? (
                <CheckCircle2 className="w-5 h-5 text-[#C5A059]" />
              ) : (
                <ArrowRight className="w-4 h-4 text-[#8E9299]" />
              )}
            </div>

            {/* Receptionist Role */}
            <div
              id="demo-role-receptionist"
              onClick={() => handleSelectDemoRole('receptionist')}
              className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                userRole === 'receptionist'
                  ? 'bg-[#C5A059]/15 border-[#C5A059]'
                  : 'bg-[#0A0B0D] border-white/10 hover:border-[#C5A059]/40'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/30 flex items-center justify-center font-bold text-sm">
                  R
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-sm text-white">
                      Receptionist (Front Desk)
                    </span>
                    <span className="accent-pill text-[9px]">
                      Staff
                    </span>
                  </div>
                  <p className="text-xs text-[#8E9299]">
                    Ananya Sharma • Arrivals, Check-in, Check-out, Room Cleaning
                  </p>
                </div>
              </div>
              {userRole === 'receptionist' ? (
                <CheckCircle2 className="w-5 h-5 text-[#C5A059]" />
              ) : (
                <ArrowRight className="w-4 h-4 text-[#8E9299]" />
              )}
            </div>

            {/* Admin Role */}
            <div
              id="demo-role-admin"
              onClick={() => handleSelectDemoRole('admin')}
              className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                userRole === 'admin'
                  ? 'bg-[#C5A059]/15 border-[#C5A059]'
                  : 'bg-[#0A0B0D] border-white/10 hover:border-[#C5A059]/40'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/30 flex items-center justify-center font-bold text-sm">
                  A
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-sm text-white">
                      Admin (General Manager)
                    </span>
                    <span className="accent-pill text-[9px]">
                      Full Access
                    </span>
                  </div>
                  <p className="text-xs text-[#8E9299]">
                    Vikramaditya Varma • Revenue, Room Config, Staff & Policy
                  </p>
                </div>
              </div>
              {userRole === 'admin' ? (
                <CheckCircle2 className="w-5 h-5 text-[#C5A059]" />
              ) : (
                <ArrowRight className="w-4 h-4 text-[#8E9299]" />
              )}
            </div>
          </div>
        ) : (
          <form onSubmit={handleCustomLogin} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#8E9299] mb-1">
                Select Account Role
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['customer', 'receptionist', 'admin'] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setSelectedRoleForLogin(r)}
                    className={`py-2 px-1 text-xs font-medium rounded-xl border text-center capitalize cursor-pointer transition-all ${
                      selectedRoleForLogin === r
                        ? 'bg-[#C5A059] text-black font-bold border-[#C5A059] shadow-xs'
                        : 'bg-[#0A0B0D] text-[#8E9299] border-white/10 hover:text-white'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#8E9299] mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder={
                  selectedRoleForLogin === 'admin'
                    ? 'admin@arise-grandluxury.com'
                    : selectedRoleForLogin === 'receptionist'
                    ? 'reception@arise-grandluxury.com'
                    : 'guest@example.com'
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#0A0B0D] text-white placeholder-[#8E9299] text-sm focus:border-[#C5A059] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#8E9299] mb-1">
                Password / Staff PIN
              </label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#0A0B0D] text-white placeholder-[#8E9299] text-sm focus:border-[#C5A059] focus:outline-hidden"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#C5A059] hover:bg-[#D4AF37] text-black font-bold text-sm transition-all shadow-md active:scale-98 cursor-pointer"
            >
              Sign In to {selectedRoleForLogin.toUpperCase()}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
