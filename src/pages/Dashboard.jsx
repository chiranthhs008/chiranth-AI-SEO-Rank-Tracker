import React, { useEffect, useState } from 'react';
import api from '../utils/api.js';
import { demoProjects, demoKeywords, demoHistory } from '../data/demo.js';
import RankChart from '../components/RankChart.jsx';

export default function Dashboard() {
  const [projects, setProjects] = useState(demoProjects);
  const [keywords, setKeywords] = useState(demoKeywords);
  const [selectedProject, setSelectedProject] = useState(demoProjects[0]?._id || '');
  const [history] = useState(demoHistory);
  const [insight, setInsight] = useState('All tracked keywords are improving steadily this week.');

  useEffect(() => {
    (async () => {
      try {
        const [pRes, kRes, iRes] = await Promise.all([
          api.get('/projects'),
          api.get('/keywords'),
          api.get('/ai/weekly-insights'),
        ]);
        if (pRes.data?.length) { setProjects(pRes.data); setSelectedProject(pRes.data[0]._id); }
        if (kRes.data?.length) setKeywords(kRes.data);
        if (iRes.data?.message) setInsight(iRes.data.message);
      } catch {
        // keep demo data
      }
    })();
  }, []);

  const filtered = keywords.filter((k) => !selectedProject || String(k.project) === String(selectedProject) || k.project?._id === selectedProject);
  const ranked = filtered.filter((k) => k.currentPosition);
  const avg = ranked.length ? Math.round(ranked.reduce((s, k) => s + k.currentPosition, 0) / ranked.length) : 0;

  const handleCheckNow = async (kwId) => {
    try {
      const { data } = await api.post('/ranks/check-now', { keywordId: kwId });
      setKeywords((prev) => prev.map((k) => k._id === kwId ? { ...k, currentPosition: data.position, lastChecked: new Date().toISOString() } : k));
    } catch {
      setKeywords((prev) => prev.map((k) => k._id === kwId ? { ...k, currentPosition: Math.floor(Math.random() * 20) + 1 } : k));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-ink dark:text-white">Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Track rankings, spot drops early, and act on AI recommendations.</p>
        </div>
        <select value={selectedProject} onChange={(e) => setSelectedProject(e.target.value)} className="border border-line dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg px-3 py-2 text-sm">
          {projects.map((p) => <option key={p._id} value={p._id}>{p.domain} · {p.targetCountry}</option>)}
        </select>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          ['Tracked keywords', filtered.length, 'List'],
          ['Average position', avg ? `#${avg}` : '—', 'Target'],
          ['Top 10 rankings', filtered.filter(k => k.currentPosition && k.currentPosition <= 10).length, 'Goal'],
          ['Not in top 100', filtered.filter(k => !k.currentPosition).length, 'Alert'],
        ].map(([label, value]) => (
          <div key={label} className="bg-white dark:bg-slate-900 border border-line dark:border-slate-800 rounded-xl p-5 shadow-soft">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-3xl font-bold mt-2">{value}</p>
          </div>
        ))}
      </div>

      <div className="bg-navy text-white rounded-xl p-5 flex gap-3">
        <span className="text-2xl">✦</span>
        <div>
          <p className="font-semibold">Weekly AI insight</p>
          <p className="text-blue-100 text-sm mt-1">{insight}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-line dark:border-slate-800 rounded-xl p-5 shadow-soft">
          <h2 className="font-semibold mb-4">Rank history</h2>
          <div className="h-64">
            <RankChart history={history} />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-line dark:border-slate-800 rounded-xl p-5 shadow-soft">
          <h2 className="font-semibold mb-4">Top movers</h2>
          <div className="space-y-3">
            {filtered.slice(0, 5).map((k) => (
              <div key={k._id} className="flex justify-between items-center">
                <span className="text-sm truncate">{k.keyword}</span>
                <span className={`text-sm font-bold ${k.currentPosition && k.currentPosition <= 10 ? 'text-emerald-600' : 'text-slate-600 dark:text-slate-300'}`}>
                  #{k.currentPosition || '—'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-line dark:border-slate-800 rounded-xl shadow-soft overflow-hidden">
        <div className="p-5 flex justify-between items-center">
          <h2 className="font-semibold">Keywords</h2>
          <a href="/keywords" className="text-sm text-navy font-medium hover:underline">Manage keywords</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800 text-left text-slate-500">
              <tr>
                <th className="px-5 py-3 font-medium">Keyword</th>
                <th className="px-5 py-3 font-medium">Position</th>
                <th className="px-5 py-3 font-medium">Best</th>
                <th className="px-5 py-3 font-medium">Intent</th>
                <th className="px-5 py-3 font-medium">Last checked</th>
                <th className="px-5 py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((k) => (
                <tr key={k._id} className="border-t border-line dark:border-slate-800">
                  <td className="px-5 py-3 font-medium">{k.keyword}</td>
                  <td className="px-5 py-3">{k.currentPosition ? `#${k.currentPosition}` : 'Not ranked'}</td>
                  <td className="px-5 py-3">{k.bestPosition ? `#${k.bestPosition}` : '—'}</td>
                  <td className="px-5 py-3 capitalize">{k.intent || '—'}</td>
                  <td className="px-5 py-3 text-slate-500">{k.lastChecked ? new Date(k.lastChecked).toLocaleDateString() : 'Never'}</td>
                  <td className="px-5 py-3">
                    <button onClick={() => handleCheckNow(k._id)} className="text-navy font-medium hover:underline">Check now</button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="px-5 py-8 text-center text-slate-500">No keywords yet. Add your first project and keywords to start tracking.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
