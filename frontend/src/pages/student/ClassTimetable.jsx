import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, User, ChevronRight } from 'lucide-react';
import api, { mockTimetableData } from '../../services/api';

const ClassTimetable = () => {
  const [activeTab, setActiveTab] = useState('Today');
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [data, setData] = useState(mockTimetableData);

  useEffect(() => {
    const fetchTimetable = async () => {
      try {
        const res = await api.get('/student/timetable');
        if (res.data?.success && res.data.weekly?.length) {
          setData({
            today: res.data.today?.length ? res.data.today : mockTimetableData.today,
            weekly: res.data.weekly,
          });
        }
      } catch (err) {
        console.warn('Using fallback timetable:', err.message);
      }
    };
    fetchTimetable();
  }, []);

  const currentDaySchedule = data.weekly.find((d) => d.day === selectedDay)?.classes || data.today;

  return (
    <div className="space-y-6">
      {/* Top glass tabs */}
      <div className="flex items-center gap-2 border-b border-white/[0.08] pb-4">
        <button
          onClick={() => setActiveTab('Today')}
          className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
            activeTab === 'Today'
              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_8px_20px_-4px_rgba(6,182,212,0.5)]'
              : 'glass-card-inner text-slate-400 hover:text-white'
          }`}
        >
          Today's Timetable
        </button>
        <button
          onClick={() => setActiveTab('Weekly')}
          className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
            activeTab === 'Weekly'
              ? 'bg-gradient-to-r from-purple-500 to-blue-600 text-white shadow-[0_8px_20px_-4px_rgba(139,92,246,0.5)]'
              : 'glass-card-inner text-slate-400 hover:text-white'
          }`}
        >
          Weekly Timetable
        </button>
      </div>

      {activeTab === 'Today' ? (
        <div className="glass-panel rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white tracking-tight">Today's School Schedule</h2>
            <span className="text-xs bg-purple-500/15 text-purple-300 px-3 py-1 rounded-full font-semibold border border-purple-400/30">
              {data.today.length} Periods Today
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.08] text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-3.5 px-4 w-12">#</th>
                  <th className="py-3.5 px-4">Subject</th>
                  <th className="py-3.5 px-4">Teacher</th>
                  <th className="py-3.5 px-4">Classroom</th>
                  <th className="py-3.5 px-4">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {data.today.map((item) => (
                  <tr key={item.id} className="hover:bg-white/[0.04] transition-colors">
                    <td className="py-4 px-4 font-semibold text-slate-400">{item.id}</td>
                    <td className="py-4 px-4 font-bold text-white">{item.subject}</td>
                    <td className="py-4 px-4 text-slate-300">
                      <span className="inline-flex items-center gap-2">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        <span>{item.faculty}</span>
                      </span>
                    </td>
                    <td className="py-4 px-4 text-slate-300">
                      <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg glass-card-inner text-slate-200">
                        <MapPin className="w-3 h-3 text-cyan-400" /> {item.room}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-cyan-300 font-semibold">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{item.time}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Day selection tabs */}
          <div className="flex flex-wrap gap-2">
            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  selectedDay === day
                    ? 'bg-gradient-to-r from-purple-500 to-blue-600 text-white shadow-[0_6px_18px_-4px_rgba(139,92,246,0.5)]'
                    : 'glass-card-inner text-slate-400 hover:text-white'
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">{selectedDay}'s Class Schedule</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/[0.08] text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <th className="py-3 px-4 w-12">#</th>
                    <th className="py-3 px-4">Subject</th>
                    <th className="py-3 px-4">Teacher</th>
                    <th className="py-3 px-4">Classroom</th>
                    <th className="py-3 px-4">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-sm">
                  {currentDaySchedule.map((item, idx) => (
                    <tr key={item.id || idx} className="hover:bg-white/[0.04] transition-colors">
                      <td className="py-3.5 px-4 text-slate-400">{idx + 1}</td>
                      <td className="py-3.5 px-4 font-bold text-white">{item.subject}</td>
                      <td className="py-3.5 px-4 text-slate-300">{item.faculty}</td>
                      <td className="py-3.5 px-4 text-slate-400">{item.room}</td>
                      <td className="py-3.5 px-4 text-purple-300 font-semibold">{item.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClassTimetable;
