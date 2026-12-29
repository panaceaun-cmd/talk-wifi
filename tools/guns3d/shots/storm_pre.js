// Мост для проверки: два окна «Штурма» обмениваются сообщениями через главный процесс, как через Talk Wi‑Fi.
const { ipcRenderer } = require('electron'), me = process.argv.find((a) => a.startsWith('--who=')).slice(6);
window.APP = { me: () => ({ a: me, n: me === 'pc' ? 'Компьютер' : me === 'ph' ? 'Телефон' : 'Игрок ' + me }), people: async () => [{ k: me === 'pc' ? 'ph' : 'pc', n: me === 'pc' ? 'Телефон' : 'Компьютер', on: true }], send: (a, o) => { ipcRenderer.send('msg', me, a, o); return true; }, near: () => false, ip: () => '127.0.0.1', exit() {} };
ipcRenderer.on('msg', (e, a, o) => window.arenaMsg && window.arenaMsg(a, o, a === 'pc' ? 'Компьютер' : a === 'ph' ? 'Телефон' : 'Игрок ' + a));
