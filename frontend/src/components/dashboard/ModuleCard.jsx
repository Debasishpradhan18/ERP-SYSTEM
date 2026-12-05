import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const ModuleCard = ({ title, icon: Icon, color = '#06B6D4', link, info = 'More info' }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(link)}
      style={{
        background: `linear-gradient(145deg, ${color}26 0%, rgba(17, 22, 34, 0.68) 65%, rgba(11, 14, 23, 0.85) 100%)`,
        borderColor: `${color}45`,
        boxShadow: `0 12px 32px -10px ${color}35, inset 0 1px 0 0 rgba(255, 255, 255, 0.12)`,
      }}
      className="group relative rounded-2xl p-5 cursor-pointer backdrop-blur-xl border transition-all duration-300 transform hover:-translate-y-1.5 hover:brightness-110 overflow-hidden"
    >
      {/* Ambient corner glow */}
      <div
        style={{ backgroundColor: color }}
        className="absolute -right-8 -top-8 w-24 h-24 rounded-full opacity-20 blur-2xl group-hover:opacity-35 transition-opacity duration-300 pointer-events-none"
      />

      <div className="relative z-10 flex flex-col justify-between h-28 sm:h-32">
        <div className="flex items-start justify-between">
          <div
            style={{
              backgroundColor: `${color}28`,
              borderColor: `${color}55`,
              boxShadow: `0 0 18px -4px ${color}60`,
            }}
            className="p-2.5 rounded-xl border backdrop-blur-md group-hover:scale-110 transition-transform duration-300"
          >
            <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>

          <span
            style={{ backgroundColor: color }}
            className="w-2 h-2 rounded-full opacity-75 group-hover:opacity-100 shadow-[0_0_8px_currentColor]"
          />
        </div>

        <div>
          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug">
            {title}
          </h3>
          <div className="flex items-center gap-1.5 mt-1 text-xs font-medium text-slate-300/90 group-hover:text-white transition-colors">
            <span>{info}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModuleCard;
