import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Eye, EyeOff, RefreshCw, GraduationCap, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { useAuth, getDashboardPath } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const DirectLogin = () => {
  const navigate = useNavigate();
  const { loginUser, loading } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [captchaInput, setCaptchaInput] = useState('');
  const [generatedCaptcha, setGeneratedCaptcha] = useState('');
  const [isSpinning, setIsSpinning] = useState(false);

  const generateNewCaptcha = () => {
    const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
    let code = '';
    for (let i = 0; i < 4; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setGeneratedCaptcha(code);
    setCaptchaInput('');
  };

  const handleRefreshCaptcha = () => {
    setIsSpinning(true);
    generateNewCaptcha();
    setTimeout(() => setIsSpinning(false), 350);
  };

  useEffect(() => {
    generateNewCaptcha();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      toast.error('Please enter your Roll No, Admission No, or Email and Password');
      return;
    }

    if (captchaInput.trim().toUpperCase() !== generatedCaptcha) {
      toast.error('Invalid Captcha Code. Please enter the characters shown.');
      generateNewCaptcha();
      return;
    }

    const res = await loginUser(username.trim(), password);
    if (res?.success && res.user?.role) {
      const targetPath = getDashboardPath(res.user.role);
      toast.success(`Welcome back, ${res.user.name}!`);
      navigate(targetPath, { replace: true });
    } else {
      toast.error(res?.message || 'Invalid Credentials');
      generateNewCaptcha();
    }
  };

  return (
    <div className="min-h-screen bg-[#08090D] relative overflow-hidden flex flex-col justify-center items-center p-4 py-10">
      {/* Ambient Background Grid & Floating Glowing Orbs */}
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none opacity-80" />
      <div className="fixed -top-28 -left-24 w-96 h-96 bg-cyan-500/20 rounded-full blur-[130px] pointer-events-none animate-float-slow" />
      <div className="fixed top-1/3 -right-28 w-[28rem] h-[28rem] bg-purple-600/20 rounded-full blur-[140px] pointer-events-none animate-float-reverse" />
      <div className="fixed -bottom-32 left-1/3 w-96 h-96 bg-blue-600/15 rounded-full blur-[130px] pointer-events-none animate-float-slow" />

      <div className="relative z-10 w-full max-w-md animate-page-enter">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center mb-7">
          <div className="relative mb-3.5 group">
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-cyan-500/40 via-blue-500/40 to-purple-500/40 blur-lg opacity-75 group-hover:opacity-100 transition duration-500" />
            <div className="relative w-20 h-20 rounded-2xl bg-white/[0.05] backdrop-blur-2xl border border-white/15 flex items-center justify-center shadow-2xl">
              <GraduationCap className="w-10 h-10 text-cyan-400 drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md text-[11px] font-medium text-cyan-300 mb-2">
            <Sparkles className="w-3 h-3" />
            <span>Academic Management Portal</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            School{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              ERP
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Unified Portal for Students, Teachers & Administration
          </p>
        </div>

        {/* Frosted Glass Login Card with Animated Gradient Border */}
        <div className="p-[1.5px] rounded-3xl animated-gradient-border shadow-[0_20px_60px_-15px_rgba(0,0,0,0.85)]">
          <div className="bg-[#0B0E17]/85 backdrop-blur-2xl rounded-[calc(1.5rem-1.5px)] p-6 sm:p-8 relative overflow-hidden">
            {/* Subtle specular top highlight */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

            <div className="mb-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Sign In
                </h2>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                  <ShieldCheck className="w-3 h-3" /> Secure
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Enter your Roll No, Admission No, or registered Email
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              {/* Identifier Field */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300/90 pl-1">
                  Roll No / Admission No / Email
                </label>
                <div className="relative group">
                  <User className="w-4 h-4 text-slate-400 group-focus-within:text-cyan-400 transition-colors absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. 18 or student@schoolerp.edu"
                    autoComplete="username"
                    className="w-full glass-input rounded-2xl py-3 pl-11 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300/90 pl-1">
                  Password
                </label>
                <div className="relative group">
                  <Lock className="w-4 h-4 text-slate-400 group-focus-within:text-cyan-400 transition-colors absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full glass-input rounded-2xl py-3 pl-11 pr-11 text-sm text-white placeholder-slate-500 focus:outline-none"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-white/[0.06] transition"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Attractive Glass CAPTCHA Section */}
              <div className="space-y-1.5 pt-1">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300/90 pl-1">
                  Security Verification
                </label>
                <div className="flex items-center gap-3">
                  <div className="relative flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-gradient-to-r from-cyan-500/15 via-blue-500/15 to-purple-500/20 backdrop-blur-md border border-white/15 select-none shrink-0 w-36 overflow-hidden shadow-inner">
                    {/* Subtle diagonal watermark line */}
                    <div className="absolute inset-0 opacity-20 pointer-events-none bg-[repeating-linear-gradient(45deg,transparent,transparent_6px,rgba(255,255,255,0.12)_6px,rgba(255,255,255,0.12)_7px)]" />
                    <span className="relative font-mono text-xl font-black tracking-[0.22em] bg-gradient-to-r from-cyan-300 via-blue-200 to-purple-300 bg-clip-text text-transparent italic -skew-x-6">
                      {generatedCaptcha}
                    </span>
                    <button
                      type="button"
                      onClick={handleRefreshCaptcha}
                      title="Refresh Captcha"
                      className="relative p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 transition-transform duration-300 ${isSpinning ? 'rotate-180' : ''}`} />
                    </button>
                  </div>

                  <div className="flex-1">
                    <input
                      type="text"
                      value={captchaInput}
                      onChange={(e) => setCaptchaInput(e.target.value)}
                      placeholder="Enter Code"
                      maxLength={4}
                      className="w-full glass-input rounded-2xl py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:outline-none uppercase font-mono tracking-[0.2em]"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Premium Gradient Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full py-3.5 mt-3 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:via-blue-500 hover:to-purple-500 disabled:opacity-60 text-white font-bold tracking-wider uppercase text-sm transition-all duration-300 shadow-[0_10px_30px_-6px_rgba(6,182,212,0.5)] hover:shadow-[0_14px_35px_-4px_rgba(59,130,246,0.6)] hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 overflow-hidden"
              >
                <span className="relative z-10">{loading ? 'Authenticating...' : 'Login to Portal'}</span>
                {!loading && (
                  <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                )}
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-white/[0.08] text-center">
              <p className="text-[11px] text-slate-500">
                &copy; {new Date().getFullYear()} School ERP System &bull; All rights reserved
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DirectLogin;
