import React, { useEffect, useState } from 'react';
import { Trophy, Flame, Medal } from 'lucide-react';
import Layout from '../components/Layout.jsx';
import { apiFetch } from '../api/client.js';

export default function LeaderboardPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch('/api/dashboard/leaderboard')
      .then(setRows)
      .finally(() => setLoading(false));
  }, []);

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0F2557] dark:text-white flex items-center gap-2">
            <Trophy className="w-6 h-6 text-orange-500" />
            AP Constable 2027 Student Leaderboard
          </h2>
          <p className="text-sm text-slate-500">Top performers ranked by total scored marks & accuracy across mock tests</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
          {loading ? (
            <div className="p-10 text-center text-slate-500">Loading rankings...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#0B1F4D] text-white text-xs uppercase">
                  <tr>
                    <th className="px-5 py-3.5">Rank</th>
                    <th className="px-5 py-3.5">Candidate</th>
                    <th className="px-4 py-3.5">District</th>
                    <th className="px-4 py-3.5 text-center">Tests</th>
                    <th className="px-4 py-3.5 text-center">Avg Accuracy</th>
                    <th className="px-4 py-3.5 text-center">Best %</th>
                    <th className="px-4 py-3.5 text-center">Streak</th>
                    <th className="px-5 py-3.5 text-right">Total Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {rows.map((r) => (
                    <tr
                      key={r.id}
                      className={r.is_current_user ? 'bg-orange-50/80 dark:bg-orange-950/30 font-bold' : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'}
                    >
                      <td className="px-5 py-3.5">
                        <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-black ${
                          r.rank === 1 ? 'bg-amber-400 text-slate-900' :
                          r.rank === 2 ? 'bg-slate-300 text-slate-900' :
                          r.rank === 3 ? 'bg-amber-700 text-white' :
                          'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                        }`}>
                          {r.rank <= 3 ? <Medal className="w-3.5 h-3.5" /> : r.rank}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        {r.name} {r.is_current_user && <span className="ml-1.5 text-[11px] px-2 py-0.5 rounded-full bg-orange-500 text-white">You</span>}
                      </td>
                      <td className="px-4 py-3.5 text-slate-500">{r.district}</td>
                      <td className="px-4 py-3.5 text-center">{r.tests_attempted}</td>
                      <td className="px-4 py-3.5 text-center">{r.avg_accuracy}%</td>
                      <td className="px-4 py-3.5 text-center text-emerald-600 font-semibold">{r.best_percent}%</td>
                      <td className="px-4 py-3.5 text-center">
                        <span className="inline-flex items-center gap-1 text-orange-600 font-bold">
                          <Flame className="w-3.5 h-3.5 fill-orange-500" /> {r.streak_days}d
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right font-extrabold text-[#0F2557] dark:text-orange-400">{r.total_points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
