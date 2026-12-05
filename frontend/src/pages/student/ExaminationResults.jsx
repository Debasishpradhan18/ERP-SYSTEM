import React, { useState } from 'react';
import { Award, Download, Calendar, FileText, CheckCircle, Trophy, Sparkles } from 'lucide-react';
import { mockExaminationData } from '../../services/api';
import confetti from 'canvas-confetti';
import toast from 'react-hot-toast';

const ExaminationResults = () => {
  const [activeTab, setActiveTab] = useState('Results');
  const [selectedSemester, setSelectedSemester] = useState('Term 1 (Half-Yearly)');
  const data = mockExaminationData;

  const handleDownloadMarksheet = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
    toast.success('Downloading Official Term 1 Report Card PDF...');
  };

  return (
    <div className="space-y-6">
      {/* Navigation Glass Tabs */}
      <div className="flex items-center gap-2 border-b border-white/[0.08] pb-4 flex-wrap">
        {['Exam Schedule', 'Internal Marks', 'Results'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
              activeTab === tab
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_8px_20px_-4px_rgba(6,182,212,0.5)]'
                : 'glass-card-inner text-slate-400 hover:text-white'
            }`}
          >
            {tab === 'Results' ? 'Report Card' : tab}
          </button>
        ))}
      </div>

      {activeTab === 'Results' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">Academic Report Card</h1>
              <p className="text-xs text-slate-400 mt-1">Term-wise evaluation, subject marks, and class rankings</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-400">Assessment:</span>
              <select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="glass-input rounded-xl py-2 px-3.5 text-sm text-white font-medium focus:outline-none"
              >
                <option value="Term 1 (Half-Yearly)">Term 1 (Half-Yearly)</option>
                <option value="Periodic Test 2">Periodic Test 2</option>
                <option value="Periodic Test 1">Periodic Test 1</option>
                <option value="Annual Final Exam">Annual Final Exam</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Subject-wise Marks Table */}
            <div className="lg:col-span-2 glass-panel rounded-3xl p-6">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/[0.08] text-xs font-semibold uppercase tracking-wider text-slate-400">
                      <th className="py-3.5 px-4">Subject</th>
                      <th className="py-3.5 px-4">Max Marks</th>
                      <th className="py-3.5 px-4">Marks Obtained</th>
                      <th className="py-3.5 px-4">Grade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-sm">
                    {data.results.map((r) => (
                      <tr key={r.id} className="hover:bg-white/[0.04] transition-colors">
                        <td className="py-4 px-4 font-semibold text-white">{r.subject}</td>
                        <td className="py-4 px-4 text-slate-400">{r.maxMarks}</td>
                        <td className="py-4 px-4 font-bold text-white">{r.marksObtained}</td>
                        <td className="py-4 px-4">
                          <span className={`inline-block px-3 py-1 text-xs font-bold rounded-lg ${
                            r.grade.startsWith('A')
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                              : 'bg-blue-500/15 text-blue-300 border border-blue-400/30'
                          }`}>
                            {r.grade}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* GPA Scorecard & Download Badge */}
            <div className="glass-panel rounded-3xl p-6 flex flex-col items-center justify-between text-center relative overflow-hidden">
              <div className="w-full">
                <div className="p-3 bg-amber-500/15 text-amber-300 rounded-2xl inline-flex mb-3 border border-amber-400/25 shadow-[0_0_20px_-4px_rgba(245,158,11,0.4)]">
                  <Trophy className="w-9 h-9" />
                </div>

                <div className="my-4 space-y-4">
                  <div className="p-4 rounded-2xl glass-card-inner">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Overall Percentage</p>
                    <p className="text-4xl font-black text-amber-300 mt-1">{data.percentage || '91.8%'}</p>
                    <span className="text-[11px] text-slate-400 mt-0.5 block">Grade: {data.grade || 'A1'} (Outstanding)</span>
                  </div>

                  <div className="p-4 rounded-2xl glass-card-inner">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Class Rank</p>
                    <p className="text-4xl font-black text-emerald-300 mt-1">{data.rank || '3rd'}</p>
                    <span className="text-[11px] text-slate-400 mt-0.5 block">Top 5% in Standard 10</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#171d2b] border border-[#232a3b]">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Class Standing</p>
                    <p className="text-sm font-bold text-white mt-1">{data.rank || 'Rank 3 in Class 10-A'}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleDownloadMarksheet}
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 transition shadow-[0_8px_24px_-4px_rgba(6,182,212,0.5)] mt-4"
              >
                <Download className="w-4 h-4" />
                <span>Download Report Card</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Exam Schedule' && (
        <div className="glass-panel rounded-3xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-white tracking-tight">Upcoming Examination Date Sheet</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.08] text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-3 px-4">Subject</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Time</th>
                  <th className="py-3 px-4">Room</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {data.schedule.map((s) => (
                  <tr key={s.id} className="hover:bg-white/[0.04]">
                    <td className="py-4 px-4 font-semibold text-white">{s.subject}</td>
                    <td className="py-4 px-4 text-slate-300">{s.date}</td>
                    <td className="py-4 px-4 text-emerald-300">{s.time}</td>
                    <td className="py-4 px-4 text-slate-400">{s.room}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'Internal Marks' && (
        <div className="glass-panel rounded-3xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-white tracking-tight">Periodic Assessment & Unit Tests</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.08] text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-3 px-4">Subject</th>
                  <th className="py-3 px-4">Mid Test 1 (30)</th>
                  <th className="py-3 px-4">Mid Test 2 (30)</th>
                  <th className="py-3 px-4">Assignment (10)</th>
                  <th className="py-3 px-4">Internal Total (50)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {data.internalMarks.map((m) => (
                  <tr key={m.id} className="hover:bg-white/[0.04]">
                    <td className="py-4 px-4 font-semibold text-white">{m.subject}</td>
                    <td className="py-4 px-4 text-slate-300">{m.test1}</td>
                    <td className="py-4 px-4 text-slate-300">{m.test2}</td>
                    <td className="py-4 px-4 text-slate-300">{m.assignment}</td>
                    <td className="py-4 px-4 font-bold text-cyan-300">{m.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExaminationResults;
