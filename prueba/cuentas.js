/* Cuentas del Aula Virtual: inicio de sesión, registro de accesos, notas, «Mis notas» y panel del docente.
   Se carga solo en la versión con usuarios. Usa Firebase (Auth + Firestore) o, para pruebas locales, un simulador (window.AULA_MOCK). */
(function(){
/* Docentes con acceso al panel (deben coincidir con la lista de las reglas de Firestore).
   e2oarrabalmalaga@gmail.com es la cuenta principal, por si algún docente no está. Las tutorías las lleva TUTORA. */
const DOCENTES = {
  'jmgaleote@arrabalempleo.org':    { n:'Juan' },
  'pablopedrosa@arrabalempleo.org': { n:'Pablo' },
  'a.martinez@arrabalempleo.org':   { n:'Anabel' },
  'e2oarrabalmalaga@gmail.com':     { n:'Profe' }
};
const TUTORA = 'a.martinez@arrabalempleo.org', COL_TUT = '#EF7D00';
const PROFES = Object.keys(DOCENTES);
const docente = e => DOCENTES[String(e||'').toLowerCase()] || { n:'Profe' };
const ADMIN = 'e2oarrabalmalaga@gmail.com';
const esProfe = email => PROFES.includes(String(email||'').toLowerCase());
const DOM = 'alumnos.aula-e2o.es';
const XLSX_URL = 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';

/* ---------- utilidades ---------- */
const $ = s => document.querySelector(s);
const h = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normUsuario = u => String(u||'').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\s+/g,'.').replace(/[^a-z0-9.]/g,'').replace(/\.+/g,'.').replace(/^\.|\.$/g,'');
const MES = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const fFecha = d => d ? `${d.getDate()} ${MES[d.getMonth()]} ${d.getFullYear()}` : '—';
const fHora = d => d ? d.toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'}) : '';
const fCorta = d => d ? `${d.getDate()} ${MES[d.getMonth()]}` : '';
function hace(d){
  if (!d) return 'nunca';
  const m = Math.round((Date.now() - d.getTime())/60000);
  if (m < 2) return 'ahora mismo'; if (m < 60) return `hace ${m} min`;
  const hh = Math.round(m/60); if (hh < 24) return `hace ${hh} h`;
  const dd = Math.round(hh/24); if (dd === 1) return 'ayer'; if (dd < 30) return `hace ${dd} días`;
  return fFecha(d);
}
const nota1 = n => (Math.round(n*10)/10).toLocaleString('es-ES');
const media = arr => arr.length ? arr.reduce((a,b)=>a+b,0)/arr.length : null;
function claseNota(n){ return n == null ? '' : n >= 7 ? 'bien' : n >= 5 ? 'justo' : 'mal'; }

/* ---------- conexión: Firebase ---------- */
function backendFirebase(){
  firebase.initializeApp(FIREBASE_CONFIG);
  const auth = firebase.auth(), db = firebase.firestore();
  const FV = firebase.firestore.FieldValue, TS = () => FV.serverTimestamp();
  const fecha = x => x && x.toDate ? x.toDate() : (x || null);
  let aviso = null, visita = null;
  async function cuentaNueva(usuario, pass){
    const sec = firebase.apps.find(a => a.name === 'secundaria') || firebase.initializeApp(FIREBASE_CONFIG, 'secundaria');
    const email = `${usuario}.${Math.random().toString(36).slice(2,7)}@${DOM}`;
    const c = await sec.auth().createUserWithEmailAndPassword(email, pass);
    await sec.auth().signOut();
    return { uid: c.user.uid, email };
  }
  const col = u => db.collection('alumnos').doc(u);
  return {
    estado(cb){
      auth.onAuthStateChanged(async u => {
        if (!u){ const m = aviso; aviso = null; return cb(null, m); }
        if (esProfe(u.email)) return cb({ admin:true, nombre:docente(u.email).n, email:u.email });
        try{
          const q = await db.collection('alumnos').where('uid','==',u.uid).where('activo','==',true).limit(1).get();
          if (q.empty) throw new Error('sin-alta');
          cb({ admin:false, usuario:q.docs[0].id, nombre:q.docs[0].data().nombre, caraHecha: !!q.docs[0].data().caraHecha });
        }catch(e){ console.warn(e); aviso = 'Tu usuario ya no está activo. Habla con tu profe.'; await auth.signOut(); }
      });
    },
    async entrar(usuario, pass){
      let email = usuario.trim();
      if (!email.includes('@')){
        const d = await db.collection('logins').doc(normUsuario(usuario)).get();
        if (!d.exists) { const e = new Error('nouser'); e.code = 'nouser'; throw e; }
        email = d.data().email;
      }
      await auth.signInWithEmailAndPassword(email, pass);
    },
    salir(){ return auth.signOut(); },
    async visitaInicio(u){
      visita = col(u).collection('visitas').doc();
      const b = db.batch();
      b.update(col(u), { ultimoAcceso: TS(), accesos: FV.increment(1) });
      b.set(visita, { inicio: TS(), ultimo: TS(), min: 0 });
      await b.commit();
    },
    latido(min){ if (visita) return visita.update({ ultimo: TS(), min }); },
    guardarIntento(u, o){ return col(u).collection('intentos').add({ ...o, fecha: TS() }); },
    async citas(u){ const q = await col(u).collection('citas').orderBy('fecha').get(); return q.docs.map(d => ({ id:d.id, ...d.data(), fecha: fecha(d.data().fecha) })); },
    crearCita(u, c){ return col(u).collection('citas').add({ ...c, estado:'activa', creada: TS(), creadaPor: (auth.currentUser||{}).email || '' }); },
    cancelarCita(u, id){ return col(u).collection('citas').doc(id).update({ estado:'cancelada', cancelada: TS() }); },
    editarCita(u, id, c){ return col(u).collection('citas').doc(id).update({ ...c, cambiada: TS(), avisoCreada: false, avisoDiaAntes: false }); },
    borrarCita(u, id){ return col(u).collection('citas').doc(id).delete(); },
    crearDifusion(d){ return db.collection('ajustes').doc('difusion-' + Date.now()).set({ tipo:'difusion', ...d, estado:'pendiente', creado: TS(), por: (auth.currentUser||{}).email || '' }); },
    async difusiones(){ const q = await db.collection('ajustes').get(); return q.docs.filter(d => d.data().tipo === 'difusion').map(d => ({ id:d.id, ...d.data(), creado: fecha(d.data().creado), enviado: fecha(d.data().enviado) })).sort((a,b) => (b.creado||0) - (a.creado||0)); },
    async activarAvisos(u){
      const reg = await navigator.serviceWorker.register(window.AULA_SW_AVISOS || 'sw-avisos.js', { scope: './' });
      await navigator.serviceWorker.ready;
      const token = await firebase.messaging().getToken({ vapidKey: FIREBASE_VAPID, serviceWorkerRegistration: reg });
      if (!token) throw new Error('sin-token');
      const b = db.batch();
      b.set(col(u).collection('avisos').doc(token), { token, fecha: TS(), movil: navigator.userAgent.slice(0, 200) });
      b.update(col(u), { avisos: true });
      await b.commit();
      return token;
    },
    async intentos(u){ const q = await col(u).collection('intentos').orderBy('fecha').get(); return q.docs.map(d => ({ ...d.data(), fecha: fecha(d.data().fecha) || new Date() })); },
    async visitas(u){ const q = await col(u).collection('visitas').orderBy('inicio','desc').limit(300).get(); return q.docs.map(d => ({ ...d.data(), inicio: fecha(d.data().inicio), ultimo: fecha(d.data().ultimo) })); },
    async alumnos(){ const q = await db.collection('alumnos').get(); return q.docs.map(d => ({ usuario:d.id, ...d.data(), ultimoAcceso: fecha(d.data().ultimoAcceso), creado: fecha(d.data().creado), waEnviado: fecha(d.data().waEnviado) })); },
    async crear(nombre, usuario, pass, tel, grupo, centro){
      const l = db.collection('logins').doc(usuario);
      if ((await l.get()).exists) { const e = new Error('existe'); e.code = 'existe'; throw e; }
      const c = await cuentaNueva(usuario, pass);
      const b = db.batch();
      b.set(l, { email: c.email });
      b.set(col(usuario), { nombre, uid: c.uid, email: c.email, activo: true, creado: TS(), accesos: 0, ultimoAcceso: null, tel: tel || '', pass, grupo: grupo || 'escuela', centro: centro || '' });
      await b.commit();
    },
    async cambiarPass(usuario, pass){
      const c = await cuentaNueva(usuario, pass);
      const b = db.batch();
      b.update(col(usuario), { uid: c.uid, email: c.email, pass, waEnviado: null });
      b.set(db.collection('logins').doc(usuario), { email: c.email });
      await b.commit();
    },
    activo(usuario, si){ return col(usuario).update({ activo: si }); },
    marcarWa(usuario){ return col(usuario).update({ waEnviado: TS() }); },
    ponerTel(usuario, tel){ return col(usuario).update({ tel }); },
    ponerFotos(usuario, fotos){ return col(usuario).update({ fotos }); },
    ponerGrupo(usuario, grupo){ return col(usuario).update({ grupo }); },
    ponerCentro(usuario, centro){ return col(usuario).update({ centro }); },
    async miFoto(usuario, cara){ await db.collection('caras').doc(usuario).set({ cara }); await col(usuario).update({ caraHecha: true }); },
    ponerCara(usuario, cara){ const d = db.collection('caras').doc(usuario); return cara ? d.set({ cara }) : d.delete(); },
    async caras(){ const q = await db.collection('caras').get(); const m = {}; q.docs.forEach(d => m[d.id] = d.data().cara); return m; },
    async borrar(usuario){
      for (const sub of ['intentos','visitas']){
        const q = await col(usuario).collection(sub).get();
        for (let i = 0; i < q.docs.length; i += 400){ const b = db.batch(); q.docs.slice(i, i+400).forEach(d => b.delete(d.ref)); await b.commit(); }
      }
      const b = db.batch(); b.delete(col(usuario)); b.delete(db.collection('logins').doc(usuario)); b.delete(db.collection('caras').doc(usuario)); await b.commit();
    }
  };
}

/* ---------- simulador para pruebas locales (sin servidor) ---------- */
function backendSimulado(){
  const K = 'aula-sim';
  const lee = () => { try{ const s = JSON.parse(localStorage.getItem(K)); if (s) return s; }catch(e){} return { cuentas:{}, alumnos:{}, sesion:null }; };
  let S = lee();
  const guarda = () => localStorage.setItem(K, JSON.stringify(S));
  const fix = o => { for (const k of ['fecha','inicio','ultimo','ultimoAcceso','creado','waEnviado']) if (o[k]) o[k] = new Date(o[k]); return o; };
  let cbE = null, visita = null;
  const avisa = () => { const u = S.sesion; if (!u) return cbE(null); if (esProfe(u)) return cbE({ admin:true, nombre:docente(u).n, email:u });
    const a = Object.entries(S.alumnos).find(([k,v]) => v.email === u && v.activo); if (!a) { S.sesion = null; guarda(); return cbE(null, 'Tu usuario ya no está activo. Habla con tu profe.'); }
    cbE({ admin:false, usuario:a[0], nombre:a[1].nombre, caraHecha: !!a[1].caraHecha }); };
  const espera = () => new Promise(r => setTimeout(r, 120));
  return {
    estado(cb){ cbE = cb; setTimeout(avisa, 100); },
    async entrar(usuario, pass){ await espera(); let email = usuario.trim();
      if (!email.includes('@')){ const a = S.alumnos[normUsuario(usuario)]; if (!a) { const e = new Error(); e.code = 'nouser'; throw e; } email = a.email; }
      if (esProfe(email) ? pass !== 'admin123' : (S.cuentas[email] !== pass)) { const e = new Error(); e.code = 'auth/invalid-credential'; throw e; }
      S.sesion = email; guarda(); avisa(); },
    async salir(){ S.sesion = null; guarda(); avisa(); },
    async visitaInicio(u){ const a = S.alumnos[u]; a.accesos = (a.accesos||0)+1; a.ultimoAcceso = new Date(); a.visitas = a.visitas || []; visita = { inicio:new Date(), ultimo:new Date(), min:0 }; a.visitas.push(visita); guarda(); },
    async latido(min){ if (visita){ visita.ultimo = new Date(); visita.min = min; guarda(); } },
    async activarAvisos(u){ await espera(); S.alumnos[u].avisos = true; guarda(); return 'token-simulado'; },
    async citas(u){ await espera(); S = lee(); return (S.alumnos[u].citas || []).map((c,i) => fix({ id:String(i), ...c })).filter(c => !c.borrada).sort((a,b)=>a.fecha-b.fecha); },
    async crearCita(u, c){ await espera(); const a = S.alumnos[u]; (a.citas = a.citas || []).push({ ...c, estado:'activa', creadaPor:S.sesion }); guarda(); },
    async cancelarCita(u, id){ await espera(); S.alumnos[u].citas[+id].estado = 'cancelada'; guarda(); },
    async editarCita(u, id, c){ await espera(); Object.assign(S.alumnos[u].citas[+id], c, { cambiada:new Date() }); guarda(); },
    async borrarCita(u, id){ await espera(); S.alumnos[u].citas[+id].borrada = true; guarda(); },
    async crearDifusion(d){ await espera(); S = lee(); (S.difusion = S.difusion || []).push({ ...d, estado:'pendiente', creado:new Date() }); guarda(); },
    async difusiones(){ await espera(); S = lee(); return (S.difusion || []).map(d => ({ ...d, creado:new Date(d.creado) })).reverse(); },
    async guardarIntento(u, o){ await espera(); const a = S.alumnos[u]; (a.intentos = a.intentos || []).push({ ...o, fecha:new Date() }); guarda(); },
    async intentos(u){ await espera(); S = lee(); return (S.alumnos[u].intentos || []).map(fix); },
    async visitas(u){ await espera(); S = lee(); return (S.alumnos[u].visitas || []).map(fix).reverse(); },
    async alumnos(){ await espera(); S = lee(); return Object.entries(S.alumnos).map(([k,v]) => fix({ usuario:k, ...v, intentos:undefined, visitas:undefined })); },
    async crear(nombre, usuario, pass, tel, grupo, centro){ await espera(); if (S.alumnos[usuario]) { const e = new Error(); e.code = 'existe'; throw e; }
      const email = `${usuario}.x@${DOM}`; S.cuentas[email] = pass; S.alumnos[usuario] = { nombre, email, uid:email, activo:true, creado:new Date(), accesos:0, ultimoAcceso:null, tel:tel||'', pass, grupo:grupo||'escuela', centro:centro||'' }; guarda(); },
    async cambiarPass(usuario, pass){ await espera(); S.cuentas[S.alumnos[usuario].email] = pass; Object.assign(S.alumnos[usuario], { pass, waEnviado:null }); guarda(); },
    async activo(usuario, si){ S.alumnos[usuario].activo = si; guarda(); },
    async marcarWa(usuario){ S.alumnos[usuario].waEnviado = new Date(); guarda(); },
    async ponerTel(usuario, tel){ S.alumnos[usuario].tel = tel; guarda(); },
    async ponerFotos(usuario, fotos){ S.alumnos[usuario].fotos = fotos; guarda(); },
    async ponerGrupo(usuario, grupo){ S.alumnos[usuario].grupo = grupo; guarda(); },
    async ponerCentro(usuario, centro){ S.alumnos[usuario].centro = centro; guarda(); },
    async miFoto(usuario, cara){ await espera(); S = lee(); S.caras = S.caras || {}; S.caras[usuario] = cara; S.alumnos[usuario].caraHecha = true; guarda(); },
    async ponerCara(usuario, cara){ S.caras = S.caras || {}; if (cara) S.caras[usuario] = cara; else delete S.caras[usuario]; guarda(); },
    async caras(){ await espera(); S = lee(); return { ...(S.caras || {}) }; },
    async borrar(usuario){ delete S.alumnos[usuario]; guarda(); }
  };
}

const B = window.AULA_MOCK ? backendSimulado() : backendFirebase();
let yo = null;

/* ---------- estilos ---------- */
const CSS = `
.cu-login{position:fixed;inset:0;z-index:300;display:flex;align-items:center;justify-content:center;padding:24px 18px;background:linear-gradient(160deg,#F28A14 0%,#E86F00 55%,#C95E00 100%);overflow:auto}
.cu-login::before{content:"";position:absolute;right:-90px;top:-90px;width:300px;height:300px;border-radius:50%;background:rgba(255,255,255,.12)}
.cu-login::after{content:"";position:absolute;left:-70px;bottom:-80px;width:220px;height:220px;border-radius:50%;background:rgba(255,255,255,.08)}
.cu-caja{position:relative;z-index:1;width:100%;max-width:380px;background:#fff;color:#1A1C2B;border-radius:24px;padding:26px 22px 22px;box-shadow:0 20px 50px rgba(0,0,0,.22)}
.cu-lgs{display:flex;align-items:center;justify-content:center;gap:14px;margin-bottom:14px}
.cu-lgs img:first-child{width:46px;height:46px;border-radius:50%}
.cu-lgs img:last-child{height:38px;width:auto}
.cu-caja h1{font-family:var(--titulo);font-weight:400;font-size:34px;letter-spacing:.5px;text-align:center;margin:4px 0 2px;color:#16357F;text-transform:uppercase}
.cu-caja .sub{text-align:center;color:#5E6175;margin:0 0 18px;font-size:14px}
.cu-campo{display:block;margin:0 0 12px}
.cu-campo span{display:block;font-size:13px;font-weight:600;margin:0 0 5px;color:#1A1C2B}
.cu-campo input{width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:12px 14px;border:2px solid #E3E0DB;border-radius:14px;background:#FFF9F2;color:#1A1C2B;outline:none}
.cu-campo input:focus{border-color:#EF7D00;background:#fff}
.cu-pass{position:relative}
.cu-pass button{position:absolute;right:6px;top:50%;transform:translateY(-50%);border:0;background:none;color:#B35A00;font:inherit;font-size:13px;font-weight:600;padding:8px;cursor:pointer}
.cu-entrar{width:100%;margin-top:6px;border:0;border-radius:999px;padding:14px;font:inherit;font-weight:700;font-size:16px;color:#fff;background:#16357F;cursor:pointer}
.cu-entrar:disabled{opacity:.6}
.cu-err{min-height:20px;margin:10px 0 0;color:#D3343C;font-size:14px;text-align:center}
.cu-ayuda{margin:12px 0 0;font-size:13px;color:#5E6175;text-align:center}
.cu-cargando{color:#fff;font-weight:600;position:relative;z-index:1}
.cu-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:var(--surface);color:var(--ink);border-radius:18px;padding:10px 12px 10px 16px;margin:0 0 14px;box-shadow:0 2px 10px rgba(0,0,0,.08)}
.cu-bar b{flex:1;min-width:120px;font-weight:600}
.cu-bar a,.cu-bar button{border:0;border-radius:999px;padding:8px 14px;font:inherit;font-size:14px;font-weight:600;text-decoration:none;cursor:pointer}
.cu-bar a{background:#16357F;color:#fff}
.cu-bar button{background:transparent;color:var(--muted);padding:8px 6px}
.cu-av{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:#16357F;color:#fff;border-radius:18px;padding:12px 14px;margin:0 0 14px;font-size:14px;font-weight:500}
.cu-av span{flex:1;min-width:180px}
.cu-av .cu-btn{background:#EF7D00}
p.cu-av{display:block}
.cu-av-foto{background:linear-gradient(135deg,#E86F00,#F59A2A)}
.cu-av-foto .cu-btn{background:#fff;cursor:pointer}
.cu-av-foto .cu-btn{color:#B35A00}
.cu-aviso{position:relative;background:var(--surface);color:var(--ink);border-left:6px solid #EF7D00;border-radius:18px;padding:12px 16px;margin:0 0 14px;box-shadow:0 2px 10px rgba(0,0,0,.08)}
.cu-aviso p{margin:0;font-size:14.5px}
.cu-nuevo{float:right;margin-left:8px;font-size:11px;letter-spacing:.5px;text-transform:uppercase;background:#EF7D00;color:#fff;border-radius:999px;padding:3px 9px}
.cu-tg td{vertical-align:top}.cu-tg td:first-child{width:42%}
.cu-wa{display:inline-flex;align-items:center;gap:7px;border-radius:999px;padding:10px 16px;font:inherit;font-weight:700;font-size:14px;text-decoration:none;background:#25D366;color:#fff;box-shadow:0 3px 10px rgba(37,211,102,.35);transition:background .2s}
.cu-wa:hover{background:#1EBE5A}
.cu-wa.peq{padding:7px 11px;font-size:12.5px;gap:5px}
.cu-wa.ok{background:#16357F;box-shadow:none}
.cu-wa.ok svg{display:none}
.cu-wa.ok span::before{content:'✓ '}
.cu-cards{display:grid;gap:14px;margin:0 0 14px}
@media (min-width:760px){.cu-cards{grid-template-columns:1fr 1fr;align-items:start}}
.cu-card{background:var(--surface);color:var(--ink);border-radius:22px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,.08)}
.cu-card-h{display:flex;align-items:center;gap:12px;padding:16px 18px;color:#fff}
.cu-card.al .cu-card-h{background:linear-gradient(135deg,#16357F,#2C55C8)}
.cu-card.tu .cu-card-h{background:linear-gradient(135deg,#E86F00,#F59A2A)}
.cu-card-h .ic{flex:none;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;font-size:24px;background:rgba(255,255,255,.22)}
.cu-card-h h2{margin:0;font-size:20px;color:#fff}
.cu-card-h small{display:block;font-size:13px;opacity:.9;margin-top:2px}
.cu-card > :not(.cu-card-h){margin-left:16px;margin-right:16px}
.cu-card > :last-child{margin-bottom:16px}
.cu-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));gap:10px;margin-top:14px}
.cu-tile{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 8px;border-radius:16px;border:2px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;text-align:center;line-height:1.2}
.cu-tile b{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;font-size:19px}
.cu-card.al .cu-tile b{background:color-mix(in srgb,#16357F 12%,transparent);color:#16357F}
.cu-card.tu .cu-tile b{background:color-mix(in srgb,#EF7D00 15%,transparent);color:#B35A00}
.cu-card.al .cu-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
.cu-card.al .cu-tile[style*="--g"] b{background:color-mix(in srgb,var(--g) 14%,transparent);color:var(--g)}
.cu-card.al .cu-tile[style*="--g"]:hover{border-color:var(--g)}
.cu-card.al .cu-tile[style*="--g"]{flex-direction:row;justify-content:flex-start;text-align:left;padding:10px 12px}
.cu-card.al .cu-tile[style*="--g"] b{flex:none;width:32px;height:32px;font-size:16px}
.cu-mini{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.cu-mini > *{display:inline-flex;align-items:center;gap:5px;font:inherit;font-size:12.5px;font-weight:700;border:1.5px solid var(--line);background:var(--surface);color:var(--ink);border-radius:999px;padding:5px 10px;cursor:pointer;text-decoration:none}
.cu-mini > *:hover{border-color:#EF7D00}
.cu-mini .cu-wa-mini{border-color:#25D366;color:#128C4A}
.cu-mini .rojo{color:#C0392B}
.cu-fg2{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:10px}
.cu-fg2 label{margin:0}
.cu-grcab{margin:0 0 4px;padding:10px 12px;border-radius:12px;font-size:14.5px;background:color-mix(in srgb,var(--g) 11%,transparent);color:var(--g)}
.cu-card.al .cu-tile:hover{border-color:#16357F}.cu-card.tu .cu-tile:hover{border-color:#EF7D00}
.cu-card h3{font-size:14px;color:var(--muted);margin:16px 0 8px;font-weight:600}
.cu-card.ca{grid-column:1/-1}
.cu-card.av{grid-column:1/-1}
.cu-card.av .cu-card-h{background:linear-gradient(135deg,#0E7A4E,#1FA866)}
.cu-card.av .cu-tile b{background:color-mix(in srgb,#1FA866 15%,transparent);color:#0E7A4E}
.cu-card.av .cu-tiles{grid-template-columns:minmax(0,1fr)}
.cu-dif-item{border-left:4px solid #1FA866;background:color-mix(in srgb,#1FA866 7%,transparent);border-radius:10px;padding:8px 12px;margin:0 0 8px}
.cu-dif-item small{display:block;color:var(--muted);font-size:12.5px}
.cu-dif-item p{margin:4px 0 0;font-size:14px}
.cu-pf-fil{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}
.cu-pf-fil button{font:inherit;font-size:14px;font-weight:700;border:2px solid var(--k);background:none;color:var(--ink);border-radius:999px;padding:8px 14px;cursor:pointer}
.cu-pf-fil button b{display:inline-block;min-width:22px;padding:0 6px;border-radius:999px;background:color-mix(in srgb,var(--k) 15%,transparent);color:var(--k)}
.cu-pf-fil button.on{background:var(--k);color:#fff}.cu-pf-fil button.on b{background:rgba(255,255,255,.25);color:#fff}
.cu-pf-row{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:14px;margin:0 0 6px;border-left:6px solid #8A8F98;background:color-mix(in srgb,#8A8F98 7%,transparent)}
.cu-pf-row.si{border-left-color:#1E8E3E;background:color-mix(in srgb,#1E8E3E 8%,transparent)}
.cu-pf-row.no{border-left-color:#C62828;background:color-mix(in srgb,#C62828 10%,transparent)}
.cu-pf-row > a{flex:1;min-width:0;display:flex;align-items:center;gap:10px;color:var(--ink);text-decoration:none;font-weight:700}
.cu-pf-row > a span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cu-pf-row .av{flex:none;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:#16357F;color:#fff;font-weight:700;object-fit:cover}
.cu-pf-seg{flex:none;display:flex;gap:4px}
.cu-pf-seg button{font:inherit;font-size:15px;line-height:1;border:1.5px solid var(--line);background:var(--surface);border-radius:999px;width:36px;height:34px;cursor:pointer;filter:grayscale(1);opacity:.6}
.cu-pf-seg button.on{filter:none;opacity:1}
.cu-pf-seg button.on{border-color:var(--k);background:var(--k);color:#fff}
.cu-fotos{display:flex;flex-wrap:wrap;gap:8px}
.cu-fotos button{font:inherit;font-weight:700;font-size:14px;border:2px solid var(--line);background:var(--surface);color:var(--ink);border-radius:999px;padding:9px 16px;cursor:pointer}
.cu-fotos button.on{border-color:var(--k);background:var(--k);color:#fff}
.cu-fb{font-style:normal;font-size:11.5px;font-weight:700;color:var(--k);border:1.5px solid var(--k);border-radius:999px;padding:1px 7px;white-space:nowrap;vertical-align:1px}
.cu-card.ca .cu-card-h{background:linear-gradient(135deg,#2E2A6B,#4B3FA8)}
.cal-nav{display:flex;align-items:center;gap:8px;margin:14px 0 10px}
.cal-nav b{flex:1;text-align:center;font-size:17px}
.cal-nav button{border:0;background:color-mix(in srgb,#4B3FA8 12%,transparent);color:#2E2A6B;font:inherit;font-weight:700;font-size:18px;border-radius:12px;min-width:40px;height:38px;cursor:pointer}
.cal-nav .hoyb{font-size:13px;padding:0 12px}
.cal-fil{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}
.cal-fil button{border:2px solid var(--k);background:color-mix(in srgb,var(--k) 14%,transparent);color:var(--ink);font:inherit;font-size:12px;font-weight:600;border-radius:999px;padding:4px 10px;cursor:pointer}
.cal-fil button.off{background:none;border-color:var(--line);color:var(--muted);text-decoration:line-through}
.cal-g{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px}
.cal-dh{text-align:center;font-size:12px;font-weight:700;color:var(--muted);padding:2px 0}
.cal-d{display:flex;flex-direction:column;gap:2px;align-items:stretch;text-align:left;min-height:74px;padding:4px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink);font:inherit;cursor:pointer;overflow:hidden}
.cal-d .n{font-size:12.5px;font-weight:700;line-height:1.3}
.cal-d.fuera{opacity:.35;cursor:default}
.cal-d.hoy .n{background:#4B3FA8;color:#fff;border-radius:999px;width:22px;text-align:center}
.cal-d.sel{border:2px solid #4B3FA8;padding:3px}
.cal-d i{display:block;font-style:normal;font-size:10.5px;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-left:3px solid var(--k);background:color-mix(in srgb,var(--k) 13%,transparent);border-radius:4px;padding:1px 3px}
.cal-d i.hab{opacity:.55}
.cal-d em{font-size:10px;color:var(--muted);font-style:normal}
@media (min-width:760px){.cal-d{min-height:96px;padding:6px}.cal-d i{font-size:12px}}
.cal-det{margin:14px 0 0}
.cal-det h3{margin:0 0 8px!important;color:var(--ink)!important;font-size:15px!important}
.cal-ev{display:flex;gap:10px;align-items:baseline;border-left:5px solid var(--k);background:color-mix(in srgb,var(--k) 8%,transparent);border-radius:10px;padding:8px 10px;margin:0 0 8px;color:var(--ink);text-decoration:none}
.cal-ev > b{flex:none;font-size:13px;min-width:58px}
.cal-ev span > b{font-size:15px;display:block}
.cal-ev small{display:block;color:var(--muted);font-size:12.5px;margin-top:2px}
.cal-ev.hab{opacity:.7}
.cu-card.tu .cu-cita{border-left-color:#EF7D00;background:color-mix(in srgb,#EF7D00 7%,transparent)}
.cu-cita{border-left:5px solid #16357F;background:color-mix(in srgb,#16357F 6%,transparent);border-radius:12px;padding:10px 12px;margin:0 0 10px}
.cu-cita small{display:block;color:var(--muted);font-size:12.5px;margin-top:2px}
.cu-cita p{margin:6px 0 0;font-size:14px}
.cu-cita.canc{opacity:.6;border-left-color:#999}.cu-cita.pas{opacity:.65}
.cu-cita .cu-btns{margin-top:8px}
.cu-citas-b{display:block;text-decoration:none;color:#fff;background:linear-gradient(135deg,#16357F,#2C55C8);border-radius:18px;padding:12px 16px;margin:0 0 14px;box-shadow:0 4px 14px rgba(22,53,127,.25)}
.cu-citas-b b{display:block;font-size:15.5px}
.cu-citas-b span{display:block;font-size:13px;opacity:.9;margin-top:3px}
.cu-nota{margin:14px auto 0;padding:10px 14px;border-radius:14px;background:color-mix(in srgb,var(--c) 10%,transparent);font-weight:600}
.cu-nota a{color:inherit}
.cu-sec{background:var(--surface);color:var(--ink);border-radius:20px;padding:16px;margin:0 0 14px;box-shadow:0 2px 10px rgba(0,0,0,.06)}
.cu-sec h2{font-size:18px;margin:0 0 10px}
.cu-sec h3{font-size:15px;margin:14px 0 6px;color:var(--muted);font-weight:600}
.cu-medias{display:flex;gap:8px;flex-wrap:wrap}
.cu-medias div{flex:1;min-width:92px;border-radius:14px;padding:10px;background:color-mix(in srgb,var(--c) 12%,transparent);text-align:center}
.cu-medias b{display:block;font-size:24px}
.cu-medias small{font-size:12px;color:var(--muted)}
.cu-act{border-top:1px solid var(--line)}
.cu-act summary{list-style:none;color:inherit;outline:none;display:flex;align-items:center;gap:10px;padding:10px 0;cursor:pointer}
.cu-act summary::-webkit-details-marker{display:none}
.cu-act summary span{flex:1;min-width:0}
.cu-act summary small{display:block;color:var(--muted);font-size:12px}
.cu-n{flex:none;min-width:46px;text-align:center;font-weight:700;border-radius:12px;padding:6px 8px;background:#eee;color:#1A1C2B}
.cu-n.bien{background:#D9F2E3;color:#0E5C33}.cu-n.justo{background:#FFF0CC;color:#7A5200}.cu-n.mal{background:#FBDADB;color:#8E1D22}
.cu-hist{display:flex;flex-wrap:wrap;gap:6px;padding:0 0 12px}
.cu-hist span{font-size:12px;border-radius:10px;padding:5px 8px;background:color-mix(in srgb,var(--ink) 6%,transparent)}
.cu-hist span b{font-size:14px;margin-right:4px}
.cu-vacio{color:var(--muted);margin:4px 0}
.cu-btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.cu-btn{border:0;border-radius:999px;padding:10px 16px;font:inherit;font-weight:600;font-size:14px;cursor:pointer;background:#16357F;color:#fff;text-decoration:none}
.cu-btn.sec{background:color-mix(in srgb,var(--ink) 8%,transparent);color:var(--ink)}
.cu-btn.peligro{background:#FBDADB;color:#8E1D22}
.cu-btn:disabled{opacity:.6}
.cu-alu{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid var(--line);color:inherit;text-decoration:none}
.cu-alu:first-of-type{border-top:0}
.cu-alu .av{flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:#16357F;color:#fff;font-weight:700;object-fit:cover}
.cu-cara-cab{position:relative;z-index:1;width:84px;height:84px;margin:0 0 10px;border-radius:50%;object-fit:cover;border:3px solid rgba(255,255,255,.85);display:grid;place-items:center;background:rgba(255,255,255,.2);color:#fff;font-size:34px;font-weight:700}
.cu-cara-box{display:flex;gap:14px;align-items:center;flex-wrap:wrap}
.cu-cara-g{flex:none;width:96px;height:96px;border-radius:50%;object-fit:cover;display:grid;place-items:center;background:#16357F;color:#fff;font-size:38px;font-weight:700}
.cu-cara-box > div{flex:1;min-width:180px}
.cu-cara-box .cu-btns{flex-direction:column;align-items:flex-start}
.cu-btns label.cu-btn{cursor:pointer}
.cu-alu.baja{opacity:.55}
.cu-alu span{flex:1;min-width:0}
.cu-alu small{display:block;color:var(--muted);font-size:12px}
.cu-form{display:grid;gap:10px;margin-top:10px}
.cu-form label span{display:block;font-size:13px;font-weight:600;margin-bottom:4px}
.cu-form input{width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:10px 12px;border:2px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink)}
.cu-ok{border-radius:14px;padding:12px 14px;background:#D9F2E3;color:#0E5C33;margin-top:10px}
.cu-ok code{font-size:16px;font-weight:700}
.cu-msg{font-size:14px;margin:8px 0 0;color:var(--muted)}
.cu-msg.err{color:var(--bad)}
.cu-tabla{width:100%;border-collapse:collapse;font-size:14px}
.cu-tabla td{padding:7px 4px;border-top:1px solid var(--line)}
.cu-tabla td:last-child{text-align:right;color:var(--muted)}
`;

/* ---------- pantalla de entrada ---------- */
function pantallaLogin(aviso){
  let el = $('#cu-login');
  if (!el){ el = document.createElement('div'); el.id = 'cu-login'; el.className = 'cu-login'; document.body.appendChild(el); }
  document.documentElement.style.overflow = 'hidden';
  el.innerHTML = `<form class="cu-caja" id="cu-f" autocomplete="on">
      <div class="cu-lgs"><img src="logos/e2o.jpg" alt="E2O"><img src="logos/arrabal.png" alt="Arrabal AID"></div>
      <h1>Aula Virtual</h1><p class="sub">Escuela de Segunda Oportunidad · Málaga</p>
      <label class="cu-campo"><span>Usuario</span><input id="cu-u" name="username" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" required></label>
      <label class="cu-campo"><span>Contraseña</span><div class="cu-pass"><input id="cu-p" name="password" type="password" autocomplete="current-password" required><button type="button" id="cu-ver">Ver</button></div></label>
      <button class="cu-entrar" id="cu-go">Entrar</button>
      <p class="cu-err" id="cu-err">${h(aviso||'')}</p>
      <p class="cu-ayuda">Solo tienes que entrar una vez en cada móvil.<br>¿No tienes usuario o se te ha olvidado la contraseña? Pídeselo a tu profe.</p>
    </form>`;
  $('#cu-ver').onclick = () => { const p = $('#cu-p'); const v = p.type === 'password'; p.type = v ? 'text' : 'password'; $('#cu-ver').textContent = v ? 'Ocultar' : 'Ver'; };
  $('#cu-f').onsubmit = async e => {
    e.preventDefault();
    const go = $('#cu-go'), err = $('#cu-err');
    go.disabled = true; go.textContent = 'Entrando…'; err.textContent = '';
    try{ await B.entrar($('#cu-u').value, $('#cu-p').value); }
    catch(x){
      const c = x.code || '';
      err.textContent = c === 'nouser' ? 'Ese usuario no existe. Revisa cómo se escribe.'
        : /wrong-password|invalid-credential|invalid-login|user-not-found|invalid-email/.test(c) ? 'La contraseña no es correcta.'
        : /too-many/.test(c) ? 'Demasiados intentos. Espera unos minutos y vuelve a probar.'
        : /network/.test(c) ? 'No hay conexión a internet.' : 'No se ha podido entrar. Inténtalo otra vez.';
      go.disabled = false; go.textContent = 'Entrar';
    }
  };
}
function pantallaCargando(){
  let el = $('#cu-login');
  if (!el){ el = document.createElement('div'); el.id = 'cu-login'; el.className = 'cu-login'; document.body.appendChild(el); }
  el.innerHTML = '<p class="cu-cargando">Cargando el aula…</p>';
}
function quitarLogin(){ const el = $('#cu-login'); if (el) el.remove(); document.documentElement.style.overflow = ''; }

/* ---------- tiempo en el aula ---------- */
let seg = 0, reloj = null, oculto = null;
function empiezaVisita(){
  seg = 0; clearInterval(reloj);
  B.visitaInicio(yo.usuario).catch(e => console.warn('visita', e));
  reloj = setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    seg += 30;
    if (seg % 60 === 0) Promise.resolve(B.latido(Math.round(seg/60))).catch(()=>{});
  }, 30000);
}
document.addEventListener('visibilitychange', () => {
  if (!yo || yo.admin) return;
  if (document.visibilityState === 'hidden'){ oculto = Date.now(); Promise.resolve(B.latido(Math.round(seg/60))).catch(()=>{}); }
  else if (oculto && Date.now() - oculto > 30*60000){ oculto = null; empiezaVisita(); }
});

