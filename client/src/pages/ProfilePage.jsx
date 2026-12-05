import React, { useState } from 'react';
import { UserCircle, Save, KeyRound, Flame, CheckCircle2 } from 'lucide-react';
import Layout from '../components/Layout.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { apiFetch } from '../api/client.js';

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const { setLang } = useTheme();
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [district, setDistrict] = useState(user?.district || 'Visakhapatnam');
  const [targetCategory, setTargetCategory] = useState(user?.target_category || 'OC');
  const [prefLang, setPrefLang] = useState(user?.preferred_language || 'en');
  const [msg, setMsg] = useState('');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pwdMsg, setPwdMsg] = useState('');

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setMsg('');
    const res = await apiFetch('/api/auth/profile', {
      method: 'PUT',
      body: JSON.stringify({
        name,
        phone,
        district,
        target_category: targetCategory,
        preferred_language: prefLang
      })
    });
    setUser(res.user);
    setLang(res.user.preferred_language);
    setMsg('Profile updated successfully!');
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPwdMsg('');
    try {
      const res = await apiFetch('/api/auth/change-password', {
        method: 'PUT',
        body: JSON.stringify({ currentPassword, newPassword })
      });
      setPwdMsg(res.message);
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      setPwdMsg(err.message);
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl space-y-6">
        <div className="rounded-2xl bg-gradient-to-r from-[#0B1F4D] to-[#17367D] text-white p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-orange-500 flex items-center justify-center text-2xl font-black">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-extrabold">{user?.name}</h2>
              <p className="text-sm text-slate-300">{user?.email}</p>
              <p className="text-xs text-orange-300 mt-0.5">{user?.district} • Category: {user?.target_category}</p>
            </div>
          </div>
          <div className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 flex items-center gap-2">
            <Flame className="w-5 h-5 text-orange-400 fill-orange-400" />
            <div>
              <p className="text-xs text-slate-300">Daily Study Streak</p>
              <p className="text-lg font-black">{user?.streak_days || 1} Days</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <form onSubmit={handleSaveProfile} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white flex items-center gap-2">
              <UserCircle className="w-5 h-5 text-orange-500" /> Candidate Details
            </h3>
            {msg && (
              <p className="text-xs font-bold text-emerald-600 flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> {msg}</p>
            )}
            <div>
              <label className="block text-xs font-bold mb-1">Full Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Phone</label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">District</label>
                <input value={district} onChange={(e) => setDistrict(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Reservation Category</label>
                <select value={targetCategory} onChange={(e) => setTargetCategory(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm">
                  {['OC', 'EWS', 'BC', 'SC', 'ST', 'Ex-Servicemen'].map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Preferred Language</label>
              <select value={prefLang} onChange={(e) => setPrefLang(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm">
                <option value="en">English</option>
                <option value="te">తెలుగు (Telugu)</option>
              </select>
            </div>
            <button type="submit" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F2557] hover:bg-blue-900 text-white text-xs font-bold cursor-pointer">
              <Save className="w-4 h-4" /> Save Profile
            </button>
          </form>

          <form onSubmit={handleChangePassword} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-orange-500" /> Security & Password
            </h3>
            {pwdMsg && <p className="text-xs font-bold text-orange-600">{pwdMsg}</p>}
            <div>
              <label className="block text-xs font-bold mb-1">Current Password</label>
              <input type="password" required value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">New Password (min 6 chars)</label>
              <input type="password" required minLength={6} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm" />
            </div>
            <button type="submit" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold cursor-pointer">
              Update Password
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}
