import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Award, CheckCircle2, XCircle, MinusCircle, Clock, Target, Download, BookOpen, ArrowLeft, Trophy } from 'lucide-react';
import Layout from '../components/Layout.jsx';
import { OutcomePieChart, SubjectAccuracyBarChart } from '../components/Charts.jsx';
import { apiFetch } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { downloadTestResultPdf } from '../utils/pdfReport.js';

export default function ResultsPage() {
  const { attemptId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useTheme();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch(`/api/attempts/${attemptId}/result`)
      .then(setData)
      .catch((err) => {
        alert(err.message);
        navigate('/dashboard');
      })
      .finally(() => setLoading(false));
  }, [attemptId, navigate]);

  if (loading || !data) {
    return (
      <Layout>
        <div className="p-12 text-center text-slate-500">Generating detailed test analysis...</div>
      </Layout>
    );
  }

  const { attempt, test, rank, total_participants, ranking_enabled, qualifying_cutoffs, previous_attempts } = data;
  const mins = Math.floor((attempt.time_taken_seconds || 0) / 60);
  const secs = (attempt.time_taken_seconds || 0) % 60;
  const scorePct = attempt.max_marks > 0 ? Number(((attempt.total_marks_scored / attempt.max_marks) * 100).toFixed(1)) : 0;
  const userCatCutoff = qualifying_cutoffs?.[user?.target_category || 'OC'] || 40;
  const qualified = scorePct >= userCatCutoff;

  return (
    <Layout>
      <div className="space-y-6">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <button onClick={() => navigate('/tests')} className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#0F2557] mb-1 cursor-pointer">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Mock Tests
            </button>
            <h2 className="text-2xl font-extrabold text-[#0F2557] dark:text-white">{test.title} — Result Analysis</h2>
            <p className="text-xs text-slate-500">Submitted: {attempt.submitted_at} • {test.source_label}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => downloadTestResultPdf({ user, test, attempt, rank, totalParticipants: total_participants })}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#0F2557] text-xs font-bold cursor-pointer"
            >
              <Download className="w-4 h-4 text-orange-500" />
              {t('downloadPdf')}
            </button>
            <button
              onClick={() => navigate(`/solutions/${attemptId}`)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold shadow-md cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              {t('viewSolutions')}
            </button>
          </div>
        </div>

        {/* Hero Score Card */}
        <div className="rounded-3xl bg-gradient-to-r from-[#0B1F4D] to-[#193B8A] text-white p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center shadow-lg">
          <div className="md:col-span-5 space-y-2">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
              qualified ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
            }`}>
              <Award className="w-4 h-4" />
              {qualified ? `Qualified (${user?.target_category || 'OC'} Cutoff ≥ ${userCatCutoff}%)` : `Below ${user?.target_category || 'OC'} Cutoff (${userCatCutoff}%)`}
            </span>
            <p className="text-4xl sm:text-5xl font-black text-orange-400">
              {attempt.total_marks_scored} <span className="text-xl text-slate-300 font-semibold">/ {attempt.max_marks}</span>
            </p>
            <p className="text-sm text-slate-200">Score Percentage: <span className="font-bold">{scorePct}%</span></p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            <StatPill icon={CheckCircle2} label="Correct" value={attempt.correct_count} color="text-emerald-400" />
            <StatPill icon={XCircle} label="Incorrect" value={attempt.incorrect_count} color="text-rose-400" />
            <StatPill icon={MinusCircle} label="Unattempted" value={attempt.unattempted_count} color="text-slate-300" />
            <StatPill icon={Target} label="Accuracy" value={`${attempt.accuracy_percent}%`} color="text-orange-400" />
            <StatPill icon={Clock} label="Time Taken" value={`${mins}m ${secs}s`} color="text-blue-300" />
            <StatPill
              icon={Trophy}
              label="Rank"
              value={ranking_enabled && rank ? `#${rank} / ${total_participants}` : 'N/A'}
              color="text-amber-300"
            />
          </div>
        </div>

        {/* Graphical Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
            <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white mb-4">Subject-Wise Accuracy (%)</h3>
            <SubjectAccuracyBarChart breakdown={attempt.subject_breakdown} />
          </div>
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
            <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white mb-4">Question Distribution</h3>
            <OutcomePieChart
              correct={attempt.correct_count}
              incorrect={attempt.incorrect_count}
              unattempted={attempt.unattempted_count}
            />
          </div>
        </div>

        {/* Subject-Wise Table */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
          <div className="p-5 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white">Subject-Wise Marks & Accuracy Breakdown</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Subject</th>
                  <th className="px-4 py-3 text-center">Questions</th>
                  <th className="px-4 py-3 text-center text-emerald-600">Correct</th>
                  <th className="px-4 py-3 text-center text-rose-600">Wrong</th>
                  <th className="px-4 py-3 text-center">Skipped</th>
                  <th className="px-4 py-3 text-center">Marks</th>
                  <th className="px-5 py-3 text-right">Accuracy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {Object.entries(attempt.subject_breakdown || {}).map(([subj, s]) => (
                  <tr key={subj} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="px-5 py-3 font-bold">{subj}</td>
                    <td className="px-4 py-3 text-center">{s.total}</td>
                    <td className="px-4 py-3 text-center text-emerald-600 font-semibold">{s.correct}</td>
                    <td className="px-4 py-3 text-center text-rose-600 font-semibold">{s.incorrect}</td>
                    <td className="px-4 py-3 text-center text-slate-400">{s.unattempted}</td>
                    <td className="px-4 py-3 text-center font-bold">{s.marks} / {s.max_marks}</td>
                    <td className="px-5 py-3 text-right">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        s.accuracy >= 70 ? 'bg-emerald-100 text-emerald-700' :
                        s.accuracy >= 50 ? 'bg-amber-100 text-amber-700' :
                        'bg-rose-100 text-rose-700'
                      }`}>
                        {s.accuracy}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Comparison with Previous Attempts */}
        {previous_attempts?.length > 1 && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
            <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white mb-3">Attempt History Comparison (This Test)</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {previous_attempts.map((pa, idx) => (
                <div
                  key={pa.id}
                  onClick={() => navigate(`/results/${pa.id}`)}
                  className={`p-3.5 rounded-xl border cursor-pointer ${
                    pa.id === attempt.id
                      ? 'border-orange-500 bg-orange-50/50 dark:bg-orange-950/30'
                      : 'border-slate-200 dark:border-slate-700 hover:border-[#0F2557]'
                  }`}
                >
                  <p className="text-xs font-bold text-slate-500">Attempt #{idx + 1} {pa.id === attempt.id ? '(Current)' : ''}</p>
                  <p className="text-lg font-black text-[#0F2557] dark:text-white mt-1">{pa.total_marks_scored} / {pa.max_marks}</p>
                  <p className="text-xs text-slate-500">Accuracy: {pa.accuracy_percent}%</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

function StatPill({ icon: Icon, label, value, color }) {
  return (
    <div className="p-3 rounded-2xl bg-white/10 border border-white/10">
      <div className="flex items-center gap-1.5 text-xs text-slate-300">
        <Icon className={`w-3.5 h-3.5 ${color}`} />
        <span>{label}</span>
      </div>
      <p className="text-lg font-extrabold mt-1">{value}</p>
    </div>
  );
}
