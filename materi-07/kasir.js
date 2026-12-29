const katalog = [
  { id: 'roti', nama: 'Roti', harga: 20000, tersedia: true },
  { id: 'susu', nama: 'Susu', harga: 15000, tersedia: true },
  { id: 'teh', nama: 'Teh', harga: 5000, tersedia: true },
  { id: 'nasi', nama: 'Nasi', harga: 18000, tersedia: false },
  { id: 'buah', nama: 'Buah', harga: 7000, tersedia: true },
];
const keranjang = [];
const rupiah = nilai => 'Rp' + nilai.toLocaleString('id-ID');

function tambah(id, input) {
  const produk = katalog.find(item => item.id === id && item.tersedia);
  const jumlah = Number(input);
  if (!produk || !Number.isSafeInteger(jumlah) || jumlah < 1) {
    console.log('Produk atau jumlah tidak valid:', JSON.stringify(input));
    return;
  }
  keranjang.push({ ...produk, jumlah });
}

function hapus(id) {
  const indeks = keranjang.findIndex(item => item.id === id);
  if (indeks >= 0) keranjang.splice(indeks, 1);
}

function cetakStruk(anggota) {
  const baris = keranjang.map(item => ({ ...item, total: item.harga * item.jumlah }));
  const subtotal = baris.reduce((jumlah, item) => jumlah + item.total, 0);
  let diskon = 0;
  if (anggota && subtotal >= 50000) diskon = Math.round(subtotal * 0.1);
  console.log('\n' + (anggota ? 'Anggota' : 'Nonanggota'));
  for (const item of baris) console.log(item.nama, '×', item.jumlah, rupiah(item.total));
  console.log('Subtotal', rupiah(subtotal), '| Diskon', rupiah(diskon), '| Total', rupiah(subtotal - diskon));
}

console.log('Tersedia:', katalog.filter(item => item.tersedia).map(item => item.nama).join(', '));
tambah('roti', '2');
tambah('susu', '1');
cetakStruk(true);
cetakStruk(false);
hapus('susu');
cetakStruk(true);
for (const input of ['', 'abc', '0', '-1', '1.5']) tambah('roti', input);
