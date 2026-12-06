import React, { useState } from 'react';
import { Bookmark, CheckCircle2, XCircle, MinusCircle, StickyNote, Save } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';
import QuestionVisualExplainer from './QuestionVisualExplainer.jsx';

export default function QuestionReviewCard({
  item,
  index,
  onToggleBookmark,
  onSaveNote,
  showOutcomeBadge = true
}) {
  const { lang } = useTheme();
  const [noteOpen, setNoteOpen] = useState(Boolean(item.personal_note));
  const [noteText, setNoteText] = useState(item.personal_note || '');
  const [savingNote, setSavingNote] = useState(false);

  const qText = lang === 'te' && item.question_text_te ? item.question_text_te : item.question_text;
  const options = [
    { key: 'A', text: lang === 'te' && item.option_a_te ? item.option_a_te : item.option_a },
    { key: 'B', text: lang === 'te' && item.option_b_te ? item.option_b_te : item.option_b },
    { key: 'C', text: lang === 'te' && item.option_c_te ? item.option_c_te : item.option_c },
    { key: 'D', text: lang === 'te' && item.option_d_te ? item.option_d_te : item.option_d }
  ];

  const handleNoteSave = async () => {
    if (!onSaveNote) return;
    setSavingNote(true);
    try {
      await onSaveNote(item.id, noteText);
    } finally {
      setSavingNote(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded-lg bg-[#0F2557] text-white text-xs font-bold">
            Q{item.question_number || index + 1}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
            {item.subject} • {item.topic}
          </span>
          <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
            item.difficulty === 'Easy' ? 'bg-emerald-100 text-emerald-700' :
            item.difficulty === 'Hard' ? 'bg-rose-100 text-rose-700' :
            'bg-amber-100 text-amber-700'
          }`}>
            {item.difficulty}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-[11px] font-medium">
            {item.question_source}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {showOutcomeBadge && item.outcome && (
            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
              item.outcome === 'correct' ? 'bg-emerald-100 text-emerald-700' :
              item.outcome === 'incorrect' ? 'bg-rose-100 text-rose-700' :
              'bg-slate-100 text-slate-600'
            }`}>
              {item.outcome === 'correct' && <CheckCircle2 className="w-3.5 h-3.5" />}
              {item.outcome === 'incorrect' && <XCircle className="w-3.5 h-3.5" />}
              {item.outcome === 'unattempted' && <MinusCircle className="w-3.5 h-3.5" />}
              {item.outcome.toUpperCase()}
            </span>
          )}
          {onToggleBookmark && (
            <button
              onClick={() => onToggleBookmark(item.id)}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                item.is_bookmarked
                  ? 'bg-orange-50 border-orange-300 text-orange-600 dark:bg-orange-950/50 dark:border-orange-700'
                  : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:text-orange-600'
              }`}
              title="Bookmark Question"
            >
              <Bookmark className={`w-4 h-4 ${item.is_bookmarked ? 'fill-orange-500' : ''}`} />
            </button>
          )}
          {onSaveNote && (
            <button
              onClick={() => setNoteOpen((v) => !v)}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-[#0F2557] dark:hover:text-orange-400 cursor-pointer"
              title="Personal Note"
            >
              <StickyNote className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <p className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">{qText}</p>
      {lang === 'en' && item.question_text_te && (
        <p className="text-sm text-slate-500 dark:text-slate-400">{item.question_text_te}</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {options.map((opt) => {
          const isCorrect = opt.key === item.correct_answer;
          const isSelected = opt.key === item.selected_answer;
          let style = 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60';
          if (isCorrect) {
            style = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
          } else if (isSelected && !isCorrect) {
            style = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
          }

          return (
            <div key={opt.key} className={`p-3 rounded-xl border text-sm flex items-start gap-2.5 ${style}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                isCorrect ? 'bg-emerald-600 text-white' :
                isSelected ? 'bg-rose-600 text-white' :
                'bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600'
              }`}>
                {opt.key}
              </span>
              <span className="flex-1 pt-0.5">{opt.text}</span>
              {isCorrect && <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">Correct</span>}
              {isSelected && !isCorrect && <span className="text-[11px] font-bold text-rose-700 dark:text-rose-400">Your Choice</span>}
            </div>
          );
        })}
      </div>

      {/* Colourful Picture & Easy Concept Explanation */}
      <QuestionVisualExplainer
        subject={item.subject}
        topic={item.topic}
        questionText={qText}
        correctAnswerKey={item.correct_answer}
        correctAnswerText={options.find((o) => o.key === item.correct_answer)?.text || ''}
        explanation={lang === 'te' && item.explanation_te ? item.explanation_te : item.explanation}
        wrongOptionsExplanation={item.wrong_options_explanation}
        mathTrick={item.math_trick}
        gkFact={item.gk_fact}
        relatedTopic={item.related_topic}
      />

      {noteOpen && onSaveNote && (
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <label className="text-xs font-bold text-slate-600 dark:text-slate-300 block">Personal Revision Note</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Write a mnemonic, formula, or mistake reminder..."
              className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            />
            <button
              onClick={handleNoteSave}
              disabled={savingNote}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0F2557] text-white text-xs font-semibold hover:bg-blue-900 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              {savingNote ? 'Saving...' : 'Save Note'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
