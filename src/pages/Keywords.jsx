import React, { useEffect, useRef, useState } from 'react';
import api from '../utils/api.js';
import { demoProjects, demoKeywords } from '../data/demo.js';

export default function Keywords() {
  const [projects, setProjects] = useState(demoProjects);
  const [projectId, setProjectId] = useState(demoProjects[0]._id);
  const [keywords, setKeywords] = useState(demoKeywords);
  const [newKw, setNewKw] = useState('');
  const [message, setMessage] = useState('');
  const fileRef = useRef(null);

  useEffect(() => {
    (async () => {
      try {
        const p = await api.get('/projects');
        if (p.data?.length) { setProjects(p.data); setProjectId(p.data[0]._id); }
      } catch {}
    })();
  }, []);

  useEffect(() => {
    api.get(`/keywords?project=${projectId}`).then((r) => { if (r.data?.length) setKeywords(r.data); }).catch(() => {});
  }, [projectId]);

  const filtered = keywords.filter(k => String(k.project) === String(projectId) || k.project?._id === projectId || k.project === projectId);

  const add = async (e) => {
    e.preventDefault();
    const kw = { _id: Date.now().toString(), project: projectId, keyword: newKw.trim(), currentPosition: null, bestPosition: null };
    setKeywords([kw, ...keywords]);
    setNewKw('');
    try { await api.post('/keywords', { project: projectId, keyword: kw.keyword }); } catch {}
  };

  const remove = async (id) => {
    setKeywords(keywords.filter(k => k._id !== id));
    try { await api.delete(`/keywords/${id}`); } catch {}
  };

  const importCsv = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const lines = String(reader.result).split('\n').map(s => s.trim()).filter(Boolean);
      const cleaned = lines.filter(l => l.toLowerCase() !== 'keyword');
      const newOnes = cleaned.map((k, i) => ({ _id: `csv-${Date.now()}-${i}`, project: projectId, keyword: k, currentPosition: null, bestPosition: null }));
      setKeywords([...newOnes, ...keywords]);
      setMessage(`Imported ${newOnes.length} keywords from CSV.`);
      try { await api.post('/keywords/import', { project: projectId, keywords: cleaned }); } catch {}
    };
    reader.readAsText(file);
  };

  const exportCsv = () => {
    const csv = 'Keyword,Position,Best\n' + filtered.map(k => `${k.keyword},${k.currentPosition || ''},${k.bestPosition || ''}`).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'keywords.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Keywords</h1>
          <p className="text-slate-500 text-sm mt-1">Add, import, check, and organize the terms you want to rank for.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => fileRef.current?.click()} className="border border-line dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg px-4 py-2 text-sm font-medium">Import CSV</button>
          <button onClick={exportCsv} className="border border-line dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg px-4 py-2 text-sm font-medium">Export CSV</button>
          <input ref={fileRef} type="file" accept=".csv" className="hidden" onChange={importCsv} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <select value={projectId} onChange={(e) => setProjectId(e.target.value)} className="border border-line dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg px-3 py-2.5 text-sm">
          {projects.map(p => <option key={p._id} value={p._id}>{p.domain}</option>)}
        </select>
        <form onSubmit={add} className="flex flex-1 min-w-[240px] gap-2">
          <input value={newKw} onChange={(e) => setNewKw(e.target.value)} required placeholder="Add a keyword (e.g. best shoes)" className="flex-1 border border-line dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg px-3 py-2.5 text-sm" />
          <button className="bg-ink dark:bg-white text-white dark:text-ink rounded-lg px-5 py-2.5 text-sm font-semibold">Add</button>
        </form>
      </div>

      {message && <div className="bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg px-4 py-3 text-sm">{message}</div>}

      <div className="bg-white dark:bg-slate-900 border border-line dark:border-slate-800 rounded-xl shadow-soft overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800 text-left text-slate-500">
            <tr><th className="px-5 py-3">Keyword</th><th className="px-5 py-3">Position</th><th className="px-5 py-3">Best</th><th className="px-5 py-3">Cluster</th><th className="px-5 py-3">Intent</th><th className="px-5 py-3"></th></tr>
          </thead>
          <tbody>
            {filtered.map(k => (
              <tr key={k._id} className="border-t border-line dark:border-slate-800">
                <td className="px-5 py-3 font-medium">{k.keyword}</td>
                <td className="px-5 py-3">{k.currentPosition ? `#${k.currentPosition}` : 'Not ranked'}</td>
                <td className="px-5 py-3">{k.bestPosition ? `#${k.bestPosition}` : '—'}</td>
                <td className="px-5 py-3">{k.cluster || '—'}</td>
                <td className="px-5 py-3 capitalize">{k.intent || '—'}</td>
                <td className="px-5 py-3 text-right"><button onClick={() => remove(k._id)} className="text-red-500 hover:underline">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="p-8 text-center text-slate-500 text-sm">No keywords for this project yet.</p>}
      </div>
    </div>
  );
}
