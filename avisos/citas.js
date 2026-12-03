// Avisos al móvil de las tutorías (lo ejecuta GitHub Actions cada 15 minutos).
// - Tutoría nueva: aviso en cuanto se detecta.
// - Recordatorio: el día anterior desde las 10:00 (hora de Madrid), o el mismo día si se creó con menos antelación.
// - Tutoría cambiada (editada desde el panel): aviso «Tutoría cambiada» y nuevo recordatorio.
// - Tutoría cancelada: aviso de cancelación.
const admin = require('firebase-admin');
if (!process.env.FIREBASE_SA) { console.log('Falta el secreto FIREBASE_SA.'); process.exit(0); }
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SA)) });
const db = admin.firestore();
const RUTA = '#notas';
const TZ = 'Europe/Madrid';
const dia = d => new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year:'numeric', month:'2-digit', day:'2-digit' }).format(d);
const hora = d => +new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour:'2-digit', hourCycle:'h23' }).format(d);
const texto = d => new Intl.DateTimeFormat('es-ES', { timeZone: TZ, weekday:'long', day:'numeric', month:'long', hour:'2-digit', minute:'2-digit' }).format(d);
const hhmm = d => new Intl.DateTimeFormat('es-ES', { timeZone: TZ, hour:'2-digit', minute:'2-digit' }).format(d);

async function enviar(ref, titulo, cuerpo, id) {
  const av = await ref.collection('avisos').get();
  const docs = av.docs.filter(d => d.data().token);
  if (!docs.length) return 0;
  const r = await admin.messaging().sendEachForMulticast({
    tokens: docs.map(d => d.data().token),
    data: { titulo, texto: cuerpo, url: RUTA, id },
    webpush: { headers: { Urgency: 'high', TTL: String(24 * 3600) } }
  });
  for (let k = 0; k < r.responses.length; k++) {
    const x = r.responses[k];
    if (!x.success && /registration-token-not-registered|invalid-registration-token|invalid-argument/.test((x.error && x.error.code) || '')) await docs[k].ref.delete();
  }
  return r.successCount;
}

(async () => {
  const ahora = new Date(), manana = new Date(ahora.getTime() + 864e5);
  const alumnos = await db.collection('alumnos').where('activo', '==', true).get();
  let n = 0;
  for (const a of alumnos.docs) {
    const citas = await a.ref.collection('citas').get();
    for (const c of citas.docs) {
      const d = c.data(), f = d.fecha && d.fecha.toDate ? d.fecha.toDate() : null;
      if (!f) continue;
      const lugar = d.lugar ? ` en ${d.lugar}` : '';
      if (d.estado === 'cancelada') {
        if (!d.avisoCancelada && f > ahora) { n += await enviar(a.ref, '❌ Tutoría cancelada', `Se ha cancelado tu tutoría del ${texto(f)}.`, c.id + '-c'); }
        if (!d.avisoCancelada) await c.ref.update({ avisoCancelada: true });
        continue;
      }
      if (f < ahora) continue;
      const tocaRecordatorio = dia(f) === dia(ahora) || (dia(f) === dia(manana) && hora(ahora) >= 10);
      if (!d.avisoCreada) {
        const cuerpo = `${d.cambiada ? 'Tu tutoría ahora es el' : 'Tienes tutoría el'} ${texto(f)}${lugar}.${d.nota ? ' ' + d.nota : ''}`;
        n += await enviar(a.ref, d.cambiada ? '🔄 Tutoría cambiada' : '📅 Nueva tutoría', cuerpo, c.id + (d.cambiada ? '-m' + (d.cambiada.toMillis ? d.cambiada.toMillis() : '') : '-n'));
        await c.ref.update({ avisoCreada: true, avisoDiaAntes: tocaRecordatorio ? true : !!d.avisoDiaAntes });
      } else if (!d.avisoDiaAntes && tocaRecordatorio) {
        const cuando = dia(f) === dia(ahora) ? 'Hoy' : 'Mañana';
        n += await enviar(a.ref, `⏰ ${cuando} tienes tutoría`, `A las ${hhmm(f)}${lugar}.${d.nota ? ' ' + d.nota : ''}`, c.id + '-r');
        await c.ref.update({ avisoDiaAntes: true });
      }
    }
  }
  console.log('Avisos de tutoría enviados:', n);
})().catch(e => { console.error(e); process.exit(1); });
