import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { History, Play, BookOpen, ShieldAlert, Clock, FileText } from 'lucide-react';
import Layout from '../components/Layout.jsx';
import { apiFetch } from '../api/client.js';

export default function PreviousPapersPage() {
  const navigate = useNavigate();
  const [papers, setPapers] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [practiceViewer, setPracticeViewer] = useState(null);
  const [practiceAnswers, setPracticeAnswers] = useState({});

  useEffect(() => {
    Promise.all([
      apiFetch('/api/tests?category=previous_paper'),
      apiFetch('/api/tests/subjects')
    ])
      .then(([pData, sData]) => {
        setPapers(pData);
        setSubjects(sData);
      })
      .finally(() => setLoading(false));
  }, []);

  const launchExamMode = async (testId) => {
    const res = await apiFetch(`/api/tests/${testId}/start`, {
      method: 'POST',
      body: JSON.stringify({ mode: 'exam', forceNew: true })
    });
    navigate(`/exam/${res.attemptId}`);
  };

  const launchPracticeMode = async (testId) => {
    const res = await apiFetch(`/api/tests/${testId}/start`, {
      method: 'POST',
      body: JSON.stringify({ mode: 'practice', forceNew: true })
    });
    const detail = await apiFetch(`/api/attempts/${res.attemptId}`);
    setPracticeViewer(detail);
    setPracticeAnswers({});
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0F2557] dark:text-white flex items-center gap-2">
            <History className="w-6 h-6 text-orange-500" />
            AP Police Constable Previous Paper Practice
          </h2>
          <p className="text-sm text-slate-500">
            Year-wise pattern simulations & subject-wise practice in Exam Mode or instant Practice Mode
          </p>
        </div>

        {/* Strict Source Transparency Notice */}
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 flex items-start gap-3 text-xs text-amber-900 dark:text-amber-200">
          <ShieldAlert className="w-5 h-5 shrink-0 text-amber-600 mt-0.5" />
          <div>
            <p className="font-bold">Authenticity & Question Source Transparency</p>
            <p className="mt-0.5 leading-relaxed">
              Every question carries an explicit source tag. Baseline papers below use clearly labeled <strong>Syllabus-Aligned Model Practice Questions</strong> structured around the 2016, 2018, and 2023 AP SLPRB Prelims blueprints. Administrators can upload verified official AP SLPRB PYQs via CSV/Excel in the Admin Panel and tag them as <em>AP SLPRB Official PYQ</em>.
            </p>
          </div>
        </div>

        {/* Interactive Practice Mode Viewer */}
        {practiceViewer && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border-2 border-[#0F2557] p-6 space-y-5 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">PRACTICE MODE (Instant Explanations)</span>
                <h3 className="text-lg font-extrabold mt-1">{practiceViewer.test.title}</h3>
              </div>
              <button onClick={() => setPracticeViewer(null)} className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer">
                Close Practice Mode
              </button>
            </div>

            <div className="space-y-4 max-h-[65vh] overflow-y-auto pr-2 custom-scrollbar">
              {practiceViewer.questions.map((q, idx) => {
                const chosen = practiceAnswers[q.id];
                return (
                  <div key={q.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="font-extrabold text-[#0F2557] dark:text-orange-400">Q{idx + 1}</span>
                      <span className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 font-semibold">{q.subject}</span>
                      <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-semibold">{q.question_source}</span>
                    </div>
                    <p className="text-sm font-bold">{q.question_text}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {['A', 'B', 'C', 'D'].map((optKey) => {
                        const isRight = q.correct_answer === optKey;
                        const isChosen = chosen === optKey;
                        let style = 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900';
                        if (chosen) {
                          if (isRight) style = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 font-bold';
                          else if (isChosen) style = 'border-rose-500 bg-rose-50 dark:bg-rose-950/50';
                        }
                        return (
                          <button
                            key={optKey}
                            onClick={() => setPracticeAnswers((p) => ({ ...p, [q.id]: optKey }))}
                            className={`text-left px-3 py-2 rounded-lg border text-xs cursor-pointer ${style}`}
                          >
                            <span className="font-bold mr-1.5">{optKey}.</span>{q[`option_${optKey.toLowerCase()}`]}
                          </button>
                        );
                      })}
                    </div>
                    {chosen && (
                      <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs space-y-1">
                        <p className="font-bold text-emerald-700 dark:text-emerald-400">Answer: {q.correct_answer}</p>
                        <p className="text-slate-600 dark:text-slate-300">{q.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Year-Wise Papers */}
        <div>
          <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white mb-3">Year-Wise Pattern Papers</h3>
          {loading ? (
            <div className="p-8 text-center text-slate-500">Loading papers...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {papers.map((p) => (
                <div key={p.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-[#0F2557] text-[11px] font-bold">
                      {p.paper_year || 'Pattern'} Blueprint
                    </span>
                    <h4 className="text-base font-extrabold">{p.title}</h4>
                    <p className="text-xs text-slate-500">{p.description}</p>
                    <div className="flex items-center gap-3 text-xs font-semibold text-slate-600 dark:text-slate-300 pt-1">
                      <span className="inline-flex items-center gap-1"><FileText className="w-3.5 h-3.5 text-orange-500" /> {p.total_questions} Qs</span>
                      <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#0F2557] dark:text-blue-400" /> {p.duration_minutes} min</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <button
                      onClick={() => launchPracticeMode(p.id)}
                      className="py-2.5 rounded-xl border border-[#0F2557] text-[#0F2557] dark:text-blue-300 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" /> Practice Mode
                    </button>
                    <button
                      onClick={() => launchExamMode(p.id)}
                      className="py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" /> Exam Mode
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Subject-Wise Practice Quick Links */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
          <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white mb-3">Subject-Wise Question Banks</h3>
          <div className="flex flex-wrap gap-2">
            {subjects.map((s) => (
              <button
                key={s.id}
                onClick={() => navigate(`/tests?category=subject_wise&subject=${encodeURIComponent(s.name)}`)}
                className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-orange-500 text-xs font-bold cursor-pointer"
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
