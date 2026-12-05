import React, { useState, useEffect, useCallback } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Filter,
  Plus,
  Send,
  Calculator,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Info,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

const EMPTY_ATTENDANCE = {
  summary: {
    totalClasses: 0,
    presentClasses: 0,
    absentClasses: 0,
    overallPercentage: '0.00%',
  },
  records: [],
};

const FALLBACK_SUBJECTS = ['Mathematics', 'Science', 'Chemistry', 'General Knowledge (GK)', 'Odia'];

const AttendanceDetails = () => {
  const [data, setData] = useState(EMPTY_ATTENDANCE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterType, setFilterType] = useState('All');
  const [showCorrectionModal, setShowCorrectionModal] = useState(false);
  const [correctionSubject, setCorrectionSubject] = useState('Mathematics');
  const [correctionDate, setCorrectionDate] = useState('');
  const [correctionReason, setCorrectionReason] = useState('');
  const [submittingCorrection, setSubmittingCorrection] = useState(false);

  // Attendance Simulator State
  const [selectedSubjectCalc, setSelectedSubjectCalc] = useState('');
  const [hypotheticalClasses, setHypotheticalClasses] = useState(3);
  const [hypotheticalStatus, setHypotheticalStatus] = useState('attend'); // 'attend' or 'miss'

  const fetchAttendance = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/student/attendance');
      if (res.data?.success) {
        const records = Array.isArray(res.data.records) ? res.data.records : [];
        setData({
          summary: res.data.summary || EMPTY_ATTENDANCE.summary,
          records,
        });
        if (records.length > 0) {
          setSelectedSubjectCalc((prev) =>
            prev && records.some((r) => r.subject === prev) ? prev : records[0].subject
          );
          setCorrectionSubject((prev) =>
            prev && records.some((r) => r.subject === prev) ? prev : records[0].subject
          );
        }
      } else {
        setError(res.data?.message || 'Failed to load attendance records');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load attendance records from server');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAttendance();
  }, [fetchAttendance]);

  const handleCorrectionSubmit = async (e) => {
    e.preventDefault();
    if (!correctionReason.trim() || !correctionDate) {
      toast.error('Please specify both date and reason');
      return;
    }

    setSubmittingCorrection(true);
    try {
      const res = await api.post('/complaints', {
        category: 'Attendance Issue',
        title: `Attendance Correction: ${correctionSubject} (${correctionDate})`,
        description: `Subject: ${correctionSubject}\nClass Date: ${correctionDate}\nReason: ${correctionReason.trim()}`,
        priority: 'Medium',
      });

      if (res.data?.success) {
        const ticketId = res.data?.complaint?.ticketId;
        toast.success(
          ticketId
            ? `Attendance correction submitted (${ticketId})!`
            : 'Attendance correction request submitted!'
        );
        setShowCorrectionModal(false);
        setCorrectionReason('');
        setCorrectionDate('');
      } else {
        toast.error(res.data?.message || 'Failed to submit attendance correction request');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit attendance correction request');
    } finally {
      setSubmittingCorrection(false);
    }
  };

  const filteredRecords = (data.records || []).filter((r) => {
    if (filterType === 'All') return true;
    return r.type === filterType;
  });

  // Calculate safe bunks or required attendances for 75%
  const getAttendanceAdvice = (present, total) => {
    const currentPct = total > 0 ? (present / total) * 100 : 0;
    if (currentPct >= 75) {
      // Safe bunks: floor((present - 0.75 * total) / 0.75)
      const safeBunks = Math.floor((present - 0.75 * total) / 0.75);
      return {
        type: 'safe',
        count: safeBunks,
        message: safeBunks > 0
          ? `You can safely miss ${safeBunks} class${safeBunks > 1 ? 'es' : ''} and remain above 75%.`
          : 'You are right on the 75% borderline! Do not miss the next class.',
      };
    } else {
      // Required consecutive classes: ceil((0.75 * total - present) / 0.25)
      const needed = Math.ceil((0.75 * total - present) / 0.25);
      return {
        type: 'warning',
        count: needed,
        message: `Attend next ${needed} consecutive class${needed > 1 ? 'es' : ''} to reach 75% exam eligibility!`,
      };
    }
  };

  // Calculator simulation logic
  const targetRecord = data.records?.find((r) => r.subject === selectedSubjectCalc) || data.records?.[0];
  const simPresent = targetRecord
    ? hypotheticalStatus === 'attend'
      ? targetRecord.present + hypotheticalClasses
      : targetRecord.present
    : 0;
  const simTotal = targetRecord ? targetRecord.total + hypotheticalClasses : 0;
  const simulatedPercentage = simTotal > 0 ? ((simPresent / simTotal) * 100).toFixed(2) : '0.00';

  const modalSubjects =
    data.records && data.records.length > 0
      ? data.records.map((r) => r.subject)
      : FALLBACK_SUBJECTS;

  if (loading && data.records.length === 0) {
    return (
      <div className="glass-panel rounded-3xl p-12 flex flex-col items-center justify-center text-center gap-3">
        <div className="w-10 h-10 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-slate-300 font-medium">Loading attendance records...</p>
      </div>
    );
  }

  if (error && data.records.length === 0) {
    return (
      <div className="glass-panel rounded-3xl p-8 text-center space-y-4">
        <div className="inline-flex p-3 rounded-2xl bg-rose-500/15 border border-rose-400/30 text-rose-300">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">Unable to Load Attendance</h2>
          <p className="text-xs text-slate-400 mt-1">{error}</p>
        </div>
        <button
          onClick={fetchAttendance}
          className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl text-xs font-semibold inline-flex items-center gap-2"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Retry</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="glass-card-inner border-amber-400/30 bg-amber-500/10 rounded-2xl px-4 py-3 flex items-center justify-between gap-3 text-xs text-amber-200">
          <span>Unable to refresh attendance ({error}).</span>
          <button onClick={fetchAttendance} className="text-cyan-300 font-semibold hover:underline shrink-0">
            Retry
          </button>
        </div>
      )}
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Attendance Details</h1>
          <p className="text-sm text-gray-400 mt-1">Subject-wise attendance record & exam eligibility analysis</p>
        </div>

        <button
          onClick={() => setShowCorrectionModal(true)}
          className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 text-white text-xs font-semibold rounded-xl flex items-center gap-2 transition shadow-[0_8px_20px_-4px_rgba(6,182,212,0.45)] self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Correction Request</span>
        </button>
      </div>

      {/* 4 Glass Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-panel rounded-2xl p-5 border-cyan-500/30 bg-gradient-to-br from-cyan-500/15 via-transparent to-transparent relative overflow-hidden">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">Total Classes</p>
          <h3 className="text-3xl font-black text-white mt-2">{data.summary?.totalClasses ?? 0}</h3>
          <div className="absolute right-3 bottom-3 text-cyan-400/20">
            <CalendarCheck className="w-14 h-14" />
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-5 border-emerald-500/30 bg-gradient-to-br from-emerald-500/15 via-transparent to-transparent relative overflow-hidden">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">Present</p>
          <h3 className="text-3xl font-black text-white mt-2">{data.summary?.presentClasses ?? 0}</h3>
          <div className="absolute right-3 bottom-3 text-emerald-400/20">
            <CheckCircle2 className="w-14 h-14" />
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-5 border-rose-500/30 bg-gradient-to-br from-rose-500/15 via-transparent to-transparent relative overflow-hidden">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-rose-300">Absent</p>
          <h3 className="text-3xl font-black text-white mt-2">{data.summary?.absentClasses ?? 0}</h3>
          <div className="absolute right-3 bottom-3 text-rose-400/20">
            <XCircle className="w-14 h-14" />
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-5 border-purple-500/30 bg-gradient-to-br from-purple-500/15 via-transparent to-transparent relative overflow-hidden">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-purple-300">Percentage</p>
          <h3 className="text-3xl font-black text-white mt-2">{data.summary?.overallPercentage || '0.00%'}</h3>
          <div className="absolute right-3 bottom-3 text-purple-400/20">
            <AlertTriangle className="w-14 h-14" />
          </div>
        </div>
      </div>

      {/* Smart Attendance Bunk & 75% Recovery Calculator */}
      <div className="glass-panel rounded-3xl p-6 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-3 border-b border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 rounded-xl">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2 flex-wrap">
                <span>Attendance Target & Safe Bunk Predictor</span>
                <span className="text-[10px] bg-emerald-500/15 text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-400/30 font-bold uppercase">
                  AI Analytics
                </span>
              </h2>
              <p className="text-xs text-slate-400">Calculate exam eligibility and safe class misses</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          {/* Controls */}
          <div className="lg:col-span-2 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                  Select Subject
                </label>
                <select
                  value={selectedSubjectCalc}
                  onChange={(e) => setSelectedSubjectCalc(e.target.value)}
                  className="w-full glass-input rounded-xl py-2.5 px-3.5 text-sm text-white focus:outline-none"
                >
                  {data.records?.map((r) => (
                    <option key={r.subject} value={r.subject}>
                      {r.subject} ({r.percentage})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                  Simulation Scenario
                </label>
                <div className="flex glass-card-inner p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setHypotheticalStatus('attend')}
                    className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition ${
                      hypotheticalStatus === 'attend'
                        ? 'bg-emerald-500/80 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    If I Attend Next
                  </button>
                  <button
                    type="button"
                    onClick={() => setHypotheticalStatus('miss')}
                    className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition ${
                      hypotheticalStatus === 'miss'
                        ? 'bg-rose-500/80 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    If I Miss Next
                  </button>
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center text-xs text-slate-300 mb-1">
                <span>Number of future classes: <strong className="text-white text-sm">{hypotheticalClasses}</strong></span>
                <span className="text-cyan-300 font-semibold">{hypotheticalStatus === 'attend' ? '+ Attend' : '- Miss'}</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={hypotheticalClasses}
                onChange={(e) => setHypotheticalClasses(parseInt(e.target.value, 10))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
          </div>

          {/* Real-time Projected Result Card */}
          <div className="p-4 rounded-2xl glass-card-inner flex flex-col items-center text-center justify-between">
            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Projected Percentage</p>
            <div className="my-2">
              <span
                className={`text-4xl font-black ${
                  parseFloat(simulatedPercentage) >= 75 ? 'text-emerald-300' : 'text-rose-400'
                }`}
              >
                {simulatedPercentage}%
              </span>
              <p className="text-[11px] text-slate-400 mt-1">
                From current {targetRecord?.percentage || '0.00%'}
              </p>
            </div>

            <div className="w-full pt-2 border-t border-white/[0.08]">
              <span
                className={`inline-block w-full py-1.5 text-xs font-bold rounded-lg ${
                  parseFloat(simulatedPercentage) >= 75
                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                    : 'bg-rose-500/15 text-rose-300 border border-rose-400/30'
                }`}
              >
                {parseFloat(simulatedPercentage) >= 75 ? 'Eligible for Examination' : 'Attendance Shortfall Alert'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Table Section with Live Advice column */}
      <div className="glass-panel rounded-3xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="text-lg font-bold text-white tracking-tight">Subject Breakdown & Recommendations</h2>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <div className="flex glass-card-inner p-1 rounded-xl">
              {['All', 'Theory', 'Lab'].map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-3.5 py-1 rounded-lg text-xs font-medium transition ${
                    filterType === type ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="py-3.5 px-4">Subject</th>
                <th className="py-3.5 px-4">Type</th>
                <th className="py-3.5 px-4">Total</th>
                <th className="py-3.5 px-4">Present</th>
                <th className="py-3.5 px-4">Absent</th>
                <th className="py-3.5 px-4">Percentage</th>
                <th className="py-3.5 px-4">Advice (75% Rule)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-10 px-4 text-center text-xs text-slate-400">
                    No attendance records found for the selected filter.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((r) => {
                  const pctNumber = parseFloat(r.percentage);
                  const advice = getAttendanceAdvice(r.present, r.total);

                  let badgeColor = 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30';
                  if (pctNumber < 65) {
                    badgeColor = 'bg-rose-500/15 text-rose-300 border-rose-400/30';
                  } else if (pctNumber < 75) {
                    badgeColor = 'bg-amber-500/15 text-amber-300 border-amber-400/30';
                  }

                  return (
                    <tr key={r.id || r.subject} className="hover:bg-white/[0.04] transition-colors">
                      <td className="py-4 px-4 font-semibold text-white">{r.subject}</td>
                      <td className="py-4 px-4">
                        <span className="px-2.5 py-1 text-xs font-medium rounded-full glass-card-inner text-slate-300">
                          {r.type}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-slate-300">{r.total}</td>
                      <td className="py-4 px-4 text-emerald-300 font-semibold">{r.present}</td>
                      <td className="py-4 px-4 text-rose-300 font-semibold">{r.absent}</td>
                      <td className="py-4 px-4">
                        <span className={`inline-block px-3 py-1 text-xs font-bold rounded-lg border ${badgeColor}`}>
                          {r.percentage}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`text-xs font-medium flex items-center gap-1.5 ${
                            advice.type === 'safe' ? 'text-slate-300' : 'text-amber-300 font-semibold'
                          }`}
                        >
                          {advice.type === 'safe' ? (
                            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                          ) : (
                            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                          )}
                          <span>{advice.message}</span>
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Attendance Correction Request Modal */}
      {showCorrectionModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md glass-panel rounded-3xl p-6 animate-page-enter">
            <h3 className="text-lg font-bold text-white mb-2">Request Attendance Correction</h3>
            <p className="text-xs text-slate-400 mb-4">
              Submit an attendance dispute if you were present or had an official duty approval.
            </p>

            <form onSubmit={handleCorrectionSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Subject</label>
                <select
                  value={correctionSubject}
                  onChange={(e) => setCorrectionSubject(e.target.value)}
                  className="w-full glass-input rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none"
                >
                  {modalSubjects.map((subj) => (
                    <option key={subj} value={subj}>
                      {subj}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Class Date</label>
                <input
                  type="date"
                  value={correctionDate}
                  onChange={(e) => setCorrectionDate(e.target.value)}
                  className="w-full glass-input rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Reason / Justification</label>
                <textarea
                  value={correctionReason}
                  onChange={(e) => setCorrectionReason(e.target.value)}
                  placeholder="e.g. Attended school competition / Marked absent by mistake"
                  className="w-full glass-input rounded-xl py-2.5 px-3 text-sm text-white placeholder-slate-500 focus:outline-none h-20"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/[0.08]">
                <button
                  type="button"
                  disabled={submittingCorrection}
                  onClick={() => setShowCorrectionModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingCorrection}
                  className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 disabled:opacity-60 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-[0_6px_18px_-4px_rgba(6,182,212,0.5)]"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{submittingCorrection ? 'Submitting...' : 'Submit Request'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttendanceDetails;
