export default function Sidebar({ activePage, setActivePage }) {
  const items = [
    { id: 'dashboard', label: 'Dashboard', icon: '✨' },
    { id: 'tasks', label: 'Aufgaben', icon: '✓' },
    { id: 'day', label: 'Tagesplan', icon: '☀️' },
    { id: 'week', label: 'Wochenplan', icon: '🗓️' },
    { id: 'school', label: 'Schule', icon: '🎓' },
    { id: 'grades', label: 'Noten', icon: '📊' },
    { id: 'settings', label: 'Einstellungen', icon: '⚙️' },
  ]

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brandMark">P</div>
        <div>
          <h1>Planly</h1>
          <span>Organize beautifully</span>
        </div>
      </div>

      <nav className="nav">
        {items.map(item => (
          <button
            key={item.id}
            className={activePage === item.id ? 'navItem active' : 'navItem'}
            onClick={() => setActivePage(item.id)}
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  )
}
