import React from 'react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      window.location.href = '/dashboard';
    } catch (err) {
      alert(err.message || 'Registration failed');
    }
  };

  return (
    <section className="min-h-screen bg-mist dark:bg-slate-950 py-20">
      <div className="max-w-lg mx-auto px-5 text-center">
        <div className="mb-8">
          <p className="text-sm text-slate-500 dark:text-slate-300 mb-2">
            Powered by BrowserBase & Gemini AI
          </p>
          <p className="text-5xl md:text-6xl font-bold text-ink dark:text-white mb-4">
            Create Account
          </p>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-md mx-auto mb-8">
            Start tracking your SEO rankings with AI-powered insights.
          </p>
        </div>

        <div className="max-w-md mx-auto bg-white dark:bg-slate-900 border border-line dark:border-slate-800 rounded-xl shadow-md p-8">
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="block w-full px-5 py-3 border border-line dark:border-slate-700 bg-white dark:bg-slate-800 rounded-md focus:ring-2 focus:ring-navy focus:border-transparent"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full px-5 py-3 border border-line dark:border-slate-700 bg-white dark:bg-slate-800 rounded-md focus:ring-2 focus:ring-navy focus:border-transparent"
                placeholder="you@example.com"
              />
            </div>
            <div className="mb-6">
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full px-5 py-3 border border-line dark:border-slate-700 bg-white dark:bg-slate-800 rounded-md focus:ring-2 focus:ring-navy focus:border-transparent"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-navy text-white px-6 py-3 rounded-md hover:bg-navy-700 dark:hover:bg-navy-600 transition-colors"
            >
              Create Account
            </button>
          </form>
          <p className="mt-6 text-sm text-slate-500 dark:text-slate-300">
            Already have an account? <a href="/login" className="text-navy dark:text-navy-400 hover:underline">Sign in</a>
          </p>
        </div>
      </div>
    </section>
  );
}