/* ---------- actividades y notas ---------- */
function infoActividad(id){
  const J = JUEGOS[id] || {};
  const tema = Object.keys(TEMAS).find(k => TEMAS[k].juego === id) || '';
  const T = tema ? TEMAS[tema] : null;
  return { actividad:id, tipo: /^(mi-)?reto-/.test(id) ? 'reto' : 'juego', titulo: J.titulo || id, ambito: J.ambito || '',
    tema, temaTitulo: T ? T.titulo : '', area: T ? T.area : (J.materia || ''), clase: T ? T.clase : null };
}
function agrupa(intentos){
  const acts = {};
  intentos.forEach(i => {
    const a = acts[i.actividad] || (acts[i.actividad] = { ...i, lista:[] });
    a.lista.push(i); Object.assign(a, { titulo:i.titulo, tema:i.tema, temaTitulo:i.temaTitulo, area:i.area, clase:i.clase, ambito:i.ambito, tipo:i.tipo });
  });
  Object.values(acts).forEach(a => { a.lista.sort((x,y)=>x.fecha-y.fecha); a.mejor = Math.max(...a.lista.map(x=>x.nota)); a.ultima = a.lista[a.lista.length-1]; });
  return Object.values(acts);
}
function resumen(intentos){
  const acts = agrupa(intentos);
  const amb = {};
  AMBITOS.slice(0,3).forEach(A => { const xs = acts.filter(a => a.ambito === A.id); amb[A.id] = { A, acts:xs, media: media(xs.map(a=>a.mejor)) }; });
  return { acts, amb, general: media(acts.map(a=>a.mejor)) };
}
function notasHTML(intentos, vacio){
  const R = resumen(intentos);
  if (!R.acts.length) return `<section class="cu-sec"><p class="cu-vacio">${vacio}</p></section>`;
  const medias = `<section class="cu-sec"><h2>Medias</h2><div class="cu-medias">${Object.values(R.amb).map(x=>`<div style="--c:var(${x.A.c})"><b>${x.media==null?'—':nota1(x.media)}</b><small>${x.A.nombre}</small></div>`).join('')}</div>
    <p class="cu-msg">Se cuenta la mejor nota de cada actividad.</p></section>`;
  const bloques = Object.values(R.amb).filter(x => x.acts.length).map(x => {
    const grupos = {};
    x.acts.forEach(a => { const k = a.tema || '~retos'; (grupos[k] = grupos[k] || []).push(a); });
    const orden = Object.keys(grupos).sort((p,q) => (p==='~retos') - (q==='~retos') || ((grupos[p][0].clase||0) - (grupos[q][0].clase||0)));
    return `<section class="cu-sec" style="--c:var(${x.A.c})"><h2>${x.A.nombre} <span class="cu-n ${claseNota(x.media)}" style="float:right">${nota1(x.media)}</span></h2>
      ${orden.map(k => { const g = grupos[k]; const mt = media(g.map(a=>a.mejor));
        return `<h3>${k==='~retos' ? 'Retos' : `${h(g[0].area)} · ${h(g[0].temaTitulo)}`}${k==='~retos'?'':` · media ${nota1(mt)}`}</h3>` + g.map(a => `
        <details class="cu-act"><summary><span>${h(a.titulo)}<small>Última: ${nota1(a.ultima.nota)} · ${a.lista.length} ${a.lista.length===1?'intento':'intentos'} · ${hace(a.ultima.fecha)}</small></span><b class="cu-n ${claseNota(a.mejor)}">${nota1(a.mejor)}</b></summary>
          <div class="cu-hist">${a.lista.map(i=>`<span><b>${nota1(i.nota)}</b>${fCorta(i.fecha)} ${fHora(i.fecha)}${i.conTiempo?'':' · repaso'}</span>`).join('')}</div></details>`).join(''); }).join('')}
    </section>`;
  }).join('');
  return medias + bloques;
}


