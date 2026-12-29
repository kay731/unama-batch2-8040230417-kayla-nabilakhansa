import React, { useCallback, useMemo, useRef, useState } from 'react';
import TaskItem from './components/TaskItem.jsx';

const samples = ['Latihan DOM', 'Tinjau Grid CSS', 'Baca dokumentasi React'];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [query, setQuery] = useState('');
  const titleInput = useRef(null);
  const nextId = useRef(1);

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return tasks.filter(task => task.title.toLowerCase().includes(keyword));
  }, [tasks, query]);

  const toggle = useCallback(id => {
    setTasks(previous => previous.map(task => task.id === id ? { ...task, done: !task.done } : task));
  }, []);

  function add(taskTitle) {
    const task = { id: nextId.current++, title: taskTitle, done: false };
    setTasks(previous => [...previous, task]);
  }

  function submit(event) {
    event.preventDefault();
    if (!title.trim()) return;
    add(title.trim());
    setTitle('');
    titleInput.current.focus();
  }

  return <main>
    <header><h1>Pengelola Tugas Ku</h1></header>
    <section>
      <form onSubmit={submit}>
        <label>Judul tugas<input ref={titleInput} value={title} onChange={event => setTitle(event.target.value)} required /></label>
        <button>Tambah</button>
        <button type="button" onClick={() => samples.forEach(add)}>Tambah 3 contoh</button>
      </form>
    </section>
    <section>
      <label>Cari tugas<input type="search" value={query} onChange={event => setQuery(event.target.value)} /></label>
      {tasks.length === 0 ? <p>Belum ada tugas</p> : filtered.length === 0 ? <p>Tidak ada tugas yang cocok.</p> :
        <><p>{filtered.length} hasil</p><ul>{filtered.map(task => <TaskItem key={task.id} task={task} onToggle={toggle} />)}</ul></>}
    </section>
  </main>;
}
