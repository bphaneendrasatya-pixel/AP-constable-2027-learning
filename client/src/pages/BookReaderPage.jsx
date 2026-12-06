import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  Download,
  FileQuestion,
  Highlighter,
  List,
  MessageSquarePlus,
  Moon,
  Search,
  Sparkles,
  Sun,
  Trash2,
  Type,
  Play
} from 'lucide-react';
import Layout from '../components/Layout.jsx';
import VisualDiagram from '../components/VisualDiagrams.jsx';
import MyMathsTeacher from '../components/MyMathsTeacher.jsx';
import QuestionVisualExplainer from '../components/QuestionVisualExplainer.jsx';
import { apiFetch } from '../api/client.js';
import { getOfflineBook, queueOfflineAction, saveOfflineBook } from '../utils/offlineStore.js';

const FONT_SIZES = {
  sm: 'text-sm leading-relaxed',
  base: 'text-[15px] leading-7',
  lg: 'text-lg leading-8',
  xl: 'text-xl leading-9'
};

const READER_THEMES = {
  light: 'bg-white text-slate-900 border-slate-200',
  sepia: 'bg-[#FBF3E4] text-[#3E2E1E] border-[#E7D8BE]',
  dark: 'bg-slate-900 text-slate-100 border-slate-800'
};

