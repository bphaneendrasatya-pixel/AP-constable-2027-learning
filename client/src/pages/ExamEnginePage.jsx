import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Clock,
  Wifi,
  WifiOff,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Flag,
  Eraser,
  Send,
  Languages,
  Maximize2,
  Minimize2,
  Grid
} from 'lucide-react';
import { apiFetch } from '../api/client.js';
import { useTheme } from '../context/ThemeContext.jsx';

export default function ExamEnginePage() {
  const { attemptId } = useParams();
  const navigate = useNavigate();
  const { lang, setLang, t } = useTheme();

  const [loading, setLoading] = useState(true);
  const [test, setTest] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [responses, setResponses] = useState({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState('');

  const responsesRef = useRef(responses);
  responsesRef.current = responses;
  const elapsedRef = useRef(0);
  const submittedRef = useRef(false);

  // Online/Offline listener for internet warning banner during exam
  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  // Load attempt state (supports resuming after accidental refresh)
  useEffect(() => {
    apiFetch(`/api/attempts/${attemptId}`)
      .then((data) => {
        if (data.attempt.status === 'submitted') {
          navigate(`/results/${attemptId}`, { replace: true });
          return;
        }
        setTest(data.test);
        setQuestions(data.questions);

        // Merge with localStorage recovery if offline changes happened
        const localKey = `exam_backup_${attemptId}`;
        const localRaw = localStorage.getItem(localKey);
        let mergedResponses = data.attempt.responses || {};
        if (localRaw) {
          try {
            const parsed = JSON.parse(localRaw);
            mergedResponses = { ...mergedResponses, ...parsed };
          } catch {
            // ignore corrupted backup
          }
        }
        setResponses(mergedResponses);
        setRemainingSeconds(data.attempt.remaining_seconds);
        elapsedRef.current = Math.max(0, (data.test.duration_minutes * 60) - data.attempt.remaining_seconds);
      })
      .catch((err) => {
        alert(err.message);
        navigate('/tests');
      })
      .finally(() => setLoading(false));
  }, [attemptId, navigate]);

  const submitExam = async () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setSubmitting(true);
    try {
      await apiFetch(`/api/attempts/${attemptId}/submit`, {
        method: 'POST',
        body: JSON.stringify({
          responses: responsesRef.current,
          time_taken_seconds: elapsedRef.current
        })
      });
      localStorage.removeItem(`exam_backup_${attemptId}`);
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      navigate(`/results/${attemptId}`, { replace: true });
    } catch (err) {
      submittedRef.current = false;
      setSubmitting(false);
      alert(`Submission error: ${err.message}. Please check your internet and try again.`);
    }
  };

  // Countdown timer with automatic submission on expiry
  useEffect(() => {
    if (loading || !test) return;
    const timer = setInterval(() => {
      elapsedRef.current += 1;
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          submitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [loading, test]);

  const persistResponse = async (questionId, nextEntry) => {
    const nextMap = { ...responsesRef.current, [questionId]: nextEntry };
    setResponses(nextMap);
    localStorage.setItem(`exam_backup_${attemptId}`, JSON.stringify(nextMap));
    try {
      await apiFetch(`/api/attempts/${attemptId}/answer`, {
        method: 'PATCH',
        body: JSON.stringify({
          questionId,
          selected: nextEntry.selected,
          status: nextEntry.status,
          timeSpent: nextEntry.time_spent
        })
      });
      setLastSavedAt(new Date().toLocaleTimeString());
    } catch {
      // Saved locally in localStorage; will sync on next online save or submit
    }
  };

  const currentQ = questions[currentIdx];
  const currentResp = currentQ ? (responses[currentQ.id] || { selected: null, status: 'not_visited', time_spent: 0 }) : null;

  const goToQuestion = (targetIdx) => {
    if (targetIdx < 0 || targetIdx >= questions.length) return;
    const targetQ = questions[targetIdx];
    const targetResp = responses[targetQ.id] || { selected: null, status: 'not_visited', time_spent: 0 };
    if (targetResp.status === 'not_visited') {
      persistResponse(targetQ.id, { ...targetResp, status: 'not_answered' });
    }
    setCurrentIdx(targetIdx);
    setPaletteOpen(false);
  };

  const handleSelectOption = (optKey) => {
    if (!currentQ) return;
    const prev = responses[currentQ.id] || { selected: null, status: 'not_answered', time_spent: 0 };
    const nextStatus = prev.status === 'marked' || prev.status === 'answered_marked' ? 'answered_marked' : 'answered';
    persistResponse(currentQ.id, { ...prev, selected: optKey, status: nextStatus });
  };

  const handleSaveAndNext = () => {
    if (!currentQ) return;
    const prev = responses[currentQ.id] || { selected: null, status: 'not_answered', time_spent: 0 };
    const nextStatus = prev.selected ? 'answered' : 'not_answered';
    persistResponse(currentQ.id, { ...prev, status: nextStatus });
    if (currentIdx < questions.length - 1) goToQuestion(currentIdx + 1);
  };

  const handleMarkForReviewAndNext = () => {
    if (!currentQ) return;
    const prev = responses[currentQ.id] || { selected: null, status: 'not_answered', time_spent: 0 };
    const nextStatus = prev.selected ? 'answered_marked' : 'marked';
    persistResponse(currentQ.id, { ...prev, status: nextStatus });
    if (currentIdx < questions.length - 1) goToQuestion(currentIdx + 1);
  };

  const handleClearResponse = () => {
    if (!currentQ) return;
    const prev = responses[currentQ.id] || { selected: null, status: 'not_answered', time_spent: 0 };
    persistResponse(currentQ.id, { ...prev, selected: null, status: 'not_answered' });
  };

  const toggleBookmark = async () => {
    if (!currentQ) return;
    try {
      const res = await apiFetch('/api/bookmarks', {
        method: 'POST',
        body: JSON.stringify({ questionId: currentQ.id })
      });
      setQuestions((prev) =>
        prev.map((q) => (q.id === currentQ.id ? { ...q, is_bookmarked: res.bookmarked } : q))
      );
    } catch {
      // ignore
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  if (loading || !test || !currentQ) {
    return (
      <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex items-center justify-center text-slate-600 dark:text-slate-300 font-semibold">
        Preparing Examination Interface...
      </div>
    );
  }

  // Palette counts
  const counts = { not_visited: 0, not_answered: 0, answered: 0, marked: 0, answered_marked: 0 };
  questions.forEach((q) => {
    const st = responses[q.id]?.status || 'not_visited';
    counts[st] = (counts[st] || 0) + 1;
  });

  const hrs = String(Math.floor(remainingSeconds / 3600)).padStart(2, '0');
  const mins = String(Math.floor((remainingSeconds % 3600) / 60)).padStart(2, '0');
  const secs = String(remainingSeconds % 60).padStart(2, '0');

  const qText = lang === 'te' && currentQ.question_text_te ? currentQ.question_text_te : currentQ.question_text;
  const options = [
    { key: 'A', text: lang === 'te' && currentQ.option_a_te ? currentQ.option_a_te : currentQ.option_a },
    { key: 'B', text: lang === 'te' && currentQ.option_b_te ? currentQ.option_b_te : currentQ.option_b },
    { key: 'C', text: lang === 'te' && currentQ.option_c_te ? currentQ.option_c_te : currentQ.option_c },
    { key: 'D', text: lang === 'te' && currentQ.option_d_te ? currentQ.option_d_te : currentQ.option_d }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 select-none">
      {/* Internet Connection Warning Banner */}
      {!isOnline && (
        <div className="bg-rose-600 text-white px-4 py-2 text-xs font-bold flex items-center justify-center gap-2 animate-pulse">
          <WifiOff className="w-4 h-4" />
          Internet connection lost! Answers are being cached locally—reconnect before submitting your test.
        </div>
      )}

      {/* Top CBT Header */}
      <header className="bg-[#0B1F4D] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center font-black text-sm">AP</div>
          <div>
            <h1 className="text-sm sm:text-base font-extrabold leading-tight">{test.title}</h1>
            <p className="text-[11px] text-slate-300">
              {test.total_questions} Questions • {test.total_marks} Marks • Neg: {test.negative_marking}
              {lastSavedAt && <span className="ml-2 text-emerald-300">• Auto-saved {lastSavedAt}</span>}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Online indicator */}
          <span className={`hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold ${
            isOnline ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/30 text-rose-200'
          }`}>
            {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            {isOnline ? 'Online' : 'Offline'}
          </span>

          {/* Countdown Timer */}
          <div className={`px-3 py-1.5 rounded-xl font-mono font-extrabold text-sm sm:text-base flex items-center gap-2 ${
            remainingSeconds < 300 ? 'bg-rose-600 animate-pulse' : 'bg-white/15'
          }`}>
            <Clock className="w-4 h-4 text-orange-400" />
            <span>{hrs}:{mins}:{secs}</span>
          </div>

          <button
            onClick={() => setLang(lang === 'en' ? 'te' : 'en')}
            className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold flex items-center gap-1 cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5" />
            {lang === 'en' ? 'EN' : 'తెలుగు'}
          </button>

          <button
            onClick={toggleFullscreen}
            className="hidden sm:inline-flex p-2 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setPaletteOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg bg-orange-500 text-white cursor-pointer"
            title="Question Palette"
          >
            <Grid className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Split CBT Area */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Question Viewport */}
        <div className="flex-1 flex flex-col justify-between p-4 sm:p-6 overflow-y-auto">
          <div className="max-w-4xl w-full mx-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs p-5 sm:p-7 space-y-6">
            {/* Question Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-lg bg-[#0F2557] text-white text-xs font-extrabold">
                  Question {currentIdx + 1} of {questions.length}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300 text-xs font-bold">
                  {currentQ.subject}
                </span>
                <span className="text-xs text-slate-500 hidden sm:inline">• {currentQ.topic}</span>
              </div>
              <button
                onClick={toggleBookmark}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                  currentQ.is_bookmarked
                    ? 'bg-orange-50 border-orange-300 text-orange-600'
                    : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:text-orange-600'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${currentQ.is_bookmarked ? 'fill-orange-500' : ''}`} />
                {currentQ.is_bookmarked ? 'Bookmarked' : 'Bookmark'}
              </button>
            </div>

            {/* Question Statement */}
            <div className="space-y-2">
              <p className="text-base sm:text-lg font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                {qText}
              </p>
              {lang === 'en' && currentQ.question_text_te && (
                <p className="text-sm text-slate-500 dark:text-slate-400">{currentQ.question_text_te}</p>
              )}
            </div>

            {/* 4 Options */}
            <div className="space-y-3 pt-2">
              {options.map((opt) => {
                const isSelected = currentResp?.selected === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => handleSelectOption(opt.key)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-3.5 cursor-pointer ${
                      isSelected
                        ? 'border-orange-500 bg-orange-50/70 dark:bg-orange-950/30 shadow-xs'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40'
                    }`}
                  >
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-extrabold shrink-0 transition-colors ${
                      isSelected ? 'bg-orange-500 text-white' : 'bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200'
                    }`}>
                      {opt.key}
                    </span>
                    <span className="text-sm sm:text-base font-medium">{opt.text}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Controls Bar */}
          <div className="max-w-4xl w-full mx-auto mt-4 flex flex-wrap items-center justify-between gap-2 bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => goToQuestion(currentIdx - 1)}
                disabled={currentIdx === 0}
                className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> {t('previous')}
              </button>
              <button
                onClick={handleClearResponse}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Eraser className="w-3.5 h-3.5" /> {t('clearResponse')}
              </button>
              <button
                onClick={handleMarkForReviewAndNext}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold cursor-pointer"
              >
                <Flag className="w-3.5 h-3.5" /> {t('markForReview')}
              </button>
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <button
                onClick={handleSaveAndNext}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm cursor-pointer"
              >
                {t('saveAndNext')} <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setConfirmOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" /> {t('submitTest')}
              </button>
            </div>
          </div>
        </div>

        {/* Right Side Question Palette */}
        <aside className={`fixed inset-y-0 right-0 z-40 w-80 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          paletteOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-[#0F2557] dark:text-white">Question Palette</h2>
            <button onClick={() => setPaletteOpen(false)} className="lg:hidden text-xs font-bold text-orange-600">Close</button>
          </div>

          {/* 5-Color Legend */}
          <div className="p-3.5 border-b border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-2 text-[11px] font-semibold">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-slate-200 text-slate-700 flex items-center justify-center font-bold">{counts.not_visited}</span>
              <span>{t('notVisited')}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-rose-600 text-white flex items-center justify-center font-bold">{counts.not_answered}</span>
              <span>{t('notAnswered')}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-emerald-600 text-white flex items-center justify-center font-bold">{counts.answered}</span>
              <span>{t('answered')}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-purple-600 text-white flex items-center justify-center font-bold">{counts.marked}</span>
              <span>{t('markedReview')}</span>
            </div>
            <div className="col-span-2 flex items-center gap-2">
              <span className="relative w-5 h-5 rounded bg-purple-600 text-white flex items-center justify-center font-bold">
                {counts.answered_marked}
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-white" />
              </span>
              <span>{t('answeredMarked')}</span>
            </div>
          </div>

          {/* Number Grid */}
          <div className="flex-1 p-3.5 overflow-y-auto custom-scrollbar">
            <div className="grid grid-cols-5 gap-2">
              {questions.map((q, i) => {
                const st = responses[q.id]?.status || 'not_visited';
                const isCurrent = i === currentIdx;
                let cls = 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300';
                if (st === 'not_answered') cls = 'bg-rose-600 text-white';
                else if (st === 'answered') cls = 'bg-emerald-600 text-white';
                else if (st === 'marked') cls = 'bg-purple-600 text-white';
                else if (st === 'answered_marked') cls = 'bg-purple-600 text-white';

                return (
                  <button
                    key={q.id}
                    onClick={() => goToQuestion(i)}
                    className={`relative h-9 rounded-lg text-xs font-extrabold transition-transform cursor-pointer ${cls} ${
                      isCurrent ? 'ring-2 ring-orange-500 ring-offset-2 dark:ring-offset-slate-900 scale-105' : ''
                    }`}
                  >
                    {i + 1}
                    {st === 'answered_marked' && (
                      <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-white" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-4 border-t border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setConfirmOpen(true)}
              className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-sm shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              {t('submitTest')}
            </button>
          </div>
        </aside>
      </div>

      {/* Confirmation Popup Modal */}
      {confirmOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-5">
            <h3 className="text-lg font-extrabold text-[#0F2557] dark:text-white">{t('confirmSubmit')}</h3>
            <p className="text-xs text-slate-500">
              Please review your attempt summary before final submission. Once submitted, you cannot modify responses.
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900">
                <span className="block text-slate-500">Answered</span>
                <span className="text-xl font-black text-emerald-600">{counts.answered + counts.answered_marked}</span>
              </div>
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900">
                <span className="block text-slate-500">Not Answered</span>
                <span className="text-xl font-black text-rose-600">{counts.not_answered}</span>
              </div>
              <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-900">
                <span className="block text-slate-500">Marked for Review</span>
                <span className="text-xl font-black text-purple-600">{counts.marked + counts.answered_marked}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <span className="block text-slate-500">Not Visited</span>
                <span className="text-xl font-black text-slate-600 dark:text-slate-300">{counts.not_visited}</span>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setConfirmOpen(false)}
                disabled={submitting}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer"
              >
                Continue Exam
              </button>
              <button
                onClick={submitExam}
                disabled={submitting}
                className="flex-1 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold cursor-pointer"
              >
                {submitting ? 'Submitting...' : 'Yes, Submit Exam'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
