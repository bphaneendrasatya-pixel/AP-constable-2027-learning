import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Sparkles,
  CheckCircle2,
  Play,
  GraduationCap,
  Download,
  BookOpen,
  Calculator,
  Brain,
  Languages,
  Globe2,
  Award
} from 'lucide-react';
import Layout from '../components/Layout.jsx';
import MyMathsTeacher from '../components/MyMathsTeacher.jsx';
import { apiFetch } from '../api/client.js';
import { getOfflineCourse, saveOfflineCourse } from '../utils/offlineStore.js';

const COURSE_TABS = [
  { id: 'maths_from_zero', label: 'Maths From Zero (44)', icon: Calculator },
  { id: 'english_course', label: 'English Course', icon: Languages },
  { id: 'reasoning_course', label: 'Reasoning Course', icon: Brain },
  { id: 'gk_easy_mode', label: 'GK & GS Easy Mode', icon: Globe2 }
];

const MATHS_LEVEL_NAMES = {
  0: 'LEVEL 0 – BASIC FOUNDATION (Start Here!)',
  1: 'LEVEL 1 – SCHOOL MATHEMATICS (Basic)',
  2: 'LEVEL 2 – AP CONSTABLE ARITHMETIC (Intermediate)',
  3: 'LEVEL 3 – EXAM MASTER (Advanced)'
};

const GENERAL_LEVEL_NAMES = {
  1: 'LEVEL 1 – BASIC (Zero to Foundation)',
  2: 'LEVEL 2 – INTERMEDIATE (Exam Concepts)',
  3: 'LEVEL 3 – ADVANCED (Speed & Tricks)'
};

