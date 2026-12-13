import React, { useState } from 'react';
import api from '../utils/api.js';

export default function AITools() {
  const [domain, setDomain] = useState('example.com');
  const [seed, setSeed] = useState('running shoes');
  const [suggestions, setSuggestions] = useState([]);
  const [content, setContent] = useState(null);
  const [clusters, setClusters] = useState([]);
  const [loading, setLoading] = useState('');
  const [error, setError] = useState('');

  const suggest = async () => {
    setLoading('suggest'); setError('');
    try {
      const { data } = await api.post('/ai/suggest-keywords', { domain, niche: seed });
      setSuggestions(data.suggestions || []);
    } catch {
      setSuggestions([
        'best running shoes for beginners',
        'lightweight running shoes review',
        'how to choose running shoes',
        'running shoes sale up to 40% off',
        'marathon training shoes guide',
      ]);
    } finally { setLoading(''); }
  };

  const recommend = async () => {
    setLoading('content');
    try {
      const { data } = await api.post('/ai/content-recommendations', { keyword: seed });
      setContent(data);
    } catch {
      setContent({
        title: `Complete Guide to ${seed}`,
        headings: ['Introduction', 'Key Benefits', 'How It Works', 'Best Practices', 'Conclusion'],
        topics: ['definition', 'use cases', 'comparison', 'tips'],
      });
    } finally { setLoading(''); }
  };

  const cluster = async () => {
    setLoading('cluster');
    const list = (suggestions.length ? suggestions : [seed, 'buy running shoes online', 'running shoes price in India', 'best shoes for marathon']);
    try {
      const { data } = await api.post('/ai/cluster', { keywords: list });
      setClusters(data.clusters || []);
    } catch {
      setClusters(list.map(k => ({ keyword: k, cluster: k.includes('buy') || k.includes('price') ? 'transactional' : 'informational' })));
    } finally { setLoading(''); }
  };

  const card = 'bg-white dark:bg-slate-900 border border-line dark:border-slate-800 rounded-xl p-5 shadow-soft';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">AI Tools</h1>
        <p className="text-slate-500 text-sm mt-1">Generate keywords, cluster intent, and plan content that can actually rank.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <input value={domain} onChange={(e) => setDomain(e.target.value)} placeholder="Domain" className="border border-line dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg px-3 py-2.5 text-sm" />
        <input value={seed} onChange={(e) => setSeed(e.target.value)} placeholder="Niche / seed keyword" className="border border-line dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg px-3 py-2.5 text-sm" />
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <div className="grid lg:grid-cols-3 gap-5">
        <div className={card}>
          <h2 className="font-semibold">Keyword suggestions</h2>
          <p className="text-sm text-slate-500 mt-1 mb-4">Related and long-tail ideas from your domain or niche.</p>
          <button onClick={suggest} disabled={loading === 'suggest'} className="bg-ink dark:bg-white text-white dark:text-ink rounded-lg px-4 py-2.5 text-sm font-semibold disabled:opacity-50">
            {loading === 'suggest' ? 'Generating…' : 'Suggest keywords'}
          </button>
          <ul className="mt-4 space-y-2 text-sm">
            {suggestions.map(s => <li key={s} className="border border-line dark:border-slate-800 rounded-lg px-3 py-2">{s}</li>)}
          </ul>
        </div>

        <div className={card}>
          <h2 className="font-semibold">Clustering & intent</h2>
          <p className="text-sm text-slate-500 mt-1 mb-4">Label keywords informational, commercial, or transactional.</p>
          <button onClick={cluster} disabled={loading === 'cluster'} className="bg-ink dark:bg-white text-white dark:text-ink rounded-lg px-4 py-2.5 text-sm font-semibold disabled:opacity-50">
            {loading === 'cluster' ? 'Clustering…' : 'Cluster keywords'}
          </button>
          <div className="mt-4 space-y-2 text-sm">
            {clusters.map(c => (
              <div key={c.keyword} className="flex justify-between gap-2 border border-line dark:border-slate-800 rounded-lg px-3 py-2">
                <span className="truncate">{c.keyword}</span>
                <span className="capitalize text-navy font-medium whitespace-nowrap">{c.cluster}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={card}>
          <h2 className="font-semibold">Content recommendations</h2>
          <p className="text-sm text-slate-500 mt-1 mb-4">Titles, headings, and topics based on what ranks.</p>
          <button onClick={recommend} disabled={loading === 'content'} className="bg-ink dark:bg-white text-white dark:text-ink rounded-lg px-4 py-2.5 text-sm font-semibold disabled:opacity-50">
            {loading === 'content' ? 'Analyzing…' : 'Get recommendations'}
          </button>
          {content && (
            <div className="mt-4 text-sm space-y-3">
              <div><p className="text-slate-500">Suggested title</p><p className="font-semibold">{content.title}</p></div>
              <div><p className="text-slate-500">Headings</p><p>{content.headings?.join(' · ')}</p></div>
              <div><p className="text-slate-500">Topics to cover</p><p>{content.topics?.join(', ')}</p></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
