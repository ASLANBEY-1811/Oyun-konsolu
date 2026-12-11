// Tüm oyunların ortak yardımcıları: kayıt, ses, titreşim, geri tuşu
window.OK = (function(){
  const PRE = "oyunkutusu_";
  function load(k, d){ try{ const v = localStorage.getItem(PRE+k); return v==null?d:JSON.parse(v); }catch(e){ return d; } }
  function save(k, v){ try{ localStorage.setItem(PRE+k, JSON.stringify(v)); }catch(e){} }
  const settings = Object.assign({sound:true, vib:true}, load("settings", {}));
  let actx = null, master = null;
  function ctx(){
    try{
      if(!actx){ actx = new (window.AudioContext||window.webkitAudioContext)(); master = actx.createGain(); master.gain.value = 0.9; master.connect(actx.destination); }
      if(actx.state === "suspended") actx.resume();
    }catch(e){ return null; }
    return actx;
  }
  function tone(freq, dur, type, vol, delay, slide){
    if(!settings.sound) return; const a = ctx(); if(!a) return;
    const t = a.currentTime + (delay||0), o = a.createOscillator(), g = a.createGain();
    o.type = type||"sine"; o.frequency.setValueAtTime(freq, t);
    if(slide) o.frequency.exponentialRampToValueAtTime(slide, t+dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol||0.2, t+0.01); g.gain.exponentialRampToValueAtTime(0.0001, t+dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t+dur+0.05);
  }
  const sfx = {
    click(){ tone(800,0.04,"triangle",0.08); },
    move(){ tone(300,0.06,"triangle",0.08,0,200); },
    good(){ tone(660,0.1,"triangle",0.12); tone(990,0.12,"triangle",0.1,0.07); },
    bad(){ tone(200,0.18,"sawtooth",0.06,0,120); },
    win(){ [523,659,784,1047,784,1047].forEach((f,i)=>tone(f,0.2,"square",0.06,i*0.1)); },
    over(){ [392,330,262,196].forEach((f,i)=>tone(f,0.35,"triangle",0.15,i*0.16)); },
  };
  function vib(p){ if(!settings.vib) return; try{ navigator.vibrate && navigator.vibrate(p); }catch(e){} }
  function best(id){ return load(id+"_best", 0); }
  function setBest(id, v){ save(id+"_best", v); }
  function goCatalog(){ location.href = "../index.html"; }
  // Android geri tuşu: oyun kendi onBack'ini tanımlamazsa kataloğa döner
  window.onBack = window.onBack || function(){ goCatalog(); return true; };
  document.addEventListener("contextmenu", e=>e.preventDefault());
  addEventListener("keydown", e=>{ if(e.key==="Escape") window.onBack(); });
  // Kaydırma (swipe) algılama
  function swipe(el, cb){
    let sx=0, sy=0, on=false;
    el.addEventListener("pointerdown", e=>{ sx=e.clientX; sy=e.clientY; on=true; ctx(); });
    addEventListener("pointerup", e=>{
      if(!on) return; on=false;
      const dx=e.clientX-sx, dy=e.clientY-sy;
      if(Math.max(Math.abs(dx),Math.abs(dy))<24) return;
      cb(Math.abs(dx)>Math.abs(dy) ? (dx>0?"R":"L") : (dy>0?"D":"U"));
    });
  }
  // Oynama istatistikleri (ana ekrandaki profil, görevler ve başarımlar için)
  (function track(){
    const id = (location.pathname.split("/").pop()||"").replace(".html",""); if(!id) return;
    const d = new Date(), today = `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
    const plays = load("plays", {}); plays[id] = (plays[id]||0) + 1; save("plays", plays);
    const rec = load("recent", []).filter(x=>x!==id); rec.unshift(id); save("recent", rec.slice(0,8));
    const t = load("today", {date:"", played:[]}); if(t.date!==today){ t.date = today; t.played = []; } if(!t.played.includes(id)) t.played.push(id); save("today", t);
  })();
  function show(id){ document.getElementById(id).classList.add("show"); }
  function hide(id){ document.getElementById(id).classList.remove("show"); }
  return {load, save, settings, ctx, tone, sfx, vib, best, setBest, goCatalog, swipe, show, hide};
})();