export default function MathsFromZeroPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCourse = searchParams.get('course') || 'maths_from_zero';
  const [summary, setSummary] = useState({});
  const [activeLevel, setActiveLevel] = useState(activeCourse === 'maths_from_zero' ? 0 : 1);
  const [easyMode, setEasyMode] = useState(true);
  const [teacherOpen, setTeacherOpen] = useState(false);
  const [offlineSaved, setOfflineSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setActiveLevel(activeCourse === 'maths_from_zero' ? 0 : 1);
  }, [activeCourse]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const cached = await getOfflineCourse(activeCourse);
        setOfflineSaved(Boolean(cached));
        if (navigator.onLine) {
          const data = await apiFetch('/api/courses/summary');
          setSummary(data);
        } else if (cached) {
          const grouped = { [activeCourse]: { course_type: activeCourse, levels: {}, total: cached.lessons.length, completed: 0 } };
          for (const l of cached.lessons) {
            if (!grouped[activeCourse].levels[l.level]) {
              grouped[activeCourse].levels[l.level] = { level: l.level, total: 0, completed: 0, lessons: [] };
            }
            grouped[activeCourse].levels[l.level].total++;
            grouped[activeCourse].levels[l.level].lessons.push(l);
          }
          setSummary(grouped);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [activeCourse]);

  const handleDownloadCourse = async () => {
    const bundle = await apiFetch(`/api/courses/download/${activeCourse}`);
    await saveOfflineCourse(bundle);
    setOfflineSaved(true);
  };

  const courseData = summary[activeCourse] || { levels: {}, total: 0, completed: 0 };
  const levelKeys = Object.keys(courseData.levels || {}).map(Number).sort((a, b) => a - b);
  const currentLevelData = courseData.levels?.[activeLevel] || courseData.levels?.[levelKeys[0]] || { lessons: [], completed: 0, total: 0 };
  const levelTitleMap = activeCourse === 'maths_from_zero' ? MATHS_LEVEL_NAMES : GENERAL_LEVEL_NAMES;

  return (
    <Layout>
      <div className="space-y-6">
        {/* Hero Banner */}
        <div className="rounded-2xl bg-gradient-to-br from-[#0B1F4D] via-[#133276] to-[#1D48A3] text-white p-6 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-orange-500 text-white text-[11px] font-extrabold uppercase">
                Zero-to-Hero Easy Learning System
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-[11px] font-bold">
                Default: {easyMode ? 'Easy Mode ON (Patient Teacher)' : 'Exam Mode'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black leading-tight">
              {activeCourse === 'maths_from_zero' ? 'START MATHS FROM ZERO' : 'Beginner-to-Exam Courses'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              We never assume you already know multiplication, division, fractions, or grammar. Every lesson teaches from zero with everyday rupees, chocolates, visual diagrams, 5 easy warm-up questions, and 10 exam questions!
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              onClick={() => setEasyMode((v) => !v)}
              className={`px-3.5 py-2.5 rounded-xl text-xs font-bold border cursor-pointer ${
                easyMode ? 'bg-emerald-500 border-emerald-400 text-white' : 'bg-white/10 border-white/20 text-white'
              }`}
            >
              {easyMode ? 'Easy Mode: ON ✓' : 'Switch to Easy Mode'}
            </button>
            <button
              onClick={() => setTeacherOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-extrabold shadow-lg cursor-pointer"
            >
              <GraduationCap className="w-4 h-4" /> MY MATHS TEACHER
            </button>
            <button
              onClick={handleDownloadCourse}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold cursor-pointer"
            >
              <Download className="w-4 h-4" /> {offlineSaved ? 'Saved Offline ✓' : 'Save Course Offline'}
            </button>
          </div>
        </div>

        {/* Course Switcher */}
        <div className="flex flex-wrap gap-2">
          {COURSE_TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setSearchParams({ course: id })}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer ${
                activeCourse === id
                  ? 'bg-[#0F2557] text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-orange-400'
              }`}
            >
              <Icon className="w-4 h-4" /> {label}
            </button>
          ))}
        </div>

        {/* Recommended 5-Step Flow Strip */}
        <div className="bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-extrabold text-orange-700 dark:text-orange-300 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" /> Recommended Learning Flow:
          </span>
          <div className="flex flex-wrap items-center gap-2 font-bold text-slate-700 dark:text-slate-200">
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border">1. Learn Simply</span> →
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border">2. Everyday Example</span> →
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border">3. 5 Easy Qs</span> →
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border">4. 10 Exam Qs</span> →
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border">5. Revise</span>
          </div>
        </div>

        {/* Level Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {levelKeys.map((lv) => {
            const info = courseData.levels[lv];
            const pct = info.total > 0 ? Math.round((info.completed / info.total) * 100) : 0;
            const isSelected = activeLevel === lv;
            return (
              <button
                key={lv}
                onClick={() => setActiveLevel(lv)}
                className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-orange-500 text-white border-orange-500 shadow-md'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-orange-400'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold uppercase opacity-90">
                  <span>Level {lv}</span>
                  <span>{info.completed}/{info.total} Done</span>
                </div>
                <p className="text-sm font-extrabold mt-1 leading-snug">
                  {(levelTitleMap[lv] || `Level ${lv}`).replace(`LEVEL ${lv} – `, '')}
                </p>
                <div className={`h-1.5 rounded-full mt-3 overflow-hidden ${isSelected ? 'bg-white/30' : 'bg-slate-100 dark:bg-slate-800'}`}>
                  <div className={`h-full rounded-full ${isSelected ? 'bg-white' : 'bg-orange-500'}`} style={{ width: `${pct}%` }} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Lessons List */}
        {loading ? (
          <div className="p-10 text-center text-slate-500">Loading lessons...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(currentLevelData.lessons || []).map((lesson) => (
              <div
                key={lesson.id}
                onClick={() => navigate(`/learn/${activeCourse}/${lesson.id}`)}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 hover:border-orange-400 transition-all shadow-xs flex items-center justify-between gap-4 cursor-pointer"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2 text-[11px] font-bold">
                    <span className="px-2 py-0.5 rounded bg-orange-50 dark:bg-orange-950/50 text-orange-600 dark:text-orange-300">
                      Lesson {lesson.lesson_order}
                    </span>
                    <span className="text-slate-400">~{lesson.duration_minutes} min</span>
                    {lesson.is_completed && (
                      <span className="inline-flex items-center gap-1 text-emerald-600">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {lesson.score_percent}%
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white truncate">{lesson.title}</h3>
                  <p className="text-xs text-slate-500 line-clamp-2">{lesson.subtitle}</p>
                </div>

                <button className="shrink-0 w-11 h-11 rounded-xl bg-[#0F2557] hover:bg-orange-500 text-white flex items-center justify-center transition-colors cursor-pointer">
                  <Play className="w-4 h-4 fill-white" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <MyMathsTeacher isOpen={teacherOpen} onClose={() => setTeacherOpen(false)} />
    </Layout>
  );
}
