import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Layout from '../components/Layout.jsx';
import QuestionReviewCard from '../components/QuestionReviewCard.jsx';
import { apiFetch } from '../api/client.js';

const FILTERS = [
  { id: 'all', label: 'All Questions' },
  { id: 'correct', label: 'Correct Questions' },
  { id: 'incorrect', label: 'Incorrect Questions' },
  { id: 'unattempted', label: 'Unattempted Questions' },
  { id: 'bookmarked', label: 'Bookmarked Questions' }
];

export default function SolutionsPage() {
  const { attemptId } = useParams();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadSolutions = (activeFilter) => {
    setLoading(true);
    apiFetch(`/api/attempts/${attemptId}/solutions?filter=${activeFilter}`)
      .then((res) => setItems(res.items || []))
      .catch((err) => alert(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadSolutions(filter);
  }, [attemptId, filter]);

  const handleToggleBookmark = async (questionId) => {
    const res = await apiFetch('/api/bookmarks', {
      method: 'POST',
      body: JSON.stringify({ questionId })
    });
    setItems((prev) =>
      prev.map((q) => (q.id === questionId ? { ...q, is_bookmarked: res.bookmarked } : q))
    );
  };

  const handleSaveNote = async (questionId, personalNote) => {
    await apiFetch(`/api/bookmarks/${questionId}/note`, {
      method: 'PUT',
      body: JSON.stringify({ personalNote })
    });
    setItems((prev) =>
      prev.map((q) => (q.id === questionId ? { ...q, is_bookmarked: true, personal_note: personalNote } : q))
    );
  };

  return (
    <Layout>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <button
              onClick={() => navigate(`/results/${attemptId}`)}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#0F2557] mb-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Score Analysis
            </button>
            <h2 className="text-2xl font-extrabold text-[#0F2557] dark:text-white">Detailed Solutions & Explanations</h2>
            <p className="text-xs text-slate-500">Includes short tricks for Maths, GK facts, and elimination notes for wrong options</p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filter === f.id
                  ? 'bg-orange-500 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-orange-400'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="p-12 text-center text-slate-500">Loading solutions...</div>
        ) : items.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500">
            No questions match this filter.
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item, idx) => (
              <QuestionReviewCard
                key={item.id}
                item={item}
                index={idx}
                onToggleBookmark={handleToggleBookmark}
                onSaveNote={handleSaveNote}
              />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
