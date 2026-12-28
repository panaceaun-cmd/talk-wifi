'use strict';
/* До запуска игры: камеру даёт программа (DuelCam.kt) — с настоящим зумом телефона, картинка лежит под страницей.
   Не вышло — берём камеру как обычная страница, приближение тогда увеличением кадра. */
window.EYE = false;
if(navigator.mediaDevices && navigator.mediaDevices.getUserMedia){
  const md = navigator.mediaDevices, gum = md.getUserMedia.bind(md);
  md.getUserMedia = async c => {
    if(document.readyState === 'loading') await new Promise(r => addEventListener('DOMContentLoaded', r));      // сначала все части игры
    if(window.LAN && LAN.cam && LAN.camState() >= 0){
      LAN.cam(); for(let i = 0; i < 80 && LAN.camState() === 0; i++) await new Promise(r => setTimeout(r, 100));
      if(LAN.camState() === 1){
        const v = document.getElementById('cam'), own = (k, d) => Object.defineProperty(v, k, {configurable:true, ...d});
        own('videoHeight', {get:() => 720}); own('videoWidth', {get:() => Math.round(720*innerWidth/innerHeight)}); own('readyState', {get:() => 4}); own('srcObject', {get:() => null, set(){}}); own('play', {value:async () => {}});
        v.style.visibility = 'hidden'; document.documentElement.style.background = document.body.style.background = 'transparent'; window.EYE = true; return {getVideoTracks:() => []};
      }
      LAN.camOff();
    }
    return gum(c);
  };
}
