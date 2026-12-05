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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Welcome, {studentFirstName}
            </h1>
            <span className="text-2xl sm:text-3xl animate-bounce">👋</span>
          </div>
          <p className="text-sm text-gray-400 mt-1 font-medium">
            {department} &bull; Roll No: {rollNumber}
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setShowIdCard(true)}
            className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#079BB5]/20 to-[#16A34A]/20 border border-[#079BB5]/40 text-xs font-bold text-white flex items-center gap-1.5 hover:brightness-125 transition shadow-sm"
          >
            <CreditCard className="w-3.5 h-3.5 text-[#079BB5]" />
            <span>School ID 🪪</span>
          </button>

          <div className="px-3.5 py-1.5 rounded-full bg-[#171d2b] border border-[#232a3b] text-xs font-semibold text-[#079BB5] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{department}</span>
          </div>

          <div className="px-3.5 py-1.5 rounded-full bg-[#171d2b] border border-[#232a3b] text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
            <span>Grade: {gradeLabel} ({percentageLabel})</span>
          </div>
        </div>
      </div>

      {/* The Six Colorful Module Cards */}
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
        <div className="bg-[#121622] border border-[#232a3b] rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white tracking-wide">Attendance Overview</h2>
            <button
              onClick={() => navigate('/student/attendance')}
              className="text-xs font-semibold text-[#079BB5] hover:text-[#06869c] flex items-center gap-1 transition"
            >
              <span>View Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 py-4 my-auto">
            <CircularGauge
              percentage={dashboardData.attendanceOverview?.theory || 94}
              label="Classes"
              color="#079BB5"
            />
            <CircularGauge
              percentage={dashboardData.attendanceOverview?.lab || 88}
              label="Practicals"
              color="#16A34A"
            />
            <CircularGauge
              percentage={dashboardData.attendanceOverview?.total || 92}
              label="Overall"
              color="#7C3AED"
            />
          </div>

          <div className="pt-4 mt-2 border-t border-[#232a3b]/70 flex items-center justify-between text-xs text-gray-400">
            <span>CBSE Minimum Requirement: 75%</span>
            <span className="text-emerald-400 font-medium">Eligible for Final Exams</span>
          </div>
        </div>

        {/* Today's Timetable Card */}
        <div className="bg-[#121622] border border-[#232a3b] rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#7C3AED]" />
              <h2 className="text-lg font-bold text-white tracking-wide">Today's Timetable</h2>
            </div>
            <button
              onClick={() => navigate('/student/timetable')}
              className="text-xs font-semibold text-[#7C3AED] hover:text-[#6929d5] flex items-center gap-1 transition"
            >
              <span>Full Schedule</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3 my-auto">
            {dashboardData.todayTimetable?.slice(0, 3).map((item, idx) => (
              <div
                key={item.id || idx}
                className="flex items-center justify-between p-3.5 rounded-xl bg-[#171d2b] border border-[#232a3b] hover:border-[#7C3AED]/40 transition group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-10 rounded-full bg-[#7C3AED] group-hover:scale-105 transition-transform" />
                  <div>
                    <h4 className="text-sm font-bold text-white">{item.subject}</h4>
                    <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                      <span>{item.faculty}</span>
                      <span>•</span>
                      <span className="text-gray-300 flex items-center gap-0.5">
                        <MapPin className="w-3 h-3 text-gray-400" /> {item.room}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="text-xs font-semibold text-gray-300 bg-[#0d1017] px-3 py-1.5 rounded-lg border border-[#232a3b]">
                  {item.time}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 mt-2 border-t border-[#232a3b]/70 flex items-center justify-between text-xs text-gray-400">
            <span>Room location: Block A & B</span>
            <span className="text-[#079BB5]">{dashboardData.todayTimetable?.length || 0} Classes Today</span>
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
