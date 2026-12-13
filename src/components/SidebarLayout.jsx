import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { Logo } from './Navbar.jsx';

const nav = [
  { to: '/dashboard', label: 'Dashboard', icon: '◧' },
  { to: '/projects', label: 'Projects', icon: '◎' },
  { to: '/keywords', label: 'Keywords', icon: '⌕' },
  { to: '/competitors', label: 'Competitors', icon: '⚔' },
  { to: '/ai-tools', label: 'AI Tools', icon: '✦' },
  { to: '/audit', label: 'On-Page Audit', icon: '▤' },
  { to: '/settings', label: 'Settings', icon: '⚙' },
];

export default function SidebarLayout() {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const navigate = useNavigate();

  const handleLogout = async () => { await logout(); navigate('/'); };

  return (
    <div className="flex min-h-screen bg-mist dark:bg-slate-950">
      <aside className="hidden lg:flex w-64 flex-col bg-white dark:bg-slate-900 border-r border-line dark:border-slate-800 sticky top-0 h-screen p-5">
        <Logo />
        <nav className="mt-8 space-y-1 flex-1">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to}
              className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${isActive ? 'bg-ink text-white dark:bg-white dark:text-ink' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
              <span className="w-5 text-center">{n.icon}</span>{n.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-line dark:border-slate-800 pt-4">
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-full bg-navy text-white grid place-items-center font-semibold text-sm">
              {(user?.name || 'U')[0].toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">{user?.name}</p>
              <p className="text-xs text-slate-500 truncate">{user?.email}</p>
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={toggle} className="flex-1 text-sm border border-line dark:border-slate-700 rounded-lg py-2 hover:bg-slate-50 dark:hover:bg-slate-800">{dark ? '☀️ Light' : '🌙 Dark'}</button>
            <button onClick={handleLogout} className="flex-1 text-sm border border-line dark:border-slate-700 rounded-lg py-2 hover:bg-red-50 hover:text-red-600">Log out</button>
          </div>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <header className="lg:hidden sticky top-0 z-30 bg-white dark:bg-slate-900 border-b border-line dark:border-slate-800 px-4 py-3 flex items-center justify-between">
          <Logo />
          <button onClick={toggle} className="text-lg">{dark ? '☀️' : '🌙'}</button>
        </header>
        <nav className="lg:hidden flex gap-2 overflow-x-auto px-4 py-3 bg-white dark:bg-slate-900 border-b border-line dark:border-slate-800">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) => `whitespace-nowrap text-sm px-3 py-1.5 rounded-full ${isActive ? 'bg-ink text-white dark:bg-white dark:text-ink' : 'bg-slate-100 dark:bg-slate-800'}`}>{n.label}</NavLink>
          ))}
          <button onClick={handleLogout} className="whitespace-nowrap text-sm px-3 py-1.5 rounded-full bg-red-50 text-red-600">Log out</button>
        </nav>
        <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
