import React from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

export default function Pricing() {
  const { dark } = useTheme();

  return (
    <section className="min-h-screen bg-mist dark:bg-slate-950 py-20">
      <div className="max-w-7xl mx-auto px-5 text-center">
        <div className="mb-12">
          <p className="text-sm text-slate-500 dark:text-slate-300 mb-2">
            Powered by BrowserBase & Gemini AI
          </p>
          <p className="text-5xl md:text-7xl font-bold text-ink dark:text-white mb-4">
            Simple Pricing
          </p>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-12">
            Start free. Upgrade when you need more.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-slate-900 border border-line dark:border-slate-800 rounded-xl shadow-sm p-8">
              <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mb-6">Free</h2>
              <p className="text-4xl md:text-5xl font-bold text-ink dark:text-white mb-4">$0/month</p>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <span className="text-slate-600 dark:text-slate-300 mr-3">✓</span>
                  <span>5 analyses per day</span>
                </li>
                <li className="flex items-center">
                  <span className="text-slate-600 dark:text-slate-300 mr-3">✓</span>
                  <span>Full SEO report</span>
                </li>
                <li className="flex items-center">
                  <span className="text-slate-600 dark:text-slate-300 mr-3">✓</span>
                  <span>Keyword analysis</span>
                </li>
                <li className="flex items-center">
                  <span className="text-slate-600 dark:text-slate-300 mr-3">✓</span>
                  <span>Issue detection</span>
                </li>
                <li className="flex items-center">
                  <span className="text-slate-600 dark:text-slate-300 mr-3">✓</span>
                  <span>Export results</span>
                </li>
              </ul>
              <div className="mt-8">
                <button className="bg-navy text-white px-6 py-2.5 rounded-md hover:bg-navy-700 dark:hover:bg-navy-600 transition-colors">
                  Get Started Free
                </button>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-line dark:border-slate-800 rounded-xl shadow-xl p-8 flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white">Pro</h2>
                <span className="text-2xl md:text-3xl font-bold text-ink dark:text-white">$19/month</span>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <span className="text-slate-600 dark:text-slate-300 mr-3">✓</span>
                  <span>Unlimited analyses</span>
                </li>
                <li className="flex items-center">
                  <span className="text-slate-600 dark:text-slate-300 mr-3">✓</span>
                  <span>Priority processing</span>
                </li>
                <li className="flex items-center">
                  <span className="text-slate-600 dark:text-slate-300 mr-3">✓</span>
                  <span>Competitor analysis</span>
                </li>
                <li className="flex items-center">
                  <span className="text-slate-600 dark:text-slate-300 mr-3">✓</span>
                  <span>Historical tracking</span>
                </li>
                <li className="flex items-center">
                  <span className="text-slate-600 dark:text-slate-300 mr-3">✓</span>
                  <span>API access</span>
                </li>
                <li className="flex items-center">
                  <span className="text-slate-600 dark:text-slate-300 mr-3">✓</span>
                  <span>Email reports</span>
                </li>
              </ul>
              <div className="mt-8">
                <button className="bg-navy text-white px-6 py-2.5 rounded-md hover:bg-navy-700 dark:hover:bg-navy-600 transition-colors">
                  Upgrade to Pro
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <p className="text-sm text-slate-500 dark:text-slate-300 mb-2">
            Start free. Upgrade when you need more.
          </p>
        </div>
      </div>
    </section>
  );
}