import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Lightbulb,
  Sparkles,
  Zap,
  AlertCircle
} from 'lucide-react';
import Layout from '../components/Layout.jsx';
import VisualDiagram from '../components/VisualDiagrams.jsx';
import MyMathsTeacher from '../components/MyMathsTeacher.jsx';
import QuestionVisualExplainer from '../components/QuestionVisualExplainer.jsx';
import { apiFetch } from '../api/client.js';
import { getOfflineCourse, queueOfflineAction } from '../utils/offlineStore.js';

const STEPS = [
  { id: 1, label: '1. Learn Simply' },
  { id: 2, label: '2. Examples & Shortcut' },
  { id: 3, label: '3. 5 Easy Questions' },
  { id: 4, label: '4. 10 Exam Questions' },
  { id: 5, label: '5. Revision & Result' }
];

export default function LessonPlayerPage() {
  const { courseType, lessonId } = useParams();
  const navigate = useNavigate();

  const [lesson, setLesson] = useState(null);
  const [step, setStep] = useState(1);
  const [easyAns, setEasyAns] = useState({});
  const [examAns, setExamAns] = useState({});
  const [consecutiveWrong, setConsecutiveWrong] = useState(0);
  const [showEasierAlert, setShowEasierAlert] = useState(false);
  const [completionInfo, setCompletionInfo] = useState(null);
  const [teacherOpen, setTeacherOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setStep(1);
      setEasyAns({});
      setExamAns({});
      setConsecutiveWrong(0);
      setShowEasierAlert(false);
      setCompletionInfo(null);

      try {
        if (navigator.onLine) {
          const data = await apiFetch(`/api/courses/lessons/${lessonId}`);
          setLesson(data);
        } else {
          const cached = await getOfflineCourse(courseType);
          const found = cached?.lessons?.find((l) => String(l.id) === String(lessonId));
          if (found) setLesson(found);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [courseType, lessonId]);

  const handleAnswer = (qListKey, idx, optKey, qObj) => {
    const isEasy = qListKey === 'easy';
    const currentMap = isEasy ? easyAns : examAns;
    if (currentMap[idx]) return; // instant lock on pick for immediate feedback

    const setter = isEasy ? setEasyAns : setExamAns;
    setter((prev) => ({ ...prev, [idx]: optKey }));

    if (optKey === qObj.correct) {
      setConsecutiveWrong(0);
    } else {
      const nextWrong = consecutiveWrong + 1;
      setConsecutiveWrong(nextWrong);
      if (nextWrong >= 3) {
        setShowEasierAlert(true);
      }
    }
  };

  const finishLesson = async () => {
    const c = lesson?.content || {};
    const easyQs = c.easy_practice || [];
    const examQs = c.exam_test || [];
    const total = easyQs.length + examQs.length;
    let correct = 0;
    easyQs.forEach((q, i) => { if (easyAns[i] === q.correct) correct++; });
    examQs.forEach((q, i) => { if (examAns[i] === q.correct) correct++; });
    const scorePercent = total > 0 ? Math.round((correct / total) * 100) : 100;

    if (navigator.onLine) {
      const res = await apiFetch(`/api/courses/lessons/${lesson.id}/complete`, {
        method: 'POST',
        body: JSON.stringify({ score_percent: scorePercent, is_completed: true })
      });
      setCompletionInfo({ ...res, correct, total });
    } else {
      await queueOfflineAction({ type: 'lesson_progress', lessonId: lesson.id, score_percent: scorePercent });
      setCompletionInfo({
        score_percent: scorePercent,
        correct,
        total,
        unlocked_next: scorePercent >= 85,
        needs_revision: scorePercent < 60,
        message: 'Saved offline! Will sync automatically when internet returns.'
      });
    }
    setStep(5);
  };

  if (loading || !lesson) {
    return (
      <Layout>
        <div className="p-12 text-center text-slate-500">Loading your beginner-friendly lesson...</div>
      </Layout>
    );
  }

  const c = lesson.content || {};
  const easyQs = c.easy_practice || [];
  const examQs = c.exam_test || [];

  const renderQuestionBlock = (qListKey, qs) => (
    <div className="space-y-4">
      {showEasierAlert && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border-2 border-amber-400 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 text-xs">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-extrabold text-amber-900 dark:text-amber-200">
                Let us slow down — no problem at all!
              </p>
              <p className="text-amber-800 dark:text-amber-300 mt-0.5">
                You missed 3 in a row. Let us look at an easier example first or ask My Maths Teacher to walk through it together!
              </p>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <button onClick={() => { setShowEasierAlert(false); setStep(2); }} className="px-3 py-1.5 rounded-xl bg-amber-600 text-white text-xs font-bold cursor-pointer">
              See Simple Example
            </button>
            <button onClick={() => { setShowEasierAlert(false); setTeacherOpen(true); }} className="px-3 py-1.5 rounded-xl bg-[#0F2557] text-white text-xs font-bold cursor-pointer">
              Ask Maths Teacher
            </button>
          </div>
        </div>
      )}

      {qs.map((q, idx) => {
        const chosen = (qListKey === 'easy' ? easyAns : examAns)[idx];
        const isCorrect = chosen === q.correct;
        return (
          <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
            <p className="text-sm font-bold text-[#0F2557] dark:text-white">
              Q{idx + 1}. {q.question}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {['A', 'B', 'C', 'D'].map((optKey) => {
                const isThisChosen = chosen === optKey;
                const isThisRight = q.correct === optKey;
                let cls = 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-orange-400';
                if (chosen) {
                  if (isThisRight) cls = 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-800 dark:text-emerald-200 font-bold';
                  else if (isThisChosen) cls = 'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-700 dark:text-rose-200';
                }
                return (
                  <button
                    key={optKey}
                    onClick={() => handleAnswer(qListKey, idx, optKey, q)}
                    className={`text-left px-3.5 py-2.5 rounded-xl border text-xs cursor-pointer transition-colors ${cls}`}
                  >
                    <span className="font-extrabold mr-1.5">{optKey}.</span>{q.options?.[optKey]}
                  </button>
                );
              })}
            </div>
            {chosen && (
              <div className="space-y-2">
                <div className={`p-2.5 rounded-xl text-xs font-bold ${isCorrect ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200' : 'bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200'}`}>
                  {isCorrect ? 'Excellent! Correct ✓' : `Not quite — Answer is ${q.correct}. Let us see the visual explanation below:`}
                </div>
                <QuestionVisualExplainer
                  compact
                  subject={lesson.subject}
                  topic={lesson.title}
                  questionText={q.question}
                  correctAnswerKey={q.correct}
                  correctAnswerText={q.options?.[q.correct] || ''}
                  explanation={q.explanation}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-5">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => navigate(`/maths-from-zero?course=${lesson.course_type}`)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Course
          </button>

          <button
            onClick={() => setTeacherOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold cursor-pointer"
          >
            <GraduationCap className="w-4 h-4" /> Ask MY MATHS TEACHER
          </button>
        </div>

        {/* Lesson Title Card */}
        <div className="rounded-2xl bg-gradient-to-r from-[#0B1F4D] to-[#193B8A] text-white p-5 space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-orange-300">
            Level {lesson.level} • Lesson {lesson.lesson_order} • Easy Mode
          </p>
          <h2 className="text-xl sm:text-2xl font-black">{lesson.title}</h2>
          <p className="text-xs text-slate-200">{lesson.subtitle}</p>
        </div>

        {/* 5-Step Flow Stepper */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {STEPS.map((s) => (
            <button
              key={s.id}
              onClick={() => setStep(s.id)}
              className={`px-3 py-2.5 rounded-xl text-xs font-bold text-center cursor-pointer transition-all ${
                step === s.id
                  ? 'bg-orange-500 text-white shadow'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-orange-400'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Step Content */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5 shadow-xs">
          {step === 1 && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 space-y-1.5">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-300 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" /> A. What Is It? (Simple English)
                </h3>
                <p className="text-sm leading-relaxed">{c.what_is_it}</p>
              </div>

              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-1.5">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4" /> B. Why Do We Use It? (Daily Life)
                </h3>
                <p className="text-sm leading-relaxed">{c.why_use_it}</p>
              </div>

              {c.visual_diagram && <VisualDiagram diagram={c.visual_diagram} />}

              <div className="flex justify-end">
                <button onClick={() => setStep(2)} className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0F2557] text-white text-xs font-bold cursor-pointer">
                  Next: See Simple Examples <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 space-y-1.5">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                  C. Everyday Simple Example
                </h3>
                <p className="text-sm leading-relaxed">{c.simple_example}</p>
              </div>

              {c.step_by_step?.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2557] dark:text-white">
                    D. Step-by-Step Method (No Skipped Steps)
                  </h3>
                  {c.step_by_step.map((st, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm">
                      {st}
                    </div>
                  ))}
                </div>
              )}

              {c.solved_examples?.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">Solved Examples</h3>
                  {c.solved_examples.map((ex, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 text-xs space-y-1">
                      <p className="font-extrabold text-sm">{ex.q}</p>
                      {(ex.steps || []).map((s, si) => <p key={si} className="text-slate-600 dark:text-slate-300">• {s}</p>)}
                      <p className="font-extrabold text-emerald-700 dark:text-emerald-300">Answer: {ex.a}</p>
                    </div>
                  ))}
                </div>
              )}

              {c.common_mistakes?.length > 0 && (
                <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 space-y-1 text-xs">
                  <h4 className="font-extrabold uppercase text-rose-600">Common Mistakes to Avoid</h4>
                  {c.common_mistakes.map((m, i) => <p key={i}>• {m}</p>)}
                </div>
              )}

              {c.shortcut && (
                <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 space-y-1">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-purple-700 dark:text-purple-300 flex items-center gap-1">
                    <Zap className="w-4 h-4" /> E. Exam Shortcut Method
                  </h3>
                  <p className="text-sm font-semibold">{c.shortcut}</p>
                </div>
              )}

              <div className="flex justify-between">
                <button onClick={() => setStep(1)} className="px-4 py-2 rounded-xl border text-xs font-bold cursor-pointer">Back</button>
                <button onClick={() => setStep(3)} className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-orange-500 text-white text-xs font-bold cursor-pointer">
                  Practice 5 Easy Questions <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white">F. Warm-Up Practice (5 Easy Questions)</h3>
                  <p className="text-xs text-slate-500">Build confidence slowly — tap any option for instant explanation.</p>
                </div>
                <span className="text-xs font-bold text-orange-600">{Object.keys(easyAns).length} / {easyQs.length} answered</span>
              </div>
              {renderQuestionBlock('easy', easyQs)}
              <div className="flex justify-between">
                <button onClick={() => setStep(2)} className="px-4 py-2 rounded-xl border text-xs font-bold cursor-pointer">Back to Examples</button>
                <button onClick={() => setStep(4)} className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0F2557] text-white text-xs font-bold cursor-pointer">
                  Next: 10 Exam-Level Questions <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-[#0F2557] dark:text-white">G. Exam-Level Test (10 Questions)</h3>
                  <p className="text-xs text-slate-500">AP Constable Prelims level — instant explanation for every answer.</p>
                </div>
                <span className="text-xs font-bold text-orange-600">{Object.keys(examAns).length} / {examQs.length} answered</span>
              </div>
              {renderQuestionBlock('exam', examQs)}
              <div className="flex justify-between">
                <button onClick={() => setStep(3)} className="px-4 py-2 rounded-xl border text-xs font-bold cursor-pointer">Back</button>
                <button onClick={finishLesson} className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer">
                  <CheckCircle2 className="w-4 h-4" /> Complete Lesson & Check Score
                </button>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-5">
              {completionInfo && (
                <div className={`p-5 rounded-2xl border-2 space-y-2 ${completionInfo.needs_revision ? 'bg-amber-50 border-amber-400 text-amber-900' : 'bg-emerald-50 border-emerald-400 text-emerald-900'}`}>
                  <div className="flex items-center gap-2 text-lg font-black">
                    <Award className="w-6 h-6" />
                    Your Lesson Score: {completionInfo.correct}/{completionInfo.total} ({completionInfo.score_percent}%)
                  </div>
                  <p className="text-sm font-semibold">{completionInfo.message}</p>
                  {completionInfo.unlocked_next && (
                    <span className="inline-block px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold">
                      85%+ Mastered! Next Lesson & Level Unlocked ✓
                    </span>
                  )}
                  {completionInfo.needs_revision && (
                    <button onClick={() => setStep(2)} className="mt-2 px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold cursor-pointer">
                      Revise Simple Examples Again
                    </button>
                  )}
                </div>
              )}

              <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 space-y-2">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-purple-700 dark:text-purple-300 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> H. Lesson Revision Notes
                </h3>
                <ul className="space-y-1.5 text-sm list-disc pl-5">
                  {(c.revision || []).map((r, i) => <li key={i}>{r}</li>)}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                {lesson.prev_lesson ? (
                  <button onClick={() => navigate(`/learn/${lesson.course_type}/${lesson.prev_lesson.id}`)} className="px-4 py-2 rounded-xl border text-xs font-bold cursor-pointer">
                    ← Previous: {lesson.prev_lesson.title}
                  </button>
                ) : <div />}

                {lesson.next_lesson && (
                  <button onClick={() => navigate(`/learn/${lesson.course_type}/${lesson.next_lesson.id}`)} className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-orange-500 text-white text-xs font-bold cursor-pointer">
                    Next Lesson: {lesson.next_lesson.title} <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <MyMathsTeacher isOpen={teacherOpen} onClose={() => setTeacherOpen(false)} initialTopic={lesson.title} />
    </Layout>
  );
}
