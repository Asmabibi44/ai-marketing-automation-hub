import useFetch from '../hooks/useFetch.js';
import Empty from '../components/Empty.jsx';
import { formatDate } from '../utils/format.js';

export default function Reports() {
  const { data, loading, error } = useFetch('/reports');

  return (
    <>
      <header className="page-head">
        <h1>Weekly reports</h1>
        <p className="muted">Sent every Monday at 9:00. The numbers are counted by code, and AI only explains them.</p>
      </header>

      {error && <p className="error">Could not load reports: {error}</p>}
      {loading && <p className="muted">Loading reports…</p>}
      {data && data.length === 0 && <Empty title="No reports yet" hint="Run the Weekly Report workflow once in n8n to create the first one." />}

      {data && data.map((r) => (
        <article className="panel" key={r._id}>
          <div className="panel-head">
            <h2>Week of {r.weekStart ? formatDate(r.weekStart) : formatDate(r.createdAt)}</h2>
            <span className="muted">Created {formatDate(r.createdAt)}</span>
          </div>
          {r.stats && (
            <dl className="facts inline">
              {['total', 'hot', 'warm', 'cold'].map((k) => (
                <div key={k}><dt>{k === 'total' ? 'New leads' : `${k[0].toUpperCase()}${k.slice(1)} leads`}</dt><dd>{r.stats[k] ?? 0}</dd></div>
              ))}
            </dl>
          )}
          <p className="prose pre">{r.summary}</p>
        </article>
      ))}
    </>
  );
}
