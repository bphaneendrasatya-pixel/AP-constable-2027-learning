import React, { useEffect, useState } from 'react';
import { Newspaper, ExternalLink, Calendar, CheckCircle2, Play, Sparkles, Bookmark, Download } from 'lucide-react';
import Layout from '../components/Layout.jsx';
import QuestionVisualExplainer from '../components/QuestionVisualExplainer.jsx';
import { apiFetch } from '../api/client.js';
import { useTheme } from '../context/ThemeContext.jsx';
import { getOfflineCurrentAffairs, queueOfflineAction, saveOfflineCurrentAffairs } from '../utils/offlineStore.js';

const CA_CATEGORIES = [
  'all',
  'National',
  'International',
  'Andhra Pradesh',
  'Government Schemes',
  'Awards and Honours',
  'Sports',
  'Important Appointments',
  'Science and Technology',
  'Important Dates'
];

export default function CurrentAffairsPage() {
  const { lang } = useTheme();
  const [articles, setArticles] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [category, setCategory] = useState('all');
  const [monthlyOnly, setMonthlyOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [offlineSaved, setOfflineSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  // Interactive Quiz State
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const cached = await getOfflineCurrentAffairs();
      setOfflineSaved(Boolean(cached));

      if (navigator.onLine) {
        const params = new URLSearchParams();
        if (category !== 'all') params.set('category', category);
        if (monthlyOnly) params.set('monthly', 'true');
        const [aData, qData] = await Promise.all([
          apiFetch(savedOnly ? '/api/current-affairs/saved' : `/api/current-affairs?${params.toString()}`),
          apiFetch('/api/current-affairs/quizzes')
        ]);
        setArticles(aData);
        setQuizzes(qData);
      } else if (cached) {
        setArticles(cached.articles || []);
        setQuizzes(cached.quizzes || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [category, monthlyOnly, savedOnly]);

  const toggleSaveArticle = async (caId) => {
    setArticles((prev) => prev.map((a) => (a.id === caId ? { ...a, is_saved: !a.is_saved } : a)));
    if (navigator.onLine) {
      await apiFetch(`/api/current-affairs/${caId}/save`, { method: 'POST' });
    } else {
      await queueOfflineAction({ type: 'save_ca', caId });
    }
  };

  const downloadOfflineCA = async () => {
    const bundle = await apiFetch('/api/current-affairs/download');
    await saveOfflineCurrentAffairs(bundle);
    setOfflineSaved(true);
  };

  const startQuiz = async (quizId) => {
    const res = await apiFetch(`/api/current-affairs/quizzes/${quizId}`);
    setActiveQuiz(res);
    setQuizAnswers({});
    setQuizResult(null);
  };

  const submitQuiz = async () => {
    if (!activeQuiz) return;
    const res = await apiFetch(`/api/current-affairs/quizzes/${activeQuiz.quiz.id}/submit`, {
      method: 'POST',
      body: JSON.stringify({ answers: quizAnswers })
    });
    setQuizResult(res);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0F2557] dark:text-white flex items-center gap-2">
              <Newspaper className="w-6 h-6 text-orange-500" />
              Daily Current Affairs & Quizzes
            </h2>
            <p className="text-xs text-slate-500">
              Dated, source-cited updates across National, International & Andhra Pradesh events (Nov–Dec 2026)
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold cursor-pointer">
              <input
                type="checkbox"
                checked={monthlyOnly}
                onChange={(e) => setMonthlyOnly(e.target.checked)}
                className="accent-orange-500"
              />
              Monthly Digest
            </label>
            <button
              onClick={() => setSavedOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                savedOnly ? 'bg-[#0F2557] text-white border-[#0F2557]' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" /> Saved Articles
            </button>
            <button
              onClick={downloadOfflineCA}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                offlineSaved ? 'bg-emerald-50 border-emerald-300 text-emerald-700' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
              }`}
            >
              <Download className="w-3.5 h-3.5" /> {offlineSaved ? 'Offline Ready ✓' : 'Save Offline'}
            </button>
          </div>
        </div>

        {/* Daily & Monthly Quizzes Bar */}
        {quizzes.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quizzes.map((qz) => (
              <div key={qz.id} className="rounded-2xl bg-gradient-to-r from-[#0B1F4D] to-[#17367D] text-white p-5 flex items-center justify-between gap-4 shadow-md">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-orange-500 text-[11px] font-bold uppercase">
                    {qz.quiz_type} Quiz
                  </span>
                  <h3 className="text-base font-extrabold mt-2">{qz.title}</h3>
                  <p className="text-xs text-slate-300 mt-0.5">{qz.question_ids.length} Questions • Date: {qz.quiz_date}</p>
                </div>
                <button
                  onClick={() => startQuiz(qz.id)}
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-xs font-bold cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-white" /> Attempt Quiz
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Active Current Affairs Quiz Modal/Panel */}
        {activeQuiz && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border-2 border-orange-400 p-6 space-y-5 shadow-lg">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#0F2557] dark:text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-orange-500" />
                {activeQuiz.quiz.title}
              </h3>
              <button onClick={() => setActiveQuiz(null)} className="text-xs font-bold text-slate-500 hover:text-rose-600 cursor-pointer">
                Close Quiz
              </button>
            </div>

            {quizResult && (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between">
                <span className="text-sm font-extrabold text-emerald-800 dark:text-emerald-200">
                  Quiz Score: {quizResult.correct} / {quizResult.total} ({quizResult.accuracy}% Accuracy)
                </span>
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              </div>
            )}

            <div className="space-y-4">
              {activeQuiz.questions.map((q, idx) => {
                const detail = quizResult?.details?.find((d) => d.id === q.id);
                return (
                  <div key={q.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2.5">
                    <p className="text-sm font-bold">{idx + 1}. {q.question_text}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {['A', 'B', 'C', 'D'].map((optKey) => {
                        const chosen = quizAnswers[q.id] === optKey;
                        const isCorrect = detail?.correct_answer === optKey;
                        let style = 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900';
                        if (detail) {
                          if (isCorrect) style = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 font-bold';
                          else if (chosen) style = 'border-rose-500 bg-rose-50 dark:bg-rose-950/50';
                        } else if (chosen) {
                          style = 'border-orange-500 bg-orange-50 dark:bg-orange-950/30 font-bold';
                        }
                        return (
                          <button
                            key={optKey}
                            disabled={Boolean(quizResult)}
                            onClick={() => setQuizAnswers((p) => ({ ...p, [q.id]: optKey }))}
                            className={`text-left px-3 py-2 rounded-lg border text-xs cursor-pointer ${style}`}
                          >
                            <span className="font-bold mr-1.5">{optKey}.</span>{q[`option_${optKey.toLowerCase()}`]}
                          </button>
                        );
                      })}
                    </div>
                    {detail && (
                      <QuestionVisualExplainer
                        compact
                        subject={detail.subject || 'Current Affairs'}
                        topic={detail.topic || 'Current Affairs'}
                        questionText={detail.question_text}
                        correctAnswerKey={detail.correct_answer}
                        correctAnswerText={detail[`option_${detail.correct_answer?.toLowerCase()}`] || ''}
                        explanation={detail.explanation}
                        gkFact={detail.gk_fact}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {!quizResult && (
              <button
                onClick={submitQuiz}
                className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold cursor-pointer"
              >
                Submit Current Affairs Quiz
              </button>
            )}
          </div>
        )}

        {/* 9 Categories Filter */}
        <div className="flex flex-wrap gap-2">
          {CA_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                category === cat
                  ? 'bg-[#0F2557] text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-orange-400'
              }`}
            >
              {cat === 'all' ? 'All Categories' : cat}
            </button>
          ))}
        </div>

        {/* Articles Feed */}
        {loading ? (
          <div className="p-10 text-center text-slate-500">Loading current affairs...</div>
        ) : articles.length === 0 ? (
          <div className="p-10 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500">
            No articles found for this filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {articles.map((art) => (
              <article key={art.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-3 flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-orange-50 dark:bg-orange-950/50 text-orange-700 dark:text-orange-300 text-[11px] font-bold">
                      {art.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-medium">
                      <Calendar className="w-3.5 h-3.5" /> {art.published_date}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white leading-snug">
                    {lang === 'te' && art.title_te ? art.title_te : art.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{art.summary}</p>
                  {art.key_points?.length > 0 && (
                    <ul className="space-y-1 pt-1">
                      {art.key_points.map((kp, i) => (
                        <li key={i} className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-1.5">
                          <span className="text-orange-500 font-bold">•</span>
                          <span>{kp}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs gap-2">
                  <span className="text-slate-500 font-semibold">Source: {art.source_name}</span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleSaveArticle(art.id)}
                      className={`inline-flex items-center gap-1 font-bold cursor-pointer ${art.is_saved ? 'text-emerald-600' : 'text-slate-500 hover:text-orange-600'}`}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${art.is_saved ? 'fill-emerald-600' : ''}`} /> {art.is_saved ? 'Saved' : 'Save'}
                    </button>
                    {art.source_url && (
                      <a
                        href={art.source_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-orange-600 font-bold hover:underline"
                      >
                        Reference <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
