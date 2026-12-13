import React, { useEffect, useState } from 'react';
import api from '../utils/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Settings() {
  const { user } = useAuth();
  const [alerts, setAlerts] = useState([]);
  const [threshold, setThreshold] = useState(5);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [message, setMessage] = useState('');
  const [testMessage, setTestMessage] = useState('');

  useEffect(() => {
    api.get('/alerts').then(r => setAlerts(r.data || [])).catch(() => {
      setAlerts([
        { _id: '1', keyword: 'best running shoes', change: -6, message: 'Dropped 6 positions', createdAt: new Date().toISOString() },
        { _id: '2', keyword: 'running shoes sale', change: 3, message: 'Gained 3 positions', createdAt: new Date().toISOString() },
      ]);
    });
  }, []);

  const upgrade = async () => {
    try {
      const { data } = await api.post('/subscription/checkout');
      if (data.url) window.location.href = data.url;
    } catch {
      setMessage('Stripe checkout is not configured yet. Add STRIPE keys in backend/.env to enable billing.');
    }
  };

  const sendTest = async () => {
    try {
      await api.post('/test-email');
      setTestMessage('Test email sent!');
      setTimeout(() => setTestMessage(''), 3000);
    } catch (err) {
      setTestMessage('Failed to send test email');
    }
  };

  const exportReport = (format) => {
    window.open(`/api/reports/export?format=${format}`, '_blank');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-slate-500 text-sm mt-1">Plan, alerts, and reports for {user?.email}.</p>
      </div>

      {message && <div className="bg-amber-50 text-amber-700 border border-amber-200 rounded-lg px-4 py-3 text-sm">{message}</div>}

      <div className="grid lg:grid-cols-2 gap-5">
        <div className="bg-white dark:bg-slate-900 border border-line dark:border-slate-800 rounded-xl p-5 shadow-soft">
          <h2 className="font-semibold mb-1">Subscription</h2>
          <p className="text-sm text-slate-500 mb-4">Current plan: <span className="font-semibold text-ink dark:text-white capitalize">{user?.plan || 'free'}</span> · Role: {user?.role || 'member'}</p>
          <div className="space-y-2 text-sm mb-5">
            <p>Free: 3 projects · 50 keywords · 5 checks/day</p>
            <p>Pro ($19/mo): Unlimited projects, keywords, competitors, priority checks, and email reports.</p>
          </div>
          <button onClick={upgrade} className="bg-ink dark:bg-white text-white dark:text-ink rounded-lg px-5 py-2.5 text-sm font-semibold">Upgrade to Pro</button>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-line dark:border-slate-800 rounded-xl p-5 shadow-soft space-y-4">
          <h2 className="font-semibold">Alerts</h2>
          <label className="flex justify-between text-sm">Email alerts for big drops
            <input type="checkbox" checked={emailAlerts} onChange={(e) => setEmailAlerts(e.target.checked)} />
          </label>
          <label className="flex justify-between items-center text-sm">Drop threshold (positions)
            <input type="number" min={1} value={threshold} onChange={(e) => setThreshold(e.target.value)} className="w-20 border border-line dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg px-2 py-1.5" />
          </label>
          <div className="pt-2">
            <p className="text-sm font-medium mb-2">Recent alerts</p>
            {alerts.length === 0 && <p className="text-sm text-slate-500">No alerts yet.</p>}
            <ul className="space-y-2 text-sm">
              {alerts.slice(0, 5).map(a => <li key={a._id} className="border border-line dark:border-slate-800 rounded-lg px-3 py-2">{a.message || a.keyword}</li>)}
            </ul>
          </div>
          <div className="mt-4">
            <button onClick={sendTest} className="bg-red-500 text-white rounded-lg px-4 py-2.5 text-sm font-medium">Test Alert Email</button>
            {testMessage && <p className={`mt-2 text-sm ${testMessage.startsWith('Test') ? 'text-green-600' : 'text-red-600'}`}>{testMessage}</p>}
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-line dark:border-slate-800 rounded-xl p-5 shadow-soft">
        <h2 className="font-semibold mb-1">Reports</h2>
        <p className="text-sm text-slate-500 mb-4">Export your current rankings for clients or stakeholders.</p>
        <div className="flex gap-2">
          <button onClick={() => exportReport('csv')} className="border border-line dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm font-medium">Download CSV</button>
          <button onClick={() => exportReport('pdf')} className="border border-line dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm font-medium">Download PDF</button>
        </div>
      </div>
    </div>
  );
}