import { useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import api, { errorMessage } from '../api/axios.js';
import Badge from '../components/Badge.jsx';
import Empty from '../components/Empty.jsx';
import { formatDate, statusLabel } from '../utils/format.js';

const tabs = [
  { key: 'pending_approval', label: 'Waiting' },
  { key: 'approved', label: 'Approved' },
  { key: 'rejected', label: 'Rejected' },
];

export default function Drafts() {
  const [tab, setTab] = useState('pending_approval');
  const [actionError, setActionError] = useState('');
  const { data, loading, error, reload } = useFetch(`/campaigns?status=${tab}`, 5000);

  const decide = async (campaignId, status) => {
    setActionError('');
    try {
      await api.patch(`/campaigns/${campaignId}/status`, { status });
      reload();
    } catch (e) {
      setActionError(errorMessage(e));
    }
  };

  return (
    <>
      <header className="page-head">
        <h1>Drafts</h1>
        <p className="muted">This list refreshes by itself, so new AI drafts show up without reloading.</p>
      </header>

      <div className="tabs" role="tablist">
        {tabs.map((t) => (
          <button key={t.key} role="tab" aria-selected={tab === t.key} className={tab === t.key ? 'tab on' : 'tab'} onClick={() => setTab(t.key)}>
            {t.label}
          </button>
        ))}
      </div>

      {actionError && <p className="error">{actionError}</p>}
      {error && <p className="error">Could not load drafts: {error}</p>}
      {loading && !data && <p className="muted">Loading drafts…</p>}
      {data && data.length === 0 && (
        <Empty title="Nothing here yet" hint={tab === 'pending_approval' ? 'Create content to get your first AI draft.' : 'Decisions you make will be listed here.'} />
      )}

      {data && data.map((c) => (
        <article className="panel draft" key={c.campaignId}>
          <div className="panel-head">
            <div>
              <h2>{c.product}</h2>
              <p className="muted">{c.offer} · {c.audience} · {c.tone} · {formatDate(c.createdAt)}</p>
            </div>
            <Badge kind={c.status}>{statusLabel[c.status]}</Badge>
          </div>

          {c.flagged?.length > 0 && <p className="error">Flagged words: {c.flagged.join(', ')}</p>}

          <h3>Facebook post</h3>
          <p className="prose pre">{c.content?.facebook_post}</p>

          <h3>Instagram caption</h3>
          <p className="prose pre">{c.content?.instagram_caption}</p>
          {c.content?.hashtags?.length > 0 && <p className="tags">{c.content.hashtags.map((h) => (h.startsWith('#') ? h : `#${h}`)).join(' ')}</p>}

          <div className="two-col">
            <div>
              <h3>Ad headlines</h3>
              <ul>{c.content?.ad_headlines?.map((h, i) => <li key={i}>{h}</li>)}</ul>
            </div>
            <div>
              <h3>Ad descriptions</h3>
              <ul>{c.content?.ad_descriptions?.map((d, i) => <li key={i}>{d}</li>)}</ul>
            </div>
          </div>

          {c.status === 'pending_approval' && (
            <div className="form-actions">
              <button className="btn" onClick={() => decide(c.campaignId, 'approved')}>Approve</button>
              <button className="btn btn-quiet" onClick={() => decide(c.campaignId, 'rejected')}>Reject</button>
            </div>
          )}
        </article>
      ))}
    </>
  );
}
