const fetch = require('./mock-fetch.js');

function demoCallback(selesai) {
  console.log('Callback: mulai');
  setTimeout(() => {
    console.log('Callback: selesai');
    selesai();
  }, 20);
  console.log('Callback: kode sinkron berlanjut');
}

function demoPromise(berhasil) {
  return new Promise((resolve, reject) => {
    if (berhasil) resolve('Promise: resolve');
    else reject(new Error('Promise: reject'));
  }).then(pesan => console.log(pesan))
    .catch(error => console.log(error.message))
    .finally(() => console.log('Promise: selesai'));
}

async function cariPengguna(input, offline) {
  try {
    const id = Number(input);
    if (!/^\d+$/.test(input ?? '') || !Number.isSafeInteger(id) || id < 1) {
      console.log('ID harus bilangan bulat positif.');
      return;
    }
    const response = await fetch('https://kelas.example/users/' + id, { offline });
    if (!response.ok) {
      if (response.status === 404) {
        console.log('Pengguna tidak ditemukan (404).');
        return;
      }
      throw new Error('HTTP ' + response.status);
    }
    const { name, email } = await response.json();
    console.log(name + ' | ' + email);
  } catch (error) {
    console.log('Permintaan gagal:', error.message);
  } finally {
    console.log('Pencarian selesai.');
  }
}

async function main() {
  await new Promise(demoCallback);
  await demoPromise(true);
  await demoPromise(false);
  await cariPengguna(process.argv[2], process.argv.includes('--offline'));
}
main();
