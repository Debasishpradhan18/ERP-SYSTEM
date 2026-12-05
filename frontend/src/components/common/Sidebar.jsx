import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  LayoutDashboard,
  CalendarCheck,
  BookOpen,
  Calendar,
  FileText,
  Wallet,
  MessageSquare,
  Bell,
  User,
  Users,
  X,
  LogOut,
} from 'lucide-react';
import { useAuth, getDashboardPath } from '../../context/AuthContext';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const { role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  const studentLinks = [
    { name: 'Dashboard', path: '/student/dashboard', icon: LayoutDashboard },
    { name: 'Attendance', path: '/student/attendance', icon: CalendarCheck },
    { name: 'Report Card', path: '/student/examination', icon: BookOpen },
    { name: 'Timetable', path: '/student/timetable', icon: Calendar },
    { name: 'Homework', path: '/student/assignments', icon: FileText },
    { name: 'School Fees', path: '/student/fees', icon: Wallet },
    { name: 'Leave / Helpdesk', path: '/student/complaints', icon: MessageSquare },
    { name: 'Notice Board', path: '/student/notices', icon: Bell },
    { name: 'My Profile', path: '/student/profile', icon: User },
  ];

  const teacherLinks = [
    { name: 'Dashboard', path: '/teacher/dashboard', icon: LayoutDashboard },
    { name: 'Notice Board', path: '/teacher/notices', icon: Bell },
  ];

  const adminLinks = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Students', path: '/admin/students', icon: Users },
    { name: 'Requests & Leave', path: '/admin/complaints', icon: MessageSquare },
    { name: 'Notice Board', path: '/admin/notices', icon: Bell },
  ];

  const links =
    role === 'admin'
      ? adminLinks
      : role === 'teacher'
        ? teacherLinks
        : studentLinks;

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-md z-40 lg:hidden transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Glass Sidebar container */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-64 bg-[#0B0E17]/75 backdrop-blur-2xl border-r border-white/[0.08] shadow-[8px_0_32px_rgba(0,0,0,0.45)] flex flex-col transition-transform duration-300 ease-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-white/[0.07]">
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => navigate(getDashboardPath(role))}
          >
            <div className="p-2 rounded-xl bg-gradient-to-br from-cyan-500/25 via-blue-500/20 to-purple-500/25 border border-cyan-400/30 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)] group-hover:scale-105 transition-transform">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-extrabold tracking-tight text-white block leading-none">
                School{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  ERP
                </span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-medium">
                {role === 'admin' ? 'Admin Suite' : role === 'teacher' ? 'Teacher Suite' : 'Student Portal'}
              </span>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] lg:hidden transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto px-3.5 py-5 space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `group flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/25 via-blue-500/20 to-purple-500/15 text-white border border-cyan-400/35 shadow-[0_4px_20px_-4px_rgba(6,182,212,0.35)] font-semibold'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        isActive ? 'text-cyan-300' : 'text-slate-400 group-hover:text-cyan-300'
                      }`}
                    />
                    <span className="truncate">{link.name}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Footer / Logout */}
        <div className="p-3.5 border-t border-white/[0.07]">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-rose-400 bg-rose-500/[0.06] border border-rose-500/15 hover:bg-rose-500/15 hover:border-rose-500/30 hover:text-rose-300 transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
