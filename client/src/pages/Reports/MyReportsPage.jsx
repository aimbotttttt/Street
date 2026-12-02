import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import CitizenLayout from '../../components/layout/CitizenLayout';
import api from '../../services/api';

const STATUS_PILL = {
  pending: 'bg-amber-100 text-amber-900',
  verified: 'bg-blue-100 text-blue-900',
  rejected: 'bg-red-100 text-red-900',
  assigned: 'bg-indigo-100 text-indigo-900',
  in_progress: 'bg-sky-100 text-sky-900',
  completed: 'bg-green-100 text-green-900',
  closed: 'bg-slate-100 text-slate-700',
};

const STATUS_LABEL = {
  pending: 'Pending',
  verified: 'Verified',
  rejected: 'Rejected',
  assigned: 'Assigned',
  in_progress: 'In progress',
  completed: 'Resolved',
  closed: 'Closed',
};

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'pending', label: 'Pending' },
  { id: 'in_progress', label: 'In progress' },
  { id: 'completed', label: 'Resolved' },
];

function formatDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function shortId(id) {
  if (!id) return '—';
  return `STR-${String(id).slice(0, 8).toUpperCase()}`;
}

export default function MyReportsPage() {
  const [reports, setReports] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await api.get('/reports/mine?limit=50');
        if (!cancelled) {
          setReports(data.data.reports || []);
          setPagination(data.data.pagination || null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || 'Failed to load reports');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'all') return reports;
    if (filter === 'completed') {
      return reports.filter((r) => r.status === 'completed' || r.status === 'closed');
    }
    if (filter === 'in_progress') {
      return reports.filter((r) =>
        ['verified', 'assigned', 'in_progress'].includes(r.status)
      );
    }
    return reports.filter((r) => r.status === filter);
  }, [reports, filter]);

  return (
    <CitizenLayout
      title="My Reports"
      headerRight={
        <Link to="/reports/new" className="btn-primary text-sm px-4 py-2">
          <span className="material-symbols-outlined text-lg">add</span>
          Report a Problem
        </Link>
      }
    >
      <div className="max-w-5xl mx-auto">
        <p className="text-sm text-on-surface-variant mb-5">
          Track the status of every road issue you have submitted
          {pagination ? ` · ${pagination.total} total` : ''}.
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                filter === f.id
                  ? 'bg-primary text-white'
                  : 'bg-white border border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-outline'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {error && (
          <div className="mb-4 rounded border border-error/30 bg-error/5 px-4 py-3 text-sm text-error">
            {error}
          </div>
        )}

        {loading ? (
          <div className="card p-10 text-center text-sm text-on-surface-variant">
            Loading your reports…
          </div>
        ) : filtered.length === 0 ? (
          <div className="card p-10 text-center flex flex-col items-center gap-3">
            <span className="w-12 h-12 rounded-full bg-surface-container text-outline flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">inbox</span>
            </span>
            <h2 className="font-semibold text-on-surface">No reports in this view</h2>
            <p className="text-sm text-on-surface-variant max-w-sm">
              {reports.length === 0
                ? 'You have not submitted any road issues yet.'
                : 'No reports match this filter. Try another tab or submit a new report.'}
            </p>
            {reports.length === 0 && (
              <Link to="/reports/new" className="btn-primary mt-2">
                Submit a report
              </Link>
            )}
          </div>
        ) : (
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-outline-variant bg-surface-container/40">
                    <th className="px-4 py-3 text-xs font-semibold text-on-surface-variant">ID</th>
                    <th className="px-4 py-3 text-xs font-semibold text-on-surface-variant">Summary</th>
                    <th className="px-4 py-3 text-xs font-semibold text-on-surface-variant hidden md:table-cell">
                      Category
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold text-on-surface-variant hidden sm:table-cell">
                      Submitted
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold text-on-surface-variant">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((r) => (
                    <tr
                      key={r.id}
                      className="border-b border-outline-variant last:border-0 hover:bg-surface-container/50"
                    >
                      <td className="px-4 py-3.5 font-mono text-xs text-on-surface-variant tabular-nums whitespace-nowrap">
                        {shortId(r.id)}
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="text-sm font-medium text-on-surface line-clamp-1">{r.title}</p>
                        {r.address && (
                          <p className="text-xs text-on-surface-variant line-clamp-1 mt-0.5">
                            {r.address}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-sm text-on-surface-variant hidden md:table-cell">
                        {r.category?.name || '—'}
                      </td>
                      <td className="px-4 py-3.5 text-sm text-on-surface-variant tabular-nums hidden sm:table-cell whitespace-nowrap">
                        {formatDate(r.createdAt)}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                            STATUS_PILL[r.status] || STATUS_PILL.pending
                          }`}
                        >
                          {STATUS_LABEL[r.status] || r.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </CitizenLayout>
  );
}
