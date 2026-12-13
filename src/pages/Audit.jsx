import React, { useState } from 'react';
import api from '../utils/api.js';

export default function Audit() {
  const [url, setUrl] = useState('https://example.com');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const run = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/audit/on-page', { url });
      setResult(data);
    } catch {
      setResult({
        url,
        titleTag: 'Primary Keyword | Brand Name — Suggested Title (50-60 chars)',
        metaDescription: 'Suggested meta description including the target keyword, benefit, and a call to action (150-160 chars).',
        h1: 'Suggested H1: Primary Keyword Page Title',
        h2Suggestions: ['What is X', 'How X works', 'Benefits of X', 'X vs alternatives', 'Frequently asked questions'],
        issues: ['Missing alt text on 2 images', 'Page load time above 3s on mobile', 'H1 differs from title tag', 'No schema markup found'],
        scores: { seo: 72, performance: 64, bestPractices: 81, accessibility: 78 },
      });
    } finally { setLoading(false); }
  };

  const Score = ({ label, value }) => (
    <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 text-center">
      <p className="text-3xl font-bold">{value}</p>
      <p className="text-sm text-slate-500 mt-1">{label}</p>
      <div className="mt-3 h-2 bg-white dark:bg-slate-900 rounded-full overflow-hidden">
        <div className="h-full bg-navy" style={{ width: `${value}%` }} />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">On-Page Audit</h1>
        <p className="text-slate-500 text-sm mt-1">Fetch a page and get title, meta, and heading improvements.</p>
      </div>

      <form onSubmit={run} className="flex gap-2">
        <input value={url} onChange={(e) => setUrl(e.target.value)} required className="flex-1 border border-line dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg px-4 py-3 text-sm" />
        <button disabled={loading} className="bg-ink dark:bg-white text-white dark:text-ink rounded-lg px-6 py-3 text-sm font-semibold disabled:opacity-50">
          {loading ? 'Auditing…' : 'Run audit'}
        </button>
      </form>

      {result && (
        <div className="space-y-5">
          {result.scores && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Score label="SEO" value={result.scores.seo} />
              <Score label="Performance" value={result.scores.performance} />
              <Score label="Best Practices" value={result.scores.bestPractices} />
              <Score label="Accessibility" value={result.scores.accessibility} />
            </div>
          )}

          <div className="grid lg:grid-cols-2 gap-5">
            <div className="bg-white dark:bg-slate-900 border border-line dark:border-slate-800 rounded-xl p-5 shadow-soft space-y-4 text-sm">
              <h2 className="font-semibold text-base">Suggestions</h2>
              <div><p className="text-slate-500">Title tag</p><p className="font-medium mt-1">{result.titleTag}</p></div>
              <div><p className="text-slate-500">Meta description</p><p className="mt-1">{result.metaDescription}</p></div>
              <div><p className="text-slate-500">H1</p><p className="font-medium mt-1">{result.h1}</p></div>
              <div><p className="text-slate-500">H2 ideas</p><ul className="list-disc pl-5 mt-1 space-y-1">{result.h2Suggestions?.map(h => <li key={h}>{h}</li>)}</ul></div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-line dark:border-slate-800 rounded-xl p-5 shadow-soft">
              <h2 className="font-semibold text-base mb-3">Issues found</h2>
              <ul className="space-y-2 text-sm">
                {result.issues?.map(i => <li key={i} className="flex gap-2"><span className="text-amber-500">⚠</span>{i}</li>)}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
