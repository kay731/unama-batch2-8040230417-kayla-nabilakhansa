class Buku {
  #dipinjam = false;

  constructor(kode, judul) {
    if (!Buku.kodeValid(kode)) throw new Error('Kode buku tidak valid');
    this.kode = kode;
    this.judul = judul;
  }

  static kodeValid(kode) { return /^BK-\d{3}$/.test(kode); }

  #ubahStatus(dipinjam) {
    if (this.#dipinjam === dipinjam) {
      return dipinjam ? 'Ditolak: buku sedang dipinjam' : 'Ditolak: buku belum dipinjam';
    }
    this.#dipinjam = dipinjam;
    return dipinjam ? 'Berhasil dipinjam' : 'Berhasil dikembalikan';
  }

  pinjam() { return this.#ubahStatus(true); }
  kembalikan() { return this.#ubahStatus(false); }
  batasPinjam() { return 0; }
  ringkasan() { return this.kode + ' | ' + this.judul + ' | ' + this.batasPinjam() + ' hari'; }
}

class BukuFisik extends Buku {
  batasPinjam() { return 7; }
}

class BukuDigital extends Buku {
  batasPinjam() { return 3; }
}

const fisik = new BukuFisik('BK-001', 'Dasar Web');
const digital = new BukuDigital('BK-002', 'Panduan JavaScript');
const fisikLain = new BukuFisik('BK-003', 'Desain Antarmuka');
for (const buku of [fisik, digital]) console.log(buku.ringkasan());
for (const kode of ['BK-001', 'ABC']) console.log(kode, Buku.kodeValid(kode));
console.log('Method dibagi melalui prototype:', fisik.pinjam === fisikLain.pinjam);
console.log(fisik.kembalikan());
console.log(fisik.pinjam());
console.log(fisik.pinjam());
console.log(fisik.kembalikan());
console.log(fisik.pinjam());
