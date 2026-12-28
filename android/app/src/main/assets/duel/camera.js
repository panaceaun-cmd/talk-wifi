'use strict';
/* До запуска игры: просим у камеры управление зумом; телефон его не даёт — берём камеру как обычно. */
if(navigator.mediaDevices && navigator.mediaDevices.getUserMedia){
  const md = navigator.mediaDevices, gum = md.getUserMedia.bind(md);
  md.getUserMedia = async c => {
    const v = c && c.video && typeof c.video === 'object' ? c.video : null; let s;
    try{ s = await gum(v ? {...c, video:{...v, zoom:true}} : c); }catch(e){ if(!v) throw e; s = await gum(c); }
    window.CAMERA_TRACK = s.getVideoTracks()[0] || null; return s;
  };
}
