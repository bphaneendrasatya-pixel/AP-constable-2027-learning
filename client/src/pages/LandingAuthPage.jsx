import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Award, CheckCircle2, Clock, BarChart3, BookOpen, ArrowRight, KeyRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { apiFetch } from '../api/client.js';

const AP_DISTRICTS = [
  'Visakhapatnam', 'Vijayawada (NTR)', 'Guntur', 'Tirupati', 'Kakinada',
  'Kurnool', 'Anantapur', 'YSR Kadapa', 'Nellore', 'Srikakulam',
  'Vizianagaram', 'Eluru', 'Prakasam (Ongole)', 'Chittoor', 'Palnadu'
];

export default function LandingAuthPage() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'forgot'
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [loading, setLoading] = useState(false);

  // Login state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Register state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState('Visakhapatnam');
  const [targetCategory, setTargetCategory] = useState('OC');
  const [preferredLang, setPreferredLang] = useState('en');

  // Forgot/Reset password state
  const [resetStep, setResetStep] = useState(1);
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(email, password);
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register({
        name,
        email,
        password,
        phone,
        district,
        target_category: targetCategory,
        preferred_language: preferredLang
      });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    setLoading(true);
    try {
      if (resetStep === 1) {
        const res = await apiFetch('/api/auth/forgot-password', {
          method: 'POST',
          body: JSON.stringify({ email })
        });
        setInfo(`${res.message} (Verification Code: ${res.demo_reset_code})`);
        setResetCode(res.demo_reset_code || '');
        setResetStep(2);
      } else {
        const res = await apiFetch('/api/auth/reset-password', {
          method: 'POST',
          body: JSON.stringify({ email, code: resetCode, newPassword })
        });
        setInfo(res.message);
        setMode('login');
        setResetStep(1);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (role) => {
    setMode('login');
    setError('');
    if (role === 'student') {
      setEmail('student@apconstable2027.in');
      setPassword('Constable@2027');
    } else {
      setEmail('admin@apconstable2027.in');
      setPassword('Admin@2027');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#08173A] via-[#0F2557] to-[#173578] text-white flex flex-col">
      {/* Top Navbar */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-orange-500 flex items-center justify-center font-black text-lg shadow-lg shadow-orange-500/30">
            AP
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold tracking-tight">AP CONSTABLE 2027</h1>
            <p className="text-xs text-orange-300 font-medium">Your Preparation. Your Practice. Your Selection.</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-3 text-xs font-semibold text-slate-200">
          <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15">Developed by B Phaneendra Satya</span>
          <span className="px-3 py-1.5 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300">English & తెలుగు</span>
        </div>
      </div>

      {/* Main Split Hero + Auth Card */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Feature Pitch */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-bold uppercase tracking-wider">
            <Shield className="w-4 h-4" />
            Dedicated to Andhra Pradesh Police Constable Prelims 2027
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold leading-tight">
            Train Like the Real <span className="text-orange-400">AP SLPRB Exam</span>
          </h2>
          <p className="text-slate-200 text-base sm:text-lg max-w-2xl leading-relaxed">
            All-in-one digital coaching institute with 12 complete textbooks, Maths From Zero, My Maths Teacher, 50 full-length 200-question exam simulations, Personal Revision Hub, and Current Affairs.
          </p>
          <p className="text-xs font-bold text-orange-300">Developed by B Phaneendra Satya</p>

          {/* 4 Spotlight Cards matching Recommended App Structure */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs">
              <p className="text-xs text-slate-300 font-medium">Full Mock Tests</p>
              <p className="text-3xl font-black text-orange-400 mt-1">50</p>
              <p className="text-[11px] text-slate-300 mt-0.5">Exam simulations</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs">
              <p className="text-xs text-slate-300 font-medium">Practice Tests</p>
              <p className="text-3xl font-black text-white mt-1">Daily</p>
              <p className="text-[11px] text-slate-300 mt-0.5">Topic-wise practice</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs">
              <p className="text-xs text-slate-300 font-medium">Performance</p>
              <p className="text-3xl font-black text-emerald-400 mt-1">100%</p>
              <p className="text-[11px] text-slate-300 mt-0.5">Progress tracking</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs">
              <p className="text-xs text-slate-300 font-medium">Daily GK</p>
              <p className="text-3xl font-black text-orange-300 mt-1">Daily</p>
              <p className="text-[11px] text-slate-300 mt-0.5">Current affairs</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-200 pt-2">
            <div className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" /> Real CBT interface with 5-colour question palette</div>
            <div className="flex items-center gap-2.5"><BarChart3 className="w-4 h-4 text-orange-400 shrink-0" /> Automatic Weakness Detector & Rank analytics</div>
            <div className="flex items-center gap-2.5"><Clock className="w-4 h-4 text-orange-400 shrink-0" /> Countdown to 31 Jan 2027 & auto-save resume</div>
            <div className="flex items-center gap-2.5"><BookOpen className="w-4 h-4 text-orange-400 shrink-0" /> Admin-configurable 2027 SLPRB notification pattern</div>
          </div>
        </div>

        {/* Right Auth Panel */}
        <div className="lg:col-span-5">
          <div className="bg-white text-slate-900 rounded-3xl shadow-2xl p-6 sm:p-8 border border-slate-200">
            <div className="flex gap-2 p-1 bg-slate-100 rounded-xl mb-6">
              <button
                type="button"
                onClick={() => { setMode('login'); setError(''); setInfo(''); }}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all cursor-pointer ${
                  mode === 'login' ? 'bg-[#0F2557] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Student Login
              </button>
              <button
                type="button"
                onClick={() => { setMode('register'); setError(''); setInfo(''); }}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all cursor-pointer ${
                  mode === 'register' ? 'bg-[#0F2557] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                New Registration
              </button>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                {error}
              </div>
            )}
            {info && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                {info}
              </div>
            )}

            {mode === 'login' && (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-slate-700">Password</label>
                    <button
                      type="button"
                      onClick={() => { setMode('forgot'); setResetStep(1); setError(''); setInfo(''); }}
                      className="text-xs font-semibold text-orange-600 hover:underline cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {loading ? 'Signing In...' : 'Sign In to Portal'}
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Quick Demo Access */}
                <div className="pt-4 border-t border-slate-100">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Quick Demo Credentials</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => fillDemo('student')}
                      className="px-3 py-2 rounded-xl border border-slate-200 hover:border-[#0F2557] hover:bg-slate-50 text-xs font-semibold text-[#0F2557] text-left cursor-pointer"
                    >
                      <span className="block font-bold">Demo Student</span>
                      <span className="text-[10px] text-slate-500">Kiran Reddy (7d streak)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => fillDemo('admin')}
                      className="px-3 py-2 rounded-xl border border-slate-200 hover:border-orange-500 hover:bg-orange-50 text-xs font-semibold text-orange-700 text-left cursor-pointer"
                    >
                      <span className="block font-bold">Admin Account</span>
                      <span className="text-[10px] text-slate-500">Manage tests & Q-bank</span>
                    </button>
                  </div>
                </div>
              </form>
            )}

            {mode === 'register' && (
              <form onSubmit={handleRegister} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Candidate Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Sai Kiran"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@email.com"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Phone (Optional)</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="9876543210"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">District</label>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full px-2 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                    >
                      {AP_DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                    <select
                      value={targetCategory}
                      onChange={(e) => setTargetCategory(e.target.value)}
                      className="w-full px-2 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                    >
                      {['OC', 'EWS', 'BC', 'SC', 'ST', 'Ex-Servicemen'].map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Language</label>
                    <select
                      value={preferredLang}
                      onChange={(e) => setPreferredLang(e.target.value)}
                      className="w-full px-2 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                    >
                      <option value="en">English</option>
                      <option value="te">తెలుగు</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Create Password (min 6 chars)</label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a strong password"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl bg-[#0F2557] hover:bg-blue-900 text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? 'Creating Account...' : 'Create Student Account'}
                  <Award className="w-4 h-4 text-orange-400" />
                </button>
              </form>
            )}

            {mode === 'forgot' && (
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <div className="flex items-center gap-2 text-[#0F2557] font-bold text-sm">
                  <KeyRound className="w-4 h-4 text-orange-500" />
                  Reset Your Password
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Registered Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                {resetStep === 2 && (
                  <>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">6-Digit Verification Code</label>
                      <input
                        type="text"
                        required
                        value={resetCode}
                        onChange={(e) => setResetCode(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">New Password</label>
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                  </>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm cursor-pointer"
                >
                  {loading ? 'Processing...' : resetStep === 1 ? 'Send Verification Code' : 'Update Password'}
                </button>
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="w-full text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Back to Login
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Developer Credit Footer */}
      <footer className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-300">
        <span>AP CONSTABLE 2027 – Online Mock Test Series</span>
        <span className="font-semibold text-orange-300">Developed by B Phaneendra Satya</span>
      </footer>
    </div>
  );
}
