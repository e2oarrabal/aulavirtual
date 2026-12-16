// Diagnóstico temporal: cuenta tutorías guardadas (sin nombres).
const admin = require('firebase-admin');
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SA)) });
const db = admin.firestore();
(async () => {
  const al = (await db.collection('alumnos').get()).docs;
  let total = 0;
  for (const a of al) {
    const cs = (await a.ref.collection('citas').get()).docs;
    for (const c of cs) { total++; const d = c.data(); const f = d.fecha && d.fecha.toDate ? d.fecha.toDate().toISOString() : String(d.fecha);
      console.log(`cita · fecha ${f} · estado ${d.estado} · tipo fecha ${d.fecha && d.fecha.constructor && d.fecha.constructor.name} · creadaPor ${(d.creadaPor||'').split('@')[0].slice(0,3)}… · avisoCreada ${d.avisoCreada}`); }
  }
  console.log('alumnos', al.length, 'citas', total);
})().catch(e => { console.error(e); process.exit(1); });
