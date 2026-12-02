import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CitizenLayout from '../../components/layout/CitizenLayout';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, pending: 0 });
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await api.get('/reports/mine?limit=5');
        if (cancelled) return;
        const reports = data.data.reports || [];
        const total = data.data.pagination?.total ?? reports.length;
        const pending = reports.filter((r) => r.status === 'pending').length;
        setStats({ total, pending });
        setRecent(reports.slice(0, 3));
      } catch {
        // dashboard still works without reports
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <CitizenLayout title="Dashboard">
      <div className="max-w-5xl mx-auto">
        <p className="text-on-surface-variant mb-8">
          Welcome back, <span className="font-semibold text-on-surface">{user?.fullName?.split(' ')[0]}</span>.
          Report road issues and track the ones you have submitted.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="card p-5">
            <div className="text-xs font-semibold text-on-surface-variant mb-1">Your role</div>
            <div className="text-lg font-semibold capitalize text-on-surface">{user?.role}</div>
          </div>
          <div className="card p-5">
            <div className="text-xs font-semibold text-on-surface-variant mb-1">Total reports</div>
            <div className="text-lg font-semibold text-on-surface">{stats.total}</div>
          </div>
          <div className="card p-5">
            <div className="text-xs font-semibold text-on-surface-variant mb-1">Pending review</div>
            <div className="text-lg font-semibold text-warning">{stats.pending}</div>
          </div>
          <div className="card p-5">
            <div className="text-xs font-semibold text-on-surface-variant mb-1">Account</div>
            <div className="text-lg font-semibold text-secondary">Active</div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <Link
            to="/reports/new"
            className="card p-5 hover:border-secondary transition-colors group flex items-center gap-4"
          >
            <span className="w-11 h-11 rounded bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-2xl">add_location_alt</span>
            </span>
            <div>
              <div className="font-semibold text-on-surface group-hover:text-secondary">
                Report a Problem
              </div>
              <div className="text-sm text-on-surface-variant">
                Submit a pothole, crack, or other road issue
              </div>
            </div>
          </Link>
          <Link
            to="/reports"
            className="card p-5 hover:border-secondary transition-colors group flex items-center gap-4"
          >
            <span className="w-11 h-11 rounded bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-2xl">assignment</span>
            </span>
            <div>
              <div className="font-semibold text-on-surface group-hover:text-secondary">My Reports</div>
              <div className="text-sm text-on-surface-variant">
                View status of issues you submitted
              </div>
            </div>
          </Link>
        </div>

        {recent.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-on-surface">Recent reports</h2>
              <Link to="/reports" className="text-sm font-semibold text-secondary hover:underline">
                View all
              </Link>
            </div>
            <ul className="card divide-y divide-outline-variant">
              {recent.map((r) => (
                <li key={r.id} className="px-4 py-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-medium text-on-surface truncate">{r.title}</p>
                    <p className="text-xs text-on-surface-variant capitalize">
                      {r.category?.name} · {r.status?.replace('_', ' ')}
                    </p>
                  </div>
                  <span className="text-xs text-outline shrink-0 tabular-nums">
                    {new Date(r.createdAt).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </CitizenLayout>
  );
}
