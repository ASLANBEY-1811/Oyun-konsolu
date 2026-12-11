// Ortak çalgı ses motoru. Dosya gerekmez; tüm sesler Web Audio ile üretilir.
// SES.play(cal, frekans, süre, zaman?, şiddet?) → tek nota
// SES.hold(cal, frekans) → {set(frek), stop()} sürekli ses (keman, ney)
// SES.drum(tür) → vurmalı
window.SES = (function(){
  let ctx = null, out = null, rev = null;
  function init(){
    if(ctx){ if(ctx.state==="suspended") ctx.resume(); return ctx; }
    try{ ctx = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){ return null; }
    out = ctx.createDynamicsCompressor(); out.threshold.value = -14; out.ratio.value = 4; out.connect(ctx.destination);
    // basit oda yankısı
    const len = ctx.sampleRate*1.6, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for(let ch=0; ch<2; ch++){ const d = buf.getChannelData(ch); for(let i=0;i<len;i++) d[i] = (Math.random()*2-1) * Math.pow(1-i/len, 3); }
    rev = ctx.createConvolver(); rev.buffer = buf; const rg = ctx.createGain(); rg.gain.value = 0.18; rev.connect(rg); rg.connect(out);
    return ctx;
  }
  const muted = () => { try{ const s = JSON.parse(localStorage.getItem("oyunkutusu_settings")||"{}"); return s.sound===false; }catch(e){ return false; } };
  function dest(wet){ const g = ctx.createGain(); g.connect(out); if(wet){ const w = ctx.createGain(); w.gain.value = wet; g.connect(w); w.connect(rev); } return g; }
  // ---- Karplus-Strong telli çalgı (önbellekli) ----
  const ksCache = new Map();
  function ksBuffer(f, dur, bright, decay){
    const key = `${Math.round(f*10)}|${dur}|${bright}|${decay}`; if(ksCache.has(key)) return ksCache.get(key);
    const sr = ctx.sampleRate, n = Math.max(2, Math.round(sr/f)), len = Math.floor(sr*dur), b = ctx.createBuffer(1, len, sr), d = b.getChannelData(0);
    const ring = new Float32Array(n); for(let i=0;i<n;i++) ring[i] = Math.random()*2-1;
    // parlaklık için ilk gürültüyü biraz yumuşat
    for(let p=0;p<(1-bright)*3;p++) for(let i=0;i<n;i++) ring[i] = (ring[i]+ring[(i+1)%n])*0.5;
    let idx = 0;
    for(let i=0;i<len;i++){ const a = ring[idx], c = ring[(idx+1)%n]; const v = decay*(bright*a + (1-bright)*0.5*(a+c)); d[i] = a; ring[idx] = v; idx = (idx+1)%n; }
    if(ksCache.size>300) ksCache.clear(); ksCache.set(key, b); return b;
  }
  function pluck(f, dur, t, vel, opt){
    const src = ctx.createBufferSource(); src.buffer = ksBuffer(f, Math.min(4, dur+1.2), opt.bright, opt.decay);
    const g = ctx.createGain(); g.gain.setValueAtTime(vel*opt.vol, t); g.gain.setTargetAtTime(0, t+dur+0.6, 0.25);
    let node = src;
    if(opt.body){ const bp = ctx.createBiquadFilter(); bp.type = "peaking"; bp.frequency.value = opt.body; bp.gain.value = 6; bp.Q.value = 1.2; src.connect(bp); node = bp; }
    if(opt.dist){ const ws = ctx.createWaveShaper(); ws.curve = distCurve(opt.dist); ws.oversample = "2x"; const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 4200; node.connect(ws); ws.connect(lp); node = lp; }
    node.connect(g); g.connect(dest(opt.wet));
    if(opt.echo){ const dl = ctx.createDelay(1), fb = ctx.createGain(), eg = ctx.createGain(); dl.delayTime.value = opt.echo; fb.gain.value = 0.32; eg.gain.value = 0.4; g.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(eg); eg.connect(dest(0.2)); setTimeout(()=>{ try{ fb.disconnect(); }catch(e){} }, (t-ctx.currentTime+dur+3)*1000); }
    src.start(t); src.stop(t+dur+2);
    if(opt.double){ const s2 = ctx.createBufferSource(); s2.buffer = ksBuffer(f*1.003, Math.min(4, dur+1.2), opt.bright, opt.decay); const g2 = ctx.createGain(); g2.gain.value = vel*opt.vol*0.6; s2.connect(g2); g2.connect(dest(opt.wet)); s2.start(t+0.012); s2.stop(t+dur+2); }
  }
  const dCache = {};
  function distCurve(k){ if(dCache[k]) return dCache[k]; const n = 1024, c = new Float32Array(n); for(let i=0;i<n;i++){ const x = i*2/n - 1; c[i] = (1+k)*x/(1+k*Math.abs(x)); } return dCache[k] = c; }
  // Arabesk org (elektronik klavye): iki testere dişi + kare, vibrato, filtre
  function organ(f, dur, t, vel){
    const d = dest(0.3), env = ctx.createGain(), lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = Math.min(5000, f*6); lp.Q.value = 3; lp.connect(env); env.connect(d);
    const T = Math.max(0.12, dur);
    env.gain.setValueAtTime(0.0001, t); env.gain.exponentialRampToValueAtTime(vel*0.16, t+0.03); env.gain.setValueAtTime(vel*0.14, t+T); env.gain.exponentialRampToValueAtTime(0.0001, t+T+0.25);
    const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 5.5; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f*0.008, t+0.3); lfo.connect(lg);
    [[1,"sawtooth",0.5,-6],[1,"sawtooth",0.5,6],[2,"square",0.15,0]].forEach(([m,type,a,det])=>{ const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f*m; o.detune.value = det; lg.connect(o.frequency); g.gain.value = a; o.connect(g); g.connect(lp); o.start(t); o.stop(t+T+0.3); });
    lfo.start(t); lfo.stop(t+T+0.3);
  }
  function piano(f, dur, t, vel){
    const d = dest(0.25), env = ctx.createGain(); env.connect(d);
    const L = Math.max(0.6, Math.min(3.5, 900/f));
    env.gain.setValueAtTime(0.0001, t); env.gain.exponentialRampToValueAtTime(vel*0.5, t+0.005); env.gain.exponentialRampToValueAtTime(vel*0.18, t+0.25); env.gain.exponentialRampToValueAtTime(0.0001, t+Math.max(dur, 0.3)+L*0.6);
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.setValueAtTime(Math.min(12000, f*10), t); lp.frequency.exponentialRampToValueAtTime(Math.max(400, f*2), t+L); lp.connect(env);
    [[1,1,"triangle"],[2,0.35,"sine"],[3,0.12,"sine"],[4,0.06,"sine"]].forEach(([m,a,type])=>{ const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f*m*(1+0.0004*m*m); g.gain.value = a; o.connect(g); g.connect(lp); o.start(t); o.stop(t+Math.max(dur,0.3)+L); });
  }
  function sustained(type, f){
    const now = ctx.currentTime, d = dest(type==="ney"?0.35:0.25), env = ctx.createGain(); env.gain.value = 0.0001; env.connect(d);
    const o = ctx.createOscillator(), lfo = ctx.createOscillator(), lg = ctx.createGain(), nodes = [o, lfo];
    lfo.frequency.value = type==="keman" ? 5.6 : 4.8; lg.gain.value = 0; lfo.connect(lg); lg.connect(o.frequency);
    let filt = ctx.createBiquadFilter();
    if(type==="keman"){ o.type = "sawtooth"; filt.type = "lowpass"; filt.frequency.value = 2600; filt.Q.value = 2;
      const f2 = ctx.createBiquadFilter(); f2.type = "peaking"; f2.frequency.value = 900; f2.gain.value = 5; o.connect(filt); filt.connect(f2); f2.connect(env); }
    else { o.type = "sine"; filt.type = "lowpass"; filt.frequency.value = 3000; o.connect(filt); filt.connect(env);
      const o2 = ctx.createOscillator(), g2 = ctx.createGain(); o2.type = "sine"; o2.frequency.value = f*2; g2.gain.value = 0.18; o2.connect(g2); g2.connect(filt); o2.start(); nodes.push(o2);
      // nefes sesi
      const nb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), nd = nb.getChannelData(0); for(let i=0;i<nd.length;i++) nd[i] = Math.random()*2-1;
      const ns = ctx.createBufferSource(); ns.buffer = nb; ns.loop = true; const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = f*1.5; bp.Q.value = 3; const ng = ctx.createGain(); ng.gain.value = 0.25;
      ns.connect(bp); bp.connect(ng); ng.connect(env); ns.start(); nodes.push(ns);
      o.__o2 = o2; o.__bp = bp; }
    o.frequency.value = f; o.start(); lfo.start();
    env.gain.exponentialRampToValueAtTime(type==="keman"?0.28:0.32, now+(type==="keman"?0.09:0.14));
    lg.gain.setValueAtTime(0, now); lg.gain.linearRampToValueAtTime(f*(type==="keman"?0.006:0.004), now+0.35);
    return {
      set(nf){ const t = ctx.currentTime; o.frequency.setTargetAtTime(nf, t, 0.02); lg.gain.setTargetAtTime(nf*(type==="keman"?0.006:0.004), t, 0.1); if(o.__o2) o.__o2.frequency.setTargetAtTime(nf*2, t, 0.02); if(o.__bp) o.__bp.frequency.setTargetAtTime(nf*1.5, t, 0.02); },
      stop(){ const t = ctx.currentTime; env.gain.cancelScheduledValues(t); env.gain.setValueAtTime(env.gain.value||0.2, t); env.gain.exponentialRampToValueAtTime(0.0001, t+0.25); nodes.forEach(n=>{ try{ n.stop(t+0.3); }catch(e){} }); }
    };
  }
  let noiseBuf = null;
  function noise(){ if(noiseBuf) return noiseBuf; noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for(let i=0;i<d.length;i++) d[i] = Math.random()*2-1; return noiseBuf; }
  function drum(kind, t, vel){
    if(!init() || muted()) return; t = t || ctx.currentTime; vel = vel==null ? 1 : vel;
    const d = dest(0.12);
    const tone = (f0, f1, dec, type, a) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type||"sine"; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t+dec*0.6); g.gain.setValueAtTime(a*vel, t); g.gain.exponentialRampToValueAtTime(0.0001, t+dec); o.connect(g); g.connect(d); o.start(t); o.stop(t+dec+0.05); };
    const nz = (type, f, q, dec, a) => { const s = ctx.createBufferSource(); s.buffer = noise(); const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = ctx.createGain(); g.gain.setValueAtTime(a*vel, t); g.gain.exponentialRampToValueAtTime(0.0001, t+dec); s.connect(fl); fl.connect(g); g.connect(d); s.start(t); s.stop(t+dec+0.05); };
    switch(kind){
      case "dum": tone(160, 70, 0.55, "sine", 0.9); nz("lowpass", 400, 1, 0.08, 0.3); break;
      case "tek": tone(820, 700, 0.12, "triangle", 0.35); nz("highpass", 3000, 0.7, 0.09, 0.5); break;
      case "ka": nz("bandpass", 2200, 1.5, 0.07, 0.6); tone(600, 520, 0.06, "triangle", 0.2); break;
      case "slap": nz("bandpass", 1500, 0.8, 0.18, 0.7); tone(400, 300, 0.12, "triangle", 0.3); break;
      case "gum": tone(110, 45, 0.8, "sine", 1); nz("lowpass", 200, 1, 0.2, 0.5); break;
      case "tak": nz("highpass", 1800, 0.8, 0.12, 0.7); tone(300, 250, 0.08, "square", 0.08); break;
      case "zil": nz("highpass", 7000, 0.5, 0.9, 0.35); [3200,4700,6100].forEach(f=>tone(f, f*0.98, 0.7, "square", 0.02)); break;
      case "def": nz("bandpass", 1200, 0.6, 0.3, 0.5); tone(220, 160, 0.2, "sine", 0.4); nz("highpass", 6000, 0.6, 0.25, 0.2); break;
      case "tik": tone(1500, 1500, 0.03, "square", 0.15); break;
      case "tok": tone(1000, 1000, 0.03, "square", 0.1); break;
    }
  }
  const INST = {
    piyano: {ad:"Piyano"},
    baglama: {ad:"Bağlama", ks:{bright:0.95, decay:0.997, vol:0.55, body:1800, double:true, wet:0.2}},
    gitar: {ad:"Gitar", ks:{bright:0.6, decay:0.996, vol:0.6, body:220, wet:0.2}},
    ud: {ad:"Ud", ks:{bright:0.5, decay:0.993, vol:0.65, body:300, double:true, wet:0.25}},
    elektro: {ad:"Elektro Bağlama", ks:{bright:0.97, decay:0.998, vol:0.42, body:1400, double:true, wet:0.15, dist:6, echo:0.28}},
    kanun: {ad:"Kanun", ks:{bright:0.9, decay:0.9965, vol:0.5, body:2600, double:true, wet:0.3}},
    org: {ad:"Org (Arabesk)", org:true},
    keman: {ad:"Keman", sus:"keman"},
    ney: {ad:"Ney", sus:"ney"},
  };
  function play(inst, f, dur, t, vel){
    if(!init() || muted() || !f) return; t = t || ctx.currentTime; dur = dur || 0.5; vel = vel==null ? 0.9 : vel;
    const I = INST[inst] || INST.piyano;
    if(I.ks) return pluck(f, dur, t, vel, I.ks);
    if(I.org) return organ(f, dur, t, vel);
    if(I.sus){ const delay = Math.max(0, (t-ctx.currentTime)*1000); setTimeout(()=>{ const h = sustained(I.sus, f); setTimeout(()=>h.stop(), dur*1000); }, delay); return; }
    piano(f, dur, t, vel);
  }
  function hold(inst, f){ if(!init() || muted()) return {set(){}, stop(){}}; const I = INST[inst]; if(I && I.sus) return sustained(I.sus, f); play(inst, f, 1.2); return {set(){}, stop(){}}; }
  const NAMES = ["Do","Do#","Re","Re#","Mi","Fa","Fa#","Sol","Sol#","La","La#","Si"], LET = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
  function freq(n){ // "C4", "D#5", "Bb3" ya da MIDI numarası
    if(typeof n==="number") return 440*Math.pow(2,(n-69)/12);
    const m = n.match(/^([A-G])([#b]?)(-?\d)$/); if(!m) return 0;
    let s = LET.indexOf(m[1]) + (m[2]==="#"?1:m[2]==="b"?-1:0);
    return 440*Math.pow(2, ((+m[3]+1)*12 + s - 69)/12);
  }
  function midi(n){ const m = n.match(/^([A-G])([#b]?)(-?\d)$/); return (+m[3]+1)*12 + LET.indexOf(m[1]) + (m[2]==="#"?1:m[2]==="b"?-1:0); }
  function name(f){ const m = Math.round(69 + 12*Math.log2(f/440)); return NAMES[((m%12)+12)%12]; }
  return {init, play, hold, drum, freq, midi, name, INST, NAMES, now:()=> (init(), ctx.currentTime)};
})();
