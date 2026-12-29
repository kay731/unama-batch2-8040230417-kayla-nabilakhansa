const pengguna = [
  { id: 1, name: 'Kayla Asyilaf', email: 'kayla@example.com' },
  { id: 2, name: 'Kayla NabilaKhansa', email: 'kayla.nabilakhansa@example.com' },
];
module.exports = async function fetchPengguna(url, { offline } = {}) {
  if (offline) throw new TypeError('Gangguan jaringan');
  const id = Number(new URL(url).pathname.split('/').at(-1));
  const profil = pengguna.find(item => item.id === id);
  return new Response(JSON.stringify(profil ?? { message: 'Not found' }), {
    status: profil ? 200 : 404,
    headers: { 'Content-Type': 'application/json' },
  });
};