/* ---------- avisos al móvil ---------- */
const RAIZ = () => location.href.split('#')[0].split('?')[0].replace(/prueba\/(index\.html)?$/, '').replace(/index\.html$/, '');
function estadoAvisos(){
  if (!('Notification' in window) || !('serviceWorker' in navigator) || !('PushManager' in window)) return 'no';
  if (Notification.permission === 'denied') return 'bloqueado';
  if (Notification.permission === 'granted' && localStorage.getItem('aula-avisos') && yo && localStorage.getItem('aula-avisos-u') === yo.usuario) return 'si';
  return 'pendiente';
}
function bloqueAvisos(){
  const e = estadoAvisos();
  if (!yo || yo.admin || e === 'si') return '';
  if (e === 'no') return /iphone|ipad/i.test(navigator.userAgent) ? `<p class="cu-av">🔔 Para recibir avisos en el iPhone, primero instala el aula en tu pantalla de inicio (Compartir → Añadir a pantalla de inicio) y ábrela desde ahí.</p>` : '';
  if (e === 'bloqueado') return `<p class="cu-av">🔕 Tienes los avisos bloqueados. Actívalos en los ajustes del navegador (permisos de notificaciones de esta web).</p>`;
  return `<div class="cu-av"><span>🔔 Activa los avisos para enterarte de los cambios de calendario y las novedades.</span><button class="cu-btn" id="cu-av-on">Activar avisos</button></div>`;
}
async function activarAvisos(btn){
  btn.disabled = true; btn.textContent = 'Activando…';
  try{
    const p = await Notification.requestPermission();
    if (p !== 'granted') throw new Error('permiso');
    const t = await B.activarAvisos(yo.usuario);
    localStorage.setItem('aula-avisos', t); localStorage.setItem('aula-avisos-u', yo.usuario);
    btn.closest('.cu-av').innerHTML = '✅ ¡Listo! Te llegarán los avisos del aula a este móvil.';
  }catch(e){
    console.error(e);
    btn.closest('.cu-av').innerHTML = e.message === 'permiso' ? '🔕 No has dado permiso. Si cambias de idea, actívalo en los ajustes del navegador.' : 'No se han podido activar los avisos. Inténtalo más tarde.';
  }
}
/* Alumno: aviso arriba para hacerse su foto (solo la ven los docentes); desaparece al hacerla */
function bloqueFoto(){
  if (!yo || yo.admin || yo.caraHecha) return '';
  return `<div class="cu-av cu-av-foto"><span>📸 <b>Hazte una foto de perfil</b> para que tus profes sepan quién eres. Solo la ven ellos.</span><label class="cu-btn">Hacer mi foto<input type="file" accept="image/*" capture="user" hidden id="cu-mifoto"></label></div>`;
}
function enlazarFoto(){
  const inp = $('#cu-mifoto'); if (!inp) return;
  inp.onchange = async () => {
    const f = inp.files && inp.files[0]; if (!f) return;
    const box = inp.closest('.cu-av'); box.innerHTML = 'Guardando tu foto…';
    try{ await B.miFoto(yo.usuario, await caraDesdeArchivo(f)); yo.caraHecha = true; box.innerHTML = '✅ ¡Gracias! Foto guardada.'; setTimeout(() => box.remove(), 4000); }
    catch(x){ console.error(x); box.innerHTML = 'No se ha podido guardar la foto. Vuelve a intentarlo más tarde.'; }
  };
}
let avisoCache = null;
async function avisoActual(){
  if (avisoCache) return avisoCache;
  try{ const r = await fetch(RAIZ() + 'avisos/aviso.json?t=' + Date.now(), { cache:'no-store' }); avisoCache = await r.json(); }catch(e){ avisoCache = {}; }
  return avisoCache;
}
async function pintaAviso(){
  const a = await avisoActual();
  if (!a || !a.texto || !a.mostrar) return;
  if (a.hasta && new Date() > new Date(a.hasta + 'T23:59:59')) return;
  const app = appEl(); if (!app || app.querySelector('.cu-aviso') || !app.querySelector('.cu-bar')) return;
  const visto = localStorage.getItem('aula-aviso-visto') === a.id;
  app.querySelector('.cu-bar').insertAdjacentHTML('afterend', `<div class="cu-aviso">${visto ? '' : '<b class="cu-nuevo">Nuevo</b>'}<p><b>${h(a.titulo)}</b><br>${h(a.texto)}</p></div>`);
  if (!visto) localStorage.setItem('aula-aviso-visto', a.id);
}


