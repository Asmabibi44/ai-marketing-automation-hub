import { useState } from 'react';
import { Link } from 'react-router-dom';
import api, { errorMessage } from '../api/axios.js';

const tones = ['Friendly', 'Professional', 'Playful', 'Urgent', 'Luxury'];
const empty = { product: '', offer: '', audience: '', tone: 'Friendly' };

export default function ContentMaker() {
  const [form, setForm] = useState(empty);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setResult(null);
    try {
      const { data } = await api.post('/campaigns/brief', form);
      setResult({ ok: true, text: data.message });
      setForm(empty);
    } catch (err) {
      setResult({ ok: false, text: errorMessage(err) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <header className="page-head">
        <h1>Create content</h1>
        <p className="muted">Write a short brief. AI drafts the posts and ads, and nothing is published until you approve it.</p>
      </header>

      <form className="panel form" onSubmit={submit}>
        <label>
          Product
          <input value={form.product} onChange={set('product')} placeholder="Summer lawn collection" required />
        </label>
        <label>
          Offer
          <input value={form.offer} onChange={set('offer')} placeholder="Eid sale, 20% off until Friday" required />
        </label>
        <label>
          Who is it for?
          <input value={form.audience} onChange={set('audience')} placeholder="Young women, 18 to 30" required />
        </label>
        <label>
          Tone
          <select value={form.tone} onChange={set('tone')}>
            {tones.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <div className="form-actions">
          <button className="btn" disabled={busy}>{busy ? 'Sending…' : 'Write the draft'}</button>
        </div>
        {result && (
          <p className={result.ok ? 'notice' : 'error'}>
            {result.text} {result.ok && <Link to="/drafts">Open drafts</Link>}
          </p>
        )}
      </form>
    </>
  );
}
