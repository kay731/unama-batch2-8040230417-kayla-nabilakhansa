const formulir = document.querySelector('form');
const input = document.querySelector('#judul');
const daftar = document.querySelector('#daftar');
const pesan = document.querySelector('#pesan');
const kosong = document.querySelector('#kosong');
const aktif = document.querySelector('#aktif');

function perbaruiRingkasan() {
  kosong.hidden = daftar.children.length > 0;
  aktif.textContent = daftar.querySelectorAll('li:not(.selesai)').length + ' item aktif';
}

formulir.addEventListener('submit', event => {
  event.preventDefault();
  const judul = input.value.trim();
  if (!judul) {
    pesan.textContent = 'Judul harus diisi.';
    input.focus();
    return;
  }

  const item = document.createElement('li');
  const teks = document.createElement('span');
  const status = document.createElement('button');
  const hapus = document.createElement('button');
  teks.textContent = judul;
  status.textContent = 'Selesai';
  status.setAttribute('aria-pressed', 'false');
  hapus.textContent = 'Hapus';
  status.addEventListener('click', () => {
    const selesai = item.classList.toggle('selesai');
    status.setAttribute('aria-pressed', String(selesai));
    status.textContent = selesai ? 'Aktifkan' : 'Selesai';
    perbaruiRingkasan();
  });
  hapus.addEventListener('click', () => {
    item.remove();
    input.focus();
    perbaruiRingkasan();
  });

  item.append(teks, status, hapus);
  daftar.append(item);
  pesan.textContent = '';
  formulir.reset();
  input.focus();
  perbaruiRingkasan();
});
