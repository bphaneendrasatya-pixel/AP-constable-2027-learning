import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, Filter, Play, RotateCcw, BarChart2, Clock, FileText, AlertCircle, Calendar } from 'lucide-react';
import Layout from '../components/Layout.jsx';
import { apiFetch } from '../api/client.js';
import { useTheme } from '../context/ThemeContext.jsx';

export default function MockTestsPage() {
  const { t, lang } = useTheme();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [tests, setTests] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [examConfig, setExamConfig] = useState(null);
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState(searchParams.get('category') || 'all');
  const [formatFilter, setFormatFilter] = useState('all');
  const [subjectFilter, setSubjectFilter] = useState(searchParams.get('subject') || 'all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    Promise.all([
      apiFetch('/api/tests'),
      apiFetch('/api/tests/subjects'),
      apiFetch('/api/tests/config')
    ])
      .then(([tData, sData, cData]) => {
        setTests(tData);
        setSubjects(sData);
        setExamConfig(cData);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filteredTests = useMemo(() => {
    return tests.filter((item) => {
      if (activeTab !== 'all') {
        if (activeTab === 'practice') {
          if (item.category !== 'practice' && item.category !== 'daily_100') return false;
        } else if (item.category !== activeTab) {
          return false;
        }
      }
      if (formatFilter !== 'all' && item.test_format !== formatFilter) return false;
      if (subjectFilter !== 'all' && item.subject !== subjectFilter) return false;
      if (difficultyFilter !== 'all' && item.difficulty !== difficultyFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        if (!item.title.toLowerCase().includes(q) && !(item.subject || '').toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [tests, activeTab, formatFilter, subjectFilter, difficultyFilter, searchQuery]);

  const handleStartOrResume = async (testId, forceNew = false) => {
    try {
      const res = await apiFetch(`/api/tests/${testId}/start`, {
        method: 'POST',
        body: JSON.stringify({ mode: 'exam', forceNew })
      });
      navigate(`/exam/${res.attemptId}`);
    } catch (err) {
      alert(err.message);
    }
  };

  const tabs = [
    { id: 'all', label: 'All Tests' },
    { id: 'full_mock', label: t('fullMocks') },
    { id: 'subject_wise', label: t('subjectTests') },
    { id: 'practice', label: t('practiceTests') }
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header & Official Pattern Notice */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0F2557] dark:text-white">{t('mockTests')}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              50 Full-Length Prelims Mocks, 14 Subject-Wise Tests, Daily 100 Challenge & Practice Sets
            </p>
          </div>
          {examConfig && (
            <div className="px-4 py-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-xs text-blue-900 dark:text-blue-200 max-w-xl flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-blue-600 mt-0.5" />
              <div>
                <span className="font-bold">Pattern ({examConfig.total_questions} Qs / {examConfig.total_marks} Marks / {examConfig.duration_minutes} Min • Neg: {examConfig.negative_marking}): </span>
                <span>{examConfig.notification_status_note}</span>
              </div>
            </div>
          )}
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#0F2557] text-white shadow-md'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-orange-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Test Format Filters (20Q / 50Q / 100Q / 200Q / Chapter-Wise / Weekly / Final Sim) */}
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'All Formats' },
            { id: '20_q', label: '20-Q Quick Tests' },
            { id: '50_q', label: '50-Q Sectional' },
            { id: '100_q', label: '100-Q Mini Mocks' },
            { id: '200_q', label: '200-Q Full Tests' },
            { id: 'chapter_wise', label: 'Chapter-Wise Tests' },
            { id: 'weekly', label: 'Weekly Exams' },
            { id: 'final_simulation', label: 'Final Simulations' }
          ].map((fmt) => (
            <button
              key={fmt.id}
              onClick={() => setFormatFilter(fmt.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                formatFilter === fmt.id
                  ? 'bg-orange-500 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {fmt.label}
            </button>
          ))}
        </div>

        {/* Search & Filters Bar */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div className="sm:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search mock tests (e.g., Mock Test 05, Indian Polity, Daily 100)..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div className="relative">
            <Filter className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <select
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            >
              <option value="all">All Subjects</option>
              {subjects.map((s) => (
                <option key={s.id} value={s.name}>{s.name}</option>
              ))}
            </select>
          </div>
          <div>
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            >
              <option value="all">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
        </div>

        {/* Test Cards Grid */}
        {loading ? (
          <div className="p-12 text-center text-slate-500">Loading test catalog...</div>
        ) : filteredTests.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500">
            No tests match your current search or filters.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTests.map((test) => {
              const att = test.user_attempt;
              const isInProgress = att?.status === 'in_progress';
              const isSubmitted = att?.status === 'submitted';
              const titleText = lang === 'te' && test.title_te ? test.title_te : test.title;

              return (
                <div
                  key={test.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs hover:shadow-md hover:border-orange-300 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                        test.category === 'full_mock' ? 'bg-blue-100 text-[#0F2557]' :
                        test.category === 'daily_100' ? 'bg-orange-100 text-orange-700' :
                        test.category === 'subject_wise' ? 'bg-purple-100 text-purple-700' :
                        'bg-emerald-100 text-emerald-700'
                      }`}>
                        {test.category.replace('_', ' ')}
                      </span>
                      <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                        test.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-700' :
                        test.difficulty === 'Hard' ? 'bg-rose-50 text-rose-700' :
                        'bg-amber-50 text-amber-700'
                      }`}>
                        {test.difficulty}
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">{titleText}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{test.description}</p>

                    <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1"><FileText className="w-3.5 h-3.5 text-orange-500" /> {test.total_questions} Qs</span>
                      <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#0F2557] dark:text-blue-400" /> {test.duration_minutes} min</span>
                      <span>{test.total_marks} Marks</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    {!test.is_published && test.scheduled_at ? (
                      <div className="w-full py-2 px-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-bold flex items-center justify-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        Scheduled: {test.scheduled_at.slice(0, 10)}
                      </div>
                    ) : isInProgress ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleStartOrResume(test.id, false)}
                          className="flex-1 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 fill-white" /> {t('resumeTest')}
                        </button>
                        <button
                          onClick={() => handleStartOrResume(test.id, true)}
                          className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                          title="Start Fresh Attempt"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : isSubmitted ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() => navigate(`/results/${att.attempt_id}`)}
                          className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <BarChart2 className="w-3.5 h-3.5" /> {t('viewResult')} ({att.total_marks_scored}/{att.max_marks})
                        </button>
                        <button
                          onClick={() => handleStartOrResume(test.id, true)}
                          className="px-3 py-2.5 rounded-xl bg-[#0F2557] hover:bg-blue-900 text-white text-xs font-bold cursor-pointer"
                          title="Re-attempt Test"
                        >
                          Retake
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleStartOrResume(test.id, false)}
                        className="w-full py-2.5 rounded-xl bg-[#0F2557] hover:bg-orange-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" /> {t('startTest')}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}
