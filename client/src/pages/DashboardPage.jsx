import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CalendarClock,
  Target,
  CheckCircle2,
  TrendingUp,
  Award,
  AlertTriangle,
  Zap,
  Play,
  ArrowRight,
  HelpCircle,
  BookOpen
} from 'lucide-react';
import Layout from '../components/Layout.jsx';
import { PerformanceTrendChart } from '../components/Charts.jsx';
import { apiFetch } from '../api/client.js';
import { useTheme } from '../context/ThemeContext.jsx';

export default function DashboardPage() {
  const { t } = useTheme();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dailyAnswers, setDailyAnswers] = useState({});

  useEffect(() => {
    apiFetch('/api/dashboard/summary')
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleStartTest = async (testId) => {
    try {
      const res = await apiFetch(`/api/tests/${testId}/start`, {
        method: 'POST',
        body: JSON.stringify({ mode: 'exam' })
      });
      navigate(`/exam/${res.attemptId}`);
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="p-12 text-center text-slate-500">Loading your AP Constable 2027 dashboard...</div>
      </Layout>
    );
  }

  const m = data?.metrics || {};
  const countdown = data?.countdown || { days_remaining: 57, exam_target_date: '2027-01-31' };

  return (
    <Layout notifications={data?.notifications || []}>
      <div className="space-y-6">
        {/* Top Countdown & Daily 100 Challenge Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#0B1F4D] to-[#193B8A] text-white p-5 shadow-md flex items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-300">
                <CalendarClock className="w-4 h-4" />
                Exam Countdown
              </div>
              <h2 className="text-lg font-extrabold">{t('daysLeft')}</h2>
              <p className="text-xs text-slate-300">Target Date: {countdown.exam_target_date} (Admin-configurable)</p>
            </div>
            <div className="shrink-0 w-24 h-24 rounded-2xl bg-orange-500 flex flex-col items-center justify-center shadow-lg shadow-orange-500/30">
              <span className="text-3xl font-black leading-none">{countdown.days_remaining}</span>
              <span className="text-[11px] font-bold uppercase tracking-wider mt-1">Days</span>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white p-5 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-xs font-bold">
                <Zap className="w-3.5 h-3.5" /> Special Daily Challenge
              </div>
              <h3 className="text-xl font-extrabold">{t('daily100Title')}</h3>
              <p className="text-sm text-orange-50">{t('daily100Desc')}</p>
            </div>
            {data?.daily_100_test && (
              <button
                onClick={() => handleStartTest(data.daily_100_test.id)}
                className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0B1F4D] hover:bg-slate-900 text-white font-bold text-sm shadow-lg cursor-pointer transition-transform active:scale-95"
              >
                <Play className="w-4 h-4 fill-white" />
                Start 100-Q Challenge
              </button>
            )}
          </div>
        </div>

        {/* 4 Spotlight Overview Cards (from Recommended App Structure) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div onClick={() => navigate('/tests?category=full_mock')} className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-orange-400 transition-colors cursor-pointer">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Full Mock Tests</p>
            <p className="text-2xl font-black text-[#0F2557] dark:text-white mt-1">50</p>
            <p className="text-xs text-orange-600 font-medium mt-1">Exam simulations →</p>
          </div>
          <div onClick={() => navigate('/tests?category=practice')} className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-orange-400 transition-colors cursor-pointer">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Practice Tests</p>
            <p className="text-2xl font-black text-[#0F2557] dark:text-white mt-1">Daily</p>
            <p className="text-xs text-orange-600 font-medium mt-1">Topic-wise practice →</p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Performance</p>
            <p className="text-2xl font-black text-emerald-600 mt-1">100%</p>
            <p className="text-xs text-slate-500 mt-1">Progress tracking</p>
          </div>
          <div onClick={() => navigate('/current-affairs')} className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-orange-400 transition-colors cursor-pointer">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Daily GK</p>
            <p className="text-2xl font-black text-orange-500 mt-1">Daily</p>
            <p className="text-xs text-orange-600 font-medium mt-1">Current affairs →</p>
          </div>
        </div>

        {/* Core Student Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <MetricCard label={t('totalMocks')} value={m.total_mocks_attempted || 0} icon={CheckCircle2} color="text-[#0F2557] dark:text-blue-400" />
          <MetricCard label={t('totalQuestions')} value={m.total_questions_attempted || 0} icon={HelpCircle} color="text-indigo-600 dark:text-indigo-400" />
          <MetricCard label={t('overallAccuracy')} value={`${m.overall_accuracy || 0}%`} icon={Target} color="text-emerald-600" />
          <MetricCard label={t('averageMarks')} value={m.average_marks || 0} icon={TrendingUp} color="text-orange-600" />
          <MetricCard label={t('highestScore')} value={`${m.highest_score || 0}/${m.highest_max || 200}`} icon={Award} color="text-amber-600" />
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t('prepProgress')}</span>
            <div className="mt-2">
              <div className="flex items-center justify-between text-sm font-extrabold mb-1">
                <span>{m.prep_progress_percent || 0}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#0F2557] to-orange-500 transition-all duration-500"
                  style={{ width: `${m.prep_progress_percent || 0}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Performance Chart + Weakness Detector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white">Performance Improvement Graph</h3>
                <p className="text-xs text-slate-500">Score % and Accuracy % across your submitted attempts</p>
              </div>
              <button onClick={() => navigate('/tests')} className="text-xs font-bold text-orange-600 hover:underline cursor-pointer">
                Take New Test →
              </button>
            </div>
            <PerformanceTrendChart data={data?.performance_trend || []} />
          </div>

          {/* Weakness Detector */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-orange-100 dark:bg-orange-950 text-orange-600">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white">{t('weaknessDetector')}</h3>
                <p className="text-xs text-slate-500">Auto-detected from your subject accuracy</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-rose-600 mb-2">{t('weakSubjects')} (&lt; 65%)</p>
                {data?.weak_subjects?.length > 0 ? (
                  <div className="space-y-2">
                    {data.weak_subjects.map((s) => (
                      <div key={s.subject} className="flex items-center justify-between p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 text-xs">
                        <div>
                          <p className="font-bold text-slate-800 dark:text-slate-100">{s.subject}</p>
                          <p className="text-[11px] text-slate-500">{s.correct}/{s.attempted} correct</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-rose-600">{s.accuracy}%</span>
                          <button
                            onClick={() => navigate(`/tests?category=subject_wise&subject=${encodeURIComponent(s.subject)}`)}
                            className="px-2 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold cursor-pointer"
                          >
                            Practice
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 bg-slate-50 dark:bg-slate-800 p-3 rounded-xl">
                    No weak subjects detected yet (or attempt more tests to calibrate).
                  </p>
                )}
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 mb-2">{t('strongSubjects')} (≥ 65%)</p>
                {data?.strong_subjects?.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {data.strong_subjects.map((s) => (
                      <span key={s.subject} className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                        {s.subject}: {s.accuracy}%
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">Attempt subject or mock tests to reveal strengths.</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Results + Upcoming Mock Tests */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
            <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white mb-4">Recent Test Results</h3>
            {data?.recent_results?.length > 0 ? (
              <div className="space-y-2.5">
                {data.recent_results.map((r) => (
                  <div
                    key={r.attempt_id}
                    onClick={() => navigate(`/results/${r.attempt_id}`)}
                    className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-orange-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-all cursor-pointer"
                  >
                    <div>
                      <p className="text-sm font-bold">{r.test_title}</p>
                      <p className="text-xs text-slate-500">{r.submitted_at?.slice(0, 10)} • Accuracy {r.accuracy}%</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-extrabold text-[#0F2557] dark:text-orange-400">
                        {r.score} / {r.max_marks}
                      </span>
                      <p className="text-[11px] text-orange-600 font-semibold">Analysis →</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-sm text-slate-400">
                No completed tests yet. Start Full Mock Test 01!
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white">Upcoming Scheduled Mock Tests</h3>
              <button onClick={() => navigate('/tests')} className="text-xs font-bold text-orange-600 hover:underline cursor-pointer">
                View All 50 →
              </button>
            </div>
            <div className="space-y-2.5">
              {(data?.upcoming_tests || []).map((tItem) => (
                <div key={tItem.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40">
                  <div>
                    <p className="text-sm font-bold">{tItem.title}</p>
                    <p className="text-xs text-slate-500">
                      {tItem.total_questions} Qs • {tItem.duration_minutes} min • {tItem.difficulty}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-bold">
                    {tItem.scheduled_at?.slice(0, 10)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Daily Practice Questions Quick Interactive Widget */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-orange-500" />
              <div>
                <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white">Daily Practice Questions (Quick Check)</h3>
                <p className="text-xs text-slate-500">Tap an option for instant feedback, or launch a full timed practice test</p>
              </div>
            </div>
            {data?.daily_practice_test && (
              <button
                onClick={() => handleStartTest(data.daily_practice_test.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F2557] hover:bg-blue-900 text-white text-xs font-bold cursor-pointer"
              >
                Open Full Daily Practice Test <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(data?.daily_questions || []).map((q, idx) => {
              const chosen = dailyAnswers[q.id];
              return (
                <div key={q.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase text-orange-600">{q.subject}</span>
                    <p className="text-sm font-semibold mt-1">{idx + 1}. {q.question_text}</p>
                  </div>
                  <div className="space-y-1.5">
                    {['A', 'B', 'C', 'D'].map((optKey) => {
                      const optVal = q[`option_${optKey.toLowerCase()}`];
                      const isChosen = chosen === optKey;
                      const isRight = q.correct_answer === optKey;
                      let btnStyle = 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-orange-400';
                      if (chosen) {
                        if (isRight) btnStyle = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 font-bold';
                        else if (isChosen) btnStyle = 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200';
                      }
                      return (
                        <button
                          key={optKey}
                          onClick={() => setDailyAnswers((prev) => ({ ...prev, [q.id]: optKey }))}
                          className={`w-full text-left px-3 py-1.5 rounded-lg border text-xs transition-colors cursor-pointer ${btnStyle}`}
                        >
                          <span className="font-bold mr-1.5">{optKey}.</span>{optVal}
                        </button>
                      );
                    })}
                  </div>
                  {chosen && (
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 p-2 rounded-lg border border-slate-200 dark:border-slate-700">
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
}

function MetricCard({ label, value, icon: Icon, color }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</span>
        <Icon className={`w-4 h-4 ${color}`} />
      </div>
      <p className={`text-2xl font-black mt-2 ${color}`}>{value}</p>
    </div>
  );
}
