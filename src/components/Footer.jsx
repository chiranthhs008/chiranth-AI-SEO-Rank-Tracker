import React from 'react';
import { Logo } from './Navbar.jsx';

const cols = [
  { title: 'Product', links: ['Features', 'Pricing', 'API', 'Browser Extension'] },
  { title: 'Resources', links: ['Documentation', 'Blog', 'SEO Guide', 'Support'] },
  { title: 'Company', links: ['About Us', 'Careers', 'Contact', 'Press'] },
  { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'] },
];

export default function Footer() {
  return (
    <footer className="border-t border-line dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-5 py-14">
        <div className="grid md:grid-cols-6 gap-10">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 text-sm text-slate-500 max-w-xs leading-relaxed">
              Optimize your website for search engines with AI-powered insights and real-time tracking.
            </p>
            <div className="mt-5 flex gap-4 text-slate-500 text-lg">
              <span aria-label="X">𝕏</span><span aria-label="Instagram">◎</span><span aria-label="Facebook">f</span><span aria-label="Twitch">▣</span>
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="font-semibold text-sm mb-4">{c.title}</h4>
              <ul className="space-y-2.5 text-sm text-slate-500">
                {c.links.map((l) => <li key={l}><a href="#" className="hover:text-ink dark:hover:text-white">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-6 border-t border-line dark:border-slate-800 flex flex-col sm:flex-row justify-between gap-3 text-sm text-slate-500">
          <span>© 2026 RankPilot. All rights reserved.</span>
          <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /> Status: All Systems Operational</span>
        </div>
      </div>
    </footer>
  );
}
