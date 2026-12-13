import React from 'react';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

export default function Landing() {
  const [url, setUrl] = useState('');
  const { dark } = useTheme();

  const handleAnalyze = async () => {
    if (!url) return alert('Please enter a website URL');
    // In real app, this would call /api/analyze
    alert(`Analyzing ${url}... (mock response)`);
  };

  return (
    <section className="min-h-screen bg-mist dark:bg-slate-950 py-20">
      <div className="max-w-7xl mx-auto px-5 text-center">
        <div className="mb-12">
          <p className="text-sm text-slate-500 dark:text-slate-300 mb-2">
            Powered by BrowserBase & Gemini AI
          </p>
          <p className="text-5xl md:text-7xl font-bold text-ink dark:text-white mb-4">
            Analyze & Boost Your SEO Rankings
          </p>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-12">
            Get instant AI-powered SEO audits for any website. Uncover hidden issues, optimize performance, and outrank your competition.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <form onSubmit={(e) => { e.preventDefault(); handleAnalyze(); }}>
            <div className="relative">
              <input
                type="text"
                placeholder="Enter website URL (e.g., example.com)"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="block w-full px-10 pr-4 py-3 rounded-md border border-line dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-navy focus:border-transparent"
              />
              <button
                type="submit"
                className="absolute right-3 top-3/4 -translate-y-1/2 flex items-center px-4 py-1.5 bg-navy text-white rounded-md hover:bg-navy-700 dark:hover:bg-navy-600 dark:text-white transition-colors"
              >
                <span className="mr-2">🔍</span>Analyze
              </button>
            </div>
          </form>
        </div>

        <div className="mt-16">
          <p className="text-sm text-slate-500 dark:text-slate-300 mb-2">
            Free — No credit card required • 5 analyses per day
          </p>
          <button
            className="mt-4 bg-navy text-white px-6 py-2.5 rounded-md hover:bg-navy-700 dark:hover:bg-navy-600 transition-colors"
            onClick={handleAnalyze}
          >
            Analyze Now
          </button>
        </div>
      </div>
    </section>
  );
}