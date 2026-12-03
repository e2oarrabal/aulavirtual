// Avisos que escriben los docentes en el Panel («📣 Enviar aviso»). Lo ejecuta GitHub Actions cada 5 minutos.
// El panel guarda cada aviso en ajustes/difusion-<fecha> con estado 'pendiente'; aquí se envía y se marca como 'enviado'.
const admin = require('firebase-admin');
if (!process.env.FIREBASE_SA) { console.log('Falta el secreto FIREBASE_SA.'); process.exit(0); }
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SA)) });
const db = admin.firestore();
(async () => {
  const pend = (await db.collection('ajustes').where('estado', '==', 'pendiente').get()).docs.filter(d => d.data().tipo === 'difusion');
  if (!pend.length) { console.log('No hay avisos pendientes.'); return; }
  const alumnos = (await db.collection('alumnos').where('activo', '==', true).get()).docs;
  for (const p of pend) {
    const a = p.data(), grupo = a.grupo || '';
    await p.ref.update({ estado: 'enviando' });
    const destino = alumnos.filter(d => !grupo || (d.data().grupo || 'escuela') === grupo);
    const tokens = [];
    for (const al of destino) (await al.ref.collection('avisos').get()).docs.forEach(d => d.data().token && tokens.push(d));
    let ok = 0, fallos = 0;
    for (let i = 0; i < tokens.length; i += 500) {
      const lote = tokens.slice(i, i + 500);
      const r = await admin.messaging().sendEachForMulticast({
        tokens: lote.map(d => d.data().token),
        data: { titulo: a.titulo || 'Aula Virtual E2O', texto: a.texto || '', url: '', id: p.id },
        webpush: { headers: { Urgency: 'high', TTL: String(3 * 24 * 3600) } }
      });
      for (let k = 0; k < r.responses.length; k++) {
        const x = r.responses[k];
        if (x.success) ok++;
        else { fallos++; if (/registration-token-not-registered|invalid-registration-token|invalid-argument/.test((x.error && x.error.code) || '')) await lote[k].ref.delete(); }
      }
    }
    await p.ref.update({ estado: 'enviado', enviado: admin.firestore.FieldValue.serverTimestamp(), alumnos: destino.length, moviles: ok, fallos });
    console.log(`${p.id}: ${destino.length} alumnos, ${ok} móviles, ${fallos} fallos`);
  }
})().catch(e => { console.error(e); process.exit(1); });