export default function BookReaderPage() {
  const { slug, chapterNum } = useParams();
  const navigate = useNavigate();
  const activeChapNum = Number(chapterNum || 1);

  const [tocData, setTocData] = useState(null);
  const [chapterData, setChapterData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tocOpen, setTocOpen] = useState(false);

  // Reading preferences
  const [fontSize, setFontSize] = useState(() => localStorage.getItem('reader_font') || 'base');
  const [readerTheme, setReaderTheme] = useState(() => localStorage.getItem('reader_theme') || 'light');
  const [viewMode, setViewMode] = useState('lesson'); // 'lesson' | 'questions'

  // Search within book
  const [bookSearch, setBookSearch] = useState('');
  const [searchMatches, setSearchMatches] = useState([]);

  // Annotations & Notes
  const [noteInput, setNoteInput] = useState({ sectionId: '', text: '' });
  const [teacherOpen, setTeacherOpen] = useState(false);

  // Chapter Question Bank (Paginated + Filtered)
  const [qBank, setQBank] = useState({ total: 0, questions: [] });
  const [qFilterCat, setQFilterCat] = useState('all');
  const [qFilterDiff, setQFilterDiff] = useState('all');
  const [qOffset, setQOffset] = useState(0);
  const [qAnswers, setQAnswers] = useState({});
  const [qResult, setQResult] = useState(null);
  const [offlineSaved, setOfflineSaved] = useState(false);

  const contentRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('reader_font', fontSize);
  }, [fontSize]);

  useEffect(() => {
    localStorage.setItem('reader_theme', readerTheme);
  }, [readerTheme]);

  const loadChapter = async () => {
    setLoading(true);
    setQResult(null);
    setQAnswers({});
    setQOffset(0);

    try {
      const cached = await getOfflineBook(slug);
      setOfflineSaved(Boolean(cached));

      if (navigator.onLine) {
        const [toc, chRes] = await Promise.all([
          apiFetch(`/api/books/${slug}`),
          apiFetch(`/api/books/${slug}/chapters/${activeChapNum}`)
        ]);
        setTocData(toc);
        setChapterData(chRes);

        // Resume scroll position gently if saved
        if (chRes.progress?.scroll_position > 50) {
          setTimeout(() => {
            window.scrollTo({ top: chRes.progress.scroll_position, behavior: 'smooth' });
          }, 150);
        }
      } else if (cached) {
        const ch = cached.chapters.find((c) => c.chapter_number === activeChapNum) || cached.chapters[0];
        setTocData({ book: cached.book, chapters: cached.chapters, completed_count: 0, total_chapters: cached.chapters.length });
        const idx = cached.chapters.findIndex((c) => c.chapter_number === ch.chapter_number);
        setChapterData({
          book: cached.book,
          chapter: ch,
          progress: { is_completed: false, scroll_position: 0 },
          annotations: [],
          navigation: { prev: cached.chapters[idx - 1] || null, next: cached.chapters[idx + 1] || null },
          chapter_questions_count: cached.questions?.filter((q) => q.chapter_id === ch.id).length || 0
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadChapter();
  }, [slug, activeChapNum]);

  // Save reading scroll position periodically
  useEffect(() => {
    if (!chapterData?.chapter?.id || !chapterData?.book?.id) return;
    const handleScroll = () => {
      if (!navigator.onLine) return;
      clearTimeout(window.__scrollSaveTimer);
      window.__scrollSaveTimer = setTimeout(() => {
        apiFetch(`/api/books/${chapterData.book.id}/chapters/${chapterData.chapter.id}/progress`, {
          method: 'POST',
          body: JSON.stringify({ scroll_position: Math.round(window.scrollY) })
        }).catch(() => {});
      }, 1200);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [chapterData?.chapter?.id]);

  // Load chapter questions when switching to Questions tab or filtering
  useEffect(() => {
    if (viewMode !== 'questions' || !chapterData?.chapter?.id) return;
    const loadQs = async () => {
      if (navigator.onLine) {
        const params = new URLSearchParams({ limit: 15, offset: qOffset, difficulty: qFilterDiff, category: qFilterCat });
        const res = await apiFetch(`/api/books/chapters/${chapterData.chapter.id}/questions?${params.toString()}`);
        setQBank(res);
      } else {
        const cached = await getOfflineBook(slug);
        if (cached) {
          const all = cached.questions.filter((q) => q.chapter_id === chapterData.chapter.id);
          setQBank({ total: all.length, questions: all.slice(qOffset, qOffset + 15) });
        }
      }
    };
    loadQs().catch(console.error);
  }, [viewMode, chapterData?.chapter?.id, qFilterCat, qFilterDiff, qOffset]);

  // Search within current book
  useEffect(() => {
    if (!bookSearch.trim() || !chapterData?.book?.id) {
      setSearchMatches([]);
      return;
    }
    const t = setTimeout(() => {
      if (navigator.onLine) {
        apiFetch(`/api/books/search/query?bookId=${chapterData.book.id}&q=${encodeURIComponent(bookSearch.trim())}`)
          .then(setSearchMatches)
          .catch(() => setSearchMatches([]));
      }
    }, 250);
    return () => clearTimeout(t);
  }, [bookSearch, chapterData?.book?.id]);

  const toggleChapterComplete = async () => {
    if (!chapterData) return;
    const nextVal = !chapterData.progress?.is_completed;
    setChapterData((prev) => ({ ...prev, progress: { ...prev.progress, is_completed: nextVal } }));
    if (navigator.onLine) {
      await apiFetch(`/api/books/${chapterData.book.id}/chapters/${chapterData.chapter.id}/progress`, {
        method: 'POST',
        body: JSON.stringify({ is_completed: nextVal })
      });
      const toc = await apiFetch(`/api/books/${slug}`);
      setTocData(toc);
    } else {
      await queueOfflineAction({
        type: 'chapter_progress',
        bookId: chapterData.book.id,
        chapterId: chapterData.chapter.id,
        is_completed: nextVal
      });
    }
  };

  const addAnnotation = async (sectionId, type, excerpt, color = 'amber', noteText = '') => {
    if (!chapterData) return;
    const created = await apiFetch(`/api/books/${chapterData.book.id}/chapters/${chapterData.chapter.id}/annotations`, {
      method: 'POST',
      body: JSON.stringify({ section_id: sectionId, annotation_type: type, excerpt: excerpt.slice(0, 180), note_text: noteText, color })
    });
    setChapterData((prev) => ({ ...prev, annotations: [created, ...(prev.annotations || [])] }));
  };

  const deleteAnnotation = async (id) => {
    await apiFetch(`/api/books/annotations/${id}`, { method: 'DELETE' });
    setChapterData((prev) => ({ ...prev, annotations: prev.annotations.filter((a) => a.id !== id) }));
  };

  const handleDownloadBook = async () => {
    const bundle = await apiFetch(`/api/books/${slug}/download`);
    await saveOfflineBook(bundle);
    setOfflineSaved(true);
  };

  const submitChapterPractice = async () => {
    if (Object.keys(qAnswers).length === 0) return;
    const res = await apiFetch(`/api/books/chapters/${chapterData.chapter.id}/quiz-submit`, {
      method: 'POST',
      body: JSON.stringify({ answers: qAnswers })
    });
    setQResult(res);
  };

  const startChapterTest = async () => {
    const testId = chapterData?.linked_test?.id;
    if (!testId) return;
    const res = await apiFetch(`/api/tests/${testId}/start`, {
      method: 'POST',
      body: JSON.stringify({ mode: 'exam' })
    });
    navigate(`/exam/${res.attemptId}`);
  };

  if (loading || !chapterData) {
    return (
      <Layout>
        <div className="p-12 text-center text-slate-500">Opening textbook chapter...</div>
      </Layout>
    );
  }

  const { book, chapter, progress, annotations = [], navigation, linked_test } = chapterData;
  const themeCls = READER_THEMES[readerTheme] || READER_THEMES.light;

  return (
    <Layout>
      <div className="space-y-4">
        {/* Top Reader Bar */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button onClick={() => navigate('/books')} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer">
              <ChevronLeft className="w-4 h-4" /> Library
            </button>
            <button onClick={() => setTocOpen((v) => !v)} className="lg:hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#0F2557] text-white text-xs font-bold cursor-pointer">
              <List className="w-4 h-4" /> Chapters
            </button>
            <div className="hidden sm:block">
              <p className="text-[11px] font-bold text-orange-600 uppercase">{book.title}</p>
              <p className="text-xs font-extrabold text-[#0F2557] dark:text-white">Chapter {chapter.chapter_number}: {chapter.title}</p>
            </div>
          </div>

          {/* Font Size, Theme & Offline Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden text-xs font-bold">
              <span className="px-2 text-slate-400"><Type className="w-3.5 h-3.5" /></span>
              {['sm', 'base', 'lg', 'xl'].map((sz) => (
                <button
                  key={sz}
                  onClick={() => setFontSize(sz)}
                  className={`px-2 py-1.5 uppercase cursor-pointer ${fontSize === sz ? 'bg-orange-500 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                  {sz === 'base' ? 'M' : sz}
                </button>
              ))}
            </div>

            <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden text-xs font-bold">
              <button onClick={() => setReaderTheme('light')} title="Light Paper" className={`px-2.5 py-1.5 cursor-pointer ${readerTheme === 'light' ? 'bg-[#0F2557] text-white' : ''}`}><Sun className="w-3.5 h-3.5" /></button>
              <button onClick={() => setReaderTheme('sepia')} title="Warm Sepia" className={`px-2.5 py-1.5 cursor-pointer ${readerTheme === 'sepia' ? 'bg-amber-600 text-white' : ''}`}>Sepia</button>
              <button onClick={() => setReaderTheme('dark')} title="Dark Reading Mode" className={`px-2.5 py-1.5 cursor-pointer ${readerTheme === 'dark' ? 'bg-slate-700 text-white' : ''}`}><Moon className="w-3.5 h-3.5" /></button>
            </div>

            <button
              onClick={handleDownloadBook}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                offlineSaved ? 'border-emerald-300 bg-emerald-50 text-emerald-700' : 'border-slate-200 dark:border-slate-700'
              }`}
            >
              <Download className="w-3.5 h-3.5" /> {offlineSaved ? 'Saved Offline' : 'Save Offline'}
            </button>

            {book.subject === 'Mathematics' && (
              <button onClick={() => setTeacherOpen(true)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-orange-500 text-white text-xs font-bold cursor-pointer">
                <Sparkles className="w-3.5 h-3.5" /> Maths Teacher
              </button>
            )}
          </div>
        </div>

        {/* Main 2-Column Textbook Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Table of Contents Sidebar */}
          <aside className={`lg:col-span-3 space-y-3 ${tocOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3 sticky top-20">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={bookSearch}
                  onChange={(e) => setBookSearch(e.target.value)}
                  placeholder="Search in this book..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                />
              </div>

              {searchMatches.length > 0 && (
                <div className="p-2 rounded-xl bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 space-y-1">
                  <p className="text-[10px] font-bold uppercase text-orange-600">Search Hits:</p>
                  {searchMatches.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => navigate(`/books/${slug}/chapter/${m.chapter_number}`)}
                      className="block w-full text-left text-xs font-bold text-[#0F2557] dark:text-white hover:underline cursor-pointer"
                    >
                      Ch.{m.chapter_number}: {m.title}
                    </button>
                  ))}
                </div>
              )}

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Table of Contents ({tocData?.completed_count || 0}/{tocData?.total_chapters || 0})
                </p>
                <div className="space-y-1 max-h-[60vh] overflow-y-auto custom-scrollbar">
                  {(tocData?.chapters || []).map((c) => {
                    const active = c.chapter_number === chapter.chapter_number;
                    return (
                      <button
                        key={c.id}
                        onClick={() => {
                          setTocOpen(false);
                          navigate(`/books/${slug}/chapter/${c.chapter_number}`);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-start gap-2 cursor-pointer ${
                          active ? 'bg-[#0F2557] text-white font-bold' : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="shrink-0 mt-0.5">
                          {c.is_completed ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <span className="font-bold opacity-70">{c.chapter_number}.</span>}
                        </span>
                        <span className="flex-1 leading-snug">
                          {c.title}
                          {c.status === 'pending' && <span className="ml-1 text-[10px] text-amber-400">(Pending)</span>}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>

          {/* Reading Pane */}
          <div className="lg:col-span-9 space-y-4" ref={contentRef}>
            {/* Lesson vs Chapter Question Bank Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('lesson')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${viewMode === 'lesson' ? 'bg-[#0F2557] text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'}`}
                >
                  Read Chapter Lesson
                </button>
                <button
                  onClick={() => setViewMode('questions')}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${viewMode === 'questions' ? 'bg-orange-500 text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'}`}
                >
                  <FileQuestion className="w-3.5 h-3.5" /> Chapter Question Bank ({chapterData.chapter_questions_count || 0})
                </button>
              </div>

              <div className="flex items-center gap-2">
                {linked_test && (
                  <button onClick={startChapterTest} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer">
                    <Play className="w-3.5 h-3.5 fill-white" /> Take Chapter Test ({linked_test.total_questions} Qs)
                  </button>
                )}
                <button
                  onClick={toggleChapterComplete}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                    progress?.is_completed ? 'bg-emerald-50 border-emerald-300 text-emerald-700' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" /> {progress?.is_completed ? 'Completed ✓' : 'Mark Completed'}
                </button>
              </div>
            </div>

            {viewMode === 'lesson' ? (
              <article className={`rounded-2xl border p-6 sm:p-8 shadow-xs space-y-6 ${themeCls}`}>
                {/* Chapter Header */}
                <div className="border-b border-current/10 pb-5 space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-orange-600">
                    <span>CHAPTER {chapter.chapter_number}</span>
                    <span>•</span>
                    <span>~{chapter.estimated_minutes} min read</span>
                    {chapter.status === 'pending' && <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800">Content Pending</span>}
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-black leading-tight">{chapter.title}</h1>
                  {chapter.subtitle && <p className="text-sm opacity-75">{chapter.subtitle}</p>}
                  {chapter.overview && (
                    <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-sm leading-relaxed mt-3">
                      <strong className="block text-xs uppercase tracking-wider mb-1 text-blue-600 dark:text-blue-300">Chapter Overview</strong>
                      {chapter.overview}
                    </div>
                  )}
                </div>

                {/* Sections */}
                {(chapter.sections || []).map((sec) => {
                  const secHighlights = annotations.filter((a) => a.section_id === sec.id);
                  const isHighlighted = secHighlights.some((a) => a.annotation_type === 'highlight');
                  return (
                    <section
                      key={sec.id}
                      id={sec.id}
                      className={`p-4 rounded-2xl transition-colors ${isHighlighted ? 'bg-amber-200/30 border border-amber-300' : 'border border-transparent'}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <h2 className="text-lg font-extrabold">{sec.heading}</h2>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => addAnnotation(sec.id, 'bookmark', `${sec.heading}: ${sec.body?.slice(0, 100) || ''}`)}
                            title="Bookmark this section"
                            className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                          >
                            <Bookmark className="w-3.5 h-3.5 text-orange-500" />
                          </button>
                          <button
                            onClick={() => addAnnotation(sec.id, 'highlight', `${sec.heading}: ${sec.body?.slice(0, 120) || ''}`, 'amber')}
                            title="Highlight section"
                            className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                          >
                            <Highlighter className="w-3.5 h-3.5 text-amber-500" />
                          </button>
                          <button
                            onClick={() => setNoteInput({ sectionId: sec.id, text: '' })}
                            title="Add personal note"
                            className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                          >
                            <MessageSquarePlus className="w-3.5 h-3.5 text-blue-500" />
                          </button>
                        </div>
                      </div>

                      {sec.body && (
                        <div className={`${FONT_SIZES[fontSize]} whitespace-pre-line`}>{sec.body}</div>
                      )}

                      {sec.diagram && <VisualDiagram diagram={sec.diagram} />}

                      {sec.table && (
                        <div className="my-4 overflow-x-auto rounded-xl border border-current/15">
                          <table className="w-full text-xs text-left">
                            <thead className="bg-[#0F2557] text-white">
                              <tr>
                                {sec.table.headers.map((h, i) => (
                                  <th key={i} className="px-3.5 py-2.5 font-bold">{h}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-current/10">
                              {sec.table.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="hover:bg-black/5 dark:hover:bg-white/5">
                                  {row.map((cell, cIdx) => (
                                    <td key={cIdx} className="px-3.5 py-2.5 align-top">{cell}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {sec.important_fact && (
                        <div className="mt-3 p-3.5 rounded-xl bg-orange-500/10 border-l-4 border-orange-500 text-xs font-semibold">
                          <span className="uppercase tracking-wider font-extrabold text-orange-600 block mb-0.5">Important Exam Fact</span>
                          {sec.important_fact}
                        </div>
                      )}

                      {noteInput.sectionId === sec.id && (
                        <div className="mt-3 flex gap-2">
                          <input
                            type="text"
                            value={noteInput.text}
                            onChange={(e) => setNoteInput({ ...noteInput, text: e.target.value })}
                            placeholder="Write your revision note for this paragraph..."
                            className="flex-1 px-3 py-1.5 rounded-xl border border-slate-300 text-slate-900 bg-white text-xs"
                          />
                          <button
                            onClick={() => {
                              if (noteInput.text.trim()) {
                                addAnnotation(sec.id, 'note', sec.heading, 'blue', noteInput.text.trim());
                                setNoteInput({ sectionId: '', text: '' });
                              }
                            }}
                            className="px-3 py-1.5 rounded-xl bg-[#0F2557] text-white text-xs font-bold cursor-pointer"
                          >
                            Save Note
                          </button>
                        </div>
                      )}
                    </section>
                  );
                })}

                {/* Solved Examples */}
                {chapter.solved_examples?.length > 0 && (
                  <div className="space-y-3 pt-4 border-t border-current/10">
                    <h3 className="text-base font-extrabold text-emerald-600">Solved Examples (Step-by-Step)</h3>
                    {chapter.solved_examples.map((ex, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-2 text-sm">
                        <p className="font-bold">Example {idx + 1}: {ex.question}</p>
                        <ul className="space-y-1 text-xs opacity-90 list-disc pl-5">
                          {(ex.steps || []).map((st, sIdx) => <li key={sIdx}>{st}</li>)}
                        </ul>
                        <p className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">Answer: {ex.answer}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Formulas & Rules */}
                {chapter.formulas?.length > 0 && (
                  <div className="space-y-2 pt-4 border-t border-current/10">
                    <h3 className="text-base font-extrabold text-orange-600">Key Formulas & Rules</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {chapter.formulas.map((f, idx) => (
                        <div key={idx} className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs space-y-1">
                          <p className="font-extrabold">{f.title}</p>
                          <p className="font-mono font-bold text-orange-700 dark:text-orange-300">{f.formula}</p>
                          {f.note && <p className="opacity-75">{f.note}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Summary & Revision Notes */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-current/10">
                  {chapter.summary_points?.length > 0 && (
                    <div className="p-4 rounded-xl bg-slate-500/10 border border-current/10 space-y-1.5 text-xs">
                      <h4 className="font-extrabold uppercase tracking-wider">Chapter Summary</h4>
                      <ul className="space-y-1 list-disc pl-4">
                        {chapter.summary_points.map((pt, i) => <li key={i}>{pt}</li>)}
                      </ul>
                    </div>
                  )}
                  {chapter.revision_notes?.length > 0 && (
                    <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 space-y-1.5 text-xs">
                      <h4 className="font-extrabold uppercase tracking-wider text-purple-600 dark:text-purple-300">Quick Revision Points</h4>
                      <ul className="space-y-1 list-disc pl-4">
                        {chapter.revision_notes.map((pt, i) => <li key={i}>{pt}</li>)}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Saved Bookmarks & Notes for this Chapter */}
                {annotations.length > 0 && (
                  <div className="pt-4 border-t border-current/10 space-y-2">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider">Your Saved Bookmarks, Highlights & Notes</h4>
                    <div className="space-y-2">
                      {annotations.map((a) => (
                        <div key={a.id} className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs flex items-start justify-between gap-2">
                          <div>
                            <span className="uppercase font-extrabold text-[10px] text-orange-600 mr-2">{a.annotation_type}</span>
                            <span className="font-semibold">{a.excerpt}</span>
                            {a.note_text && <p className="mt-1 italic">Note: {a.note_text}</p>}
                          </div>
                          <button onClick={() => deleteAnnotation(a.id)} className="text-rose-500 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Previous & Next Chapter Footer */}
                <div className="pt-5 border-t border-current/10 flex flex-wrap items-center justify-between gap-3">
                  {navigation?.prev ? (
                    <button
                      onClick={() => navigate(`/books/${slug}/chapter/${navigation.prev.chapter_number}`)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-current/20 text-xs font-bold cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" /> Prev: Ch.{navigation.prev.chapter_number} {navigation.prev.title}
                    </button>
                  ) : <div />}

                  {navigation?.next && (
                    <button
                      onClick={() => navigate(`/books/${slug}/chapter/${navigation.next.chapter_number}`)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 text-white text-xs font-bold cursor-pointer"
                    >
                      Next: Ch.{navigation.next.chapter_number} {navigation.next.title} <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </article>
            ) : (
              /* CHAPTER QUESTION BANK TAB */
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white">
                      {chapter.title} — Practice Question Bank ({qBank.total} Questions)
                    </h3>
                    <p className="text-xs text-slate-500">Filter by difficulty or category, practice with instant explanations, or launch the timed Chapter Test.</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <select
                      value={qFilterDiff}
                      onChange={(e) => { setQFilterDiff(e.target.value); setQOffset(0); }}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
                    >
                      <option value="all">All Levels</option>
                      <option value="Easy">Basic (Easy)</option>
                      <option value="Medium">Intermediate (Medium)</option>
                      <option value="Hard">Advanced (Hard)</option>
                    </select>
                    <select
                      value={qFilterCat}
                      onChange={(e) => { setQFilterCat(e.target.value); setQOffset(0); }}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
                    >
                      <option value="all">All Categories</option>
                      <option value="Basic">Basic Questions</option>
                      <option value="Intermediate">Intermediate Questions</option>
                      <option value="Advanced">Advanced Questions</option>
                      <option value="Most Important">Most Important</option>
                      <option value="Frequently Tested">Frequently Tested</option>
                      <option value="Expected">Expected Practice</option>
                      <option value="Previous Year">Previous-Year (Verified Only)</option>
                    </select>
                  </div>
                </div>

                {qResult && (
                  <div className={`p-4 rounded-xl border text-xs font-bold ${qResult.needs_revision ? 'bg-amber-50 border-amber-300 text-amber-800' : 'bg-emerald-50 border-emerald-300 text-emerald-800'}`}>
                    Score: {qResult.correct}/{qResult.total} ({qResult.accuracy}%) — {qResult.encouragement}
                  </div>
                )}

                <div className="space-y-3">
                  {qBank.questions.map((q, idx) => {
                    const detail = qResult?.details?.find((d) => d.id === q.id);
                    const picked = qAnswers[q.id];
                    return (
                      <div key={q.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                          <span className="font-bold text-orange-600">{q.difficulty} • {q.question_category || q.topic}</span>
                          <span className="text-slate-400">{q.question_source}</span>
                        </div>
                        <p className="text-sm font-bold">{qOffset + idx + 1}. {q.question_text}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {['A', 'B', 'C', 'D'].map((opt) => {
                            const isChosen = picked === opt;
                            const isRight = detail?.correct_answer === opt;
                            let cls = 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700';
                            if (detail) {
                              if (isRight) cls = 'bg-emerald-50 border-emerald-500 font-bold text-emerald-800';
                              else if (isChosen) cls = 'bg-rose-50 border-rose-500 text-rose-700';
                            } else if (isChosen) {
                              cls = 'bg-orange-50 border-orange-500 font-bold';
                            }
                            return (
                              <button
                                key={opt}
                                disabled={Boolean(qResult)}
                                onClick={() => setQAnswers((p) => ({ ...p, [q.id]: opt }))}
                                className={`text-left px-3 py-2 rounded-lg border text-xs cursor-pointer ${cls}`}
                              >
                                <span className="font-bold mr-1.5">{opt}.</span>{q[`option_${opt.toLowerCase()}`]}
                              </button>
                            );
                          })}
                        </div>
                        {detail && (
                          <QuestionVisualExplainer
                            compact
                            subject={detail.subject || book.subject}
                            topic={detail.topic || chapter.title}
                            questionText={detail.question_text}
                            correctAnswerKey={detail.correct_answer}
                            correctAnswerText={detail[`option_${detail.correct_answer?.toLowerCase()}`] || ''}
                            explanation={detail.explanation}
                            wrongOptionsExplanation={detail.wrong_options_explanation}
                            mathTrick={detail.math_trick}
                            gkFact={detail.gk_fact}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Pagination + Submit */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-2">
                    <button
                      disabled={qOffset === 0}
                      onClick={() => { setQOffset(Math.max(0, qOffset - 15)); setQResult(null); setQAnswers({}); }}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 disabled:opacity-40 text-xs font-bold cursor-pointer"
                    >
                      Previous 15
                    </button>
                    <span className="text-xs text-slate-500">
                      Showing {qBank.total === 0 ? 0 : qOffset + 1}–{Math.min(qOffset + 15, qBank.total)} of {qBank.total}
                    </span>
                    <button
                      disabled={qOffset + 15 >= qBank.total}
                      onClick={() => { setQOffset(qOffset + 15); setQResult(null); setQAnswers({}); }}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 disabled:opacity-40 text-xs font-bold cursor-pointer"
                    >
                      Next 15
                    </button>
                  </div>

                  {!qResult ? (
                    <button onClick={submitChapterPractice} className="px-5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold cursor-pointer">
                      Check Answers ({Object.keys(qAnswers).length} answered)
                    </button>
                  ) : (
                    <button onClick={() => { setQResult(null); setQAnswers({}); }} className="px-5 py-2 rounded-xl bg-[#0F2557] text-white text-xs font-bold cursor-pointer">
                      Retry This Batch
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <MyMathsTeacher isOpen={teacherOpen} onClose={() => setTeacherOpen(false)} initialTopic={chapter.title} />
    </Layout>
  );
}
