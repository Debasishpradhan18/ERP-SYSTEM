import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Search, Bell, LogOut, User as UserIcon, RefreshCw } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const Navbar = ({ onMenuClick }) => {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notices, setNotices] = useState([]);
  const [notifLoading, setNotifLoading] = useState(false);
  const [notifError, setNotifError] = useState(null);

  const noticesPath =
    role === 'admin' ? '/admin/notices' : role === 'teacher' ? '/teacher/notices' : '/student/notices';

  const fetchNotices = useCallback(async () => {
    if (!user) return;
    setNotifLoading(true);
    setNotifError(null);
    try {
      const res = await api.get('/notices');
      if (res.data?.success) {
        setNotices(Array.isArray(res.data.notices) ? res.data.notices : []);
      } else {
        setNotifError(res.data?.message || 'Failed to load notices');
      }
    } catch (err) {
      setNotifError(err.response?.data?.message || 'Unable to load notices');
    } finally {
      setNotifLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchNotices();
  }, [fetchNotices]);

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
              const nextState = !notifOpen;
              setNotifOpen(nextState);
              setDropdownOpen(false);
              if (nextState) {
                fetchNotices();
              }
            }}
            className="relative p-2.5 text-slate-300 hover:text-white rounded-xl bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {notices.length > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-[#0B0E17] animate-pulse" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2.5 w-80 bg-[#0F1320]/95 backdrop-blur-2xl border border-white/[0.12] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.75)] p-4 z-50 animate-page-enter">
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                <h4 className="text-sm font-semibold text-white">Notifications</h4>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={fetchNotices}
                    disabled={notifLoading}
                    title="Refresh notices"
                    className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.06] transition disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${notifLoading ? 'animate-spin' : ''}`} />
                  </button>
                  <span className="text-[11px] bg-cyan-500/15 text-cyan-300 border border-cyan-400/25 px-2.5 py-0.5 rounded-full font-medium">
                    {notices.length} {notices.length === 1 ? 'Notice' : 'Notices'}
                  </span>
                </div>
              </div>

              <div className="mt-3 space-y-2 text-xs max-h-72 overflow-y-auto">
                {notifLoading && notices.length === 0 ? (
                  <div className="py-6 text-center text-slate-400">Loading notices...</div>
                ) : notifError ? (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-400/25 text-rose-300 space-y-2">
                    <p>{notifError}</p>
                    <button
                      type="button"
                      onClick={fetchNotices}
                      className="text-cyan-300 font-semibold hover:underline"
                    >
                      Retry
                    </button>
                  </div>
                ) : notices.length === 0 ? (
                  <div className="py-6 text-center text-slate-400">No notices available right now.</div>
                ) : (
                  notices.slice(0, 5).map((notice) => (
                    <div
                      key={notice.id}
                      onClick={() => {
                        setNotifOpen(false);
                        navigate(noticesPath);
                      }}
                      className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] cursor-pointer transition"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-semibold text-white line-clamp-1">{notice.title}</p>
                        {notice.isImportant && (
                          <span className="shrink-0 text-[10px] px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-400/30 font-semibold">
                            Important
                          </span>
                        )}
                      </div>
                      <p className="text-slate-400 mt-0.5 line-clamp-2">{notice.content}</p>
                      <div className="flex items-center justify-between mt-1.5 text-[10px] text-slate-500">
                        <span>{notice.category}</span>
                        <span>{notice.date}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {notices.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen(false);
                    navigate(noticesPath);
                  }}
                  className="w-full mt-3 pt-2.5 border-t border-white/[0.08] text-center text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition"
                >
                  View all notices
                </button>
              )}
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
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={user?.name || 'User'}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-cyan-400/50 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500/25 to-blue-600/25 border border-cyan-400/40 ring-2 ring-cyan-400/30 flex items-center justify-center text-xs font-bold text-cyan-200">
                {(user?.name || 'U')
                  .split(' ')
                  .filter(Boolean)
                  .slice(0, 2)
                  .map((part) => part[0].toUpperCase())
                  .join('')}
              </div>
            )}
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
