import React, { useState, useEffect } from 'react';
import { Users, GraduationCap, Building2, AlertTriangle } from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import api, { mockAdminStats } from '../../services/api';

const AdminDashboard = () => {
  const [dashboard, setDashboard] = useState(mockAdminStats);
  const [studentsList, setStudentsList] = useState([]);

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        const [statsRes, studentsRes] = await Promise.all([
          api.get('/admin/dashboard'),
          api.get('/admin/students'),
        ]);
        if (statsRes.data?.success) {
          setDashboard({
            stats: statsRes.data.stats,
            attendanceSummary: statsRes.data.attendanceSummary,
            complaintsOverview: statsRes.data.complaintsOverview,
          });
        }
        if (studentsRes.data?.success && studentsRes.data.students?.length) {
          setStudentsList(studentsRes.data.students);
        }
      } catch (err) {
        console.warn('Admin stats fetch note:', err.message);
      }
    };
    fetchAdminStats();
  }, []);

  const { stats, attendanceSummary, complaintsOverview } = dashboard;

  const donutData = [
    { name: `Present (${attendanceSummary?.present ?? 82}%)`, value: attendanceSummary?.present ?? 82, color: '#079BB5' },
    { name: `Absent (${attendanceSummary?.absent ?? 18}%)`, value: attendanceSummary?.absent ?? 18, color: '#DC3545' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Principal & Admin Dashboard</h1>
        <p className="text-sm text-gray-400 mt-1">School Institutional Control, Classes & Student Analytics</p>
      </div>

      {/* 4 Stat Cards matching reference screenshot */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Total Students */}
        <div className="bg-[#079BB5] rounded-2xl p-5 text-white shadow-lg relative overflow-hidden">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/80">Total Students</p>
          <h3 className="text-3xl font-black mt-2">{stats.totalStudents}</h3>
          <div className="absolute right-3 bottom-3 opacity-15">
            <GraduationCap className="w-16 h-16" />
          </div>
        </div>

        {/* Total Faculty */}
        <div className="bg-[#16A34A] rounded-2xl p-5 text-white shadow-lg relative overflow-hidden">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/80">Total Faculty</p>
          <h3 className="text-3xl font-black mt-2">{stats.totalFaculty}</h3>
          <div className="absolute right-3 bottom-3 opacity-15">
            <Users className="w-16 h-16" />
          </div>
        </div>

        {/* Total Departments */}
        <div className="bg-[#7C3AED] rounded-2xl p-5 text-white shadow-lg relative overflow-hidden">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/80">Total Departments</p>
          <h3 className="text-3xl font-black mt-2">{stats.totalDepartments}</h3>
          <div className="absolute right-3 bottom-3 opacity-15">
            <Building2 className="w-16 h-16" />
          </div>
        </div>

        {/* Open Complaints */}
        <div className="bg-[#DC3545] rounded-2xl p-5 text-white shadow-lg relative overflow-hidden">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/80">Open Complaints</p>
          <h3 className="text-3xl font-black mt-2">{stats.openComplaints}</h3>
          <div className="absolute right-3 bottom-3 opacity-15">
            <AlertTriangle className="w-16 h-16" />
          </div>
        </div>
      </div>

      {/* Analytics Charts matching reference screenshot */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Donut Chart: Attendance Summary */}
        <div className="bg-[#121622] border border-[#232a3b] rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white tracking-wide">Attendance Summary</h2>
            <div className="flex items-center gap-4 text-xs font-medium">
              <span className="flex items-center gap-1.5 text-[#079BB5]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#079BB5]" /> Present (82%)
              </span>
              <span className="flex items-center gap-1.5 text-[#DC3545]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#DC3545]" /> Absent (18%)
              </span>
            </div>
          </div>

          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={95}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {donutData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#171d2b', borderColor: '#232a3b', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <p className="text-center text-xs text-gray-400 mt-2">
            School-wide aggregate student attendance this academic term
          </p>
        </div>

        {/* Bar Chart: Complaints Overview */}
        <div className="bg-[#121622] border border-[#232a3b] rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white tracking-wide">Complaints Overview</h2>
            <span className="text-xs text-gray-400">Status resolution breakdown</span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={complaintsOverview}>
                <XAxis dataKey="name" stroke="#64748B" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#171d2b', borderColor: '#232a3b', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {complaintsOverview.map((entry, index) => (
                    <Cell key={`bar-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <p className="text-center text-xs text-gray-400 mt-2">
            22 of 39 complaints successfully resolved this academic cycle
          </p>
        </div>
      </div>

      {/* Enrolled Students Directory */}
      <div className="bg-[#121622] border border-[#232a3b] rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-white tracking-wide">Enrolled School Students</h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Showing {studentsList.length} registered students across Class 10 sections
            </p>
          </div>
          <span className="text-xs bg-[#079BB5]/15 text-[#079BB5] px-3 py-1 rounded-full font-semibold border border-[#079BB5]/30 self-start sm:self-auto">
            Academic Year 2025-26
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#232a3b] text-xs font-semibold uppercase tracking-wider text-gray-400">
                <th className="py-3 px-4">Roll No</th>
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Class & Section</th>
                <th className="py-3 px-4">Admission No</th>
                <th className="py-3 px-4">Grade / %</th>
                <th className="py-3 px-4">Fee Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e2433] text-sm">
              {studentsList.map((s) => (
                <tr key={s.id || s.rollNumber} className="hover:bg-[#161c28] transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-[#079BB5]">{s.rollNumber}</td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-white">{s.user?.name || s.name}</div>
                    <div className="text-xs text-gray-400">{s.user?.email}</div>
                  </td>
                  <td className="py-3.5 px-4 text-gray-300">{s.department}</td>
                  <td className="py-3.5 px-4 font-mono text-xs text-gray-400">{s.registrationNumber}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      {s.grade || 'A1'} {s.percentage ? `(${s.percentage})` : ''}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    {Number(s.dueFee) > 0 ? (
                      <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-red-500/10 text-red-400 border border-red-500/30">
                        Due ₹{Number(s.dueFee).toLocaleString('en-IN')}
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        Paid
                      </span>
                    )}
                  </td>
                </tr>
              ))}
              {studentsList.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-xs text-gray-400">
                    No student records loaded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
