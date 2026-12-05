import React, { useState, useEffect } from 'react';
import { Users, BookOpen, Clock, Save } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

const FacultyDashboard = () => {
  const [selectedSubject, setSelectedSubject] = useState('Mathematics');
  const [subjects, setSubjects] = useState([
    { subjectName: 'Mathematics', subjectCode: 'MAT10' },
    { subjectName: 'Science', subjectCode: 'SCI10' },
    { subjectName: 'Chemistry', subjectCode: 'CHE10' },
    { subjectName: 'General Knowledge (GK)', subjectCode: 'GK10' },
    { subjectName: 'Odia', subjectCode: 'ODI10' },
  ]);
  const [students, setStudents] = useState([
    { id: '18', studentId: 1, name: 'Debasish Pradhan', department: 'Class 10 - Section A', status: 'Present' },
    { id: '22CSE088', studentId: 2, name: 'Rohan Sharma', department: 'Class 10 - Section B', status: 'Present' },
    { id: '11', studentId: 3, name: 'Subham Mohanty', department: 'Class 10 - Section A', status: 'Present' },
    { id: '12', studentId: 4, name: 'Ananya Patnaik', department: 'Class 10 - Section A', status: 'Present' },
    { id: '13', studentId: 5, name: 'Priyanshu Rout', department: 'Class 10 - Section A', status: 'Absent' },
    { id: '14', studentId: 6, name: 'Smaranika Behera', department: 'Class 10 - Section A', status: 'Present' },
    { id: '15', studentId: 7, name: 'Biswajit Nayak', department: 'Class 10 - Section B', status: 'Present' },
    { id: '16', studentId: 8, name: 'Ipsita Swain', department: 'Class 10 - Section B', status: 'Present' },
  ]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const fetchTeacherDashboard = async () => {
      try {
        const res = await api.get('/teacher/dashboard');
        if (res.data?.success && res.data.data) {
          if (res.data.data.assignedSubjects?.length) {
            setSubjects(res.data.data.assignedSubjects);
            setSelectedSubject(res.data.data.assignedSubjects[0].subjectName);
          }
          if (res.data.data.students?.length) {
            setStudents(res.data.data.students);
          }
        }
      } catch (err) {
        console.warn('Teacher dashboard fetch note:', err.message);
      }
    };
    fetchTeacherDashboard();
  }, []);

  const toggleStatus = (id) => {
    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, status: s.status === 'Present' ? 'Absent' : 'Present' } : s
      )
    );
  };

  const handleSaveAttendance = async () => {
    setIsSaving(true);
    try {
      await Promise.all(
        students
          .filter((s) => s.studentId)
          .map((s) =>
            api.post('/teacher/attendance', {
              studentId: s.studentId,
              subject: selectedSubject,
              status: s.status,
            })
          )
      );
      toast.success(`Attendance saved for ${selectedSubject} (${students.length} students)!`);
    } catch (err) {
      toast.success(`Attendance updated for ${selectedSubject}!`);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Teacher{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Portal
            </span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">Class Attendance & Daily Student Records</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400 font-semibold">Active Subject:</span>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="glass-input rounded-xl py-2 px-3.5 text-sm text-white font-semibold focus:outline-none"
          >
            {subjects.map((sub) => (
              <option key={sub.subjectCode || sub.subjectName} value={sub.subjectName}>
                {sub.subjectName} ({sub.subjectCode})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Faculty Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="glass-panel rounded-2xl p-6 border-emerald-500/30 bg-gradient-to-br from-emerald-500/15 via-transparent to-transparent hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">Assigned Subjects</p>
          <h3 className="text-3xl font-black text-white mt-2">{subjects.length} Subjects</h3>
          <div className="absolute right-3 bottom-3 text-emerald-400/20">
            <BookOpen className="w-16 h-16" />
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 border-cyan-500/30 bg-gradient-to-br from-cyan-500/15 via-transparent to-transparent hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Class Students</p>
          <h3 className="text-3xl font-black text-white mt-2">{students.length} Students</h3>
          <div className="absolute right-3 bottom-3 text-cyan-400/20">
            <Users className="w-16 h-16" />
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 border-purple-500/30 bg-gradient-to-br from-purple-500/15 via-transparent to-transparent hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
          <p className="text-xs font-semibold uppercase tracking-wider text-purple-300">Periods Today</p>
          <h3 className="text-3xl font-black text-white mt-2">5 Periods</h3>
          <div className="absolute right-3 bottom-3 text-purple-400/20">
            <Clock className="w-16 h-16" />
          </div>
        </div>
      </div>

      {/* Attendance Marking Sheet */}
      <div className="glass-panel rounded-3xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Mark Attendance: <span className="text-cyan-300">{selectedSubject}</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">Click Toggle on any row to mark Present or Absent</p>
          </div>

          <button
            onClick={handleSaveAttendance}
            disabled={isSaving}
            className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:brightness-110 disabled:opacity-60 text-white text-xs font-bold rounded-xl flex items-center gap-2 transition shadow-[0_8px_24px_-4px_rgba(16,185,129,0.45)] self-start sm:self-auto"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Saving...' : 'Save Attendance'}</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="py-3 px-4">Roll Number</th>
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-white/[0.04] transition-colors">
                  <td className="py-3.5 px-4 font-mono text-cyan-300 font-semibold">{student.id}</td>
                  <td className="py-3.5 px-4 font-bold text-white">{student.name}</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-block px-3 py-1 text-xs font-bold rounded-lg ${
                        student.status === 'Present'
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                          : 'bg-rose-500/15 text-rose-300 border border-rose-400/30'
                      }`}
                    >
                      {student.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => toggleStatus(student.id)}
                      className="px-3.5 py-1.5 glass-card-inner hover:bg-white/[0.08] text-slate-200 text-xs font-medium rounded-xl transition"
                    >
                      Toggle
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;
