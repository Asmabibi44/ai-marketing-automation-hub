import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import { formatDate } from '../utils/format.js';

export default function Dashboard() {
  const { data, loading, error } = useFetch('/stats', 10000);

  if (loading) return <p className="muted">Loading overview…</p>;
  if (error) return <p className="error">Could not load stats: {error}</p>;

  const { leads, campaigns, bySource, latestReport } = data;
  const pct = (n) => (leads.total ? (n / leads.total) * 100 : 0);

  return (
    <>
      <header className="page-head">
        <h1>Overview</h1>
        <p className="muted">Every number on this page is counted by code, not by AI.</p>
      </header>

      <section className="panel">
        <div className="panel-head">
          <h2>Lead temperature</h2>
          <span className="muted">{leads.total} leads in total, {leads.lastWeek} in the last 7 days</span>
        </div>
        {leads.total === 0 ? (
          <p className="muted">No leads yet. Add a test lead on the Leads page.</p>
        ) : (
          <>
            <div className="temp-bar" role="img" aria-label={`${leads.hot} hot, ${leads.warm} warm, ${leads.cold} cold`}>
              <div className="seg seg-hot" style={{ width: `${pct(leads.hot)}%` }} />
              <div className="seg seg-warm" style={{ width: `${pct(leads.warm)}%` }} />
              <div className="seg seg-cold" style={{ width: `${pct(leads.cold)}%` }} />
            </div>
            <div className="temp-legend">
              <span><i className="dot dot-hot" /> {leads.hot} hot</span>
              <span><i className="dot dot-warm" /> {leads.warm} warm</span>
              <span><i className="dot dot-cold" /> {leads.cold} cold</span>
              <span className="muted">{leads.replied} replied</span>
            </div>
          </>
        )}
      </section>

      <div className="two-col">
        <section className="panel">
          <div className="panel-head"><h2>Content</h2></div>
          <dl className="facts">
            <div><dt>Waiting for approval</dt><dd>{campaigns.pending}</dd></div>
            <div><dt>Approved</dt><dd>{campaigns.approved}</dd></div>
            <div><dt>Rejected</dt><dd>{campaigns.rejected}</dd></div>
          </dl>
          {campaigns.pending > 0 && <Link className="btn" to="/drafts">Review {campaigns.pending} draft{campaigns.pending > 1 ? 's' : ''}</Link>}
        </section>

        <section className="panel">
          <div className="panel-head"><h2>Where leads come from</h2></div>
          {bySource.length === 0 ? (
            <p className="muted">Sources appear after the first lead.</p>
          ) : (
            <dl className="facts">
              {bySource.map((s) => (
                <div key={s.source}><dt>{s.source}</dt><dd>{s.count}</dd></div>
              ))}
            </dl>
          )}
        </section>
      </div>

      <section className="panel">
        <div className="panel-head">
          <h2>Latest weekly report</h2>
          {latestReport && <span className="muted">{formatDate(latestReport.createdAt)}</span>}
        </div>
        {latestReport ? (
          <p className="prose">{latestReport.summary}</p>
        ) : (
          <p className="muted">The first report arrives on Monday at 9:00.</p>
        )}
      </section>
    </>
  );
}
