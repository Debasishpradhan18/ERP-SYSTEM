import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Search, Bell, LogOut, User as UserIcon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = ({ onMenuClick }) => {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const userSubtitle =
    role === 'student'
      ? `${user?.department || 'Student'}${user?.rollNumber ? ` | Roll No: ${user.rollNumber}` : ''}`
      : role === 'teacher'
        ? user?.designation || 'Teacher Portal'
        : 'School Administration';

  return (
    <header className="h-16 bg-[#0B0E17]/65 backdrop-blur-2xl border-b border-white/[0.08] sticky top-0 z-30 flex items-center justify-between px-4 sm:px-8">
      {/* Left side: Hamburger button + Glass Search */}
      <div className="flex items-center gap-4 flex-1 max-w-md">
        <button
          onClick={onMenuClick}
          className="p-2 text-slate-300 hover:text-white lg:hidden rounded-xl bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="relative w-full hidden sm:block group">
          <Search className="w-4 h-4 text-slate-400 group-focus-within:text-cyan-400 transition-colors absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search subjects, notices, records..."
            className="w-full glass-input text-sm text-slate-100 pl-10 pr-4 py-2 rounded-xl focus:outline-none placeholder-slate-500"
          />
        </div>
      </div>

      {/* Right side: Notifications + Glass User profile badge */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setNotifOpen(!notifOpen);
              setDropdownOpen(false);
            }}
            className="relative p-2.5 text-slate-300 hover:text-white rounded-xl bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-[#0B0E17] animate-pulse" />
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2.5 w-80 bg-[#0F1320]/95 backdrop-blur-2xl border border-white/[0.12] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.75)] p-4 z-50 animate-page-enter">
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                <h4 className="text-sm font-semibold text-white">Notifications</h4>
                <span className="text-[11px] bg-cyan-500/15 text-cyan-300 border border-cyan-400/25 px-2.5 py-0.5 rounded-full font-medium">
                  Latest
                </span>
              </div>
              <div className="mt-3 space-y-2 text-xs">
                <div className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] cursor-pointer transition">
                  <p className="font-semibold text-white">Term 2 Examination Date Sheet</p>
                  <p className="text-slate-400 mt-0.5">Final assessment date sheet announced for Class 10.</p>
                </div>
                <div className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] cursor-pointer transition">
                  <p className="font-semibold text-white">Parent-Teacher Meeting (PTM)</p>
                  <p className="text-slate-400 mt-0.5">Upcoming PTM scheduled this Saturday at 10:00 AM.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Pill Badge */}
        <div className="relative">
          <div
            onClick={() => {
              setDropdownOpen(!dropdownOpen);
              setNotifOpen(false);
            }}
            className="flex items-center gap-3 p-1 sm:px-3 sm:py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] cursor-pointer border border-white/[0.09] hover:border-cyan-400/35 transition-all"
          >
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'}
              alt={user?.name || 'User'}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-cyan-400/50 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
            />
            <div className="hidden md:flex flex-col text-left pr-1">
              <span className="text-sm font-semibold text-white leading-tight">{user?.name || 'User'}</span>
              <span className="text-[11px] text-slate-400">{userSubtitle}</span>
            </div>
          </div>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2.5 w-56 bg-[#0F1320]/95 backdrop-blur-2xl border border-white/[0.12] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.75)] py-2 z-50 animate-page-enter">
              <div className="px-4 py-2.5 border-b border-white/[0.08]">
                <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
                <p className="text-xs text-slate-400 truncate">{user?.email}</p>
              </div>
              {role === 'student' && (
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    navigate('/student/profile');
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-white/[0.06] flex items-center gap-2.5 transition"
                >
                  <UserIcon className="w-4 h-4 text-cyan-400" />
                  Profile
                </button>
              )}
              <button
                onClick={() => {
                  setDropdownOpen(false);
                  logout();
                  navigate('/', { replace: true });
                }}
                className="w-full text-left px-4 py-2.5 text-sm text-rose-400 hover:bg-rose-500/10 flex items-center gap-2.5 transition"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
