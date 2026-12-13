import React, { useEffect, useState } from 'react';
import api from '../utils/api.js';
import { demoProjects, demoCompetitors } from '../data/demo.js';

export default function Competitors() {
  const [projects, setProjects] = useState(demoProjects);
  const [projectId, setProjectId] = useState(demoProjects[0]._id);
  const [list, setList] = useState(demoCompetitors);
  const [domain, setDomain] = useState('');

  useEffect(() => {
    api.get('/projects').then(r => { if (r.data?.length) { setProjects(r.data); setProjectId(r.data[0]._id); } }).catch(() => {});
  }, []);

  useEffect(() => {
    api.get(`/competitors?project=${projectId}`).then(r => { if (r.data?.length) setList(r.data); }).catch(() => {});
  }, [projectId]);

  const filtered = list.filter(c => String(c.project) === String(projectId) || !c.project);

  const add = async (e) => {
    e.preventDefault();
    const item = { _id: Date.now().toString(), project: projectId, domain: domain.trim(), avgPosition: Math.floor(Math.random() * 15) + 1 };
    setList([item, ...list]);
    setDomain('');
    try { await api.post('/competitors', { project: projectId, domain: item.domain }); } catch {}
  };

  const remove = async (id) => {
    setList(list.filter(c => c._id !== id));
    try { await api.delete(`/competitors/${id}`); } catch {}
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Competitors</h1>
        <p className="text-slate-500 text-sm mt-1">See who you are up against for your tracked keywords.</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <select value={projectId} onChange={(e) => setProjectId(e.target.value)} className="border border-line dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg px-3 py-2.5 text-sm">
          {projects.map(p => <option key={p._id} value={p._id}>{p.domain}</option>)}
        </select>
        <form onSubmit={add} className="flex flex-1 min-w-[240px] gap-2">
          <input required value={domain} onChange={(e) => setDomain(e.target.value)} placeholder="Competitor domain (e.g. nike.com)" className="flex-1 border border-line dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg px-3 py-2.5 text-sm" />
          <button className="bg-ink dark:bg-white text-white dark:text-ink rounded-lg px-5 py-2.5 text-sm font-semibold">Add competitor</button>
        </form>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(c => (
          <div key={c._id} className="bg-white dark:bg-slate-900 border border-line dark:border-slate-800 rounded-xl p-5 shadow-soft">
            <div className="flex justify-between">
              <p className="font-bold break-all">{c.domain}</p>
              <button onClick={() => remove(c._id)} className="text-red-500 text-sm hover:underline">Remove</button>
            </div>
            <p className="text-sm text-slate-500 mt-2">Average position: <span className="font-semibold text-ink dark:text-white">#{c.avgPosition || '—'}</span></p>
            <div className="mt-4 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-navy rounded-full" style={{ width: `${Math.max(8, 100 - (c.avgPosition || 20) * 4)}%` }} />
            </div>
          </div>
        ))}
      </div>
      {filtered.length === 0 && <p className="text-slate-500 text-sm">No competitors yet. Add a rival domain above.</p>}
    </div>
  );
}
