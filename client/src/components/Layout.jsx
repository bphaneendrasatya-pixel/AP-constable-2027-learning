import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileCheck2,
  Newspaper,
  History,
  BookmarkCheck,
  Trophy,
  UserCircle,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
  Flame,
  Bell,
  Languages,
  BookOpen,
  GraduationCap,
  Wifi,
  WifiOff,
  RefreshCw
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { apiFetch } from '../api/client.js';
import { getPendingSyncQueue, syncPendingOfflineActions } from '../utils/offlineStore.js';
import MyMathsTeacher from './MyMathsTeacher.jsx';

export default function Layout({ children, notifications = [] }) {
  const { user, logout } = useAuth();
  const { darkMode, toggleDarkMode, lang, setLang, t } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [online, setOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);
  const [pendingSync, setPendingSync] = useState(0);
  const [teacherOpen, setTeacherOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const refreshPending = async () => {
      const q = await getPendingSyncQueue();
      setPendingSync(q.length);
    };
    refreshPending();
    const handleOnline = async () => {
      setOnline(true);
      const res = await syncPendingOfflineActions(apiFetch).catch(() => ({ pending: 0 }));
      setPendingSync(res.pending || 0);
    };
    const handleOffline = () => setOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const navItems = [
    { to: '/dashboard', label: t('dashboard'), icon: LayoutDashboard },
    { to: '/books', label: 'Digital Library (12)', icon: BookOpen },
    { to: '/maths-from-zero', label: 'Maths From Zero', icon: GraduationCap },
    { to: '/tests', label: t('mockTests'), icon: FileCheck2 },
    { to: '/current-affairs', label: t('currentAffairs'), icon: Newspaper },
    { to: '/previous-papers', label: t('previousPapers'), icon: History },
    { to: '/bookmarks', label: 'Personal Revision', icon: BookmarkCheck },
    { to: '/leaderboard', label: t('leaderboard'), icon: Trophy },
    { to: '/profile', label: t('profile'), icon: UserCircle }
  ];

  if (user?.role === 'admin') {
    navItems.push({ to: '/admin', label: t('adminPanel'), icon: ShieldCheck });
  }

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Navy Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-68 bg-[#0B1F4D] text-white flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-orange-500 flex items-center justify-center font-extrabold text-white shadow-md">
                AP
              </div>
              <div>
                <h1 className="font-extrabold text-base tracking-wide leading-tight">{t('appName')}</h1>
                <p className="text-[11px] text-orange-300 font-medium">{t('studentPortal')}</p>
                <p className="text-[10px] text-slate-300 font-semibold mt-0.5">Developed by B Phaneendra Satya</p>
              </div>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 text-slate-300 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto custom-scrollbar">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10 bg-[#08173A]">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-orange-500/20 border border-orange-400/40 flex items-center justify-center text-orange-300 font-bold text-sm">
              {user?.name?.[0]?.toUpperCase() || 'S'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold truncate">{user?.name}</p>
              <p className="text-xs text-slate-400 truncate">{user?.district || 'AP'} • {user?.role?.toUpperCase()}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-red-500/80 text-xs font-semibold transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            {t('logout')}
          </button>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-4 lg:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:block">
              <div className="flex items-center gap-2 flex-wrap">
                <p className="text-xs font-semibold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                  AP SLPRB Prelims Preparation
                </p>
                <span className="text-slate-300 dark:text-slate-600">•</span>
                <span className="px-2 py-0.5 rounded-full bg-[#0F2557]/10 dark:bg-orange-500/15 text-[#0F2557] dark:text-orange-300 text-[11px] font-bold">
                  Developed by B Phaneendra Satya
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t('tagline')}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Offline / Sync Indicator */}
            <button
              onClick={async () => {
                if (online && pendingSync > 0) {
                  const res = await syncPendingOfflineActions(apiFetch).catch(() => ({ pending: pendingSync }));
                  setPendingSync(res.pending || 0);
                }
              }}
              title={online ? 'Online & Synced' : 'Offline Mode — Saved content works offline'}
              className={`hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-bold border ${
                online
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                  : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300'
              }`}
            >
              {online ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
              <span>{online ? (pendingSync > 0 ? `Sync (${pendingSync})` : 'Online') : 'Offline'}</span>
              {online && pendingSync > 0 && <RefreshCw className="w-3 h-3 animate-spin" />}
            </button>

            {/* Quick My Maths Teacher Button */}
            <button
              onClick={() => setTeacherOpen(true)}
              title="Open My Maths Teacher"
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold cursor-pointer"
            >
              <GraduationCap className="w-3.5 h-3.5" /> Maths Teacher
            </button>

            {/* Daily Study Streak */}
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-orange-50 dark:bg-orange-950/50 border border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-300 text-xs font-bold">
              <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
              <span>{user?.streak_days || 1} {t('streak')}</span>
            </div>

            {/* Language Switcher (EN / TE) */}
            <button
              onClick={() => setLang(lang === 'en' ? 'te' : 'en')}
              title="Switch Interface Language (English / Telugu)"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5 text-[#0F2557] dark:text-orange-400" />
              <span>{lang === 'en' ? 'EN / తెలుగు' : 'తెలుగు / EN'}</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              title={darkMode ? t('lightMode') : t('darkMode')}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen((v) => !v)}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 relative cursor-pointer"
              >
                <Bell className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                {notifications.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-orange-500" />
                )}
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 p-3 z-50">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Notifications</span>
                    <button onClick={() => setNotifOpen(false)} className="text-xs text-orange-600 font-semibold">Close</button>
                  </div>
                  {notifications.length === 0 ? (
                    <p className="text-xs text-slate-500 py-3 text-center">No new notifications.</p>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {notifications.map((n) => (
                        <div
                          key={n.id}
                          onClick={() => {
                            setNotifOpen(false);
                            if (n.link) navigate(n.link);
                          }}
                          className="p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer border border-slate-100 dark:border-slate-800"
                        >
                          <p className="text-xs font-bold text-[#0F2557] dark:text-orange-400">{n.title}</p>
                          <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">{n.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6 max-w-7xl w-full mx-auto">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 dark:border-slate-800 px-4 lg:px-6 py-3.5 text-xs text-slate-500 dark:text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-1 max-w-7xl w-full mx-auto">
          <span>AP CONSTABLE 2027 • {t('tagline')}</span>
          <span className="font-semibold text-[#0F2557] dark:text-orange-400">Developed by B Phaneendra Satya</span>
        </footer>
      </div>
      <MyMathsTeacher isOpen={teacherOpen} onClose={() => setTeacherOpen(false)} />
    </div>
  );
}
