import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Search, Download, CheckCircle2, PlayCircle, WifiOff, BookMarked, Sparkles } from 'lucide-react';
import Layout from '../components/Layout.jsx';
import { apiFetch } from '../api/client.js';
import { useTheme } from '../context/ThemeContext.jsx';
import { getOfflineBook, listOfflineBooks, saveOfflineBook } from '../utils/offlineStore.js';

const THEME_GRADIENTS = {
  indigo: 'from-indigo-700 to-blue-900',
  orange: 'from-orange-500 to-amber-700',
  purple: 'from-purple-700 to-indigo-900',
  emerald: 'from-emerald-600 to-teal-900',
  amber: 'from-amber-600 to-orange-800',
  teal: 'from-teal-600 to-cyan-900',
  blue: 'from-blue-700 to-slate-900',
  cyan: 'from-cyan-600 to-blue-900',
  rose: 'from-rose-600 to-red-900',
  slate: 'from-slate-700 to-slate-900',
  navy: 'from-[#0B1F4D] to-[#193B8A]'
};

export default function DigitalLibraryPage() {
  const { lang } = useTheme();
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [offlineSlugs, setOfflineSlugs] = useState(new Set());
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [downloadingSlug, setDownloadingSlug] = useState('');
  const [loading, setLoading] = useState(true);

  const loadLibrary = async () => {
    setLoading(true);
    try {
      const offline = await listOfflineBooks();
      setOfflineSlugs(new Set(offline.map((o) => o.id)));
      if (navigator.onLine) {
        const data = await apiFetch('/api/books');
        setBooks(data);
      } else {
        setBooks(
          offline.map((o) => ({
            ...o.book,
            total_chapters: o.chapters?.length || 0,
            populated_chapters: o.chapters?.length || 0,
            completed_chapters: 0,
            progress_percent: 0
          }))
        );
      }
    } catch {
      const offline = await listOfflineBooks();
      setBooks(offline.map((o) => ({ ...o.book, total_chapters: o.chapters?.length || 0, populated_chapters: o.chapters?.length || 0, completed_chapters: 0, progress_percent: 0 })));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLibrary();
  }, []);

  useEffect(() => {
    const q = search.trim();
    if (q.length < 2) {
      setSearchResults([]);
      return;
    }
    const timer = setTimeout(() => {
      if (navigator.onLine) {
        apiFetch(`/api/books/search/query?q=${encodeURIComponent(q)}`)
          .then(setSearchResults)
          .catch(() => setSearchResults([]));
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [search]);

  const handleDownloadBook = async (e, slug) => {
    e.stopPropagation();
    setDownloadingSlug(slug);
    try {
      const bundle = await apiFetch(`/api/books/${slug}/download`);
      await saveOfflineBook(bundle);
      setOfflineSlugs((prev) => new Set([...prev, slug]));
    } catch (err) {
      alert(err.message);
    } finally {
      setDownloadingSlug('');
    }
  };

  const categories = ['all', ...new Set(books.map((b) => b.category))];
  const filteredBooks = books.filter((b) => category === 'all' || b.category === category);

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="rounded-2xl bg-gradient-to-r from-[#0B1F4D] to-[#193B8A] text-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-orange-500/20 border border-orange-400/40 text-orange-200 text-xs font-bold">
              <BookMarked className="w-3.5 h-3.5" /> Complete Digital Library (12 Books)
            </div>
            <h2 className="text-2xl font-extrabold">Your All-In-One Study Bookshelf</h2>
            <p className="text-xs text-slate-200 max-w-2xl">
              Everything inside the app — textbook chapters, simple examples, diagrams, solved questions, chapter MCQs, and revision notes. Download any book for offline reading!
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => navigate('/maths-from-zero')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-extrabold shadow cursor-pointer"
            >
              <Sparkles className="w-4 h-4" /> START MATHS FROM ZERO
            </button>
          </div>
        </div>

        {/* Search & Category Filter */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search inside all 12 books (e.g., division, articles, Satavahanas, Vitamin C, Article 32)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                  category === cat ? 'bg-[#0F2557] text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
                }`}
              >
                {cat === 'all' ? 'All Books' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Live Chapter Search Results */}
        {search.trim().length >= 2 && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-orange-200 dark:border-slate-700 p-4 space-y-2">
            <p className="text-xs font-extrabold text-orange-600 uppercase">Matching Chapters ({searchResults.length})</p>
            {searchResults.length === 0 ? (
              <p className="text-xs text-slate-500">No matching chapters found for "{search}".</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {searchResults.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => navigate(`/books/${r.book_slug}/chapter/${r.chapter_number}`)}
                    className="text-left p-3 rounded-xl bg-slate-50 dark:bg-slate-800 hover:border-orange-400 border border-slate-200 dark:border-slate-700 cursor-pointer"
                  >
                    <p className="text-[11px] font-bold text-orange-600">{r.book_title} • Ch {r.chapter_number}</p>
                    <p className="text-xs font-extrabold text-[#0F2557] dark:text-white">{r.title}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 12 Digital Books Grid */}
        {loading ? (
          <div className="p-10 text-center text-slate-500">Loading your 12 digital textbooks...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredBooks.map((book) => {
              const grad = THEME_GRADIENTS[book.cover_theme] || THEME_GRADIENTS.navy;
              const isOffline = offlineSlugs.has(book.slug);
              return (
                <div
                  key={book.id}
                  onClick={() => navigate(`/books/${book.slug}`)}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md hover:border-orange-400 transition-all overflow-hidden flex flex-col cursor-pointer"
                >
                  {/* Book Cover Header */}
                  <div className={`bg-gradient-to-br ${grad} text-white p-5 space-y-2`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[10px] font-bold uppercase">
                        Book #{book.display_order} • {book.category}
                      </span>
                      {isOffline && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-bold">
                          <WifiOff className="w-3 h-3" /> Offline Ready
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-extrabold leading-snug">
                      {lang === 'te' && book.title_te ? book.title_te : book.title}
                    </h3>
                    <p className="text-xs text-white/80 line-clamp-2">{book.subtitle}</p>
                  </div>

                  {/* Book Body */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                      {book.description}
                    </p>

                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-[11px] font-bold mb-1">
                          <span className="text-slate-500">
                            {book.completed_chapters}/{book.total_chapters} Chapters Completed
                          </span>
                          <span className="text-[#0F2557] dark:text-orange-400">{book.progress_percent}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#0F2557] to-orange-500"
                            style={{ width: `${book.progress_percent}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (book.last_read_chapter) {
                              navigate(`/books/${book.slug}/chapter/${book.last_read_chapter.chapter_number}`);
                            } else {
                              navigate(`/books/${book.slug}/chapter/1`);
                            }
                          }}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0F2557] hover:bg-blue-900 text-white text-xs font-bold cursor-pointer"
                        >
                          {book.last_read_chapter ? (
                            <>
                              <PlayCircle className="w-3.5 h-3.5" /> Resume Ch.{book.last_read_chapter.chapter_number}
                            </>
                          ) : (
                            <>
                              <BookOpen className="w-3.5 h-3.5" /> Read Book
                            </>
                          )}
                        </button>
                        <button
                          onClick={(e) => handleDownloadBook(e, book.slug)}
                          disabled={downloadingSlug === book.slug}
                          title="Download entire book for offline study"
                          className={`px-3 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                            isOffline
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300'
                              : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                          }`}
                        >
                          {isOffline ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                          {downloadingSlug === book.slug ? '...' : isOffline ? 'Saved' : 'Offline'}
                        </button>
                      </div>
                    </div>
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
