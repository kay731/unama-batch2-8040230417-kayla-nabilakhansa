import React, { useContext } from 'react';
import ThemeContext from '../context/ThemeContext.jsx';

export default function ContactList({ contacts, status, retry, edit, remove }) {
  const { dark } = useContext(ThemeContext);
  return <section className={dark ? 'dark' : ''} aria-label="Daftar kontak">
    <h2>Daftar kontak</h2>
    {status === 'loading' && <p role="status">Memuat kontak…</p>}
    {status === 'error' && <><p role="alert">Gagal memuat kontak.</p><button onClick={retry}>Coba lagi</button></>}
    {status === 'ready' && (contacts.length === 0 ? <p>Belum ada kontak.</p> :
      <ul>{contacts.map(contact => <li key={contact.id} data-id={contact.id}>
        <span><strong>{contact.name}</strong><br />{contact.email} · {contact.category}</span>
        <button onClick={() => edit(contact)}>Edit</button>
        <button onClick={() => remove(contact.id)}>Hapus</button>
      </li>)}</ul>)}
  </section>;
}
