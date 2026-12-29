import React from 'react';

export default function ContactForm({ form, editing, error, update, submit, reset }) {
  return <section>
    <h2>{editing ? 'Edit kontak' : 'Tambah kontak'}</h2>
    <form onSubmit={submit} noValidate>
      <label>Nama<input name="name" value={form.name} onChange={update} /></label>
      <label>Email<input type="email" name="email" value={form.email} onChange={update} /></label>
      <label>Kategori<select name="category" value={form.category} onChange={update}>
        <option>Teman</option><option>Kampus</option><option>Keluarga</option>
      </select></label>
      <button>Simpan</button>
      {editing && <button type="button" onClick={reset}>Batal</button>}
    </form>
    {error && <p className="error" role="alert">{error}</p>}
  </section>;
}
