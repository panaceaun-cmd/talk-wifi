'use strict';
/* Связь «AR Дуэли» с Talk Wi-Fi: противник — собеседник, поэтому поиск игроков и приглашения игры не нужны.
   Сама игра (index.html) не меняется; новую версию кладёт tools/duel.py. */
(() => {
  if(/[?&]camp/.test(location.search)) return;                              // «Прохождение» — без собеседника, см. campaign.js
  const css = document.createElement('style');
  css.textContent = `#menu .cols>#colR,#menu #lobby,#settings{display:none!important}
    #micBtn{left:calc(10px + env(safe-area-inset-left));top:calc(46px + env(safe-area-inset-top));width:auto;padding:7px 12px;font-size:15px;background:#000a;z-index:6;border:1px solid #fff6}
    #outBtn{width:min(280px,100%)} #menu.paused #outBtn{display:none} #liteBtn,#vibBtn{width:min(280px,100%);padding:9px 14px;font-size:15px} #menu{justify-content:safe center} #menu>*{margin-top:0!important;margin-bottom:0!important}`;
  document.head.append(css);
  const out = document.createElement('button'); out.id = 'outBtn'; out.className = 'alt'; out.textContent = 'Вернуться в разговор'; out.onclick = () => LAN.exit(); $('status').after(out);
  const mic = document.createElement('button'); mic.id = 'micBtn'; mic.className = 'hud'; const micLook = off => mic.textContent = off ? '🔇 Микрофон' : '🎤 Микрофон'; micLook(LAN.micOff()); mic.onclick = () => micLook(LAN.mic()); document.body.append(mic);
  $('exitBtn').textContent = 'Выйти из игры'; $('leaveBtn').textContent = 'Выйти из игры';
  /* конец боя: без причины — сразу в разговор, с причиной — сначала показать её */
  const menu = toMenu; let bye = false;
  toMenu = msg => { menu(msg); if(!msg) LAN.exit(); };
  const back = window.onBack;
  window.onBack = () => { if(paused){ resume(); return true; } return back(); };
  const event = window.lanEvent;
  window.lanEvent = ev => {
    if(ev.e === 'talk'){ ARSENAL.setKit(ev.cfg); lanOpen = true; foeReady = false; lanPlay(!!ev.host); }
    else if(ev.e === 'gone'){ if(bye) return; bye = true; const live = conn === lanConn; lanOpen = false; if(live || !$('menu').classList.contains('hidden')) toMenu(ev.why); }
    else if(ev.e === 'msg') event(ev);
  };
  status('Готовлю игру…');
  LAN.ready();
})();
/* старое меню страницы не мелькает: до этого места всё закрыто заставкой, дальше виден уже нужный экран */
document.documentElement.classList.remove('boot');
