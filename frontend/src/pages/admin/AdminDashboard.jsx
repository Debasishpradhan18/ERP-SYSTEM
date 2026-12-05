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
    { name: `Present (${attendanceSummary?.present ?? 82}%)`, value: attendanceSummary?.present ?? 82, color: '#06B6D4' },
    { name: `Absent (${attendanceSummary?.absent ?? 18}%)`, value: attendanceSummary?.absent ?? 18, color: '#F43F5E' },
  ];

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Principal &{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Admin Suite
            </span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">School Institutional Control, Classes & Student Analytics</p>
        </div>
        <span className="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-400/30 self-start sm:self-auto">
          Academic Session 2025–26
        </span>
      </div>

      {/* 4 Glass KPI Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-panel rounded-2xl p-5 border-cyan-500/30 bg-gradient-to-br from-cyan-500/15 via-transparent to-transparent hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">Total Students</p>
          <h3 className="text-3xl font-black text-white mt-2">{stats.totalStudents}</h3>
          <div className="absolute right-3 bottom-3 text-cyan-400/20">
            <GraduationCap className="w-14 h-14" />
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-5 border-emerald-500/30 bg-gradient-to-br from-emerald-500/15 via-transparent to-transparent hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">Total Teachers</p>
          <h3 className="text-3xl font-black text-white mt-2">{stats.totalFaculty}</h3>
          <div className="absolute right-3 bottom-3 text-emerald-400/20">
            <Users className="w-14 h-14" />
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-5 border-purple-500/30 bg-gradient-to-br from-purple-500/15 via-transparent to-transparent hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-purple-300">Active Classes</p>
          <h3 className="text-3xl font-black text-white mt-2">{stats.totalDepartments}</h3>
          <div className="absolute right-3 bottom-3 text-purple-400/20">
            <Building2 className="w-14 h-14" />
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-5 border-rose-500/30 bg-gradient-to-br from-rose-500/15 via-transparent to-transparent hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-rose-300">Open Requests</p>
          <h3 className="text-3xl font-black text-white mt-2">{stats.openComplaints}</h3>
          <div className="absolute right-3 bottom-3 text-rose-400/20">
            <AlertTriangle className="w-14 h-14" />
          </div>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Donut Chart: Attendance Summary */}
        <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white tracking-tight">Attendance Summary</h2>
            <div className="flex items-center gap-4 text-xs font-medium">
              <span className="flex items-center gap-1.5 text-cyan-300">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#06B6D4]" /> Present ({attendanceSummary?.present ?? 82}%)
              </span>
              <span className="flex items-center gap-1.5 text-rose-300">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_8px_#F43F5E]" /> Absent ({attendanceSummary?.absent ?? 18}%)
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
                  stroke="rgba(255,255,255,0.08)"
                >
                  {donutData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 19, 32, 0.92)',
                    borderColor: 'rgba(255,255,255,0.12)',
                    borderRadius: '12px',
                    backdropFilter: 'blur(12px)',
                  }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <p className="text-center text-xs text-slate-400 mt-2">
            School-wide aggregate student attendance this academic term
          </p>
        </div>

        {/* Bar Chart: Complaints Overview */}
        <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white tracking-tight">Requests Overview</h2>
            <span className="text-xs text-slate-400">Status resolution breakdown</span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={complaintsOverview}>
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 19, 32, 0.92)',
                    borderColor: 'rgba(255,255,255,0.12)',
                    borderRadius: '12px',
                    backdropFilter: 'blur(12px)',
                  }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {complaintsOverview.map((entry, index) => (
                    <Cell key={`bar-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <p className="text-center text-xs text-slate-400 mt-2">
            Real-time leave & helpdesk resolution overview
          </p>
        </div>
      </div>

      {/* Enrolled Students Directory */}
      <div className="glass-panel rounded-3xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight">Enrolled School Students</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Showing {studentsList.length} registered students across Class 10 sections
            </p>
          </div>
          <span className="text-xs bg-cyan-500/15 text-cyan-300 px-3 py-1 rounded-full font-semibold border border-cyan-400/30 self-start sm:self-auto">
            Academic Year 2025-26
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="py-3 px-4">Roll No</th>
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Class & Section</th>
                <th className="py-3 px-4">Admission No</th>
                <th className="py-3 px-4">Grade / %</th>
                <th className="py-3 px-4">Fee Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {studentsList.map((s) => (
                <tr key={s.id || s.rollNumber} className="hover:bg-white/[0.04] transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-cyan-300">{s.rollNumber}</td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-white">{s.user?.name || s.name}</div>
                    <div className="text-xs text-slate-400">{s.user?.email}</div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-300">{s.department}</td>
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-400">{s.registrationNumber}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-400/25">
                      {s.grade || 'A1'} {s.percentage ? `(${s.percentage})` : ''}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    {Number(s.dueFee) > 0 ? (
                      <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-rose-500/10 text-rose-300 border border-rose-400/25">
                        Due ₹{Number(s.dueFee).toLocaleString('en-IN')}
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-400/25">
                        Paid
                      </span>
                    )}
                  </td>
                </tr>
              ))}
              {studentsList.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-xs text-slate-400">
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
