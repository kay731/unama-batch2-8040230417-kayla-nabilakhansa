const jumlahValid = function (jumlah) {
  return Number.isInteger(jumlah) && jumlah > 0;
};
const ringkasan = sesi => sesi.label() + ': sisa ' + sesi.lihatSisa() + ' tiket';

function buatSesi(nama, kuota) {
  let sisa = kuota;
  return {
    nama,
    label() { return this.nama; },
    pesan(jumlah) {
      if (!jumlahValid(jumlah) || jumlah > sisa) return 'Pesanan ditolak';
      sisa -= jumlah;
      return jumlah + ' tiket dipesan';
    },
    lihatSisa() { return sisa; },
  };
}

function demoHoisting() {
  console.log(deklarasi());
  try {
    ekspresi();
  } catch (error) {
    console.log('Ekspresi const sebelum inisialisasi:', error.name);
  }
  const ekspresi = function () { return 'Ekspresi sesudah inisialisasi berhasil'; };
  console.log(ekspresi());
  function deklarasi() { return 'Deklarasi sebelum definisi berhasil'; }
}

const sesiA = buatSesi('Sesi A', 5);
const sesiB = buatSesi('Sesi B', 3);
console.log(sesiA.pesan(2));
console.log(ringkasan(sesiA), '|', ringkasan(sesiB));
console.log(sesiA.pesan(4), '|', ringkasan(sesiA));
console.log(sesiB.pesan(0), '|', ringkasan(sesiB));
demoHoisting();
