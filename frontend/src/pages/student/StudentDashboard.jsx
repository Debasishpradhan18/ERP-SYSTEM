import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CalendarCheck,
  BookOpen,
  UserCheck,
  Wallet,
  Calendar,
  MessageSquare,
  Clock,
  ArrowRight,
  BookMarked,
  MapPin,
  Sparkles,
  CreditCard,
} from 'lucide-react';
import ModuleCard from '../../components/dashboard/ModuleCard';
import CircularGauge from '../../components/common/CircularGauge';
import StudentIDCardModal from '../../components/common/StudentIDCardModal';
import api, { mockStudentData } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(mockStudentData);
  const [loading, setLoading] = useState(false);
  const [showIdCard, setShowIdCard] = useState(false);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/student/dashboard');
        if (res.data.success) {
          setDashboardData(res.data.data);
        }
      } catch (err) {
        console.warn('Using mock dashboard data:', err.message);
      }
    };
    fetchDashboard();
  }, []);

  const cards = [
    {
      title: 'Attendance',
      icon: CalendarCheck,
      color: '#079BB5',
      link: '/student/attendance',
      info: 'More info',
    },
    {
      title: 'Report Card',
      icon: BookOpen,
      color: '#16A34A',
      link: '/student/examination',
      info: 'More info',
    },
    {
      title: 'Class Teacher',
      icon: UserCheck,
      color: '#475569',
      link: '/student/profile',
      info: 'More info',
    },
    {
      title: 'School Fees',
      icon: Wallet,
      color: '#DC3545',
      link: '/student/fees',
      info: 'More info',
    },
    {
      title: 'Timetable',
      icon: Calendar,
      color: '#7C3AED',
      link: '/student/timetable',
      info: 'More info',
    },
    {
      title: 'Leave / Help',
      icon: MessageSquare,
      color: '#EA8000',
      link: '/student/complaints',
      info: 'More info',
    },
  ];

  const studentInfo = dashboardData?.student || {};
  const studentFirstName = (user?.name || studentInfo.name || 'Student').split(' ')[0];
  const rollNumber = studentInfo.rollNumber || user?.rollNumber || 'N/A';
  const department = studentInfo.department || user?.department || 'Student Portal';
  const gradeLabel = studentInfo.grade || dashboardData?.cards?.examination?.grade || 'A1';
  const percentageLabel = studentInfo.percentage || dashboardData?.cards?.examination?.percentage || '91.8%';

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="glass-panel rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Welcome,{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent">
                {studentFirstName}
              </span>
            </h1>
            <span className="text-2xl sm:text-3xl">👋</span>
          </div>
          <p className="text-sm text-slate-400 mt-1 font-medium">
            {department} &bull; Roll No: <span className="text-cyan-300 font-semibold">{rollNumber}</span>
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setShowIdCard(true)}
            className="px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-cyan-400/40 text-xs font-semibold text-white flex items-center gap-1.5 hover:border-cyan-300/70 hover:shadow-[0_0_20px_-4px_rgba(6,182,212,0.5)] transition-all"
          >
            <CreditCard className="w-3.5 h-3.5 text-cyan-300" />
            <span>School ID 🪪</span>
          </button>

          <div className="px-3.5 py-2 rounded-full glass-card-inner text-xs font-semibold text-cyan-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{department}</span>
          </div>

          <div className="px-3.5 py-2 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-xs font-semibold text-emerald-300 flex items-center gap-1.5">
            <span>Grade: {gradeLabel} ({percentageLabel})</span>
          </div>
        </div>
      </div>

      {/* The Six Glassmorphism Module Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {cards.map((c) => (
          <ModuleCard
            key={c.title}
            title={c.title}
            icon={c.icon}
            color={c.color}
            link={c.link}
            info={c.info}
          />
        ))}
      </div>

      {/* Bottom Section: Attendance Overview & Today's Timetable */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Overview Card */}
        <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">Attendance Overview</h2>
              <p className="text-xs text-slate-400 mt-0.5">Live class & practical attendance status</p>
            </div>
            <button
              onClick={() => navigate('/student/attendance')}
              className="px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-400/25 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/20 flex items-center gap-1 transition"
            >
              <span>View Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 py-4 my-auto">
            <CircularGauge
              percentage={dashboardData.attendanceOverview?.theory || 94}
              label="Classes"
              color="#06B6D4"
            />
            <CircularGauge
              percentage={dashboardData.attendanceOverview?.lab || 88}
              label="Practicals"
              color="#10B981"
            />
            <CircularGauge
              percentage={dashboardData.attendanceOverview?.total || 92}
              label="Overall"
              color="#8B5CF6"
            />
          </div>

          <div className="pt-4 mt-2 border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-400">
            <span>CBSE Minimum Requirement: 75%</span>
            <span className="text-emerald-400 font-semibold">Eligible for Final Exams</span>
          </div>
        </div>

        {/* Today's Timetable Card */}
        <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-purple-500/15 border border-purple-400/30 text-purple-300">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white tracking-tight">Today's Timetable</h2>
                <p className="text-xs text-slate-400">Daily period schedule</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/student/timetable')}
              className="px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-400/25 text-xs font-semibold text-purple-300 hover:bg-purple-500/20 flex items-center gap-1 transition"
            >
              <span>Full Schedule</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2.5 my-auto">
            {dashboardData.todayTimetable?.slice(0, 3).map((item, idx) => (
              <div
                key={item.id || idx}
                className="flex items-center justify-between p-3.5 rounded-2xl glass-card-inner hover:bg-white/[0.06] hover:border-purple-400/35 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-10 rounded-full bg-gradient-to-b from-cyan-400 to-purple-500 group-hover:scale-y-110 transition-transform" />
                  <div>
                    <h4 className="text-sm font-bold text-white">{item.subject}</h4>
                    <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                      <span>{item.faculty}</span>
                      <span>&bull;</span>
                      <span className="text-slate-300 flex items-center gap-0.5">
                        <MapPin className="w-3 h-3 text-cyan-400" /> {item.room}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="text-[11px] font-semibold text-cyan-200 bg-white/[0.05] px-3 py-1.5 rounded-xl border border-white/[0.09] shrink-0">
                  {item.time}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 mt-2 border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-400">
            <span>School Wing: Secondary Block</span>
            <span className="text-cyan-300 font-semibold">{dashboardData.todayTimetable?.length || 0} Classes Today</span>
          </div>
        </div>
      </div>

      {/* Virtual ID Card Modal */}
      <StudentIDCardModal
        isOpen={showIdCard}
        onClose={() => setShowIdCard(false)}
      />
    </div>
  );
};

export default StudentDashboard;
