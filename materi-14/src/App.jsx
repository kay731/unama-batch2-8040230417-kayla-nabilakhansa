import React, { useState } from 'react';
import useContacts from './hooks/useContacts.js';
import ThemeContext from './context/ThemeContext.jsx';
import Header from './components/Header.jsx';
import ContactForm from './components/ContactForm.jsx';
import ContactList from './components/ContactList.jsx';

const blank = { name: '', email: '', category: 'Teman' };

export default function App() {
  const { contacts, status, retry, dispatch } = useContacts();
  const [dark, setDark] = useState(false);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  function update(event) {
    const { name, value } = event.target;
    setForm(previous => ({ ...previous, [name]: value }));
  }

  function reset() {
    setForm(blank);
    setEditing(null);
    setError('');
  }

  function submit(event) {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(!name ? 'Nama wajib diisi.' : 'Masukkan email yang valid.');
      return;
    }
    dispatch({ type: editing ? 'edit' : 'add', contact: { ...form, name, email, id: editing ?? crypto.randomUUID() } });
    reset();
  }

  function edit(contact) {
    setEditing(contact.id);
    setForm({ name: contact.name, email: contact.email, category: contact.category });
    setError('');
  }

  function remove(id) {
    dispatch({ type: 'remove', id });
    if (editing === id) reset();
  }

  return <ThemeContext.Provider value={{ dark, toggle: () => setDark(previous => !previous) }}>
    <main>
      <Header />
      {status === 'ready' && <ContactForm form={form} editing={editing} error={error} update={update} submit={submit} reset={reset} />}
      <ContactList contacts={contacts} status={status} retry={retry} edit={edit} remove={remove} />
    </main>
  </ThemeContext.Provider>;
}