/* ---------- tutorías ---------- */
const DIAS = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const fCita = d => `${DIAS[d.getDay()]} ${d.getDate()} de ${['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'][d.getMonth()]} a las ${fHora(d)}`;
const LUGAR_DEF = 'Escuela de Segunda Oportunidad · Arrabal';
const proximas = cs => cs.filter(c => c.estado !== 'cancelada' && c.fecha.getTime() + (c.dur||30)*60000 > Date.now());
function icsCita(c, titulo, desc){
  const z = d => d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
  const fin = new Date(c.fecha.getTime() + (c.dur||30)*60000);
  const esc2 = t => String(t||'').replace(/[\\,;]/g, m => '\\' + m).replace(/\n/g,'\\n');
  const ics = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Aula Virtual E2O//ES','BEGIN:VEVENT','UID:'+Date.now()+'@aula-e2o','DTSTAMP:'+z(new Date()),'DTSTART:'+z(c.fecha),'DTEND:'+z(fin),
    'SUMMARY:'+esc2(titulo),'LOCATION:'+esc2(c.lugar),'DESCRIPTION:'+esc2(desc),'BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY','DESCRIPTION:'+esc2(titulo),'END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics);
}
function outlookCita(c, alumno){
  const fin = new Date(c.fecha.getTime() + (c.dur||30)*60000);
  const q = new URLSearchParams({ path:'/calendar/action/compose', rru:'addevent', subject:'Tutoría: ' + alumno, startdt:c.fecha.toISOString(), enddt:fin.toISOString(), location:c.lugar||'', body:c.nota||'' });
  return 'https://outlook.office.com/calendar/0/deeplink/compose?' + q.toString();
}
/* Botón de calendario: Anabel lo añade a su Outlook; si la tutoría la crea otro docente, se le envía a ella por correo con el enlace para añadirla */
const esTutora = () => yo && String(yo.email||'').toLowerCase() === TUTORA;
function mailtoTutora(c, alumno){
  const asunto = `Tutoría: ${alumno} · ${fCita(c.fecha)}`;
  const cuerpo = `Hola, Anabel:

Te he programado una tutoría desde el Aula Virtual:

👤 ${alumno}
📅 ${fCita(c.fecha)} (${c.dur||30} min)
📍 ${c.lugar || LUGAR_DEF}${c.nota ? '\n📝 ' + c.nota : ''}

El alumno ya la tiene en el aula y le llegará el recordatorio.

Para añadirla a tu calendario de Outlook, abre este enlace y pulsa Guardar:
${outlookCita(c, alumno)}

${yo && yo.nombre ? yo.nombre : ''}`;
  return `mailto:${TUTORA}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
}
function botonCalendario(c, alumno, sec){
  return esTutora()
    ? `<a class="cu-btn${sec?' sec':''}" href="${outlookCita(c, alumno)}" target="_blank" rel="noopener">Añadir a mi Outlook</a>`
    : `<a class="cu-btn${sec?' sec':''}" href="${mailtoTutora(c, alumno)}">📧 Enviar a Anabel para su Outlook</a>`;
}
function citaHTML(c, conBotones){
  const canc = c.estado === 'cancelada', pasada = c.fecha.getTime() + (c.dur||30)*60000 < Date.now();
  return `<div class="cu-cita ${canc?'canc':''} ${pasada?'pas':''}"><b>📅 ${fCita(c.fecha)}</b>${canc?' · <i>cancelada</i>':''}${pasada&&!canc?' · <i>ya pasó</i>':''}
    <small>${c.dur||30} min · ${h(c.lugar||LUGAR_DEF)}</small>${c.nota?`<p>${h(c.nota)}</p>`:''}${conBotones||''}</div>`;
}
/* Las tutorías del alumno se añaden a la agenda de la semana (como «Tu tutoría») */
const enAgenda = new Set();
function citasEnAgenda(cs){
  if (typeof AGENDA === 'undefined') return false;
  let hay = false;
  proximas(cs).forEach(c => {
    if (enAgenda.has(c.id)) return;
    const dsem = c.fecha.getDay(); if (dsem < 1 || dsem > 5) return;
    const lun = new Date(c.fecha); lun.setHours(0,0,0,0); lun.setDate(lun.getDate() - (dsem - 1));
    const k = isoLunes(lun);
    if (!AGENDA.semanas[k]) AGENDA.semanas[k] = { copia:true, dias: JSON.parse(JSON.stringify(AGENDA.habitual)) };
    const dias = AGENDA.semanas[k].dias; dias[dsem] = dias[dsem] || [];
    dias[dsem].push({ h: fHora(c.fecha), t:'Tu tutoría individual', tipo:'tutoria', lugar: (c.lugar || LUGAR_DEF) + (c.nota ? ' · ' + c.nota : '') });
    dias[dsem].sort((a,b) => String(a.h).localeCompare(String(b.h)));
    enAgenda.add(c.id); hay = true;
  });
  return hay;
}
async function bannerCitas(){
  if (!yo || yo.admin) return;
  try{
    const todas = await B.citas(yo.usuario);
    if (citasEnAgenda(todas) && document.getElementById('agenda') && typeof pintarAgenda === 'function') pintarAgenda();
    const cs = proximas(todas).filter(c => c.fecha - Date.now() < 14*864e5);
    const app = appEl(); if (!cs.length || !app || app.querySelector('.cu-citas-b') || !app.querySelector('.cu-bar')) return;
    const c = cs[0], manana = new Date(); manana.setDate(manana.getDate()+1);
    const cuando = c.fecha.toDateString() === new Date().toDateString() ? 'Hoy' : c.fecha.toDateString() === manana.toDateString() ? 'Mañana' : 'Tienes tutoría el';
    app.querySelector('.cu-bar').insertAdjacentHTML('afterend', `<a class="cu-citas-b" href="#notas"><b>${cuando === 'Tienes tutoría el' ? '📅 Tienes tutoría el ' + fCita(c.fecha) : '⏰ ' + cuando + ' tienes tutoría a las ' + fHora(c.fecha)}</b><span>${h(c.lugar||LUGAR_DEF)}${cs.length>1?` · y ${cs.length-1} más`:''} · Ver mis tutorías ›</span></a>`);
  }catch(e){ console.warn('citas', e); }
}
async function seccionCitasAlumno(){
  try{
    const cs = await B.citas(yo.usuario), pr = proximas(cs);
    const el = $('#cu-mis-citas'); if (!el) return;
    el.innerHTML = `<h2>Mis tutorías</h2>` + (pr.length ? pr.map(c => citaHTML(c, `<div class="cu-btns"><a class="cu-btn sec" href="${icsCita(c, 'Tutoría en la E2O', c.nota||'')}" download="tutoria.ics">Añadir a mi calendario</a></div>`)).join('')
      : '<p class="cu-vacio">No tienes ninguna tutoría próxima. Si quieres una, pídela en Recursos → Tutorías.</p>');
  }catch(e){ console.warn(e); const el = $('#cu-mis-citas'); if (el) el.remove(); }
}
function formCita(destino, alumnos, fijo, ed){
  const hoy = new Date(); const lugar = ed ? (ed.lugar || LUGAR_DEF) : (() => { try{ return localStorage.getItem('aula-lugar') || LUGAR_DEF; }catch(e){ return LUGAR_DEF; } })();
  const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  destino.innerHTML = `<form class="cu-form" id="fc">
    ${ed ? `<p class="cu-grcab" style="--g:#B35A00">✏️ Cambiar la tutoría de <b>${h(fijo.nombre)}</b></p>` : ''}
    ${fijo ? '' : `<label><span>Alumno/a</span><select id="fc-a" required style="width:100%;font:inherit;font-size:16px;padding:10px;border:2px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink)"><option value="">Elige…</option>${alumnos.filter(a=>a.activo).map(a=>`<option value="${h(a.usuario)}">${h(a.nombre)}</option>`).join('')}</select></label>`}
    <div style="display:flex;gap:10px"><label style="flex:1"><span>Día</span><input id="fc-d" type="date" required min="${iso(hoy)}" value="${ed ? iso(ed.fecha) : ''}"></label><label style="flex:1"><span>Hora</span><input id="fc-h" type="time" required step="300" value="${ed ? fHora(ed.fecha) : ''}"></label></div>
    <label><span>Duración</span><select id="fc-m" style="width:100%;font:inherit;font-size:16px;padding:10px;border:2px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink)">${[30,45,60].map(m => `<option ${ed && +ed.dur === m ? 'selected' : ''}>${m}</option>`).join('')}</select></label>
    <label><span>Lugar</span><input id="fc-l" value="${h(lugar)}"></label>
    <label><span>Nota para el alumno (opcional)</span><input id="fc-n" placeholder="Por ejemplo: trae tu DNI" value="${ed ? h(ed.nota||'') : ''}"></label>
    <p class="cu-msg">${ed ? 'Al guardar, el alumno verá el cambio en el aula y le llegará un aviso de «Tutoría cambiada» al móvil.' : 'Al guardar, el alumno lo verá en el aula y recibirá el aviso en el móvil.'} ${esTutora() ? 'Después te saldrá el botón <b>«Añadir a mi Outlook»</b> para ponerla en tu calendario.' : 'Después te saldrá el botón <b>«Enviar a Anabel»</b>: le llega un correo con el enlace para añadirla a su Outlook.'}</p>
    <div class="cu-btns" style="margin:0"><button class="cu-btn">${ed ? 'Guardar cambio y avisar' : 'Guardar y avisar'}</button><button type="button" class="cu-btn sec" id="fc-x">Cancelar</button></div>
    <p class="cu-msg" id="fc-msg"></p></form>`;
  $('#fc-x').onclick = () => { destino.innerHTML = ''; };
  $('#fc').onsubmit = async e => {
    e.preventDefault();
    const u = fijo ? fijo.usuario : $('#fc-a').value, a = fijo || alumnos.find(x => x.usuario === u), msg = $('#fc-msg');
    const [Y,M,D] = $('#fc-d').value.split('-').map(Number), [hh,mm] = $('#fc-h').value.split(':').map(Number);
    if (!u || !Y || isNaN(hh)) { msg.className = 'cu-msg err'; msg.textContent = 'Elige alumno, día y hora.'; return; }
    const c = { fecha: new Date(Y, M-1, D, hh, mm), dur: +$('#fc-m').value, lugar: $('#fc-l').value.trim(), nota: $('#fc-n').value.trim(), docente: TUTORA };
    if (c.fecha < new Date()) { msg.className = 'cu-msg err'; msg.textContent = 'Esa fecha ya ha pasado.'; return; }
    try{ localStorage.setItem('aula-lugar', c.lugar); }catch(x){}
    msg.className = 'cu-msg'; msg.textContent = 'Guardando…';
    try{
      if (ed) await B.editarCita(u, ed.id, c); else await B.crearCita(u, c);
      if (location.hash === '#panel') await cargaCitasPanel(); else if (fijo) await cargaCitasFicha(fijo);
      destino = $(fijo ? '#cu-fcita-a' : '#cu-fcita') || destino;
      destino.innerHTML = `<div class="cu-ok"><b>${ed ? 'Tutoría cambiada.' : 'Tutoría guardada.'}</b> ${h(a.nombre)} ${ed ? 'verá el cambio' : 'la verá'} en el aula y recibirá un aviso en el móvil en unos minutos, y otro el día antes.${ed ? (esTutora() ? ' Acuérdate de borrar la cita antigua de tu Outlook.' : ' Envíasela a Anabel y dile que borre la antigua de su Outlook.') : ''}
        <div class="cu-btns">${botonWaCita(a.tel, mensajeCita(a.nombre, c, ed ? 'cambiada' : ''))}${botonCalendario(c, a.nombre)}<a class="cu-btn sec" href="${icsCita(c, 'Tutoría: ' + a.nombre, c.nota)}" download="tutoria.ics">Descargar para calendario (.ics)</a></div>
        ${normTel(a.tel) ? '' : '<p class="cu-msg">Este alumno no tiene WhatsApp guardado: le llegará solo el aviso del aula.</p>'}</div>`;
      enlazarWa(destino);
    }catch(x){ console.error(x); msg.className = 'cu-msg err'; msg.textContent = 'No se ha podido guardar. Comprueba la conexión.'; }
  };
}
/* ---------- calendario mensual del panel: clases de la agenda + tutorías de cada docente ---------- */
const CAL = { mes: null, citas: [], ocultos: new Set(), dia: null };
const MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const COL_AG = { clase:'#16357F', taller:'#7B3FB8', extra:'#C2185B', festivo:'#8A8F98', tutoria:'#8A8F98' };
const isoDia = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function claseDe(t, k){
  if (typeof AMBITOS === 'undefined') return '';
  const id = /cient/i.test(t) ? 'cientifico' : /comunic/i.test(t) ? 'comunicacion' : /social/i.test(t) ? 'social' : '';
  const am = AMBITOS.find(a => a && a.id === id); if (!am) return '';
  for (const s of am.secciones || []) { const f = s.temario && s.temario.filas.find(x => x.s === k); if (f) return ' · Clase ' + f.n; }
  return '';
}
function eventosDia(d){
  const ev = [], dsem = d.getDay();
  if (dsem >= 1 && dsem <= 5 && typeof AGENDA !== 'undefined'){
    const lun = new Date(d); lun.setDate(d.getDate() - (dsem - 1)); const k = isoLunes(lun);
    const sem = AGENDA.semanas[k], hab = !sem || sem.copia;
    ((hab ? AGENDA.habitual : sem.dias)[dsem] || []).forEach(x => {
      if (hab && x.tipo === 'tutoria') return;
      ev.push({ g:'clases', h:x.h, t:x.t + (x.tipo === 'clase' ? claseDe(x.t, k) : ''), sub:x.lugar || (hab ? 'Horario habitual (aún sin planificar)' : ''), col: COL_AG[x.tipo] || '#16357F', hab });
    });
  }
  const dia = isoDia(d);
  CAL.citas.filter(c => c.estado !== 'cancelada' && isoDia(c.fecha) === dia).sort((a,b) => a.fecha - b.fecha).forEach(c => {
    ev.push({ g:'tut', h: fHora(c.fecha), t: c.a.nombre, sub: `${c.dur||30} min · ${c.lugar || LUGAR_DEF}${c.nota ? ' · ' + c.nota : ''}`, col: COL_TUT, tut:true, u: c.a.usuario });
  });
  return ev.filter(e => !CAL.ocultos.has(e.g));
}
function pintaCal(){
  const el = $('#cu-cal'); if (!el) return;
  const hoy = new Date(); hoy.setHours(0,0,0,0);
  if (!CAL.mes) CAL.mes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
  const m = CAL.mes, ini = new Date(m); ini.setDate(1 - ((m.getDay() + 6) % 7));
  if (!CAL.dia || CAL.dia.getMonth() !== m.getMonth()) CAL.dia = (hoy.getMonth() === m.getMonth() && hoy.getFullYear() === m.getFullYear()) ? hoy : new Date(m);
  const grupos = [{ g:'clases', n:'Clases y actividades', c:'#16357F' }, { g:'tut', n:'Tutorías (Anabel)', c:COL_TUT }];
  let celdas = '';
  for (let d = new Date(ini); d <= new Date(m.getFullYear(), m.getMonth()+1, 0) || d.getDay() !== 1; d.setDate(d.getDate()+1)){
    const ds = d.getDay(); if (ds === 0 || ds === 6) continue;
    const fuera = d.getMonth() !== m.getMonth(), ev = fuera ? [] : eventosDia(d);
    celdas += `<button class="cal-d${fuera?' fuera':''}${+d===+hoy?' hoy':''}${!fuera && isoDia(d)===isoDia(CAL.dia)?' sel':''}" data-d="${isoDia(d)}" ${fuera?'disabled':''}><span class="n">${d.getDate()}</span>${ev.slice(0,3).map(e => `<i class="${e.hab?'hab':''}" style="--k:${e.col}">${e.tut ? h(e.h) + ' ' : ''}${h(e.tut ? e.t.split(' ')[0] : e.t.replace(/^Ámbito (de )?/,''))}</i>`).join('')}${ev.length>3?`<em>+${ev.length-3} más</em>`:''}</button>`;
  }
  const det = eventosDia(CAL.dia), dd = CAL.dia;
  el.innerHTML = `<div class="cal-nav"><button data-m="-1" aria-label="Mes anterior">‹</button><b>${MESES[m.getMonth()]} ${m.getFullYear()}</b><button data-m="1" aria-label="Mes siguiente">›</button><button data-m="0" class="hoyb">Hoy</button></div>
    <div class="cal-fil">${grupos.map(x => `<button data-g="${h(x.g)}" class="${CAL.ocultos.has(x.g)?'off':''}" style="--k:${x.c}">${h(x.n)}</button>`).join('')}</div>
    <div class="cal-g">${['L','M','X','J','V'].map(x=>`<span class="cal-dh">${x}</span>`).join('')}${celdas}</div>
    <div class="cal-det"><h3>${['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'][dd.getDay()]} ${dd.getDate()} de ${MESES[dd.getMonth()].toLowerCase()}</h3>
      ${det.length ? det.map(e => `<${e.tut?`a href="#panel-${encodeURIComponent(e.u)}"`:'div'} class="cal-ev${e.hab?' hab':''}" style="--k:${e.col}"><b>${h(e.h)}</b><span><b>${e.tut?'Tutoría · ':''}${h(e.t)}</b>${e.sub?`<small>${h(e.sub)}</small>`:''}</span></${e.tut?'a':'div'}>`).join('') : '<p class="cu-vacio">Nada programado este día.</p>'}</div>`;
  el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const k = +b.dataset.m; CAL.mes = k ? new Date(m.getFullYear(), m.getMonth()+k, 1) : null; CAL.dia = null; pintaCal(); });
  el.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const g = b.dataset.g; CAL.ocultos.has(g) ? CAL.ocultos.delete(g) : CAL.ocultos.add(g); pintaCal(); });
  el.querySelectorAll('.cal-d[data-d]').forEach(b => b.onclick = () => { const [Y,M,D] = b.dataset.d.split('-').map(Number); CAL.dia = new Date(Y, M-1, D); pintaCal(); el.querySelector('.cal-det').scrollIntoView({ behavior:'smooth', block:'nearest' }); });
}
async function cargaCitasPanel(){
  const el = $('#cu-tut'); if (!el) return;
  try{
    const al = (await B.alumnos()).filter(a => a.activo);
    const todas = [];
    for (const a of al){ (await B.citas(a.usuario)).forEach(c => todas.push({ ...c, a })); }
    CAL.citas = todas; pintaCal();
    const pr = proximas(todas).sort((x,y)=>x.fecha-y.fecha);
    const n = $('#cu-n-tu'); if (n) n.textContent = pr.length ? `${pr.length} ${pr.length===1?'próxima':'próximas'}` : 'Ninguna programada';
    el.innerHTML = pr.length ? '<h3>Próximas</h3>' + pr.map(c => citaHTML(c, botonesCitaMini(c.a, c)).replace('<b>📅', `<b>${h(c.a.nombre)}</b><br><b>📅`)).join('')
      : '<p class="cu-vacio">No hay tutorías programadas desde el aula. Las que pide el alumnado por Bookings están en tu Outlook.</p>';
    enlazarCitas(el, pr.map(c => ({ a: c.a, c })), cargaCitasPanel, '#cu-fcita');
  }catch(e){ console.error(e); el.innerHTML = '<p class="cu-msg err">No se han podido cargar las tutorías.</p>'; }
}
/* Botones de gestión de cada tutoría (ficha del alumno y lista del panel) */
function botonesCita(a, c){
  const activa = c.estado !== 'cancelada' && c.fecha.getTime() + (c.dur||30)*60000 > Date.now();
  const k = `data-u="${h(a.usuario)}" data-id="${h(c.id)}"`;
  if (!activa) return `<div class="cu-btns"><button class="cu-btn sec" data-borra ${k}>🗑 Borrar</button></div>`;
  return `<div class="cu-btns">${botonWaCita(a.tel, mensajeCita(a.nombre, c))}${botonCalendario(c, a.nombre, true)}
    <button class="cu-btn sec" data-edita ${k}>✏️ Cambiar día u hora</button><button class="cu-btn peligro" data-cancela ${k}>Cancelar (avisa al alumno)</button><button class="cu-btn sec" data-borra ${k}>🗑 Borrar</button></div>`;
}
function botonesCitaMini(a, c){
  const k = `data-u="${h(a.usuario)}" data-id="${h(c.id)}"`, tel = normTel(a.tel);
  return `<div class="cu-mini">
    <button data-edita ${k} title="Cambiar día u hora">✏️<span>Editar</span></button>
    ${tel ? `<a class="cu-wa-mini" href="${waEnlace(a.tel, mensajeCita(a.nombre, c))}" target="_blank" rel="noopener" title="Recordárselo por WhatsApp">💬<span>WhatsApp</span></a>` : ''}
    <a href="${esTutora() ? outlookCita(c, a.nombre) : mailtoTutora(c, a.nombre)}" ${esTutora() ? 'target="_blank" rel="noopener"' : ''} title="${esTutora() ? 'Añadir a mi Outlook' : 'Enviar a Anabel para su Outlook'}">📅<span>${esTutora() ? 'Outlook' : 'A Anabel'}</span></a>
    <button data-cancela ${k} title="Cancelar y avisar al alumno" class="rojo">✖<span>Cancelar</span></button>
    <button data-borra ${k} title="Borrar sin avisar">🗑<span>Borrar</span></button></div>`;
}
function enlazarCitas(root, pares, recarga, formSel){
  enlazarWa(root);
  const buscar = b => pares.find(p => p.a.usuario === b.dataset.u && String(p.c.id) === b.dataset.id) || {};
  root.querySelectorAll('[data-edita]').forEach(b => b.onclick = () => {
    const { a, c } = buscar(b); if (!c) return;
    const f = $(formSel); formCita(f, null, a, c); f.scrollIntoView({ behavior:'smooth', block:'center' });
  });
  root.querySelectorAll('[data-cancela]').forEach(b => b.onclick = async () => {
    const { a, c } = buscar(b); if (!c) return;
    if (!confirm('¿Cancelar la tutoría de ' + a.nombre + '? Le llegará un aviso de cancelación al móvil. ' + (esTutora() ? 'Recuerda borrarla también de tu Outlook.' : 'Avisa a Anabel para que la borre de su Outlook.'))) return;
    b.disabled = true;
    try{ await B.cancelarCita(a.usuario, c.id); await recarga();
      const f = $(formSel); if (f && normTel(a.tel)) { f.innerHTML = `<div class="cu-ok"><b>Tutoría cancelada.</b> Le llegará el aviso en el aula. ¿Se lo dices también por WhatsApp?<div class="cu-btns">${botonWaCita(a.tel, mensajeCita(a.nombre, c, 'cancelada'))}</div></div>`; enlazarWa(f); }
    }catch(x){ console.error(x); b.disabled = false; alert('No se ha podido cancelar.'); }
  });
  root.querySelectorAll('[data-borra]').forEach(b => b.onclick = async () => {
    const { a, c } = buscar(b); if (!c) return;
    const activa = c.estado !== 'cancelada' && c.fecha > new Date();
    if (!confirm(activa ? '¿Borrar esta tutoría sin avisar a ' + a.nombre + '?\n\nÚsalo solo si te has equivocado al crearla. Si el alumno ya la conoce, mejor pulsa «Cancelar», que le avisa.' : '¿Borrar esta tutoría del historial?')) return;
    b.disabled = true;
    try{ await B.borrarCita(a.usuario, c.id); await recarga(); }catch(x){ console.error(x); b.disabled = false; alert('No se ha podido borrar.'); }
  });
}
async function cargaCitasFicha(a){
  const el = $('#cu-tut-a'); if (!el) return;
  try{
    const cs = (await B.citas(a.usuario)).sort((x,y)=>y.fecha-x.fecha).slice(0,10);
    el.innerHTML = `<h2>Tutorías</h2><div class="cu-btns" style="margin:0 0 10px"><button class="cu-btn" id="cu-nueva-cita-a">+ Nueva tutoría</button></div><div id="cu-fcita-a"></div>` +
      (cs.length ? cs.map(c => citaHTML(c, botonesCita(a, c))).join('') : '<p class="cu-vacio">Sin tutorías desde el aula.</p>');
    $('#cu-nueva-cita-a').onclick = () => formCita($('#cu-fcita-a'), null, a);
    enlazarCitas(el, cs.map(c => ({ a, c })), () => cargaCitasFicha(a), '#cu-fcita-a');
  }catch(e){ console.error(e); el.innerHTML = '<p class="cu-msg err">No se han podido cargar las tutorías.</p>'; }
}

/* ---------- vistas ---------- */
const appEl = () => document.getElementById('app');
const cabecera = (t, sub) => `<a class="back" href="#inicio">${I.back} Inicio</a><section class="head" style="--c:#16357F"><p class="kicker">${sub}</p><h1>${t}</h1></section>`;

async function misNotas(){
  const app = appEl();
  if (yo.admin){ app.innerHTML = cabecera('Mis notas','Aula Virtual') + `<section class="cu-sec"><p>Has entrado como docente. Las notas del alumnado están en el <a href="#panel">panel del docente</a>.</p></section>`; return; }
  app.innerHTML = cabecera('Mis notas', yo.nombre) + '<section class="cu-sec"><p class="cu-vacio">Cargando tus notas…</p></section>';
  try{
    const its = await B.intentos(yo.usuario);
    if (location.hash !== '#notas') return;
    app.innerHTML = cabecera('Mis notas', h(yo.nombre)) + '<section class="cu-sec" id="cu-mis-citas"><p class="cu-vacio">Cargando tus tutorías…</p></section>' + notasHTML(its, 'Todavía no has hecho ninguna actividad. Cuando termines un juego o un reto, tu nota aparecerá aquí.');
    seccionCitasAlumno();
  }catch(e){ console.error(e); app.querySelector('.cu-sec').innerHTML = '<p class="cu-msg err">No se han podido cargar tus notas. Comprueba la conexión.</p>'; }
}

/* Usuarios: siempre con el mismo formato (se elige en «Alta de un grupo» y se recuerda) */
const FORMATOS = { inicial:'Inicial del nombre + apellidos (m.lopezgarcia)', iniciales:'Nombre + iniciales de los apellidos (maria.lg)' };
const formato = () => 'inicial';   // siempre el mismo formato: inicial del nombre + apellidos (m.lopezgarcia)
const PARTICULAS = ['de','del','la','las','los','y','e','van','von','da','do','dos','das','di','el'];
function separaTel(linea){
  const m = String(linea).match(/(\+|00)?\d[\d\s.-]{7,}\d/);
  return m ? { resto: String(linea).replace(m[0],' ').replace(/[;|]/g,' ').replace(/\s*\t\s*\t+/g,'\t').trim(), tel: m[0] } : { resto: String(linea), tel:'' };
}
function partesNombre(linea){
  const r = String(linea).trim().replace(/\t+$/,'');
  if (r.includes('\t')){ const c = r.split('\t').map(x=>x.trim().replace(/\s+/g,' ')).filter(Boolean); return { nombre:c[0]||'', apellidos:c.slice(1).join(' ') }; }
  const t = r.replace(/\s+/g,' ');
  if (t.includes(',')){ const [ap, no] = t.split(',').map(x=>x.trim()); return { nombre:no||'', apellidos:ap||'' }; }
  const w = t.split(' '); return { nombre:w[0]||'', apellidos:w.slice(1).join(' ') };
}
function sugerirUsuario(texto, fmt){
  const { nombre, apellidos } = typeof texto === 'string' ? partesNombre(texto) : texto;
  const n = normUsuario(nombre).split('.')[0] || '';
  const aps = normUsuario(apellidos).split('.').filter(Boolean);
  if (!aps.length) return n;
  if ((fmt || formato()) === 'iniciales') return n + '.' + aps.filter(x=>!PARTICULAS.includes(x)).map(x=>x[0]).join('');
  return n.slice(0,1) + '.' + aps.join('');
}
function sugerirPass(){ const w = ['sol','mar','luna','tigre','rio','nube','faro','roca','lobo','pino','ola','cielo']; return w[Math.floor(Math.random()*w.length)] + (100 + Math.floor(Math.random()*900)); }

async function panel(){
  const app = appEl();
  app.innerHTML = cabecera('Panel del docente','Aula Virtual') + `
    <div class="cu-cards">
      <section class="cu-card al">
        <div class="cu-card-h"><span class="ic">👥</span><div><h2>Alumnado</h2><small id="cu-n-al">Cargando…</small></div></div>
        <div class="cu-tiles">
          ${Object.entries(GRUPOS).map(([k,g]) => `<button class="cu-tile" data-alta="${k}" style="--g:${g.c}"><b>＋</b>Alumno ${g.n}</button><button class="cu-tile" data-grupo="${k}" style="--g:${g.c}"><b>👥</b>Grupo ${g.n}</button>`).join('')}
          <button class="cu-tile" id="cu-xls"><b>⬇</b>Descargar Excel</button>
          <a class="cu-tile" href="#permisos-fotos" style="text-decoration:none"><b>📷</b>Permiso de imágenes y fotos</a>
        </div>
        <p class="cu-msg" id="cu-xmsg"></p><div id="cu-alta"></div>
      </section>
      <section class="cu-card tu">
        <div class="cu-card-h"><span class="ic">📅</span><div><h2>Tutorías</h2><small id="cu-n-tu">Cargando…</small></div></div>
        <div class="cu-tiles"><button class="cu-tile" id="cu-nueva-cita"><b>＋</b>Nueva tutoría</button></div>
        <div id="cu-fcita"></div>
        <div id="cu-tut"></div>
      </section>
      <section class="cu-card av">
        <div class="cu-card-h"><span class="ic">📣</span><div><h2>Avisos al alumnado</h2><small>Notificación al móvil y WhatsApp a la lista de difusión</small></div></div>
        <div class="cu-tiles"><button class="cu-tile" id="cu-dif-b"><b>📣</b>Enviar aviso</button></div>
        <div id="cu-dif-f"></div><div id="cu-dif-h"></div>
      </section>
      <section class="cu-card ca">
        <div class="cu-card-h"><span class="ic">🗓️</span><div><h2>Calendario</h2><small>Clases planificadas y tutorías</small></div></div>
        <div id="cu-cal"><p class="cu-vacio">Cargando…</p></div>
      </section>
    </div>
    <section class="cu-sec" id="cu-lista"><p class="cu-vacio">Cargando…</p></section>`;
  document.querySelectorAll('[data-alta]').forEach(b => b.onclick = () => { $('#cu-fcita').innerHTML = ''; formAlta(b.dataset.alta); });
  document.querySelectorAll('[data-grupo]').forEach(b => b.onclick = () => { $('#cu-fcita').innerHTML = ''; formGrupo(b.dataset.grupo); });
  $('#cu-xls').onclick = e => excel(null, e.currentTarget, $('#cu-xmsg'));
  $('#cu-nueva-cita').onclick = async () => { $('#cu-alta').innerHTML = ''; formCita($('#cu-fcita'), (await B.alumnos()).filter(a => a.activo)); };
  $('#cu-dif-b').onclick = formDifusion;
  cargaCitasPanel();
  cargaLista();
  cargaDifusion();
}
/* ---------- 📣 Enviar aviso: notificación al móvil (todos o un grupo) + WhatsApp a la lista de difusión ---------- */
let grDif = '';
function formDifusion(){
  const c = $('#cu-dif-f');
  const chips = () => [['', 'Todos', '#16357F'], ...Object.entries(GRUPOS).map(([k,g]) => [k, g.ico + ' ' + g.n, g.c])]
    .map(([k,t,col]) => `<button type="button" data-dg="${k}" class="${grDif===k?'on':''}" style="--k:${col}">${t}</button>`).join('');
  c.innerHTML = `<form class="cu-form" id="cu-dif">
    <label><span>Título (lo primero que leen en la notificación)</span><input id="dif-t" maxlength="60" required placeholder="Por ejemplo: 📅 Mañana no hay clase"></label>
    <label><span>Mensaje</span><textarea id="dif-x" rows="4" maxlength="400" required placeholder="Por ejemplo: El lunes 8 es festivo. Nos vemos el miércoles a las 10:00." style="width:100%;box-sizing:border-box;font:inherit;font-size:15px;padding:10px 12px;border:2px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink)"></textarea></label>
    <label><span>¿A quién?</span></label><div class="cu-pf-fil" id="dif-g" style="margin:-6px 0 0">${chips()}</div>
    <p class="cu-msg" id="dif-n"></p>
    <div class="cu-btns" style="margin:0"><button class="cu-btn">📣 Enviar aviso al móvil</button><button type="button" class="cu-btn sec" id="dif-cx">Cancelar</button></div>
    <p class="cu-msg" id="dif-m"></p></form>`;
  const cuenta = () => {
    const al = (listaAl || []).filter(a => a.activo && (!grDif || grupoDe(a) === grDif));
    $('#dif-n').textContent = al.length ? `Le llegará a ${al.filter(a => a.avisos).length} de ${al.length} alumnos (los que tienen los avisos activados).` : '';
  };
  const enlazaChips = () => $('#dif-g').querySelectorAll('[data-dg]').forEach(b => b.onclick = () => { grDif = b.dataset.dg; $('#dif-g').innerHTML = chips(); enlazaChips(); cuenta(); });
  enlazaChips(); cuenta();
  $('#dif-cx').onclick = () => { c.innerHTML = ''; };
  $('#dif-t').focus();
  $('#cu-dif').onsubmit = async e => {
    e.preventDefault();
    const titulo = $('#dif-t').value.trim(), texto = $('#dif-x').value.trim(), m = $('#dif-m'), b = e.submitter || c.querySelector('.cu-btn');
    if (!titulo || !texto) return;
    const quien = grDif ? 'del alumnado de ' + GRUPOS[grDif].n : 'de todo el alumnado';
    if (!confirm(`¿Enviar este aviso al móvil ${quien}?\n\n${titulo}\n${texto}`)) return;
    b.disabled = true; m.className = 'cu-msg'; m.textContent = 'Enviando…';
    try{
      await B.crearDifusion({ titulo, texto, grupo: grDif });
      const wa = 'https://api.whatsapp.com/send?text=' + encodeURIComponent(`*${titulo}*\n\n${texto}`);
      c.innerHTML = `<div class="cu-ok"><b>✅ Aviso enviado.</b> Llegará al móvil ${quien} en unos minutos (los que tienen los avisos activados).
        <p style="margin:8px 0 0"><b>¿Lo mandas también por WhatsApp?</b> Pulsa el botón, elige vuestra <b>lista de difusión</b> y dale a enviar.</p>
        <div class="cu-btns"><a class="cu-wa" href="${wa}" target="_blank" rel="noopener">${WA_ICO}<span>Enviar también por WhatsApp</span></a><button class="cu-btn sec" id="dif-copia">Copiar texto</button></div></div>`;
      $('#dif-copia').onclick = async () => { const t = `${titulo}\n\n${texto}`; try{ await navigator.clipboard.writeText(t); $('#dif-copia').textContent = 'Copiado ✓'; }catch(x){ prompt('Copia:', t); } };
      cargaDifusion();
    }catch(x){ console.error(x); b.disabled = false; m.className = 'cu-msg err'; m.textContent = 'No se ha podido enviar. Comprueba la conexión.'; }
  };
}
async function cargaDifusion(){
  const el = $('#cu-dif-h'); if (!el) return;
  try{
    const ds = (await B.difusiones()).slice(0, 5);
    el.innerHTML = ds.length ? '<h3>Últimos avisos</h3>' + ds.map(d => `<div class="cu-dif-item"><b>${h(d.titulo)}</b><small>${d.creado ? fFecha(d.creado) + ' ' + fHora(d.creado) : ''} · ${d.grupo ? GRUPOS[d.grupo].ico + ' ' + GRUPOS[d.grupo].n : 'Todos'} · ${d.estado === 'enviado' ? `✓ enviado a ${d.moviles || 0} móviles` : '⏳ enviándose (unos minutos)'}</small><p>${h(d.texto)}</p></div>`).join('') : '';
  }catch(e){ console.error(e); el.innerHTML = ''; }
}

let listaAl = [], filtroGrupo = '', filtroCentro = '';
function pintaLista(){
  const l = $('#cu-lista'); if (!l) return;
  const act = listaAl.filter(a => a.activo);
  if (filtroGrupo !== 'espa') filtroCentro = '';
  const al = listaAl.filter(a => (!filtroGrupo || grupoDe(a) === filtroGrupo) && (!filtroCentro || (a.centro || 'Sin indicar') === filtroCentro));
  const centrosEspa = [...new Set(act.filter(a => grupoDe(a) === 'espa').map(a => a.centro || 'Sin indicar'))].sort((a,b) => a.localeCompare(b,'es'));
  const nf = { '':act.length }; Object.keys(GRUPOS).forEach(k => nf[k] = act.filter(a => grupoDe(a) === k).length);
  const obj = act.filter(a => !GRUPOS[grupoDe(a)].noObjetivo).length;
  const na = $('#cu-n-al'); if (na) na.textContent = `${act.length} activos · ${obj} computan en el objetivo · ` + Object.entries(GRUPOS).map(([k,g]) => `${nf[k]} ${g.n}`).join(' · ');
  l.innerHTML = `<h2>Alumnado (${act.length} activos)</h2>
    <div class="cu-pf-fil">${[['','Todos','#16357F'], ...Object.entries(GRUPOS).map(([k,g]) => [k, g.ico + ' ' + g.n, g.c])].map(([f,t,c]) => `<button data-gr="${f}" class="${filtroGrupo===f?'on':''}" style="--k:${c}">${t} <b>${nf[f]}</b></button>`).join('')}</div>
    ${filtroGrupo === 'espa' && centrosEspa.length ? `<div class="cu-pf-fil" style="margin-top:-4px">${[['','Todos los centros'], ...centrosEspa.map(c => [c, c])].map(([k,t]) => `<button data-ce="${h(k)}" class="${filtroCentro===k?'on':''}" style="--k:#7B3FB8">🏫 ${h(t)} <b>${k ? act.filter(a => grupoDe(a)==='espa' && (a.centro || 'Sin indicar') === k).length : nf.espa}</b></button>`).join('')}</div>` : ''}
    <p class="cu-msg">🔔 = tiene los avisos al móvil activados (${act.filter(a=>a.avisos).length} de ${act.length}) · 📸 = se ha hecho su foto (${act.filter(a=>a.cara).length} de ${act.length}).</p>` + (al.length ? al.map(a => `
      <a class="cu-alu ${a.activo?'':'baja'}" href="#panel-${encodeURIComponent(a.usuario)}">${avatar(a)}
        <span><b>${h(a.nombre)}</b>${a.avisos?' 🔔':''}${grupoDe(a)!=='escuela'?` <i class="cu-fb" style="--k:${GRUPOS[grupoDe(a)].c}">${GRUPOS[grupoDe(a)].ico} ${GRUPOS[grupoDe(a)].n}${grupoDe(a)==='espa' && a.centro ? ' · ' + h(a.centro) : ''}</i>`:''} <i class="cu-fb" style="--k:${fotosDe(a).c}" title="${fotosDe(a).t}">${fotosDe(a).ico} ${a.fotos===true?'Fotos sí':a.fotos===false?'Sin fotos':'Fotos ¿?'}</i>${a.activo?'':' · de baja'}<small>${a.waEnviado?'<b style="color:#1FA855">✓ datos enviados por WhatsApp</b> · ':''}${h(a.usuario)} · ${a.accesos===1?'1 acceso':(a.accesos||0)+' accesos'} · último ${hace(a.ultimoAcceso)}</small></span><span style="flex:none">›</span></a>`).join('')
      : `<p class="cu-vacio">${listaAl.length ? 'No hay nadie en este grupo.' : 'Todavía no hay alumnos. Pulsa «Nuevo alumno» para dar de alta al primero.'}</p>`);
  l.querySelectorAll('[data-gr]').forEach(b => b.onclick = () => { filtroGrupo = b.dataset.gr; pintaLista(); });
  l.querySelectorAll('[data-ce]').forEach(b => b.onclick = () => { filtroCentro = b.dataset.ce; pintaLista(); });
}
async function cargaLista(){
  try{
    const [al0, caras] = await Promise.all([B.alumnos(), B.caras().catch(() => ({}))]);
    const al = al0.map(a => ({ ...a, cara: caras[a.usuario] || null })).sort((a,b)=>a.nombre.localeCompare(b.nombre,'es'));
    const l = $('#cu-lista'); if (location.hash !== '#panel' || !l) return;
    listaAl = al; pintaLista();
  }catch(e){ console.error(e); const l = $('#cu-lista'); if (l) l.innerHTML = '<p class="cu-msg err">No se ha podido cargar el alumnado. Comprueba la conexión.</p>'; }
}
function formAlta(gr){
  gr = grupoOk(gr);
  const c = $('#cu-alta');
  c.innerHTML = `<form class="cu-form" id="cu-fa">
    <p class="cu-grcab" style="--g:${GRUPOS[gr].c}">${GRUPOS[gr].cab}</p>
    <label><span>Nombre y apellidos</span><input id="fa-n" required autocomplete="off"></label>
    <label><span>Usuario (se rellena solo con el formato elegido)</span><input id="fa-u" required autocapitalize="none" autocomplete="off"></label>
    <label><span>Contraseña (mínimo 6 caracteres)</span><input id="fa-p" required minlength="6" autocomplete="off" value="${sugerirPass()}"></label>
    <label><span>WhatsApp (opcional, para enviarle sus datos)</span><input id="fa-w" type="tel" inputmode="tel" autocomplete="off" placeholder="600 123 456"></label>
    <input type="hidden" id="fa-g" value="${gr}">
    ${gr === 'espa' ? campoCentro('fa-c') : ''}
    <div class="cu-btns" style="margin:0"><button class="cu-btn">Dar de alta</button><button type="button" class="cu-btn sec" id="fa-x">Cancelar</button></div>
    <p class="cu-msg" id="fa-m"></p></form>`;
  let tocado = false;
  $('#fa-n').oninput = () => { if (!tocado) $('#fa-u').value = sugerirUsuario($('#fa-n').value); };
  $('#fa-u').oninput = () => { tocado = true; };
  $('#fa-x').onclick = () => { c.innerHTML = ''; };
  $('#fa-n').focus();
  $('#cu-fa').onsubmit = async e => {
    e.preventDefault();
    const nombre = $('#fa-n').value.trim(), usuario = normUsuario($('#fa-u').value), pass = $('#fa-p').value, tel = $('#fa-w').value.trim(), grupo = $('#fa-g').value, centro = $('#fa-c') ? $('#fa-c').value.trim() : '';
    const m = $('#fa-m'), b = e.submitter || c.querySelector('.cu-btn');
    if (!usuario) { m.className = 'cu-msg err'; m.textContent = 'Escribe un usuario.'; return; }
    if (pass.length < 6) { m.className = 'cu-msg err'; m.textContent = 'La contraseña necesita al menos 6 caracteres.'; return; }
    b.disabled = true; m.className = 'cu-msg'; m.textContent = 'Creando…';
    try{
      await B.crear(nombre, usuario, pass, normTel(tel), grupo, centro);
      c.innerHTML = credenciales(nombre, usuario, pass, 'Alta hecha.', tel, grupo); enlazarWa(c);
      enlazarCopiar(nombre, usuario, pass, grupo);
      cargaLista();
    }catch(x){ console.error(x); b.disabled = false; m.className = 'cu-msg err';
      m.textContent = x.code === 'existe' ? 'Ese usuario ya existe. Elige otro (por ejemplo, añade la segunda letra del apellido).' : /weak-password/.test(x.code||'') ? 'La contraseña es demasiado débil.' : 'No se ha podido crear. Comprueba la conexión.'; }
  };
}
/* ---------- alta de un grupo ---------- */
function formGrupo(gr){
  gr = grupoOk(gr);
  const c = $('#cu-alta');
  c.innerHTML = `<div class="cu-form">
    <p class="cu-grcab" style="--g:${GRUPOS[gr].c}">${GRUPOS[gr].cab} · grupo</p>
    <p class="cu-msg" style="margin:0">Copia las dos columnas de vuestro Excel y pégalas cada una en su recuadro, <b>en el mismo orden</b>: la línea 1 de nombres va con la línea 1 de teléfonos, y así. El teléfono es opcional (si alguien no tiene, deja su línea vacía).</p>
    <div class="cu-fg2">
      <label><span>Nombre y apellidos</span><textarea id="fg-t" rows="10" placeholder="María López García&#10;Ahmed Benali&#10;Laura Pérez Ruiz" style="width:100%;box-sizing:border-box;font:inherit;font-size:15px;padding:10px 12px;border:2px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink);white-space:pre;line-height:1.5"></textarea></label>
      <label><span>WhatsApp</span><textarea id="fg-tel" rows="10" inputmode="tel" placeholder="600123456&#10;&#10;611222333" style="width:100%;box-sizing:border-box;font:inherit;font-size:15px;padding:10px 12px;border:2px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink);white-space:pre;line-height:1.5"></textarea></label>
    </div>
    <input type="hidden" id="fg-g" value="${gr}">
    ${gr === 'espa' ? campoCentro('fg-c').replace('Centro donde hace la ESPA', 'Centro donde hacen la ESPA (se aplica a toda la lista; luego se puede cambiar en cada ficha)') : ''}
    <div class="cu-btns" style="margin:0"><button class="cu-btn" id="fg-ver">Ver cómo quedan</button><button class="cu-btn sec" id="fg-x">Cancelar</button></div>
    <div id="fg-prev"></div></div>`;
  $('#fg-x').onclick = () => { c.innerHTML = ''; };
  $('#fg-ver').onclick = previsualiza;
  $('#fg-t').focus();
}
let grupo = [];
async function previsualiza(){
  const fmt = formato();
  const tels = $('#fg-tel').value.replace(/\s+$/,'').split('\n').map(x=>x.trim());
  const lineas = $('#fg-t').value.replace(/\s+$/,'').split('\n').map((x,i) => ({ l:x.replace(/\t/g,' ').trim(), tel:tels[i]||'' })).filter(x => x.l);
  const out = $('#fg-prev');
  if (!lineas.length){ out.innerHTML = '<p class="cu-msg err">Pega al menos un nombre.</p>'; return; }
  out.innerHTML = '<p class="cu-msg">Comprobando usuarios…</p>';
  let usados;
  try{ usados = new Set((await B.alumnos()).map(a=>a.usuario)); }catch(e){ out.innerHTML = '<p class="cu-msg err">No se ha podido comprobar el alumnado. Revisa la conexión.</p>'; return; }
  grupo = lineas.map(({l, tel}) => {
    const st = separaTel(l); if (tel) st.tel = tel; const p = partesNombre(st.resto); const nombre = (p.nombre + ' ' + p.apellidos).trim();
    const base = sugerirUsuario(p, fmt) || 'alumno';
    let u = base, k = 2; while (usados.has(u)) u = base + (k++);
    usados.add(u);
    return { nombre, usuario:u, pass:sugerirPass(), tel: normTel(st.tel), estado:'', grupo: $('#fg-g').value, centro: $('#fg-c') ? $('#fg-c').value.trim() : '' };
  });
  pintaGrupo();
}
function pintaGrupo(hecho){
  const out = $('#fg-prev');
  out.innerHTML = `<h3>${grupo.length} ${grupo.length===1?'alumno':'alumnos'} · ${GRUPOS[grupoOk(grupo[0] && grupo[0].grupo)].n}${hecho?'':' · revisa y corrige si hace falta'}</h3>
    <table class="cu-tabla cu-tg"><tr><td><b>Nombre</b></td><td><b>Usuario y contraseña</b></td></tr>
    ${grupo.map((g,i)=>`<tr><td>${h(g.nombre)}${g.tel?`<small style="display:block;color:var(--muted)">📱 ${h(g.tel.replace(/^34/,''))}</small>`:''}</td>
      <td style="text-align:left;color:var(--ink)">${hecho?`<b>${h(g.usuario)}</b>`:`<input data-i="${i}" data-k="usuario" value="${h(g.usuario)}" style="width:100%;box-sizing:border-box;font:inherit;padding:4px 6px;border:1px solid var(--line);border-radius:8px">`}
        <small style="display:block;color:var(--muted)">Contraseña: ${h(g.pass)}${g.estado?` · ${g.estado}`:''}</small>
        ${hecho && g.estado.startsWith('✓') ? `<div style="margin-top:6px">${g.tel ? botonWa(g.tel, mensajeAcceso(g.nombre, g.usuario, g.pass, g.grupo), g.usuario, true) : `<button class="cu-btn sec" style="padding:7px 11px;font-size:12.5px" data-copia="${i}">Copiar mensaje</button>`}</div>` : ''}</td></tr>`).join('')}</table>
    <div class="cu-btns">${hecho
      ? '<button class="cu-btn" id="fg-xls">Descargar Excel con usuarios y contraseñas</button><button class="cu-btn sec" id="fg-copia">Copiar todo</button>'
      : '<button class="cu-btn" id="fg-ok">Crear las cuentas</button>'}</div><p class="cu-msg" id="fg-m"></p>`;
  out.querySelectorAll('input[data-i]').forEach(el => el.oninput = () => { grupo[+el.dataset.i].usuario = normUsuario(el.value); });
  if (!hecho) $('#fg-ok').onclick = creaGrupo;
  else {
    $('#fg-xls').onclick = async () => { try{ await cargaXLSX(); const f = [['Nombre','Usuario','Contraseña','WhatsApp','Estado'], ...grupo.map(g=>[g.nombre,g.usuario,g.pass,g.tel?'+'+g.tel:'',g.estado.replace(/[✓✗] ?/,'')])];
      const ws = XLSX.utils.aoa_to_sheet(f); ws['!cols'] = [{wch:32},{wch:20},{wch:14},{wch:30}]; const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Usuarios');
      XLSX.writeFile(wb, 'Aula Virtual - usuarios del grupo.xlsx'); }catch(e){ $('#fg-m').textContent = 'No se ha podido descargar el Excel.'; } };
    out.querySelectorAll('[data-copia]').forEach(b => b.onclick = async () => { const g = grupo[+b.dataset.copia]; const t = mensajeAcceso(g.nombre, g.usuario, g.pass, g.grupo).replace(/\*/g,''); try{ await navigator.clipboard.writeText(t); b.textContent = 'Copiado ✓'; }catch(e){ prompt('Copia:', t); } });
    enlazarWa(out);
    $('#fg-copia').onclick = async () => { const url = location.href.split('#')[0].replace(/prueba\/?(index\.html)?$/, '');
      const txt = 'Aula Virtual: ' + url + '\n\n' + grupo.filter(g=>g.estado.startsWith('✓')).map(g=>`${g.nombre}\nUsuario: ${g.usuario}\nContraseña: ${g.pass}`).join('\n\n');
      try{ await navigator.clipboard.writeText(txt); $('#fg-copia').textContent = 'Copiado ✓'; }catch(e){ prompt('Copia:', txt); } };
  }
}
async function creaGrupo(){
  const b = $('#fg-ok'), m = $('#fg-m');
  const vistos = new Set();
  for (const g of grupo){ if (!g.usuario || vistos.has(g.usuario)){ m.className = 'cu-msg err'; m.textContent = 'Hay usuarios vacíos o repetidos: corrígelos antes de crear.'; return; } vistos.add(g.usuario); }
  b.disabled = true; m.className = 'cu-msg';
  let ok = 0;
  for (let i = 0; i < grupo.length; i++){
    const g = grupo[i]; m.textContent = `Creando ${i+1} de ${grupo.length}: ${g.nombre}…`;
    try{ await B.crear(g.nombre, g.usuario, g.pass, g.tel, g.grupo, g.centro); g.estado = '✓ creado'; ok++; }
    catch(x){ console.error(x); g.estado = x.code === 'existe' ? '✗ ese usuario ya existe' : '✗ no se ha podido crear'; }
  }
  pintaGrupo(true);
  $('#fg-m').textContent = `Hecho: ${ok} de ${grupo.length} cuentas creadas. Envía ahora los WhatsApp (uno a uno) y descarga el Excel: las contraseñas no se vuelven a mostrar.`;
  cargaLista();
}
/* ---------- mensaje de bienvenida (WhatsApp o copiar) ---------- */
function normTel(t){
  let d = String(t||'').replace(/[^\d+]/g,'');
  if (d.startsWith('+')) d = d.slice(1); else if (d.startsWith('00')) d = d.slice(2);
  if (/^[6789]\d{8}$/.test(d)) d = '34' + d;
  return d.length >= 10 ? d : '';
}
const GRUPOS = {
  escuela:{ n:'Escuela',  ico:'🏫', c:'#16357F', largo:'Escuela', cab:'🏫 Alta de alumnado de la <b>Escuela</b>' },
  espa:   { n:'ESPA',     ico:'🎓', c:'#7B3FB8', largo:'ESPA (instituto)', cab:'🎓 Alta de alumnado de la <b>ESPA</b> (instituto)' },
  posteso:{ n:'Post-ESO', ico:'🧭', c:'#0E8A7E', largo:'Post-ESO (orientación)', cab:'🧭 Alta de alumnado <b>Post-ESO</b> (orientación laboral y profesional)' },
  mas29:  { n:'+29',      ico:'👤', c:'#9A5B13', largo:'+29 (no computa en el objetivo)', cab:'👤 Alta de alumnado <b>+29</b> (mayores de 29 años · no computa en el objetivo)', noObjetivo:true }
};
const grupoDe = a => (a && GRUPOS[a.grupo]) ? a.grupo : 'escuela';
const grupoOk = g => GRUPOS[g] ? g : 'escuela';
/* Centro donde cursa la ESPA: sugerencias con los ya usados */
const CENTROS_BASE = ['Cruz de Humilladero', 'Gaona', 'Palma-Palmilla', 'Torcal', 'Trinidad'];
const listaCentros = () => [...new Set([...CENTROS_BASE, ...(listaAl || []).map(a => (a.centro || '').trim()).filter(Boolean)])].sort((a,b) => a.localeCompare(b,'es'));
const datalistCentros = () => `<datalist id="cu-centros">${listaCentros().map(c => `<option value="${h(c)}">`).join('')}</datalist>`;
const campoCentro = (id, v) => `<label><span>Centro donde hace la ESPA (instituto o centro de adultos)</span><input id="${id}" list="cu-centros" autocomplete="off" placeholder="Escribe o elige: Gaona, Trinidad…" value="${h(v||'')}">${datalistCentros()}</label>`;
function mensajeAcceso(nombre, usuario, pass, grupo){
  const url = location.href.split('#')[0].split('?')[0].replace(/prueba\/?(index\.html)?$/, '');
  const n = nombre.split(' ')[0];
  const intro = grupo === 'posteso'
    ? `¡Hola, ${n}! 👋 Te escribimos de la Escuela de Segunda Oportunidad de Arrabal. Te damos acceso a nuestra *Aula Virtual*. En ella trabajamos sobre todo los contenidos de la ESO, que tú ya tienes, pero queremos que también la uses para seguir en contacto con nosotros: desde ahí podrás *pedir tutorías y orientación*, consultar *recursos* y te iremos haciendo llegar *herramientas, cursos y formaciones* que te puedan interesar.`
    : grupo === 'espa'
    ? `¡Hola, ${n}! 👋 Te escribimos de la Escuela de Segunda Oportunidad de Arrabal. Como estás estudiando la *ESPA en el instituto*, te damos acceso también a nuestro *Aula Virtual*: temas explicados, juegos, fichas y ejercicios para repasar y prepararte. Es gratis y puedes usarla cuando quieras.`
    : `¡Hola, ${n}! 👋 Ya tienes tu cuenta en el *Aula Virtual* de la Escuela de Segunda Oportunidad de Arrabal. Desde hoy el aula pide usuario y contraseña: así guardamos tus notas y te avisamos de las clases y tus tutorías.`;
  const fin = grupo === 'espa' ? 'Cualquier duda, escríbenos por aquí. ¡Mucho ánimo con la ESPA! 💪' : grupo === 'posteso' ? 'Cualquier duda, escríbenos por aquí. ¡A por el siguiente paso! 🚀' : 'Cualquier duda, pregúntanos. ¡Nos vemos en clase!';
  return `${intro}

🔗 ${url}
👤 Usuario: *${usuario}*
🔑 Contraseña: *${pass}*

Solo tienes que escribirlos la primera vez; después el aula te recuerda.

✅ *Si ya tienes el Aula Virtual instalada*, ábrela y te pedirá estos datos.

📲 *Si todavía no la tienes, instálala en tu móvil como una app:*
• *Android:* abre el enlace en Chrome → menú ⋮ (arriba a la derecha) → «Instalar aplicación» o «Añadir a pantalla de inicio».
• *iPhone:* abre el enlace en Safari → botón Compartir (cuadrado con flecha) → «Añadir a pantalla de inicio».

*Cuando entres por primera vez:*
🔔 Pulsa el botón *«Activar avisos»* que sale arriba y luego *«Permitir»*. Así te llegarán al móvil los avisos de clases, cambios y tutorías.
📸 Pulsa *«Hacer mi foto»* y hazte un selfi. Es solo para que tus profes sepan quién eres: no la ve nadie más.

🤝 *¿Necesitas hablar con nosotros?* Puedes pedir una *tutoría individual* desde el aula: en la página de inicio, botón «Pide una tutoría».

${fin}`;
}
const WA_ICO = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style="flex:none"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.6-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>';
function botonWa(tel, txt, usuario, peq){
  return `<a class="cu-wa${peq?' peq':''}" data-wa="${h(usuario||'')}" href="${waEnlace(tel, txt)}" target="_blank" rel="noopener">${WA_ICO}<span>${peq?'WhatsApp':'Enviar por WhatsApp'}</span></a>`;
}
function botonWaCita(tel, txt){ return normTel(tel) ? `<a class="cu-wa" href="${waEnlace(tel, txt)}" target="_blank" rel="noopener">${WA_ICO}<span>Avisar por WhatsApp</span></a>` : ''; }
function enlazarWa(root){
  (root||document).querySelectorAll('a.cu-wa').forEach(a => a.addEventListener('click', () => {
    a.classList.add('ok'); a.querySelector('span').textContent = a.classList.contains('peq') ? 'Enviado' : 'Enviado por WhatsApp';
    if (a.dataset.wa) Promise.resolve(B.marcarWa(a.dataset.wa)).catch(()=>{});
  }));
}
const waEnlace = (tel, txt) => 'https://api.whatsapp.com/send?phone=' + normTel(tel) + '&text=' + encodeURIComponent(txt);
function mensajeCita(nombre, c, cancelada){
  const n = nombre.split(' ')[0];
  if (cancelada === 'cambiada') return `¡Hola, ${n}! 🔄 Hemos *cambiado tu tutoría individual* en la Escuela de Segunda Oportunidad de Arrabal. Ahora es:

📆 *${fCita(c.fecha)}* (${c.dur||30} min)
📍 ${c.lugar || LUGAR_DEF}${c.nota ? `
📝 ${c.nota}` : ''}

La tienes actualizada en el *Aula Virtual* y te avisaremos el día antes. Si no puedes venir, avísanos por aquí, por favor.`;
  if (cancelada) return `¡Hola, ${n}! Te escribimos de la Escuela de Segunda Oportunidad de Arrabal: hemos tenido que *cancelar tu tutoría* del ${fCita(c.fecha)}. Te propondremos otra fecha muy pronto. Disculpa las molestias.`;
  return `¡Hola, ${n}! 📅 Te hemos reservado una *tutoría individual* en la Escuela de Segunda Oportunidad de Arrabal:

📆 *${fCita(c.fecha)}* (${c.dur||30} min)
📍 ${c.lugar || LUGAR_DEF}${c.nota ? `
📝 ${c.nota}` : ''}

La tienes también en el *Aula Virtual*, en Mis notas → Mis tutorías, y te avisaremos el día antes. Si no puedes venir, avísanos por aquí, por favor.`;
}
function credenciales(nombre, usuario, pass, t, tel, grupo){
  const ok = normTel(tel);
  return `<div class="cu-ok"><b>${t}</b> Pásale estos datos a ${h(nombre)}:<br>Usuario: <code>${h(usuario)}</code><br>Contraseña: <code>${h(pass)}</code>
    <div class="cu-btns">${ok ? botonWa(tel, mensajeAcceso(nombre, usuario, pass, grupo), usuario) : ''}<button class="cu-btn ${ok?'sec':''}" id="cu-copia">Copiar mensaje</button></div>
    ${ok ? '' : '<p class="cu-msg">Si añades su WhatsApp, podrás enviárselo con un clic.</p>'}</div>`;
}
const FOTOS = { si:{ t:'Sí autoriza fotos', ico:'📷', c:'#1E8E3E' }, no:{ t:'NO autoriza fotos', ico:'🚫', c:'#C62828' }, '':{ t:'Permiso de fotos sin saber', ico:'❔', c:'#8A8F98' } };
const fotosDe = a => FOTOS[a.fotos === true ? 'si' : a.fotos === false ? 'no' : ''];
/* Foto de cara del alumno: se hace con la cámara o se sube una imagen; se guarda pequeña (240×240, JPEG) en su ficha. */
function caraDesdeArchivo(file){
  return new Promise((ok, mal) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const L = 240, cv = document.createElement('canvas'); cv.width = cv.height = L;
      const s = Math.min(img.naturalWidth, img.naturalHeight), x = (img.naturalWidth - s) / 2, y = (img.naturalHeight - s) / 2.6;
      cv.getContext('2d').drawImage(img, x, Math.max(0, y), s, s, 0, 0, L, L);
      URL.revokeObjectURL(url); ok(cv.toDataURL('image/jpeg', 0.82));
    };
    img.onerror = () => { URL.revokeObjectURL(url); mal(new Error('imagen')); };
    img.src = url;
  });
}
const avatar = (a, cls) => a.cara ? `<img class="${cls||'av'}" src="${h(a.cara)}" alt="">` : `<b class="${cls||'av'}">${h((a.nombre||'?')[0].toUpperCase())}</b>`;
function pintaCara(a){
  const sec = $('#cu-cara'); if (!sec) return;
  const cab = $('#cu-cara-cab'); if (cab) cab.outerHTML = avatar(a, 'cu-cara-cab" id="cu-cara-cab');
  sec.innerHTML = `<h2>Foto de perfil</h2><div class="cu-cara-box">${avatar(a, 'cu-cara-g')}<div>
    <div class="cu-btns" style="margin:0"><label class="cu-btn">📸 Hacer foto<input type="file" accept="image/*" capture="environment" hidden data-cara></label><label class="cu-btn sec">🖼️ Subir imagen<input type="file" accept="image/*" hidden data-cara></label>${a.cara ? '<button class="cu-btn sec" id="cu-cara-x">Quitar</button>' : ''}</div>
    <p class="cu-msg" id="cu-cara-m">${a.fotos === false ? '<b style="color:#C62828">Ojo: no autoriza fotos.</b> Esta foto es solo para reconocerle en el panel; solo la ven los docentes.' : 'Solo la ven los docentes (el alumno no la ve).'}</p></div></div>`;
  const m = $('#cu-cara-m');
  sec.querySelectorAll('[data-cara]').forEach(inp => inp.onchange = async () => {
    const f = inp.files && inp.files[0]; if (!f) return;
    m.className = 'cu-msg'; m.textContent = 'Guardando la foto…';
    try{ const d = await caraDesdeArchivo(f); await B.ponerCara(a.usuario, d); a.cara = d; pintaCara(a); }
    catch(x){ console.error(x); m.className = 'cu-msg err'; m.textContent = 'No se ha podido guardar la foto. Prueba otra vez o con otra imagen.'; }
  });
  const q = $('#cu-cara-x'); if (q) q.onclick = async () => {
    if (!confirm('¿Quitar la foto de ' + a.nombre + '?')) return;
    try{ await B.ponerCara(a.usuario, null); a.cara = null; pintaCara(a); }catch(x){ console.error(x); m.className = 'cu-msg err'; m.textContent = 'No se ha podido quitar.'; }
  };
}
/* Listado de permisos de imagen: todos de un vistazo, con filtro Sí / No / Sin saber */
let filtroFotos = '';
async function vistaFotos(){
  const app = appEl();
  app.innerHTML = `<a class="back" href="#panel">${I.back} Panel del docente</a><section class="head" style="--c:#16357F"><p class="kicker">Alumnado activo</p><h1>Permiso de imágenes y fotos</h1></section><section class="cu-sec" id="cu-pf"><p class="cu-vacio">Cargando…</p></section>`;
  try{
    const [al0, caras] = await Promise.all([B.alumnos(), B.caras().catch(() => ({}))]);
    if (location.hash !== '#permisos-fotos') return;
    const al = al0.filter(a => a.activo).map(a => ({ ...a, cara: caras[a.usuario] || null })).sort((a,b)=>a.nombre.localeCompare(b.nombre,'es'));
    const k = a => a.fotos === true ? 'si' : a.fotos === false ? 'no' : 'nd';
    const pinta = () => {
      const n = { '':al.length, si:0, no:0, nd:0 }; al.forEach(a => n[k(a)]++);
      const lista = al.filter(a => !filtroFotos || k(a) === filtroFotos);
      $('#cu-pf').innerHTML = `<div class="cu-pf-fil">${[['','Todos','#16357F'],['si','📷 Sí',FOTOS.si.c],['no','🚫 No',FOTOS.no.c],['nd','❔ Sin saber',FOTOS[''].c]].map(([f,t,c]) => `<button data-pf="${f}" class="${filtroFotos===f?'on':''}" style="--k:${c}">${t} <b>${n[f]}</b></button>`).join('')}</div>
        ${lista.length ? lista.map(a => `<div class="cu-pf-row ${k(a)}"><a href="#panel-${encodeURIComponent(a.usuario)}">${avatar(a)}<span>${h(a.nombre)}</span></a>
          <div class="cu-pf-seg">${[['si','📷','Sí'],['no','🚫','No'],['nd','❔','?']].map(([f,ic,t]) => `<button data-u="${h(a.usuario)}" data-v="${f}" class="${k(a)===f?'on':''}" style="--k:${FOTOS[f==='nd'?'':f].c}" title="${FOTOS[f==='nd'?'':f].t}" aria-label="${t}">${ic}</button>`).join('')}</div></div>`).join('')
        : '<p class="cu-vacio">No hay nadie en este grupo.</p>'}`;
      $('#cu-pf').querySelectorAll('[data-pf]').forEach(b => b.onclick = () => { filtroFotos = b.dataset.pf; pinta(); });
      $('#cu-pf').querySelectorAll('[data-u]').forEach(b => b.onclick = async () => {
        const a = al.find(x => x.usuario === b.dataset.u), v = b.dataset.v === 'si' ? true : b.dataset.v === 'no' ? false : null;
        try{ await B.ponerFotos(a.usuario, v); a.fotos = v; pinta(); }catch(x){ console.error(x); alert('No se ha podido guardar. Comprueba la conexión.'); }
      });
    };
    pinta();
  }catch(e){ console.error(e); $('#cu-pf').innerHTML = '<p class="cu-msg err">No se ha podido cargar el listado.</p>'; }
}
function pintaFotos(a){
  const sec = $('#cu-fotos'); if (!sec) return;
  const v = a.fotos === true ? 'si' : a.fotos === false ? 'no' : '';
  sec.innerHTML = `<h2>Permiso de fotos</h2><div class="cu-fotos">${[['si','📷 Sí'],['no','🚫 No'],['','❔ No lo sé']].map(([k,t]) => `<button data-f="${k}" class="${v===k?'on':''}" style="--k:${FOTOS[k].c}">${t}</button>`).join('')}</div><p class="cu-msg" id="cu-fotos-m">${v ? '' : 'Márcalo cuando lo sepáis.'}</p>`;
  sec.querySelectorAll('[data-f]').forEach(b => b.onclick = async () => {
    const k = b.dataset.f, val = k === 'si' ? true : k === 'no' ? false : null;
    try{ await B.ponerFotos(a.usuario, val); a.fotos = val; pintaFotos(a); pintaCara(a); }
    catch(x){ console.error(x); const m = $('#cu-fotos-m'); m.className = 'cu-msg err'; m.textContent = 'No se ha podido guardar. Comprueba la conexión.'; }
  });
}
function pintaAcceso(a, aviso){
  const sec = $('#cu-acc'); if (!sec) return;
  const tel = normTel(a.tel), env = a.waEnviado ? new Date(a.waEnviado) : null;
  sec.innerHTML = `<h2>Datos de acceso</h2>${aviso ? `<div class="cu-ok" style="margin:0 0 10px"><b>${h(aviso)}</b></div>` : ''}
    <div class="cu-fotos" style="margin:0 0 10px">${Object.entries(GRUPOS).map(([k,g]) => [k, g.ico + ' ' + g.largo, g.c]).map(([k,t,c]) => `<button data-grp="${k}" class="${grupoDe(a)===k?'on':''}" style="--k:${c}">${t}</button>`).join('')}</div>
    ${grupoDe(a) === 'espa' ? `<p style="margin:0 0 10px">🏫 Centro ESPA: <b>${a.centro ? h(a.centro) : '<i>sin indicar</i>'}</b> <button class="cu-btn sec" id="acc-centro" style="padding:4px 10px;font-size:12.5px;margin-left:4px">${a.centro ? 'Cambiar' : 'Añadir'}</button></p><div id="acc-centro-f"></div>` : ''}
    <p style="margin:0 0 6px">Usuario: <code>${h(a.usuario)}</code>${a.pass ? `<br>Contraseña: <code>${h(a.pass)}</code>` : ''}<br>WhatsApp: ${tel ? h(a.tel) : '<i>sin teléfono</i>'} <button class="cu-btn sec" id="acc-tel" style="padding:4px 10px;font-size:12.5px;margin-left:4px">${tel ? 'Cambiar' : 'Añadir'}</button></p>
    ${a.pass ? `<p class="cu-msg" style="margin:0 0 8px">${env ? `<b style="color:#1FA855">✓ Enviado por WhatsApp el ${fFecha(env)} a las ${fHora(env)}</b>` : '<b style="color:#C0392B">Todavía no se le han enviado los datos</b>'}</p>
      <div class="cu-btns" style="margin:0">${tel && env ? `<span class="cu-wa ok" style="cursor:default"><span>Enviado</span></span>` : ''}${tel ? `<a class="cu-wa" href="${waEnlace(a.tel, mensajeAcceso(a.nombre, a.usuario, a.pass, grupoDe(a)))}" target="_blank" rel="noopener">${WA_ICO}<span>${env ? 'Reenviar' : 'Enviar por WhatsApp'}</span></a>` : ''}<button class="cu-btn sec" id="cu-copia">Copiar mensaje</button></div>`
    : `<p class="cu-msg">La contraseña de este alumno no está guardada porque se creó antes de esta mejora. Pulsa <b>Nueva contraseña</b> (arriba) y podrás enviársela desde aquí.</p>`}`;
  const w = sec.querySelector('a.cu-wa');
  if (w) w.addEventListener('click', () => { Promise.resolve(B.marcarWa(a.usuario)).catch(()=>{}); a.waEnviado = new Date(); setTimeout(() => pintaAcceso(a), 400); });
  if (a.pass) enlazarCopiar(a.nombre, a.usuario, a.pass, grupoDe(a));
  const bc = $('#acc-centro'); if (bc) bc.onclick = () => {
    const f = $('#acc-centro-f'); f.innerHTML = `<div class="cu-form" style="margin:0 0 10px">${campoCentro('acc-c', a.centro)}<div class="cu-btns" style="margin:0"><button class="cu-btn" id="acc-c-ok">Guardar</button><button class="cu-btn sec" id="acc-c-x">Cancelar</button></div></div>`;
    $('#acc-c').focus(); $('#acc-c-x').onclick = () => { f.innerHTML = ''; };
    $('#acc-c-ok').onclick = async () => { const v = $('#acc-c').value.trim(); try{ await B.ponerCentro(a.usuario, v); a.centro = v; pintaAcceso(a); }catch(x){ console.error(x); alert('No se ha podido guardar. Comprueba la conexión.'); } };
  };
  sec.querySelectorAll('[data-grp]').forEach(b => b.onclick = async () => { try{ await B.ponerGrupo(a.usuario, b.dataset.grp); a.grupo = b.dataset.grp; pintaAcceso(a); }catch(x){ console.error(x); alert('No se ha podido guardar. Comprueba la conexión.'); } });
  $('#acc-tel').onclick = async () => {
    const t = prompt('Teléfono de WhatsApp de ' + a.nombre + ':', a.tel || ''); if (t == null) return;
    if (t.trim() && !normTel(t)) { alert('Ese número no parece válido. Escríbelo con 9 cifras.'); return; }
    try{ await B.ponerTel(a.usuario, t.trim()); a.tel = t.trim(); pintaAcceso(a); }catch(x){ console.error(x); alert('No se ha podido guardar. Comprueba la conexión.'); }
  };
}
function enlazarCopiar(nombre, usuario, pass, grupo){
  const b = $('#cu-copia'); if (!b) return;
  const txt = mensajeAcceso(nombre, usuario, pass, grupo).replace(/\*/g,'');
  b.onclick = async () => { try{ await navigator.clipboard.writeText(txt); b.textContent = 'Copiado ✓'; }catch(e){ prompt('Copia este mensaje:', txt); } };
}

async function fichaAlumno(u){
  const app = appEl();
  app.innerHTML = `<a class="back" href="#panel">${I.back} Panel del docente</a><section class="cu-sec"><p class="cu-vacio">Cargando…</p></section>`;
  try{
    const [al, its, vis, caras] = await Promise.all([B.alumnos(), B.intentos(u), B.visitas(u), B.caras().catch(() => ({}))]);
    const a = al.find(x => x.usuario === u);
    if (a) a.cara = caras[u] || null;
    if (location.hash !== '#panel-' + encodeURIComponent(u)) return;
    if (!a){ app.innerHTML = `<a class="back" href="#panel">${I.back} Panel del docente</a><section class="cu-sec"><p>Este alumno ya no existe.</p></section>`; return; }
    const total = vis.reduce((s,v)=>s+(v.min||0),0);
    app.innerHTML = `<a class="back" href="#panel">${I.back} Panel del docente</a>
      <section class="head cu-head-cara" style="--c:#16357F">${avatar(a, 'cu-cara-cab" id="cu-cara-cab')}<p class="kicker">${h(a.usuario)}${a.activo?'':' · de baja'}</p><h1>${h(a.nombre)}</h1>
        <p>${a.accesos===1?'1 acceso':(a.accesos||0)+' accesos'} · último ${hace(a.ultimoAcceso)} · ${total?`unos ${total} min en el aula`:'menos de 1 min en el aula'}</p></section>
      <section class="cu-sec"><div class="cu-btns" style="margin:0">
        <button class="cu-btn" id="fa-xls">Excel de este alumno</button>
        <button class="cu-btn sec" id="fa-pass">Nueva contraseña</button>
        <button class="cu-btn sec" id="fa-act">${a.activo?'Dar de baja':'Reactivar'}</button>
        <button class="cu-btn peligro" id="fa-del">Borrar</button></div><p class="cu-msg" id="fa-m"></p><div id="fa-out"></div></section>
      <section class="cu-sec" id="cu-cara"></section>
      <section class="cu-sec" id="cu-fotos"></section>
      <section class="cu-sec" id="cu-acc"></section>
      <section class="cu-sec" id="cu-tut-a"><p class="cu-vacio">Cargando tutorías…</p></section>
      ${notasHTML(its, 'Todavía no ha hecho ninguna actividad.')}
      <section class="cu-sec"><h2>Accesos</h2>${vis.length ? `<table class="cu-tabla">${vis.slice(0,40).map(v=>`<tr><td>${fFecha(v.inicio)}</td><td>${fHora(v.inicio)}</td><td>${v.min?`${v.min} min`:'menos de 1 min'}</td></tr>`).join('')}</table>${vis.length>40?`<p class="cu-msg">Se muestran los 40 últimos. El Excel los incluye todos.</p>`:''}` : '<p class="cu-vacio">Todavía no ha entrado.</p>'}</section>`;
    const m = $('#fa-m');
    pintaCara(a);
    pintaFotos(a);
    pintaAcceso(a);
    cargaCitasFicha(a);
    $('#fa-xls').onclick = e => excel(u, e.currentTarget, m);
    $('#fa-pass').onclick = async e => {
      const p = prompt('Nueva contraseña para ' + a.nombre + ' (mínimo 6 caracteres):', sugerirPass()); if (p == null) return;
      if (p.length < 6) { m.className = 'cu-msg err'; m.textContent = 'Mínimo 6 caracteres.'; return; }
      e.currentTarget.disabled = true; m.className = 'cu-msg'; m.textContent = 'Cambiando…';
      try{ await B.cambiarPass(u, p); m.textContent = ''; a.pass = p; a.waEnviado = null; pintaAcceso(a, 'Contraseña cambiada. Envíale los datos nuevos:'); }
      catch(x){ console.error(x); m.className = 'cu-msg err'; m.textContent = 'No se ha podido cambiar. Comprueba la conexión.'; }
      e.currentTarget.disabled = false;
    };
    $('#fa-act').onclick = async () => { try{ await B.activo(u, !a.activo); fichaAlumno(u); }catch(x){ console.error(x); m.className='cu-msg err'; m.textContent = 'No se ha podido cambiar.'; } };
    $('#fa-del').onclick = async () => {
      if (prompt(`Se borrarán ${a.nombre}, sus notas y sus accesos. No se puede deshacer.\nEscribe BORRAR para confirmar:`) !== 'BORRAR') return;
      m.className = 'cu-msg'; m.textContent = 'Borrando…';
      try{ await B.borrar(u); location.hash = '#panel'; }catch(x){ console.error(x); m.className='cu-msg err'; m.textContent = 'No se ha podido borrar.'; }
    };
  }catch(e){ console.error(e); app.querySelector('.cu-sec').innerHTML = '<p class="cu-msg err">No se han podido cargar los datos. Comprueba la conexión.</p>'; }
}

/* ---------- Excel ---------- */
function cargaXLSX(){
  if (window.XLSX) return Promise.resolve();
  return new Promise((ok, ko) => { const s = document.createElement('script'); s.src = XLSX_URL; s.onload = ok; s.onerror = ko; document.head.appendChild(s); });
}
async function excel(solo, btn, msg){
  btn.disabled = true; msg.className = 'cu-msg'; msg.textContent = 'Preparando el Excel…';
  try{
    await cargaXLSX();
    let al = (await B.alumnos()).sort((a,b)=>a.nombre.localeCompare(b.nombre,'es'));
    if (solo) al = al.filter(a => a.usuario === solo);
    const datos = [];
    for (const a of al){ const [its, vis] = await Promise.all([B.intentos(a.usuario), B.visitas(a.usuario)]); datos.push({ a, R: resumen(its), its, vis }); }
    const wb = XLSX.utils.book_new();
    const amb = AMBITOS.slice(0,3);
    const num = n => n == null ? '' : Math.round(n*10)/10;
    const fd = d => d ? `${fFecha(d)} ${fHora(d)}` : '';
    const res = [['Alumno','Usuario','Grupo','Centro ESPA','Estado','Permiso fotos','Avisos','Accesos','Último acceso','Minutos en el aula','Actividades hechas', ...amb.map(x=>'Media '+x.nombre), 'Media general']];
    datos.forEach(({a,R,vis}) => res.push([a.nombre, a.usuario, GRUPOS[grupoDe(a)].n, grupoDe(a)==='espa' ? (a.centro||'') : '', a.activo?'Activo':'De baja', a.fotos===true?'Sí':a.fotos===false?'No':'Sin saber', a.avisos?'Sí':'No', a.accesos||0, fd(a.ultimoAcceso), vis.reduce((s,v)=>s+(v.min||0),0), R.acts.length, ...amb.map(x=>num(R.amb[x.id].media)), num(R.general)]));
    const hr = XLSX.utils.aoa_to_sheet(res); hr['!cols'] = res[0].map((t,i)=>({ wch: i===0 ? 28 : Math.max(12, t.length+2) }));
    XLSX.utils.book_append_sheet(wb, hr, 'Resumen');
    const usados = new Set(['Resumen']);
    datos.forEach(({a,R,vis}) => {
      const f = [[a.nombre], [`Usuario: ${a.usuario}`, `Accesos: ${a.accesos||0}`, `Último acceso: ${fd(a.ultimoAcceso)}`], [],
        ['MEDIAS'], ['Ámbito','Media', 'Actividades'], ...amb.map(x => [x.nombre, num(R.amb[x.id].media), R.amb[x.id].acts.length]), ['General', num(R.general), R.acts.length], [],
        ['NOTAS'], ['Ámbito','Tema','Actividad','Tipo','Mejor nota','Última nota','Intentos','Última vez','Todas las notas']];
      amb.forEach(x => {
        const acts = R.amb[x.id].acts.slice().sort((p,q)=>(p.tema?0:1)-(q.tema?0:1) || (p.clase||0)-(q.clase||0));
        let temaPrev = null;
        acts.forEach(ac => {
          f.push([x.nombre, ac.tema ? `${ac.area} · ${ac.temaTitulo}` : 'Retos', ac.titulo, ({reto:'Reto', ficha:'Ficha'})[ac.tipo] || 'Juego', num(ac.mejor), num(ac.ultima.nota), ac.lista.length, fd(ac.ultima.fecha), ac.lista.map(i=>nota1(i.nota)).join(' → ')]);
        });
        const temas = [...new Set(acts.filter(z=>z.tema).map(z=>z.tema))];
        temas.forEach(t => { const g = acts.filter(z=>z.tema===t); f.push([x.nombre, `Media del tema: ${g[0].area} · ${g[0].temaTitulo}`, '', '', num(media(g.map(z=>z.mejor)))]); });
      });
      f.push([], ['ACCESOS'], ['Fecha','Hora','Minutos aprox.']);
      vis.slice().reverse().forEach(v => f.push([fFecha(v.inicio), fHora(v.inicio), v.min||0]));
      const ws = XLSX.utils.aoa_to_sheet(f);
      ws['!cols'] = [{wch:16},{wch:40},{wch:36},{wch:8},{wch:11},{wch:11},{wch:9},{wch:18},{wch:30}];
      let n = a.nombre.replace(/[\\\/\?\*\[\]:]/g,'').slice(0,28) || a.usuario, k = 2, base = n;
      while (usados.has(n)) n = base.slice(0,26) + ' ' + (k++);
      usados.add(n);
      XLSX.utils.book_append_sheet(wb, ws, n);
    });
    const hoy = new Date(); const fn = `Aula Virtual - ${solo ? (al[0]?al[0].nombre:solo) : 'notas y accesos'} - ${hoy.getFullYear()}-${String(hoy.getMonth()+1).padStart(2,'0')}-${String(hoy.getDate()).padStart(2,'0')}.xlsx`;
    XLSX.writeFile(wb, fn.normalize('NFD').replace(/[̀-ͯ]/g,''));
    msg.textContent = 'Excel descargado.';
  }catch(e){ console.error(e); msg.className = 'cu-msg err'; msg.textContent = 'No se ha podido preparar el Excel. Comprueba la conexión.'; }
  btn.disabled = false;
}

/* ---------- conexión con el aula ---------- */
window.AULA = {
  arranca(){
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    pantallaCargando();
    B.estado((u, aviso) => {
      yo = u;
      if (!u){ clearInterval(reloj); pantallaLogin(aviso); return; }
      quitarLogin();
      if (!u.admin) empiezaVisita();
      route();
    });
  },
  ruta(hh){
    if (!yo) return false;
    if (hh === 'notas'){ misNotas(); return true; }
    if (hh === 'panel' && yo.admin){ panel(); return true; }
    if (hh === 'permisos-fotos' && yo.admin){ vistaFotos(); return true; }
    if (hh.startsWith('panel-') && yo.admin){ fichaAlumno(decodeURIComponent(hh.slice(6))); return true; }
    return false;
  },
  despues(sec){
    if (!yo || sec !== 'inicio' || (location.hash && location.hash !== '#inicio')) return;
    const app = appEl(); if (app.querySelector('.cu-bar')) return;
    app.insertAdjacentHTML('afterbegin', `<div class="cu-bar"><b>Hola, ${h(yo.nombre.split(' ')[0])}</b>${yo.admin ? '<a href="#panel">Panel del docente</a>' : '<a href="#notas">Mis notas</a>'}<button id="cu-salir">Salir</button></div>`);
    $('#cu-salir').onclick = () => { if (confirm('¿Cerrar la sesión? Tendrás que volver a escribir tu usuario y contraseña.')) { location.hash = ''; B.salir(); } };
    const av = bloqueAvisos() + bloqueFoto(); if (av) app.querySelector('.cu-bar').insertAdjacentHTML('afterend', av);
    const bo = $('#cu-av-on'); if (bo) bo.onclick = () => activarAvisos(bo);
    enlazarFoto();
    bannerCitas();
  },
  async notaFicha(r){
    if (!yo) return;
    if (yo.admin){ const el = document.querySelector('.cu-slot'); if (el) el.textContent = 'Has entrado como profe: tu nota no se guarda. Entra con un alumno para probarlo.'; return; }
    const T = TEMAS[r.tema];
    const o = { actividad:'ficha-'+r.tema, tipo:'ficha', titulo:'Ficha: '+T.titulo, ambito:T.ambito, tema:r.tema, temaTitulo:T.titulo, area:T.area, clase:T.clase,
      nota: Math.round(r.aciertos / r.total * 100)/10, aciertos:r.aciertos, total:r.total, conTiempo:true, puntos:0 };
    const pinta = t => { const el = document.querySelector('.cu-slot'); if (el) el.innerHTML = t; };
    pinta('Guardando tu nota…');
    try{ await B.guardarIntento(yo.usuario, o); pinta('Nota guardada en <a href="#notas">Mis notas</a>.'); }
    catch(e){ console.error(e); pinta('No se ha podido guardar la nota (sin conexión).'); }
  },
  async nota(r){
    if (!yo) return;
    if (yo.admin){ setTimeout(() => { const s = document.querySelector('.score'); if (s) s.insertAdjacentHTML('beforeend', '<p class="cu-nota">Has entrado como profe: tu nota no se guarda.</p>'); }, 0); return; }
    const o = { ...infoActividad(r.id), nota: Math.round(r.aciertos / r.total * 100)/10, aciertos:r.aciertos, total:r.total, conTiempo:!!r.conTiempo, puntos:r.puntos||0 };
    const pinta = t => setTimeout(() => { const s = document.querySelector('.score'); if (!s) return; let p = s.querySelector('.cu-nota'); if (!p){ p = document.createElement('p'); p.className = 'cu-nota'; s.appendChild(p); } p.innerHTML = t; }, 0);
    pinta(`Tu nota: ${nota1(o.nota)} / 10 · guardando…`);
    try{ await B.guardarIntento(yo.usuario, o); pinta(`Tu nota: ${nota1(o.nota)} / 10 · guardada en <a href="#notas">Mis notas</a>`); }
    catch(e){ console.error(e); pinta(`Tu nota: ${nota1(o.nota)} / 10 · no se ha podido guardar (sin conexión).`); }
  }
};
})();
