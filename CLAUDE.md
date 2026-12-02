# Aula Virtual E2O · instrucciones para trabajar en este repositorio

Aula Virtual de la Escuela de Segunda Oportunidad (E2O) de la **Asociación Arrabal AID** en Málaga, para preparar la prueba libre de ESO de Andalucía. Se publica sola con GitHub Pages en https://e2oarrabal.github.io/aulavirtual/ cada vez que se sube un cambio a `main` (tarda 1-2 minutos).

## Quién lleva qué

| Parte | Responsable | Archivos |
|---|---|---|
| **Ámbito Científico-Tecnológico** (Matemáticas y Ciencias) | El profesor de Científico | `contenido/cientifico.js`, `pres/cie-*.pdf`, `fig/cie-*.jpg` y `fig/mat-*.jpg` |
| Comunicación, Social, Recursos, agenda, diseño, usuarios, avisos al móvil | Juan | Todo lo demás |

**Si trabajas para el profesor de Científico, solo puedes cambiar los archivos de su fila.** No toques `index.html`, `prueba/`, `sw.js`, `manifest.json`, `.github/`, `avisos/` ni nada de otro ámbito: lo mantiene Juan desde otro chat y los cambios chocarían. Si algo de Científico necesita un cambio fuera de su archivo (por ejemplo, en el diseño), no lo hagas: explica al profesor qué hay que pedirle a Juan.

**Nunca edites `avisos/aviso.json`**: cualquier cambio en ese archivo envía una notificación al móvil de todo el alumnado.

## Cómo está hecho

- `index.html` es la app (aula pública). `prueba/index.html` es la misma app con usuarios y notas (aún no activada). Las dos cargan `contenido/cientifico.js`, así que **un solo cambio en ese archivo vale para las dos**.
- **Después de cambiar `index.html`** (agenda, temas, diseño…), ejecuta `python3 herramientas/generar-prueba.py` para regenerar `prueba/index.html`; si no, la versión de prueba se queda atrás. No edites `prueba/index.html` a mano.
- Si cambias `prueba/cuentas.js` o `prueba/config.js`, actualiza también el `?v=` con el que los carga `prueba/index.html` (si no, los móviles siguen usando la copia antigua).
- `contenido/cientifico.js` se carga después de la app y antes de arrancarla. Si tiene un error, el resto del aula sigue funcionando, pero Científico se quedará vacío: compruébalo siempre antes de subir.

## Qué hay en `contenido/cientifico.js`

1. **El ámbito** (`AMBITOS[...] = { ... }`): secciones y **temario**. Cada fila del temario es una clase:
   `{n:10, s:'2026-12-07', ta:'mat-algebra-1', tb:'cie-evolucion', a:'Texto de Matemáticas', b:'Texto de Ciencias'}`
   - `s`: lunes de la semana de la clase (AAAA-MM-DD).
   - `ta` / `tb`: id del tema de Matemáticas / Ciencias. Sin `ta`/`tb`, la clase sale como «próximamente».
   - **Apertura automática:** cada tema se abre solo al alumnado **el viernes anterior a la semana de su clase** (según `clase` y la fecha `s` de su fila). Por eso conviene subir los temas con antelación: hasta ese viernes no se ven. Para revisarlos antes, abre el aula con `?ver=todo` al final de la dirección.
2. **Temas**:
   ```js
   TEMAS['mat-algebra-1'] = { ambito:'cientifico', area:'Matemáticas', clase:10, titulo:'…',
     intro:'…',
     apartados:[ {h:'1. Título', html:`<p>…</p>`}, … ],   // 4-6 apartados
     juego:'mat-algebra-1'
   };
   ```
   - `area` tiene que ser exactamente `'Matemáticas'` o `'Ciencias'`.
   - En `html` se puede usar: `<p>`, `<b>`, `<ul><li>`, `<ol>`, tablas `<div class="tabla"><table>…</table></div>`, recuadros `<p class="ojo">…</p>` (consejo) y `<p class="ej">…</p>` (ejemplo), y ejercicios resueltos desplegables `<details><summary>Practica: …</summary><p>Solución</p></details>`.
   - Vídeo de YouTube en un apartado: `TEMAS['id'].apartados[2].video = V('Título del vídeo','ID_DE_YOUTUBE');`
   - Ficha (opcional): `TEMAS['id'].ficha = { ejercicios:[ {e:'Enunciado', items:['a) …','b) …'], lineas:3, sol:'Solución'} ] };`
3. **Juegos** (tipo Kahoot, 20-30 preguntas):
   ```js
   JUEGOS['mat-algebra-1'] = { ambito:'cientifico', titulo:'…', preguntas:[
     {q:'Pregunta', op:['Correcta','Incorrecta','Incorrecta','Incorrecta'], ok:0, ex:'Explicación breve'},
   ]};
   ```
   `ok` es la posición de la respuesta correcta en `op` (se barajan al jugar). Los «Retos de Matemáticas / Ciencias» se crean solos juntando los juegos de los temas.
4. **Presentaciones**: sube el PDF a `pres/` (por ejemplo `pres/cie-10.pdf`) y añádelo a `PRES.cientifico = { 10:'pres/cie-10.pdf' }`.

Estilo: español claro y cercano, para adultos jóvenes que vuelven a estudiar; ejemplos de la vida diaria y de Andalucía; nada de contenido que no esté en el temario oficial de la prueba.

## Cómo subir un cambio

1. `git pull` antes de empezar.
2. Edita solo tus archivos.
3. Comprueba que no hay errores: `node --check contenido/cientifico.js`
   Si puedes, ábrelo en local (`python3 -m http.server`) y mira el tema y el juego nuevos.
4. `git add` solo de tus archivos, `git commit -m "Científico: …"` con un mensaje claro, y `git push`.
5. Si el push falla porque hay cambios nuevos: `git pull --rebase` y vuelve a hacer `git push`.
6. Comprueba que la publicación ha terminado bien (pestaña Actions del repositorio o `gh api repos/e2oarrabal/aulavirtual/actions/runs`).
