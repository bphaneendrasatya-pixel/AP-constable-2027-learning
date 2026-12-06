import React, { useState } from 'react';
import { GraduationCap, Send, Sparkles, RefreshCw, Lightbulb, BookOpen, Zap, HelpCircle, X } from 'lucide-react';
import { apiFetch } from '../api/client.js';

function localMathsTeacherFallback(query, action, topic) {
  const lower = `${query} ${topic}`.toLowerCase();
  const pct = query.match(/(\d+(?:\.\d+)?)\s*%\s*(?:of)?\s*(\d+(?:\.\d+)?)/i);
  if (pct) {
    const p = Number(pct[1]);
    const total = Number(pct[2]);
    const ans = Number(((p / 100) * total).toFixed(2));
    return {
      title: `${p}% of ${total} Explained Simply`,
      steps: [
        `Think of ₹100 notes: ${p}% means ${p} out of every 100.`,
        `(${p} ÷ 100) × ${total} = ${ans}.`,
        action === 'shortcut' ? `Shortcut: 10% = ${(total / 10).toFixed(2)}, 1% = ${(total / 100).toFixed(2)}.` : `You can also check: ${total} × ${p} = ${p * total}, then divide by 100 = ${ans}.`
      ],
      answer: `${ans}`,
      encouragement: 'Take your time — percentage is simply sharing out of 100!'
    };
  }
  const div = query.match(/(\d+(?:\.\d+)?)\s*(?:÷|\/|divided by|by)\s*(\d+(?:\.\d+)?)/i);
  if (div) {
    const a = Number(div[1]);
    const b = Number(div[2]);
    if (b === 0) {
      return { title: 'Division by 0', steps: ['You cannot share items among 0 friends.'], answer: 'Undefined', encouragement: 'Great check!' };
    }
    const q = Math.floor(a / b);
    const rem = Number((a % b).toFixed(4));
    return {
      title: `Sharing ${a} Chocolates Among ${b} Friends`,
      steps: [
        `${b} × ${q} = ${b * q}.`,
        rem > 0 ? `Leftover remainder = ${a} - ${b * q} = ${rem}. Exact decimal = ${(a / b).toFixed(2)}.` : `No chocolates left over!`
      ],
      answer: rem > 0 ? `${q} Remainder ${rem} (${(a / b).toFixed(2)})` : `${q}`,
      encouragement: 'Excellent! Division is simply equal sharing.'
    };
  }
  if (lower.includes('divis')) {
    return {
      title: 'Zero-Level Division Guide',
      steps: [
        'Imagine 12 chocolates shared among 3 friends.',
        'Round 1: 3 given. Round 2: 3 given. Round 3: 3 given. Round 4: 3 given.',
        'Each friend gets 4 chocolates! Check: 3 × 4 = 12.'
      ],
      answer: '12 ÷ 3 = 4',
      encouragement: 'Every topper started with simple examples like this!'
    };
  }
  return {
    title: 'Your Patient Maths Teacher',
    steps: [
      'Tell me any arithmetic problem (like "144 / 12", "15% of 200") or topic ("fractions", "LCM", "profit loss").',
      'Always turn word problems into ₹100 notes or chocolates first!',
      'We will go step by step — never worry if you forgot school basics.'
    ],
    answer: 'Ready whenever you are!',
    encouragement: 'One more step towards your police constable goal!'
  };
}

export default function MyMathsTeacher({ isOpen, onClose, initialTopic = '', embedded = false }) {
  const [query, setQuery] = useState(initialTopic || '');
  const [reply, setReply] = useState({
    title: 'Hello! I am My Maths Teacher',
    steps: [
      'Do not worry if you forgot school maths or struggle with division, fractions, or percentages.',
      'Type any calculation (like "144 / 12" or "25% of 400") or tap one of the helper buttons below!'
    ],
    answer: 'Easy Mode is ON — we learn slowly from zero!',
    encouragement: 'Every question is a good question!'
  });
  const [loading, setLoading] = useState(false);

  const askTeacher = async (action = 'explain', customQuery = query) => {
    setLoading(true);
    try {
      if (navigator.onLine) {
        const res = await apiFetch('/api/courses/maths-teacher', {
          method: 'POST',
          body: JSON.stringify({ query: customQuery, action, topic: initialTopic || customQuery })
        });
        setReply(res);
      } else {
        setReply(localMathsTeacherFallback(customQuery, action, initialTopic));
      }
    } catch {
      setReply(localMathsTeacherFallback(customQuery, action, initialTopic));
    } finally {
      setLoading(false);
    }
  };

  if (!embedded && !isOpen) return null;

  const content = (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-orange-200 dark:border-slate-700 shadow-xl overflow-hidden flex flex-col max-h-[85vh]">
      <div className="bg-gradient-to-r from-[#0B1F4D] to-[#193B8A] text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center shadow">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold">MY MATHS TEACHER</h3>
            <p className="text-[11px] text-orange-200">Patient step-by-step doubt solver • Easy English</p>
          </div>
        </div>
        {!embedded && onClose && (
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/15 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="p-4 space-y-4 overflow-y-auto flex-1">
        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            askTeacher('explain', query);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Ask a doubt: e.g. "144 / 12", "15% of 200", "fractions", "LCM"'
            className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" /> Ask
          </button>
        </form>

        {/* 5 Action Buttons */}
        <div className="flex flex-wrap gap-2">
          <button onClick={() => askTeacher('explain')} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 text-xs font-bold border border-blue-200 dark:border-blue-800 cursor-pointer">
            <RefreshCw className="w-3 h-3" /> Explain Again
          </button>
          <button onClick={() => askTeacher('easier')} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 text-xs font-bold border border-amber-200 dark:border-amber-800 cursor-pointer">
            <Lightbulb className="w-3 h-3" /> Show Easier Example
          </button>
          <button onClick={() => askTeacher('basics')} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-200 dark:border-emerald-800 cursor-pointer">
            <BookOpen className="w-3 h-3" /> Teach From Basics
          </button>
          <button onClick={() => askTeacher('shortcut')} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 text-xs font-bold border border-purple-200 dark:border-purple-800 cursor-pointer">
            <Zap className="w-3 h-3" /> Show Shortcut
          </button>
          <button onClick={() => askTeacher('more_practice')} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-orange-50 dark:bg-orange-950/50 text-orange-700 dark:text-orange-300 text-xs font-bold border border-orange-200 dark:border-orange-800 cursor-pointer">
            <HelpCircle className="w-3 h-3" /> Give More Practice
          </button>
        </div>

        {/* Teacher Explanation Card */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-orange-500" />
            <h4 className="text-sm font-extrabold text-[#0F2557] dark:text-white">
              {loading ? 'Writing step-by-step explanation...' : reply.title}
            </h4>
          </div>
          <div className="space-y-2">
            {(reply.steps || []).map((st, idx) => (
              <div key={idx} className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-xs leading-relaxed">
                {st}
              </div>
            ))}
          </div>
          {reply.answer && (
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-extrabold text-emerald-800 dark:text-emerald-200">
              Answer: {reply.answer}
            </div>
          )}
          {reply.encouragement && (
            <p className="text-xs italic text-orange-600 dark:text-orange-300 font-semibold">
              "{reply.encouragement}"
            </p>
          )}
        </div>
      </div>
    </div>
  );

  if (embedded) return content;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-xl">{content}</div>
    </div>
  );
}
