import { useState } from 'react'

const categories = ['Schule', 'Arbeit', 'Privat', 'Projekte', 'Langfristig']
const priorities = ['Niedrig', 'Mittel', 'Hoch', 'Dringend']

export default function Tasks({ tasks, setTasks }) {
  const [form, setForm] = useState({
    title: '',
    category: 'Schule',
    priority: 'Mittel',
    dueDate: '',
  })

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('Alle')

  function addTask(event) {
    event.preventDefault()
    if (!form.title.trim()) return

    const newTask = {
      id: crypto.randomUUID(),
      title: form.title.trim(),
      category: form.category,
      priority: form.priority,
      dueDate: form.dueDate,
      done: false,
      createdAt: new Date().toISOString(),
    }

    setTasks([newTask, ...tasks])
    setForm({ title: '', category: 'Schule', priority: 'Mittel', dueDate: '' })
  }

  function toggleTask(id) {
    setTasks(tasks.map(task => task.id === id ? { ...task, done: !task.done } : task))
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const visibleTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filter === 'Alle' || task.category === filter || task.priority === filter
    return matchesSearch && matchesFilter
  })

  return (
    <section className="page">
      <header className="pageHeader">
        <div>
          <p className="eyebrow">Core System</p>
          <h2>Aufgaben</h2>
          <p>Erstelle, filtere, erledige und lösche deine Aufgaben.</p>
        </div>
      </header>

      <form className="taskForm" onSubmit={addTask}>
        <input
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
          placeholder="Neue Aufgabe, z. B. Englisch Hausaufgaben"
        />

        <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
          {categories.map(category => <option key={category}>{category}</option>)}
        </select>

        <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
          {priorities.map(priority => <option key={priority}>{priority}</option>)}
        </select>

        <input
          type="date"
          value={form.dueDate}
          onChange={e => setForm({ ...form, dueDate: e.target.value })}
        />

        <button type="submit">Hinzufügen</button>
      </form>

      <div className="toolbar">
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Suchen..."
        />

        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option>Alle</option>
          {categories.map(category => <option key={category}>{category}</option>)}
          {priorities.map(priority => <option key={priority}>{priority}</option>)}
        </select>
      </div>

      <div className="taskList">
        {visibleTasks.length === 0 ? (
          <div className="emptyBox">Keine passende Aufgabe gefunden.</div>
        ) : (
          visibleTasks.map(task => (
            <article className={task.done ? 'taskItem completed' : 'taskItem'} key={task.id}>
              <button className="checkButton" onClick={() => toggleTask(task.id)}>
                {task.done ? '✓' : ''}
              </button>

              <div className="taskInfo">
                <h3>{task.title}</h3>
                <p>{task.category} · {task.priority} {task.dueDate ? `· ${task.dueDate}` : ''}</p>
              </div>

              <button className="deleteButton" onClick={() => deleteTask(task.id)}>Löschen</button>
            </article>
          ))
        )}
      </div>
    </section>
  )
}
