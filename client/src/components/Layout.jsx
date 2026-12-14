import { NavLink, Outlet } from 'react-router-dom';

const links = [
  { to: '/', label: 'Overview', end: true },
  { to: '/create', label: 'Create content' },
  { to: '/drafts', label: 'Drafts' },
  { to: '/leads', label: 'Leads' },
  { to: '/reports', label: 'Weekly reports' },
];

export default function Layout() {
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true" />
          <span>Marketing Hub</span>
        </div>
        <nav>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? 'active' : '')}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <p className="sidebar-note">AI drafts. People decide.</p>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
