import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookmarkCheck, FolderPlus, Play, Trash2, XCircle } from 'lucide-react';
import Layout from '../components/Layout.jsx';
import QuestionReviewCard from '../components/QuestionReviewCard.jsx';
import { apiFetch } from '../api/client.js';

export default function BookmarksRevisionPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('bookmarks'); // 'bookmarks' | 'incorrect' | 'lists'
  const [bookmarks, setBookmarks] = useState([]);
  const [incorrectQs, setIncorrectQs] = useState([]);
  const [lists, setLists] = useState([]);
  const [newListName, setNewListName] = useState('');
  const [loading, setLoading] = useState(true);

  const loadAll = () => {
    setLoading(true);
    Promise.all([
      apiFetch('/api/bookmarks'),
      apiFetch('/api/bookmarks/incorrect-questions'),
      apiFetch('/api/bookmarks/revision-lists')
    ])
      .then(([b, inc, l]) => {
        setBookmarks(b);
        setIncorrectQs(inc);
        setLists(l);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleToggleBookmark = async (questionId) => {
    await apiFetch('/api/bookmarks', {
      method: 'POST',
      body: JSON.stringify({ questionId })
    });
    loadAll();
  };

  const handleSaveNote = async (questionId, personalNote) => {
    await apiFetch(`/api/bookmarks/${questionId}/note`, {
      method: 'PUT',
      body: JSON.stringify({ personalNote })
    });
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
        questionIds: bookmarks.slice(0, 10).map((b) => b.id)
      })
    });
    setNewListName('');
    loadAll();
  };

  const deleteList = async (id) => {
    await apiFetch(`/api/bookmarks/revision-lists/${id}`, { method: 'DELETE' });
    loadAll();
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0F2557] dark:text-white flex items-center gap-2">
              <BookmarkCheck className="w-6 h-6 text-orange-500" />
              Bookmarks, Notes & Mistake Revision
            </h2>
            <p className="text-xs text-slate-500">
              Practice bookmarked questions, organize personal revision lists, and re-attempt previously incorrect questions
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => launchCustomPractice('Bookmarked Questions Practice', bookmarks.map((b) => b.id))}
              disabled={bookmarks.length === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0F2557] disabled:opacity-40 hover:bg-blue-900 text-white text-xs font-bold cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-white" /> Practice Bookmarked ({bookmarks.length})
            </button>
            <button
              onClick={() => launchCustomPractice('Incorrect Questions Re-Attempt', incorrectQs.map((q) => q.id))}
              disabled={incorrectQs.length === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-orange-500 disabled:opacity-40 hover:bg-orange-600 text-white text-xs font-bold cursor-pointer"
            >
              <XCircle className="w-3.5 h-3.5" /> Re-Attempt Mistakes ({incorrectQs.length})
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setTab('bookmarks')}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              tab === 'bookmarks' ? 'bg-[#0F2557] text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
            }`}
          >
            Bookmarked Questions ({bookmarks.length})
          </button>
          <button
            onClick={() => setTab('incorrect')}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              tab === 'incorrect' ? 'bg-[#0F2557] text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
            }`}
          >
            Previously Incorrect ({incorrectQs.length})
          </button>
          <button
            onClick={() => setTab('lists')}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              tab === 'lists' ? 'bg-[#0F2557] text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
            }`}
          >
            Personal Revision Lists ({lists.length})
          </button>
        </div>

        {loading ? (
          <div className="p-10 text-center text-slate-500">Loading your revision hub...</div>
        ) : (
          <>
            {tab === 'bookmarks' && (
              bookmarks.length === 0 ? (
                <div className="p-10 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500 text-sm">
                  You haven’t bookmarked any questions yet. Tap the Bookmark icon during exams or in Solutions to save difficult questions here.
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
              )
            )}

            {tab === 'incorrect' && (
              incorrectQs.length === 0 ? (
                <div className="p-10 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500 text-sm">
                  No incorrect questions logged yet!
                </div>
              ) : (
                <div className="space-y-4">
                  {incorrectQs.map((item, idx) => (
                    <QuestionReviewCard
                      key={item.id}
                      item={{ ...item, selected_answer: item.last_wrong_answer, outcome: 'incorrect' }}
                      index={idx}
                      onToggleBookmark={handleToggleBookmark}
                      onSaveNote={handleSaveNote}
                    />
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
                  <div className="p-10 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500 text-sm">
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
