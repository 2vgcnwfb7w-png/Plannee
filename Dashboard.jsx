import StatCard from '../components/StatCard.jsx'

export default function Dashboard({ tasks }) {
  const today = new Date().toLocaleDateString('de-DE', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
  })

  const openTasks = tasks.filter(task => !task.done)
  const doneTasks = tasks.filter(task => task.done)
  const todayTasks = tasks.filter(task => task.dueDate === new Date().toISOString().slice(0, 10))
  const urgentTasks = tasks.filter(task => task.priority === 'Dringend' && !task.done)
  const progress = tasks.length ? Math.round((doneTasks.length / tasks.length) * 100) : 0

  return (
    <section className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">{today}</p>
          <h2>Dein Tag auf einen Blick.</h2>
          <p>Aufgaben, Schule, Termine und Ziele in einer ruhigen Übersicht.</p>
        </div>
        <div className="progressRing">
          <strong>{progress}%</strong>
          <span>erledigt</span>
        </div>
      </header>

      <div className="statsGrid">
        <StatCard title="Offene Aufgaben" value={openTasks.length} subtitle="Noch zu erledigen" />
        <StatCard title="Heute" value={todayTasks.length} subtitle="Für heute geplant" />
        <StatCard title="Dringend" value={urgentTasks.length} subtitle="Hohe Priorität" />
        <StatCard title="Erledigt" value={doneTasks.length} subtitle="Abgeschlossen" />
      </div>

      <div className="panel">
        <div className="panelHeader">
          <h3>Heute wichtig</h3>
          <span>{todayTasks.length} Einträge</span>
        </div>

        {todayTasks.length === 0 ? (
          <p className="empty">Für heute ist noch nichts eingetragen.</p>
        ) : (
          <div className="miniList">
            {todayTasks.slice(0, 5).map(task => (
              <div className="miniItem" key={task.id}>
                <span className={task.done ? 'dot done' : 'dot'}></span>
                <div>
                  <strong>{task.title}</strong>
                  <p>{task.category} · {task.priority}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
