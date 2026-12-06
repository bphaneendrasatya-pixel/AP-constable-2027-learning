import React, { useState } from 'react';

export default function VisualDiagram({ diagram }) {
  const [selectedTable, setSelectedTable] = useState(12);
  if (!diagram || !diagram.type) return null;

  if (diagram.type === 'number_line') {
    const min = diagram.min ?? -5;
    const max = diagram.max ?? 5;
    const ticks = [];
    for (let i = min; i <= max; i++) ticks.push(i);
    return (
      <div className="my-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
        <p className="text-[11px] font-bold uppercase tracking-wider text-orange-600 mb-2">Visual Number Line</p>
        <div className="overflow-x-auto">
          <svg viewBox="0 0 600 80" className="w-full min-w-[420px] h-20">
            <line x1="25" y1="40" x2="575" y2="40" stroke="#0F2557" strokeWidth="2.5" className="dark:stroke-slate-300" />
            <polygon points="20,40 30,35 30,45" fill="#0F2557" />
            <polygon points="580,40 570,35 570,45" fill="#0F2557" />
            {ticks.map((val, idx) => {
              const x = 45 + (idx / Math.max(1, ticks.length - 1)) * 510;
              const isHighlight = val === diagram.highlight;
              const isZero = val === 0;
              return (
                <g key={val}>
                  <line x1={x} y1="32" x2={x} y2="48" stroke={isZero ? '#f97316' : '#64748b'} strokeWidth={isZero ? '3' : '1.5'} />
                  {isHighlight && <circle cx={x} cy="40" r="7" fill="#f97316" />}
                  <text x={x} y="66" textAnchor="middle" fontSize="12" fontWeight={isZero || isHighlight ? 'bold' : 'normal'} fill={isHighlight ? '#ea580c' : '#475569'}>
                    {val > 0 && min < 0 ? `+${val}` : val}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <p className="text-xs text-slate-500 mt-1">Numbers increase as you move RIGHT → and decrease as you move LEFT ←.</p>
      </div>
    );
  }

  if (diagram.type === 'division_chocolates') {
    const groups = diagram.groups || 3;
    const total = diagram.total || 12;
    const perGroup = Math.floor(total / groups);
    return (
      <div className="my-4 p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800">
        <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 mb-3">
          Visual Sharing: {total} Chocolates ÷ {groups} Friends = {perGroup} Each
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {Array.from({ length: groups }).map((_, gIdx) => (
            <div key={gIdx} className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800 text-center">
              <p className="text-xs font-bold text-[#0F2557] dark:text-white mb-2">Friend {gIdx + 1}</p>
              <div className="flex flex-wrap justify-center gap-1.5">
                {Array.from({ length: perGroup }).map((__, cIdx) => (
                  <span key={cIdx} className="w-7 h-5 rounded bg-amber-700 border border-amber-900 inline-flex items-center justify-center text-[9px] text-amber-100 font-bold shadow-xs">
                    🍫
                  </span>
                ))}
              </div>
              <p className="text-[11px] font-bold text-emerald-600 mt-2">{perGroup} chocolates</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (diagram.type === 'fraction_bars') {
    const items = diagram.fractions || [{ num: 1, den: 2, label: '1/2' }, { num: 1, den: 4, label: '1/4' }, { num: 3, den: 4, label: '3/4' }];
    return (
      <div className="my-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-3">
        <p className="text-[11px] font-bold uppercase tracking-wider text-orange-600">Visual Fraction Bars</p>
        {items.map((f, i) => (
          <div key={i} className="space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span>{f.label}</span>
              <span className="text-slate-500">{f.num} shaded out of {f.den} equal parts</span>
            </div>
            <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${f.den}, minmax(0, 1fr))` }}>
              {Array.from({ length: f.den }).map((_, idx) => (
                <div
                  key={idx}
                  className={`h-6 rounded ${idx < f.num ? 'bg-orange-500' : 'bg-slate-200 dark:bg-slate-700'}`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (diagram.type === 'percentage_bar') {
    const pct = diagram.percent ?? 50;
    return (
      <div className="my-4 p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Visual Percentage Chart (Out of 100)</p>
        <div className="h-8 rounded-xl bg-slate-200 dark:bg-slate-800 overflow-hidden flex">
          <div className="bg-emerald-500 text-white text-xs font-extrabold flex items-center justify-center" style={{ width: `${pct}%` }}>
            {pct}%
          </div>
          <div className="flex-1 flex items-center justify-center text-xs font-semibold text-slate-600 dark:text-slate-300">
            {100 - pct}% remaining
          </div>
        </div>
        <p className="text-xs font-medium text-slate-600 dark:text-slate-300">{diagram.label || `${pct}% = ${pct} out of 100`}</p>
      </div>
    );
  }

  if (diagram.type === 'tables_grid') {
    return (
      <div className="my-4 p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-extrabold text-[#0F2557] dark:text-white">Interactive Multiplication Tables (1 to 20)</p>
          <div className="flex flex-wrap gap-1">
            {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                onClick={() => setSelectedTable(n)}
                className={`w-7 h-7 rounded-lg text-xs font-bold cursor-pointer ${
                  selectedTable === n ? 'bg-orange-500 text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {Array.from({ length: 10 }, (_, i) => i + 1).map((m) => (
            <div key={m} className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-indigo-100 dark:border-slate-800 text-center text-xs font-bold">
              {selectedTable} × {m} = <span className="text-orange-600">{selectedTable * m}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (diagram.type === 'sentence_anatomy') {
    return (
      <div className="my-4 p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-800">
        <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 mb-2">Sentence Structure Diagram</p>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="px-3 py-2 rounded-lg bg-blue-600 text-white font-bold">
            Subject: {diagram.subject || 'The Constable'}
          </div>
          <span className="font-bold">+</span>
          <div className="px-3 py-2 rounded-lg bg-orange-500 text-white font-bold">
            Verb: {diagram.verb || 'protects'}
          </div>
          <span className="font-bold">+</span>
          <div className="px-3 py-2 rounded-lg bg-emerald-600 text-white font-bold">
            Object: {diagram.object || 'the citizens.'}
          </div>
        </div>
      </div>
    );
  }

  if (diagram.type === 'series_steps') {
    const nums = diagram.numbers || [2, 6, 12, 20, 30, '?'];
    const diffs = diagram.diffs || ['+4', '+6', '+8', '+10', '+12'];
    return (
      <div className="my-4 p-4 rounded-xl bg-purple-50/60 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 overflow-x-auto">
        <p className="text-[11px] font-bold uppercase tracking-wider text-purple-600 mb-2">Step-Difference Pattern</p>
        <div className="flex items-center gap-2 min-w-max">
          {nums.map((n, idx) => (
            <React.Fragment key={idx}>
              <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border-2 border-purple-500 flex items-center justify-center font-extrabold text-sm">
                {n}
              </div>
              {idx < diffs.length && (
                <div className="px-2 py-0.5 rounded-full bg-purple-600 text-white text-[11px] font-bold">
                  {diffs[idx]} →
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  if (diagram.type === 'compass_rose') {
    return (
      <div className="my-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-center gap-4">
        <svg viewBox="0 0 180 180" className="w-40 h-40 shrink-0">
          <circle cx="90" cy="90" r="72" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="90" y1="22" x2="90" y2="158" stroke="#0F2557" strokeWidth="2.5" />
          <line x1="22" y1="90" x2="158" y2="90" stroke="#0F2557" strokeWidth="2.5" />
          <line x1="42" y1="42" x2="138" y2="138" stroke="#94a3b8" strokeWidth="1.2" />
          <line x1="138" y1="42" x2="42" y2="138" stroke="#94a3b8" strokeWidth="1.2" />
          <text x="90" y="15" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#ea580c">N</text>
          <text x="90" y="174" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0F2557">S</text>
          <text x="169" y="94" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0F2557">E</text>
          <text x="11" y="94" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0F2557">W</text>
          <text x="143" y="39" fontSize="10" fontWeight="bold" fill="#64748b">NE</text>
          <text x="26" y="39" fontSize="10" fontWeight="bold" fill="#64748b">NW</text>
          <text x="143" y="148" fontSize="10" fontWeight="bold" fill="#64748b">SE</text>
          <text x="26" y="148" fontSize="10" fontWeight="bold" fill="#64748b">SW</text>
        </svg>
        <div className="text-xs space-y-1.5 text-slate-600 dark:text-slate-300">
          <p className="font-bold text-[#0F2557] dark:text-white">Direction Quick Rules:</p>
          <p>• Right turn = 90° Clockwise | Left turn = 90° Anti-clockwise.</p>
          <p>• Morning Sun is in East → Shadow always falls towards <strong>WEST</strong>.</p>
          <p>• Evening Sun is in West → Shadow always falls towards <strong>EAST</strong>.</p>
        </div>
      </div>
    );
  }

  if (diagram.type === 'venn_syllogism') {
    return (
      <div className="my-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
        <div className="p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
          <svg viewBox="0 0 120 90" className="w-28 h-20 mx-auto">
            <circle cx="60" cy="45" r="35" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
            <circle cx="60" cy="48" r="18" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="2" />
            <text x="60" y="52" textAnchor="middle" fontSize="11" fontWeight="bold">A</text>
            <text x="60" y="23" textAnchor="middle" fontSize="11" fontWeight="bold">B</text>
          </svg>
          <p className="text-xs font-bold">All A are B</p>
        </div>
        <div className="p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
          <svg viewBox="0 0 120 90" className="w-28 h-20 mx-auto">
            <circle cx="44" cy="45" r="26" fill="#bfdbfe" fillOpacity="0.6" stroke="#1d4ed8" strokeWidth="2" />
            <circle cx="76" cy="45" r="26" fill="#fed7aa" fillOpacity="0.6" stroke="#ea580c" strokeWidth="2" />
            <text x="35" y="49" fontSize="11" fontWeight="bold">A</text>
            <text x="80" y="49" fontSize="11" fontWeight="bold">B</text>
          </svg>
          <p className="text-xs font-bold">Some A are B</p>
        </div>
        <div className="p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
          <svg viewBox="0 0 120 90" className="w-28 h-20 mx-auto">
            <circle cx="30" cy="45" r="22" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="2" />
            <circle cx="90" cy="45" r="22" fill="#fecaca" stroke="#dc2626" strokeWidth="2" />
            <text x="30" y="49" textAnchor="middle" fontSize="11" fontWeight="bold">A</text>
            <text x="90" y="49" textAnchor="middle" fontSize="11" fontWeight="bold">B</text>
          </svg>
          <p className="text-xs font-bold">No A is B</p>
        </div>
      </div>
    );
  }

  if (diagram.type === 'clock_face') {
    return (
      <div className="my-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex items-center gap-4">
        <svg viewBox="0 0 120 120" className="w-28 h-28 shrink-0">
          <circle cx="60" cy="60" r="50" fill="white" stroke="#0F2557" strokeWidth="3" />
          <text x="60" y="22" textAnchor="middle" fontSize="10" fontWeight="bold">12</text>
          <text x="98" y="64" textAnchor="middle" fontSize="10" fontWeight="bold">3</text>
          <text x="60" y="104" textAnchor="middle" fontSize="10" fontWeight="bold">6</text>
          <text x="22" y="64" textAnchor="middle" fontSize="10" fontWeight="bold">9</text>
          <line x1="60" y1="60" x2="86" y2="70" stroke="#0F2557" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="60" y1="60" x2="60" y2="98" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="60" cy="60" r="3" fill="#f97316" />
        </svg>
        <div className="text-xs space-y-1">
          <p className="font-bold text-[#0F2557] dark:text-white">Example: Angle at 3:30 = 75°</p>
          <p className="text-slate-600 dark:text-slate-300">Formula: |30H − 5.5M| = |30(3) − 5.5(30)| = |90 − 165| = 75°.</p>
          <p className="text-slate-500">Mirror clock trick: Subtract time from 11:60!</p>
        </div>
      </div>
    );
  }

  if (diagram.type === 'geometry_shapes') {
    return (
      <div className="my-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
        <div className="p-2.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
          <svg viewBox="0 0 80 50" className="w-16 h-10 mx-auto mb-1"><rect x="10" y="8" width="60" height="34" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" /></svg>
          <p className="font-bold">Rectangle</p>
          <p className="text-[11px] text-slate-500">Area = l × b</p>
        </div>
        <div className="p-2.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
          <svg viewBox="0 0 80 50" className="w-16 h-10 mx-auto mb-1"><rect x="22" y="7" width="36" height="36" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="2" /></svg>
          <p className="font-bold">Square</p>
          <p className="text-[11px] text-slate-500">Area = a²</p>
        </div>
        <div className="p-2.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
          <svg viewBox="0 0 80 50" className="w-16 h-10 mx-auto mb-1"><polygon points="40,6 12,44 68,44" fill="#bbf7d0" stroke="#15803d" strokeWidth="2" /></svg>
          <p className="font-bold">Triangle</p>
          <p className="text-[11px] text-slate-500">Area = ½ × b × h</p>
        </div>
        <div className="p-2.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
          <svg viewBox="0 0 80 50" className="w-16 h-10 mx-auto mb-1"><circle cx="40" cy="25" r="18" fill="#ddd6fe" stroke="#6d28d9" strokeWidth="2" /></svg>
          <p className="font-bold">Circle</p>
          <p className="text-[11px] text-slate-500">Area = πr²</p>
        </div>
      </div>
    );
  }

  if (diagram.type === 'family_tree') {
    return (
      <div className="my-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-wider text-purple-600">Family Tree Drawing Symbols</p>
        <div className="flex flex-wrap gap-3">
          <span className="px-2.5 py-1 rounded bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-200 font-bold">(+) = Male</span>
          <span className="px-2.5 py-1 rounded bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-200 font-bold">(-) = Female</span>
          <span className="px-2.5 py-1 rounded bg-white dark:bg-slate-900 border font-bold">⇔ = Married Couple</span>
          <span className="px-2.5 py-1 rounded bg-white dark:bg-slate-900 border font-bold">— = Siblings</span>
          <span className="px-2.5 py-1 rounded bg-white dark:bg-slate-900 border font-bold">| = Parent above Child</span>
        </div>
      </div>
    );
  }

  if (diagram.type === 'india_geography_zones') {
    return (
      <div className="my-4 p-4 rounded-xl bg-teal-50/70 dark:bg-teal-950/20 border border-teal-200 dark:border-teal-800 text-xs space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">India Latitude & Coastal Quick Map Summary</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-teal-100 dark:border-slate-800">
            <p className="font-bold text-[#0F2557] dark:text-white">Tropic of Cancer (23.5° N)</p>
            <p className="text-slate-600 dark:text-slate-300 mt-1">8 States: GJ, RJ, MP, CG, JH, WB, TR, MZ</p>
          </div>
          <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-teal-100 dark:border-slate-800">
            <p className="font-bold text-[#0F2557] dark:text-white">IST Meridian (82°30' E)</p>
            <p className="text-slate-600 dark:text-slate-300 mt-1">Mirzapur (UP) • Passes near Kakinada (AP)!</p>
          </div>
          <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-teal-100 dark:border-slate-800">
            <p className="font-bold text-[#0F2557] dark:text-white">Coastline Top 2</p>
            <p className="text-slate-600 dark:text-slate-300 mt-1">1. Gujarat (~1,600 km) • 2. Andhra Pradesh (974 km)</p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
