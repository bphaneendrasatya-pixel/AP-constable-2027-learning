import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookmarkCheck,
  FolderPlus,
  Play,
  Trash2,
  XCircle,
  Sparkles,
  Calculator,
  StickyNote,
  Star,
  AlertTriangle,
  CheckCircle2,
  Plus
} from 'lucide-react';
import Layout from '../components/Layout.jsx';
import QuestionReviewCard from '../components/QuestionReviewCard.jsx';
import { apiFetch } from '../api/client.js';

export default function BookmarksRevisionPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('recommended');
  const [hub, setHub] = useState(null);
  const [incorrectQs, setIncorrectQs] = useState([]);
  const [lists, setLists] = useState([]);
  const [newListName, setNewListName] = useState('');
  const [formulaForm, setFormulaForm] = useState({ subject: 'Mathematics', title: '', formula_text: '', notes: '' });
  const [loading, setLoading] = useState(true);

  const loadAll = () => {
    setLoading(true);
    Promise.all([
      apiFetch('/api/bookmarks/revision-hub'),
      apiFetch('/api/bookmarks/incorrect-questions'),
      apiFetch('/api/bookmarks/revision-lists')
    ])
      .then(([hubData, inc, l]) => {
        setHub(hubData);
        setIncorrectQs(inc);
        setLists(l);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleToggleBookmark = async (questionId) => {
    await apiFetch('/api/bookmarks', { method: 'POST', body: JSON.stringify({ questionId }) });
    loadAll();
  };

  const handleSaveNote = async (questionId, personalNote) => {
    await apiFetch(`/api/bookmarks/${questionId}/note`, { method: 'PUT', body: JSON.stringify({ personalNote }) });
    loadAll();
  };

  const launchCustomPractice = async (title, questionIds) => {
    if (!questionIds.length) {
      alert('No questions available in this collection yet.');
      return;
    }
    const res = await apiFetch('/api/bookmarks/practice-quiz', {
      method: 'POST',
      body: JSON.stringify({ title, questionIds })
    });
    navigate(`/exam/${res.attemptId}`);
  };

  const createRevisionList = async (e) => {
    e.preventDefault();
    if (!newListName.trim()) return;
    await apiFetch('/api/bookmarks/revision-lists', {
      method: 'POST',
      body: JSON.stringify({
        name: newListName.trim(),
        questionIds: (hub?.question_bookmarks || []).slice(0, 10).map((b) => b.id)
      })
    });
    setNewListName('');
    loadAll();
  };

  const deleteList = async (id) => {
    await apiFetch(`/api/bookmarks/revision-lists/${id}`, { method: 'DELETE' });
    loadAll();
  };

  const handleAddFormula = async (e) => {
    e.preventDefault();
    if (!formulaForm.title.trim() || !formulaForm.formula_text.trim()) return;
    await apiFetch('/api/bookmarks/formulas', {
      method: 'POST',
      body: JSON.stringify(formulaForm)
    });
    setFormulaForm({ subject: 'Mathematics', title: '', formula_text: '', notes: '' });
    loadAll();
  };

  const handleDeleteFormula = async (id) => {
    await apiFetch(`/api/bookmarks/formulas/${id}`, { method: 'DELETE' });
    loadAll();
  };

  const bookmarks = hub?.question_bookmarks || [];
  const bookAnnotations = hub?.book_annotations || [];
  const chapterMistakes = hub?.chapter_mistakes || [];
  const allMistakes = [...chapterMistakes, ...incorrectQs.filter((iq) => !chapterMistakes.some((cm) => cm.id === iq.id))];
  const importantQs = hub?.important_questions || [];
  const bookFormulas = hub?.book_formulas || [];
  const personalFormulas = hub?.personal_formulas || [];
  const completedChapters = hub?.completed_chapters || [];
  const weakTopics = hub?.weak_topics || [];
  const recommendations = hub?.recommendations || [];

  const tabs = [
    { id: 'recommended', label: 'Smart Revision & Weak Topics', icon: Sparkles },
    { id: 'bookmarks', label: `My Bookmarks (${bookmarks.length + bookAnnotations.filter((a) => a.annotation_type === 'bookmark').length})`, icon: BookmarkCheck },
    { id: 'mistakes', label: `My Mistakes (${allMistakes.length})`, icon: XCircle },
    { id: 'important', label: `My Important Qs (${importantQs.length})`, icon: Star },
    { id: 'formulas', label: `My Formula Book (${bookFormulas.length + personalFormulas.length})`, icon: Calculator },
    { id: 'notes', label: `My Revision Notes (${bookAnnotations.length})`, icon: StickyNote },
    { id: 'completed', label: `Completed Chapters (${completedChapters.length})`, icon: CheckCircle2 },
    { id: 'lists', label: `Custom Lists (${lists.length})`, icon: FolderPlus }
  ];

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0F2557] dark:text-white flex items-center gap-2">
              <BookmarkCheck className="w-6 h-6 text-orange-500" />
              Personal Revision System
            </h2>
            <p className="text-xs text-slate-500">
              My Bookmarks • My Mistakes • Important Questions • Formula Book • Revision Notes • Completed Chapters • Weak Topics
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => launchCustomPractice('Bookmarked Questions Practice', bookmarks.map((b) => b.id))}
              disabled={bookmarks.length === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F2557] disabled:opacity-40 hover:bg-blue-900 text-white text-xs font-bold cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-white" /> Practice Bookmarked ({bookmarks.length})
            </button>
            <button
              onClick={() => launchCustomPractice('Mistakes Re-Attempt Quiz', allMistakes.map((q) => q.id))}
              disabled={allMistakes.length === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 disabled:opacity-40 hover:bg-orange-600 text-white text-xs font-bold cursor-pointer"
            >
              <XCircle className="w-3.5 h-3.5" /> Re-Attempt Mistakes ({allMistakes.length})
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                tab === id
                  ? 'bg-[#0F2557] text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-orange-400'
              }`}
            >
              <Icon className="w-3.5 h-3.5" /> {label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="p-10 text-center text-slate-500">Loading your Personal Revision System...</div>
        ) : (
          <>
            {tab === 'recommended' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-orange-500" />
                    <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white">Auto-Recommended Revision Plan</h3>
                  </div>
                  <div className="space-y-3">
                    {recommendations.map((rec, i) => (
                      <div key={i} className="p-4 rounded-xl bg-orange-50/70 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900 flex items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-extrabold text-[#0F2557] dark:text-white">{rec.subject}</p>
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{rec.reason}</p>
                        </div>
                        <button
                          onClick={() => navigate(rec.link)}
                          className="shrink-0 px-3 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold cursor-pointer"
                        >
                          {rec.action_label} →
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-rose-500" />
                    <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white">My Weak Topics (&lt; 65% Accuracy)</h3>
                  </div>
                  {weakTopics.length === 0 ? (
                    <p className="text-xs text-slate-500 p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
                      No weak topics detected yet! Keep attempting chapter practices and mock tests to unlock targeted revision.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {weakTopics.map((wt, i) => (
                        <div key={i} className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 flex items-center justify-between text-xs">
                          <div>
                            <p className="font-extrabold text-slate-800 dark:text-white">{wt.subject}</p>
                            <p className="text-[11px] text-slate-500">Detected from {wt.source}</p>
                          </div>
                          <span className="font-black text-rose-600">{wt.accuracy}%</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {tab === 'bookmarks' && (
              <div className="space-y-5">
                {bookAnnotations.filter((a) => a.annotation_type === 'bookmark').length > 0 && (
                  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
                    <h3 className="text-sm font-extrabold text-[#0F2557] dark:text-white">Bookmarked Textbook Paragraphs</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {bookAnnotations.filter((a) => a.annotation_type === 'bookmark').map((a) => (
                        <div key={a.id} className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 text-xs flex justify-between gap-2">
                          <div>
                            <p className="font-bold text-orange-600">{a.book_title} • Ch.{a.chapter_number}</p>
                            <p className="mt-1 font-medium">{a.excerpt}</p>
                          </div>
                          <button
                            onClick={() => navigate(`/books/${a.book_slug}/chapter/${a.chapter_number}`)}
                            className="shrink-0 self-start px-2.5 py-1 rounded-lg bg-[#0F2557] text-white text-[11px] font-bold cursor-pointer"
                          >
                            Open
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {bookmarks.length === 0 ? (
                  <div className="p-10 text-center bg-white dark:bg-slate-900 rounded-2xl border text-slate-500 text-sm">
                    No bookmarked MCQs yet. Bookmark difficult questions during tests or in Solutions!
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookmarks.map((item, idx) => (
                      <QuestionReviewCard
                        key={item.id}
                        item={{ ...item, is_bookmarked: true }}
                        index={idx}
                        showOutcomeBadge={false}
                        onToggleBookmark={handleToggleBookmark}
                        onSaveNote={handleSaveNote}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === 'mistakes' && (
              allMistakes.length === 0 ? (
                <div className="p-10 text-center bg-white dark:bg-slate-900 rounded-2xl border text-slate-500 text-sm">
                  No incorrect questions logged yet!
                </div>
              ) : (
                <div className="space-y-4">
                  {allMistakes.map((item, idx) => (
                    <QuestionReviewCard
                      key={`${item.id}-${idx}`}
                      item={{ ...item, selected_answer: item.last_wrong_answer, outcome: 'incorrect' }}
                      index={idx}
                      onToggleBookmark={handleToggleBookmark}
                      onSaveNote={handleSaveNote}
                    />
                  ))}
                </div>
              )
            )}

            {tab === 'important' && (
              <div className="space-y-4">
                <div className="flex justify-end">
                  <button
                    onClick={() => launchCustomPractice('High-Yield Important Questions Practice', importantQs.slice(0, 25).map((q) => q.id))}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 text-white text-xs font-bold cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" /> Practice Top 25 Important Questions
                  </button>
                </div>
                {importantQs.slice(0, 25).map((item, idx) => (
                  <QuestionReviewCard
                    key={item.id}
                    item={item}
                    index={idx}
                    showOutcomeBadge={false}
                    onToggleBookmark={handleToggleBookmark}
                    onSaveNote={handleSaveNote}
                  />
                ))}
              </div>
            )}

            {tab === 'formulas' && (
              <div className="space-y-5">
                <form onSubmit={handleAddFormula} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
                  <h3 className="text-sm font-extrabold text-[#0F2557] dark:text-white flex items-center gap-1.5">
                    <Plus className="w-4 h-4 text-orange-500" /> Add Your Own Formula or Shortcut to My Formula Book
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <select
                      value={formulaForm.subject}
                      onChange={(e) => setFormulaForm({ ...formulaForm, subject: e.target.value })}
                      className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
                    >
                      <option value="Mathematics">Mathematics</option>
                      <option value="English">English Grammar</option>
                      <option value="Reasoning">Reasoning</option>
                      <option value="General Science">General Science</option>
                    </select>
                    <input
                      type="text"
                      required
                      value={formulaForm.title}
                      onChange={(e) => setFormulaForm({ ...formulaForm, title: e.target.value })}
                      placeholder="Formula title (e.g., Train Speed)"
                      className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                    />
                    <input
                      type="text"
                      required
                      value={formulaForm.formula_text}
                      onChange={(e) => setFormulaForm({ ...formulaForm, formula_text: e.target.value })}
                      placeholder="Formula (e.g., km/h × 5/18 = m/s)"
                      className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                    />
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={formulaForm.notes}
                      onChange={(e) => setFormulaForm({ ...formulaForm, notes: e.target.value })}
                      placeholder="Optional memory tip..."
                      className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                    />
                    <button type="submit" className="px-4 py-2 rounded-xl bg-orange-500 text-white text-xs font-bold cursor-pointer">
                      Save Formula
                    </button>
                  </div>
                </form>

                {personalFormulas.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {personalFormulas.map((f) => (
                      <div key={f.id} className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 flex justify-between gap-2">
                        <div className="space-y-1 text-xs">
                          <span className="font-bold text-emerald-700 uppercase">{f.subject} (My Formula)</span>
                          <p className="font-extrabold text-sm">{f.title}</p>
                          <p className="font-mono font-bold text-[#0F2557] dark:text-white">{f.formula_text}</p>
                          {f.notes && <p className="text-slate-500">{f.notes}</p>}
                        </div>
                        <button onClick={() => handleDeleteFormula(f.id)} className="text-rose-500 self-start cursor-pointer"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {bookFormulas.map((f, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1 text-xs">
                      <span className="font-bold text-orange-600">{f.subject} • Ch.{f.chapter_number}</span>
                      <p className="font-extrabold text-sm text-[#0F2557] dark:text-white">{f.title}</p>
                      <p className="font-mono font-bold text-orange-700 dark:text-orange-300">{f.formula}</p>
                      {f.note && <p className="text-slate-500">{f.note}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'notes' && (
              bookAnnotations.length === 0 ? (
                <div className="p-10 text-center bg-white dark:bg-slate-900 rounded-2xl border text-slate-500 text-sm">
                  No highlights or personal notes saved inside books yet. Open any chapter in Digital Library to highlight or add notes!
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {bookAnnotations.map((a) => (
                    <div key={a.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded bg-orange-50 text-orange-600 font-bold uppercase text-[10px]">{a.annotation_type}</span>
                        <button onClick={() => navigate(`/books/${a.book_slug}/chapter/${a.chapter_number}`)} className="text-[#0F2557] dark:text-orange-400 font-bold hover:underline cursor-pointer">
                          {a.book_title} Ch.{a.chapter_number} →
                        </button>
                      </div>
                      <p className="font-semibold">{a.excerpt}</p>
                      {a.note_text && <p className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 italic">Note: {a.note_text}</p>}
                    </div>
                  ))}
                </div>
              )
            )}

            {tab === 'completed' && (
              completedChapters.length === 0 ? (
                <div className="p-10 text-center bg-white dark:bg-slate-900 rounded-2xl border text-slate-500 text-sm">
                  No chapters marked as completed yet. Read chapters in Digital Library and tap "Mark Completed"!
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {completedChapters.map((cc) => (
                    <div key={cc.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-emerald-600 flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> Completed</span>
                        <button onClick={() => navigate(`/books/${cc.book_slug}/chapter/${cc.chapter_number}`)} className="text-xs font-bold text-orange-600 hover:underline cursor-pointer">
                          Revise Chapter →
                        </button>
                      </div>
                      <p className="text-xs text-slate-500">{cc.book_title}</p>
                      <h4 className="text-sm font-extrabold text-[#0F2557] dark:text-white">Ch.{cc.chapter_number}: {cc.chapter_title}</h4>
                      {cc.revision_notes?.length > 0 && (
                        <ul className="text-xs text-slate-600 dark:text-slate-300 list-disc pl-4 space-y-0.5">
                          {cc.revision_notes.slice(0, 3).map((rn, idx) => <li key={idx}>{rn}</li>)}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )
            )}

            {tab === 'lists' && (
              <div className="space-y-4">
                <form onSubmit={createRevisionList} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={newListName}
                    onChange={(e) => setNewListName(e.target.value)}
                    placeholder="Create a new revision list (e.g., AP History Dates, Maths Formulas)..."
                    className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold cursor-pointer"
                  >
                    <FolderPlus className="w-4 h-4" /> Create List (from Bookmarks)
                  </button>
                </form>

                {lists.length === 0 ? (
                  <div className="p-10 text-center bg-white dark:bg-slate-900 rounded-2xl border text-slate-500 text-sm">
                    No personal revision lists yet. Create one above!
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {lists.map((l) => (
                      <div key={l.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex items-center justify-between gap-3">
                        <div>
                          <h4 className="font-extrabold text-base">{l.name}</h4>
                          <p className="text-xs text-slate-500">{l.question_ids.length} questions saved</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => launchCustomPractice(l.name, l.question_ids)}
                            className="px-3 py-2 rounded-xl bg-[#0F2557] text-white text-xs font-bold cursor-pointer"
                          >
                            Practice
                          </button>
                          <button
                            onClick={() => deleteList(l.id)}
                            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-rose-500 hover:bg-rose-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </Layout>
  );
}
