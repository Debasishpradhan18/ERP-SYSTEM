import React, { useState, useEffect, useCallback } from 'react';
import { Download, Trophy, AlertCircle, RefreshCw } from 'lucide-react';
import api from '../../services/api';
import confetti from 'canvas-confetti';
import toast from 'react-hot-toast';

const ExaminationResults = () => {
  const [activeTab, setActiveTab] = useState('Results');
  const [selectedTerm, setSelectedTerm] = useState('Term 2 Final Assessment');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchExamination = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/student/examination');
      if (res.data?.success) {
        setData(res.data);
      } else {
        setError('Unable to load examination records.');
      }
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to fetch examination details';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchExamination();
  }, [fetchExamination]);

  const handleDownloadMarksheet = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
    toast.success(`Prepared official ${selectedTerm} report card for download/print`);
    window.print();
  };

  const results = data?.results || [];
  const schedule = data?.schedule || [];

  const totalObtained = results.reduce((sum, r) => sum + Number(r.marksObtained || 0), 0);
  const totalMax = results.reduce((sum, r) => sum + Number(r.maxMarks || 100), 0);
  const computedPct = totalMax > 0 ? `${((totalObtained / totalMax) * 100).toFixed(1)}%` : null;

  return (
    <div className="space-y-6">
      {/* Navigation Glass Tabs */}
      <div className="flex items-center gap-2 border-b border-white/[0.08] pb-4 flex-wrap">
        {['Exam Schedule', 'Internal Marks', 'Results'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${activeTab === tab
              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_8px_20px_-4px_rgba(6,182,212,0.5)]'
              : 'glass-card-inner text-slate-400 hover:text-white'
              }`}
          >
            {tab === 'Results' ? 'Report Card' : tab}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="glass-panel rounded-3xl p-10 flex flex-col items-center justify-center gap-3 text-slate-300">
          <div className="w-9 h-9 rounded-full border-4 border-white/10 border-t-cyan-400 animate-spin" />
          <p className="text-xs uppercase tracking-wider text-slate-400">Loading examination records...</p>
        </div>
      ) : error ? (
        <div className="glass-panel rounded-3xl p-8 text-center space-y-4">
          <div className="inline-flex p-3 rounded-2xl bg-rose-500/15 border border-rose-400/30 text-rose-300">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Failed to Load Examination Data</h2>
            <p className="text-xs text-slate-400 mt-1">{error}</p>
          </div>
          <button
            onClick={fetchExamination}
            className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl text-xs font-semibold inline-flex items-center gap-2"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry</span>
          </button>
        </div>
      ) : (
        <>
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
                    value={selectedTerm}
                    onChange={(e) => setSelectedTerm(e.target.value)}
                    className="glass-input rounded-xl py-2 px-3.5 text-sm text-white font-medium focus:outline-none"
                  >
                    <option value="Term 2 Final Assessment">Term 2 Final Assessment</option>
                    <option value="Term 1 (Half-Yearly)">Term 1 (Half-Yearly)</option>
                    <option value="Periodic Test 2">Periodic Test 2</option>
                    <option value="Periodic Test 1">Periodic Test 1</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Subject-wise Marks Table */}
                <div className="lg:col-span-2 glass-panel rounded-3xl p-6">
                  {results.length === 0 ? (
                    <div className="py-10 text-center text-xs text-slate-400">
                      No report card results published yet for your account.
                    </div>
                  ) : (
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
                          {results.map((r) => (
                            <tr key={r.id || r.subject} className="hover:bg-white/[0.04] transition-colors">
                              <td className="py-4 px-4 font-semibold text-white">{r.subject}</td>
                              <td className="py-4 px-4 text-slate-400">{r.maxMarks}</td>
                              <td className="py-4 px-4 font-bold text-white">{r.marksObtained}</td>
                              <td className="py-4 px-4">
                                <span
                                  className={`inline-block px-3 py-1 text-xs font-bold rounded-lg ${
                                    String(r.grade).startsWith('A')
                                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                                      : 'bg-blue-500/15 text-blue-300 border border-blue-400/30'
                                  }`}
                                >
                                  {r.grade}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Scorecard & Download Badge */}
                <div className="glass-panel rounded-3xl p-6 flex flex-col items-center justify-between text-center relative overflow-hidden">
                  <div className="w-full">
                    <div className="p-3 bg-amber-500/15 text-amber-300 rounded-2xl inline-flex mb-3 border border-amber-400/25 shadow-[0_0_20px_-4px_rgba(245,158,11,0.4)]">
                      <Trophy className="w-9 h-9" />
                    </div>

                    <div className="my-4 space-y-4">
                      <div className="p-4 rounded-2xl glass-card-inner">
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Overall Percentage</p>
                        <p className="text-4xl font-black text-amber-300 mt-1">
                          {data?.percentage || computedPct || 'N/A'}
                        </p>
                        <span className="text-[11px] text-slate-400 mt-0.5 block">
                          Grade: {data?.grade || 'A1'}
                        </span>
                      </div>

                      <div className="p-4 rounded-2xl glass-card-inner">
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Class Rank</p>
                        <p className="text-3xl font-black text-emerald-300 mt-1">
                          {data?.rank || 'N/A'}
                        </p>
                        <span className="text-[11px] text-slate-400 mt-0.5 block">
                          Class {data?.currentSemester || 10} Evaluation
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleDownloadMarksheet}
                    disabled={results.length === 0}
                    className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 disabled:opacity-50 text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 transition shadow-[0_8px_24px_-4px_rgba(6,182,212,0.5)] mt-4"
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
              {schedule.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-400">
                  No upcoming examination dates scheduled yet.
                </div>
              ) : (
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
                      {schedule.map((s) => (
                        <tr key={s.id || s.subject} className="hover:bg-white/[0.04]">
                          <td className="py-4 px-4 font-semibold text-white">{s.subject}</td>
                          <td className="py-4 px-4 text-slate-300">{s.date}</td>
                          <td className="py-4 px-4 text-emerald-300">{s.time}</td>
                          <td className="py-4 px-4 text-slate-400">{s.room}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'Internal Marks' && (
            <div className="glass-panel rounded-3xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-white tracking-tight">Internal & External Assessment Breakdown</h2>
              {results.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-400">
                  No internal assessment marks recorded yet.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/[0.08] text-xs font-semibold uppercase tracking-wider text-slate-400">
                        <th className="py-3 px-4">Subject</th>
                        <th className="py-3 px-4">Internal / Periodic (50)</th>
                        <th className="py-3 px-4">Written Exam (50)</th>
                        <th className="py-3 px-4">Total Marks</th>
                        <th className="py-3 px-4">Grade</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06] text-sm">
                      {results.map((m) => {
                        const internal = m.internalMarks ?? Math.round((m.marksObtained || 0) * 0.5);
                        const external = m.externalMarks ?? Math.max(0, (m.marksObtained || 0) - internal);
                        return (
                          <tr key={m.id || m.subject} className="hover:bg-white/[0.04]">
                            <td className="py-4 px-4 font-semibold text-white">{m.subject}</td>
                            <td className="py-4 px-4 text-slate-300">{internal}</td>
                            <td className="py-4 px-4 text-slate-300">{external}</td>
                            <td className="py-4 px-4 font-bold text-cyan-300">
                              {m.marksObtained} / {m.maxMarks}
                            </td>
                            <td className="py-4 px-4">
                              <span className="inline-block px-2.5 py-0.5 text-xs font-bold rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                                {m.grade}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ExaminationResults;
