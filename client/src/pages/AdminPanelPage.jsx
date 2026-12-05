import React, { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Settings,
  Database,
  FilePlus2,
  Users,
  Upload,
  Download,
  Trash2,
  Eye,
  EyeOff,
  Newspaper
} from 'lucide-react';
import Layout from '../components/Layout.jsx';
import { apiFetch, getToken } from '../api/client.js';

export default function AdminPanelPage() {
  const [tab, setTab] = useState('pattern'); // 'pattern' | 'questions' | 'tests' | 'students' | 'ca'
  const [overview, setOverview] = useState(null);
  const [config, setConfig] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [tests, setTests] = useState([]);
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [statusMsg, setStatusMsg] = useState('');

  // Add Question form
  const [qForm, setQForm] = useState({
    subject: 'Indian Polity',
    topic: '',
    difficulty: 'Medium',
    question_text: '',
    question_text_te: '',
    option_a: '',
    option_b: '',
    option_c: '',
    option_d: '',
    correct_answer: 'A',
    explanation: '',
    wrong_options_explanation: '',
    math_trick: '',
    gk_fact: '',
    question_source: 'Admin Created Question'
  });

  // Add Test form
  const [tForm, setTForm] = useState({
    title: '',
    category: 'full_mock',
    subject: 'All Subjects',
    difficulty: 'Medium',
    total_questions: 50,
    total_marks: 50,
    duration_minutes: 60,
    negative_marking: 0,
    scheduled_at: '',
    is_published: true
  });

  // Add Current Affairs form
  const [caForm, setCaForm] = useState({
    title: '',
    category: 'Andhra Pradesh',
    summary: '',
    published_date: '2026-12-05',
    source_name: 'AP Government / PIB',
    source_url: '',
    is_monthly_digest: false
  });

  const loadAll = async () => {
    const [ov, cfg, qRes, tRes, stRes, subRes] = await Promise.all([
      apiFetch('/api/admin/overview'),
      apiFetch('/api/admin/config'),
      apiFetch('/api/admin/questions?limit=50'),
      apiFetch('/api/tests?includeUnpublished=true'),
      apiFetch('/api/admin/students'),
      apiFetch('/api/tests/subjects')
    ]);
    setOverview(ov);
    setConfig(cfg);
    setQuestions(qRes.questions || []);
    setTests(tRes || []);
    setStudents(stRes || []);
    setSubjects(subRes || []);
  };

  useEffect(() => {
    loadAll().catch((err) => setStatusMsg(err.message));
  }, []);

  const saveConfig = async (e) => {
    e.preventDefault();
    const updated = await apiFetch('/api/admin/config', {
      method: 'PUT',
      body: JSON.stringify({ ...config, applyToFullMocks: true })
    });
    setConfig(updated);
    setStatusMsg('AP SLPRB 2027 Exam Pattern updated & synced to Full Mock Tests!');
  };

  const handleAddQuestion = async (e) => {
    e.preventDefault();
    await apiFetch('/api/admin/questions', {
      method: 'POST',
      body: JSON.stringify(qForm)
    });
    setStatusMsg('Question added to Question Bank!');
    setQForm({ ...qForm, topic: '', question_text: '', question_text_te: '', option_a: '', option_b: '', option_c: '', option_d: '', explanation: '' });
    loadAll();
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    const res = await apiFetch('/api/admin/questions/upload', {
      method: 'POST',
      body: formData
    });
    setStatusMsg(`Bulk import complete: ${res.inserted} questions added, ${res.skipped} skipped.`);
    e.target.value = '';
    loadAll();
  };

  const downloadCsvTemplate = async () => {
    const res = await fetch('/api/admin/questions/template', {
      headers: { Authorization: `Bearer ${getToken()}` }
    });
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ap-constable-questions-template.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDeleteQuestion = async (id) => {
    if (!confirm('Delete this question?')) return;
    await apiFetch(`/api/admin/questions/${id}`, { method: 'DELETE' });
    loadAll();
  };

  const handleCreateTest = async (e) => {
    e.preventDefault();
    await apiFetch('/api/admin/tests', {
      method: 'POST',
      body: JSON.stringify(tForm)
    });
    setStatusMsg(`Test "${tForm.title}" created successfully!`);
    setTForm({ ...tForm, title: '' });
    loadAll();
  };

  const togglePublishTest = async (id) => {
    await apiFetch(`/api/admin/tests/${id}/publish`, { method: 'PATCH' });
    loadAll();
  };

  const deleteTest = async (id) => {
    if (!confirm('Delete this test permanently?')) return;
    await apiFetch(`/api/admin/tests/${id}`, { method: 'DELETE' });
    loadAll();
  };

  const handleAddCA = async (e) => {
    e.preventDefault();
    await apiFetch('/api/admin/current-affairs', {
      method: 'POST',
      body: JSON.stringify(caForm)
    });
    setStatusMsg('Current Affairs article published!');
    setCaForm({ ...caForm, title: '', summary: '' });
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0F2557] dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-orange-500" />
              Admin Control Center
            </h2>
            <p className="text-xs text-slate-500">
              Complete control over AP SLPRB 2027 Exam Pattern, Question Bank (CSV/Excel), Mock Tests & Student Analytics
            </p>
          </div>
        </div>

        {statusMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs font-bold flex items-center justify-between">
            <span>{statusMsg}</span>
            <button onClick={() => setStatusMsg('')} className="underline cursor-pointer">Dismiss</button>
          </div>
        )}

        {/* Overview KPI Row */}
        {overview && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-500 font-semibold">Registered Students</span>
              <p className="text-2xl font-black text-[#0F2557] dark:text-white mt-1">{overview.totalStudents}</p>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-500 font-semibold">Question Bank Size</span>
              <p className="text-2xl font-black text-orange-500 mt-1">{overview.totalQuestions}</p>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-500 font-semibold">Total Tests</span>
              <p className="text-2xl font-black text-emerald-600 mt-1">{overview.totalTests}</p>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-500 font-semibold">Submitted Attempts</span>
              <p className="text-2xl font-black text-indigo-600 mt-1">{overview.totalAttempts}</p>
            </div>
          </div>
        )}

        {/* Admin Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'pattern', label: 'Exam Pattern (2027 Config)', icon: Settings },
            { id: 'questions', label: 'Question Bank & CSV/Excel', icon: Database },
            { id: 'tests', label: 'Manage & Schedule Tests', icon: FilePlus2 },
            { id: 'students', label: 'Students & Performance', icon: Users },
            { id: 'ca', label: 'Publish Current Affairs', icon: Newspaper }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                tab === id ? 'bg-[#0F2557] text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" /> {label}
            </button>
          ))}
        </div>

        {/* 1. EXAM PATTERN CONFIG */}
        {tab === 'pattern' && config && (
          <form onSubmit={saveConfig} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
            <div>
              <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white">Configurable AP SLPRB 2027 Exam Engine Settings</h3>
              <p className="text-xs text-slate-500">Update questions, marks, duration, negative marking, or target exam date when the official 2027 notification releases.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold mb-1">Total Questions</label>
                <input type="number" value={config.total_questions} onChange={(e) => setConfig({ ...config, total_questions: Number(e.target.value) })} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Total Marks</label>
                <input type="number" value={config.total_marks} onChange={(e) => setConfig({ ...config, total_marks: Number(e.target.value) })} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Duration (Minutes)</label>
                <input type="number" value={config.duration_minutes} onChange={(e) => setConfig({ ...config, duration_minutes: Number(e.target.value) })} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Negative Marking (per wrong Q)</label>
                <input type="number" step="0.05" value={config.negative_marking} onChange={(e) => setConfig({ ...config, negative_marking: Number(e.target.value) })} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold mb-1">Target Exam Date (Countdown)</label>
                <input type="date" value={config.exam_target_date} onChange={(e) => setConfig({ ...config, exam_target_date: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm" />
              </div>
              <div className="flex items-center gap-3 pt-5">
                <input
                  id="rankingToggle"
                  type="checkbox"
                  checked={config.ranking_enabled}
                  onChange={(e) => setConfig({ ...config, ranking_enabled: e.target.checked })}
                  className="accent-orange-500 w-4 h-4"
                />
                <label htmlFor="rankingToggle" className="text-sm font-bold">Enable Student Rank Calculation Among Participants</label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Official Notification Status Note (Displayed to Students)</label>
              <textarea rows={2} value={config.notification_status_note} onChange={(e) => setConfig({ ...config, notification_status_note: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm" />
            </div>

            <button type="submit" className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold cursor-pointer">
              Save Exam Pattern & Sync Full Mocks
            </button>
          </form>
        )}

        {/* 2. QUESTION BANK & BULK UPLOAD */}
        {tab === 'questions' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-extrabold">Bulk Upload Questions (Excel .xlsx or .csv)</h3>
                <p className="text-xs text-slate-500">Scale your bank toward 5,000+ verified questions using spreadsheets.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={downloadCsvTemplate}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer"
                >
                  <Download className="w-4 h-4 text-orange-500" /> Download CSV Template
                </button>
                <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F2557] text-white text-xs font-bold cursor-pointer">
                  <Upload className="w-4 h-4" /> Upload CSV / Excel
                  <input type="file" accept=".csv,.xlsx,.xls" onChange={handleFileUpload} className="hidden" />
                </label>
              </div>
            </div>

            {/* Manual Add Question */}
            <form onSubmit={handleAddQuestion} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
              <h3 className="text-base font-extrabold">Add Question Manually</h3>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <select value={qForm.subject} onChange={(e) => setQForm({ ...qForm, subject: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold">
                  {subjects.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
                </select>
                <input required placeholder="Topic (e.g., Fundamental Rights)" value={qForm.topic} onChange={(e) => setQForm({ ...qForm, topic: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs" />
                <select value={qForm.difficulty} onChange={(e) => setQForm({ ...qForm, difficulty: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs">
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
                <input placeholder="Source Tag" value={qForm.question_source} onChange={(e) => setQForm({ ...qForm, question_source: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <textarea required rows={2} placeholder="Question Text (English)" value={qForm.question_text} onChange={(e) => setQForm({ ...qForm, question_text: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs" />
                <textarea rows={2} placeholder="Question Text (Telugu - Optional)" value={qForm.question_text_te} onChange={(e) => setQForm({ ...qForm, question_text_te: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <input required placeholder="Option A" value={qForm.option_a} onChange={(e) => setQForm({ ...qForm, option_a: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs" />
                <input required placeholder="Option B" value={qForm.option_b} onChange={(e) => setQForm({ ...qForm, option_b: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs" />
                <input required placeholder="Option C" value={qForm.option_c} onChange={(e) => setQForm({ ...qForm, option_c: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs" />
                <input required placeholder="Option D" value={qForm.option_d} onChange={(e) => setQForm({ ...qForm, option_d: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs" />
                <select value={qForm.correct_answer} onChange={(e) => setQForm({ ...qForm, correct_answer: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold">
                  <option value="A">Correct: A</option>
                  <option value="B">Correct: B</option>
                  <option value="C">Correct: C</option>
                  <option value="D">Correct: D</option>
                </select>
              </div>

              <textarea required rows={2} placeholder="Detailed Explanation" value={qForm.explanation} onChange={(e) => setQForm({ ...qForm, explanation: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs" />
              <button type="submit" className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold cursor-pointer">
                Save Question to Bank
              </button>
            </form>

            {/* Recent Questions List */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="p-4 border-b border-slate-100 dark:border-slate-800 font-bold text-sm">Latest 50 Questions in Bank</div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-96 overflow-y-auto">
                {questions.map((q) => (
                  <div key={q.id} className="p-3.5 flex items-center justify-between gap-4 text-xs">
                    <div className="min-w-0">
                      <span className="font-bold text-[#0F2557] dark:text-orange-400 mr-2">#{q.id} [{q.subject}]</span>
                      <span className="text-slate-700 dark:text-slate-200">{q.question_text}</span>
                      <span className="ml-2 text-emerald-600 font-bold">(Ans: {q.correct_answer})</span>
                    </div>
                    <button onClick={() => handleDeleteQuestion(q.id)} className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg cursor-pointer shrink-0">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 3. MANAGE & SCHEDULE TESTS */}
        {tab === 'tests' && (
          <div className="space-y-6">
            <form onSubmit={handleCreateTest} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
              <h3 className="text-base font-extrabold">Create & Schedule New Mock Test</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input required placeholder="Test Title (e.g., Special Mega Mock 51)" value={tForm.title} onChange={(e) => setTForm({ ...tForm, title: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs" />
                <select value={tForm.category} onChange={(e) => setTForm({ ...tForm, category: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs">
                  <option value="full_mock">Full-Length Mock</option>
                  <option value="subject_wise">Subject-Wise Test</option>
                  <option value="practice">Practice Test</option>
                </select>
                <select value={tForm.subject} onChange={(e) => setTForm({ ...tForm, subject: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs">
                  <option value="All Subjects">All Subjects</option>
                  {subjects.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <input type="number" placeholder="Questions" value={tForm.total_questions} onChange={(e) => setTForm({ ...tForm, total_questions: Number(e.target.value), total_marks: Number(e.target.value) })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs" />
                <input type="number" placeholder="Duration (min)" value={tForm.duration_minutes} onChange={(e) => setTForm({ ...tForm, duration_minutes: Number(e.target.value) })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs" />
                <input type="number" step="0.05" placeholder="Negative Mark" value={tForm.negative_marking} onChange={(e) => setTForm({ ...tForm, negative_marking: Number(e.target.value) })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs" />
                <input type="datetime-local" value={tForm.scheduled_at} onChange={(e) => setTForm({ ...tForm, scheduled_at: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs" />
              </div>
              <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#0F2557] text-white text-xs font-bold cursor-pointer">
                Create Mock Test
              </button>
            </form>

            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="p-4 border-b border-slate-100 dark:border-slate-800 font-bold text-sm">All Tests ({tests.length})</div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-96 overflow-y-auto">
                {tests.map((tItem) => (
                  <div key={tItem.id} className="p-3.5 flex items-center justify-between gap-3 text-xs">
                    <div>
                      <p className="font-bold">{tItem.title}</p>
                      <p className="text-slate-500">{tItem.category} • {tItem.total_questions} Qs • {tItem.duration_minutes} min</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => togglePublishTest(tItem.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                          tItem.is_published ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {tItem.is_published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        {tItem.is_published ? 'Published' : 'Unpublished'}
                      </button>
                      <button onClick={() => deleteTest(tItem.id)} className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg cursor-pointer">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 4. STUDENTS PERFORMANCE */}
        {tab === 'students' && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 dark:bg-slate-800 uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Student</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">District</th>
                    <th className="px-4 py-3 text-center">Category</th>
                    <th className="px-4 py-3 text-center">Attempts</th>
                    <th className="px-4 py-3 text-center">Avg Accuracy</th>
                    <th className="px-4 py-3 text-right">Best Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {students.map((s) => (
                    <tr key={s.id}>
                      <td className="px-4 py-3 font-bold">{s.name}</td>
                      <td className="px-4 py-3 text-slate-500">{s.email}</td>
                      <td className="px-4 py-3">{s.district}</td>
                      <td className="px-4 py-3 text-center">{s.target_category}</td>
                      <td className="px-4 py-3 text-center">{s.attempts_count}</td>
                      <td className="px-4 py-3 text-center">{s.avg_accuracy || 0}%</td>
                      <td className="px-4 py-3 text-right font-bold text-[#0F2557] dark:text-orange-400">{s.best_score || 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 5. PUBLISH CURRENT AFFAIRS */}
        {tab === 'ca' && (
          <form onSubmit={handleAddCA} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <h3 className="text-base font-extrabold">Publish Dated & Sourced Current Affairs Entry</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input required placeholder="Headline" value={caForm.title} onChange={(e) => setCaForm({ ...caForm, title: e.target.value })} className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs" />
              <select value={caForm.category} onChange={(e) => setCaForm({ ...caForm, category: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs">
                {['National', 'International', 'Andhra Pradesh', 'Government Schemes', 'Awards and Honours', 'Sports', 'Important Appointments', 'Science and Technology', 'Important Dates'].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <textarea required rows={3} placeholder="Factual summary with verified details..." value={caForm.summary} onChange={(e) => setCaForm({ ...caForm, summary: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input type="date" required value={caForm.published_date} onChange={(e) => setCaForm({ ...caForm, published_date: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs" />
              <input required placeholder="Source Name (e.g., PIB / ISRO)" value={caForm.source_name} onChange={(e) => setCaForm({ ...caForm, source_name: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs" />
              <input placeholder="Source URL (Optional)" value={caForm.source_url} onChange={(e) => setCaForm({ ...caForm, source_url: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs" />
            </div>
            <button type="submit" className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold cursor-pointer">
              Publish Current Affairs Article
            </button>
          </form>
        )}
      </div>
    </Layout>
  );
}
