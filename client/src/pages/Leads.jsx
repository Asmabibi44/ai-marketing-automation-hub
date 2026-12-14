import { useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import api, { errorMessage } from '../api/axios.js';
import Badge from '../components/Badge.jsx';
import Empty from '../components/Empty.jsx';
import { formatDate } from '../utils/format.js';

const filters = ['all', 'hot', 'warm', 'cold'];
const blank = { name: '', email: '', phone: '', message: '', source: 'website' };

export default function Leads() {
  const [filter, setFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(blank);
  const [note, setNote] = useState(null);
  const url = filter === 'all' ? '/leads' : `/leads?score=${filter}`;
  const { data, loading, error, reload } = useFetch(url, 5000);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setNote(null);
    try {
      const res = await api.post('/leads', form);
      setNote({ ok: true, text: res.data.message });
      setForm(blank);
      setTimeout(reload, 4000);
    } catch (err) {
      setNote({ ok: false, text: errorMessage(err) });
    }
  };

  const markReplied = async (leadId) => {
    try {
      await api.patch(`/leads/${leadId}/replied`);
      reload();
    } catch (err) {
      setNote({ ok: false, text: errorMessage(err) });
    }
  };

  return (
    <>
      <header className="page-head row">
        <div>
          <h1>Leads</h1>
          <p className="muted">AI scores each message. Marking a lead as replied stops the automatic follow-ups.</p>
        </div>
        <button className="btn btn-quiet" onClick={() => setShowForm(!showForm)}>{showForm ? 'Close form' : 'Add a test lead'}</button>
      </header>

      {showForm && (
        <form className="panel form" onSubmit={submit}>
          <label>Name<input value={form.name} onChange={set('name')} required /></label>
          <label>Email<input type="email" value={form.email} onChange={set('email')} /></label>
          <label>Phone<input value={form.phone} onChange={set('phone')} placeholder="+92 300 1234567" /></label>
          <label>Source
            <select value={form.source} onChange={set('source')}>
              {['website', 'instagram', 'facebook', 'whatsapp', 'chatbot'].map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label className="wide">Message<textarea rows="3" value={form.message} onChange={set('message')} placeholder="How much is the red dress? I want to order today." required /></label>
          <div className="form-actions"><button className="btn">Send to AI scorer</button></div>
        </form>
      )}

      {note && <p className={note.ok ? 'notice' : 'error'}>{note.text}</p>}

      <div className="tabs" role="tablist">
        {filters.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} className={filter === f ? 'tab on' : 'tab'} onClick={() => setFilter(f)}>
            {f === 'all' ? 'All' : f[0].toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {error && <p className="error">Could not load leads: {error}</p>}
      {loading && !data && <p className="muted">Loading leads…</p>}
      {data && data.length === 0 && <Empty title="No leads here" hint="Leads appear after a form, chat or test lead reaches the n8n workflow." />}

      {data && data.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Lead</th><th>Message</th><th>Score</th><th>Why</th><th>Received</th><th /></tr>
            </thead>
            <tbody>
              {data.map((l) => (
                <tr key={l.leadId}>
                  <td><strong>{l.name}</strong><br /><span className="muted">{l.email || l.phone}</span><br /><span className="muted">via {l.source}</span></td>
                  <td className="msg">{l.message}</td>
                  <td><Badge kind={l.score} /></td>
                  <td className="muted">{l.reason}</td>
                  <td className="muted">{formatDate(l.createdAt)}</td>
                  <td>
                    {l.replied
                      ? <span className="muted">Replied</span>
                      : <button className="btn btn-small" onClick={() => markReplied(l.leadId)}>Mark replied</button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
