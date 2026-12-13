import React, { useEffect, useState } from 'react';
import api from '../utils/api.js';
import { demoProjects } from '../data/demo.js';

export default function Projects() {
  const [projects, setProjects] = useState(demoProjects);
  const [form, setForm] = useState({ domain: '', targetCountry: 'US', language: 'en', device: 'desktop' });

  useEffect(() => {
    api.get('/projects').then((r) => { if (r.data?.length) setProjects(r.data); }).catch(() => {});
  }, []);

  const create = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/projects', form);
      setProjects([data, ...projects]);
    } catch {
      setProjects([{ _id: Date.now().toString(), ...form }, ...projects]);
    }
    setForm({ domain: '', targetCountry: 'US', language: 'en', device: 'desktop' });
  };

  const remove = async (id) => {
    setProjects(projects.filter(p => p._id !== id));
    try { await api.delete(`/projects/${id}`); } catch {}
  };

  const inputCls = 'w-full border border-line dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg px-3 py-2.5 text-sm';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Projects</h1>
        <p className="text-slate-500 text-sm mt-1">Each project tracks one domain in a country, language, and device.</p>
      </div>

      <form onSubmit={create} className="bg-white dark:bg-slate-900 border border-line dark:border-slate-800 rounded-xl p-5 shadow-soft grid sm:grid-cols-5 gap-3">
        <input required placeholder="Domain (e.g. example.com)" value={form.domain} onChange={(e) => setForm({ ...form, domain: e.target.value })} className={inputCls} />
        <select value={form.targetCountry} onChange={(e) => setForm({ ...form, targetCountry: e.target.value })} className={inputCls}>
          {['US','IN','UK','CA','AU','DE','FR'].map(c => <option key={c}>{c}</option>)}
        </select>
        <select value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })} className={inputCls}>
          <option value="en">English</option><option value="hi">Hindi</option><option value="es">Spanish</option><option value="de">German</option>
        </select>
        <select value={form.device} onChange={(e) => setForm({ ...form, device: e.target.value })} className={inputCls}>
          <option value="desktop">Desktop</option><option value="mobile">Mobile</option>
        </select>
        <button className="bg-ink dark:bg-white text-white dark:text-ink rounded-lg py-2.5 text-sm font-semibold">Add project</button>
      </form>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((p) => (
          <div key={p._id} className="bg-white dark:bg-slate-900 border border-line dark:border-slate-800 rounded-xl p-5 shadow-soft">
            <div className="flex justify-between">
              <p className="font-bold text-lg break-all">{p.domain}</p>
              <button onClick={() => remove(p._id)} className="text-red-500 text-sm hover:underline">Delete</button>
            </div>
            <p className="text-sm text-slate-500 mt-2">{p.targetCountry} · {p.language} · {p.device}</p>
            <a href="/keywords" className="inline-block mt-4 text-sm text-navy font-medium hover:underline">View keywords →</a>
          </div>
        ))}
      </div>
    </div>
  );
}
