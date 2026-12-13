import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-semibold text-xl tracking-tight text-ink dark:text-white">
      <span className="flex items-end gap-[3px]" aria-hidden>
        <span className="w-[3px] h-2 bg-current rounded-full" />
        <span className="w-[3px] h-3.5 bg-current rounded-full" />
        <span className="w-[3px] h-5 bg-current rounded-full" />
      </span>
      Rank Pilot
    </Link>
  );
}

export default function Navbar() {
  const { dark, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-40 bg-white/85 dark:bg-slate-900/85 backdrop-blur border-b border-line dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-8 text-sm text-slate-600 dark:text-slate-300">
          <a href="/#features" className="hover:text-ink dark:hover:text-white">Features</a>
          <Link to="/pricing" className="hover:text-ink dark:hover:text-white">Pricing</Link>
          <a href="/pricing" className="hover:text-ink dark:hover:text-white">API</a>
        </nav>
        <div className="flex items-center gap-4">
          <button onClick={toggle} aria-label="Toggle theme" className="w-9 h-9 grid place-items-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-lg">
            {dark ? '☀️' : '🌙'}
          </button>
          <Link to="/login" className="text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-ink">Log In</Link>
          <Link to="/register" className="bg-ink dark:bg-white text-white dark:text-ink text-sm font-semibold px-5 py-2.5 rounded-full hover:opacity-90">Get Started</Link>
        </div>
      </div>
    </header>
  );
}
