/* =====================================================================
   ÁMBITO CIENTÍFICO-TECNOLÓGICO · Aula Virtual E2O (Asociación Arrabal AID)
   Todo el contenido de Científico está en este archivo: temario, temas,
   juegos, fichas, vídeos, dibujos y presentaciones. Lee CLAUDE.md antes
   de cambiar nada.
   ===================================================================== */

/* ---------- 1. El ámbito: secciones y TEMARIO (fechas y enlaces a los temas) ----------
   En cada fila del temario: ta = id del tema de Matemáticas, tb = id del tema de Ciencias. */
AMBITOS[AMBITOS.findIndex(a => a.id === 'cientifico')] =
{ id:'cientifico', c:'--cie', ico:'cie', nombre:'Científico-Tecnológico', sub:'Matemáticas y Ciencias',
    intro:'Matemáticas, Biología y Geología, Física y Química, Tecnología y salud, para preparar la prueba libre de ESO.',
    secciones:[
      { nombre:'Libro', libro:true },
      { nombre:'Temario', temario:{ la:'Matemáticas', lb:'Ciencias', filas:[
        {n:1, s:'2026-09-28', tb:'cie-universo', a:'', b:'Presentación del ámbito. Bloque 1 · Tema 1 El Universo y la Tierra: galaxias, estrellas y sistema solar'},
        {n:2, s:'2026-10-05', tb:'cie-universo', a:'', b:'Bloque 1 · Tema 1 El Universo y la Tierra: la Tierra, la Luna y las condiciones para la vida'},
        {n:3, s:'2026-10-12', tb:'cie-elementos', a:'', b:'Bloque 1 · Tema 1: los elementos químicos I'},
        {n:4, s:'2026-10-26', tb:'cie-elementos', a:'', b:'Bloque 1 · Tema 1: los elementos químicos II'},
        {n:5, s:'2026-11-02', ta:'mat-notacion', a:'Bloque 1 · Tema 1: notación científica', b:''},
        {n:6, s:'2026-11-09', ta:'mat-enteros', tb:'cie-tierra', a:'Bloque 2 · Tema 1 Números enteros', b:'Bloque 1 · Tema 2 La representación de la Tierra y Tema 3 Tierra, aire y agua'},
        {n:7, s:'2026-11-16', ta:'mat-racionales', tb:'cie-biodiversidad-tic', a:'Bloque 2 · Tema 2 Números racionales y resolución de problemas', b:'Bloque 1 · Tema 4 Biodiversidad y Bloque 2 · Tema 3 Hardware y software'},
        {n:8, s:'2026-11-23', ta:'mat-si-unidades', tb:'cie-aula-relieve', a:'Bloque 4 · Tema 1 Sistema Internacional de Unidades', b:'Bloque 2 · Tema 4 Un aula en mi casa y Bloque 3 · Tema 1 El relieve terrestre'},
        {n:9, s:'2026-11-30', ta:'mat-unidades-derivadas', tb:'cie-energia-celula', a:'Bloque 4 · Tema 2 Unidades derivadas', b:'Bloque 3 · Tema 2 La energía interna de la Tierra y Tema 3 La célula y la genética'},
        {n:10, s:'2026-12-07', ta:'mat-algebra-1', tb:'cie-evolucion-materia', a:'Bloque 5 · Tema 3 Álgebra básica I: expresiones y ecuaciones de primer grado', b:'Bloque 3 · Tema 4 La evolución y Bloque 4 · Tema 3 Estados de agregación, mezclas y disoluciones'},
        {n:11, s:'2026-12-14', ta:'mat-algebra-2', tb:'cie-materiales-agua', a:'Bloque 5 · Tema 3 Álgebra básica II: sistemas y problemas', b:'Bloque 4 · Tema 4 Materiales y Bloque 5 · Tema 1 El agua: composición y propiedades'},
        {n:12, s:'2027-01-11', ta:'mat-geometria-1', tb:'cie-agua-ecosistemas', a:'Bloque 5 · Tema 4 Geometría I: Pitágoras, perímetros y áreas', b:'Bloque 5 · Tema 2 Usos del agua y Bloque 6 · Tema 1 Biosfera y ecosistemas'},
        {n:13, s:'2027-01-18', ta:'mat-geometria-2', tb:'cie-recursos-impacto', a:'Bloque 5 · Tema 4 Geometría II: volúmenes y capacidad', b:'Bloque 6 · Tema 2 Recursos naturales y Tema 3 Impacto ambiental'},
        {n:14, s:'2027-01-25', ta:'mat-estadistica-1', tb:'cie-sostenibilidad-alimentacion', a:'Bloque 7 · Tema 3 Haciendo estudios estadísticos I: tablas y gráficos', b:'Bloque 6 · Tema 4 Contaminación y desarrollo sostenible y Bloque 7 · Tema 1 ¿Qué somos? ¿Somos lo que comemos?'},
        {n:15, s:'2027-02-01', ta:'mat-estadistica-2', tb:'cie-nutricion-aparatos', a:'Bloque 7 · Tema 3 Haciendo estudios estadísticos II: media, mediana y moda. Inscripción en la prueba', b:'Bloque 7 · Tema 2 ¿Sabemos lo que comemos? y Tema 4 La nutrición aún no ha terminado'},
        {n:16, s:'2027-02-08', ta:'mat-movimiento', tb:'cie-sistema-nervioso', a:'Bloque 9 · Tema 1 Vectores y Tema 2 ¿Nos movemos?', b:'Bloque 8 · Tema 1 Sentimos, y por vías diferentes y Tema 2 La compleja tarea de coordinar'},
        {n:17, s:'2027-02-15', ta:'mat-mru-mrua', tb:'cie-locomotor-salud', a:'Bloque 9 · Tema 3 Los movimientos… más fáciles', b:'Bloque 8 · Tema 3 Nos movemos… ¿pero todo lo que deberíamos? y Tema 4 Más vale prevenir…'},
        {n:18, s:'2027-02-22', ta:'mat-problemas-1', tb:'cie-fuerzas-materia', a:'Problemas tipo examen: unidades, geometría y proporcionalidad', b:'Bloque 9 · Tema 4 ¿Fuerza? ¿Y eso qué es? y Bloque 10 · Tema 1 La materia, un componente del Universo'},
        {n:19, s:'2027-03-01', ta:'mat-vivienda-energia', tb:'cie-reacciones-energia', a:'Bloque 12 · Tema 1 Instalaciones en la vivienda y Tema 2 Eficiencia energética', b:'Bloque 10 · Tema 2 La materia se transforma y Tema 3 La energía'},
        {n:20, s:'2027-03-08', ta:'mat-finanzas', tb:'cie-energia-circuitos', a:'Bloque 12 · Tema 3 Gestión de gastos y planificación y Tema 4 Productos financieros', b:'Bloque 10 · Tema 4 La energía se transforma y Bloque 11 · Tema 1 Circuitos neumáticos e hidráulicos'},
        {n:21, s:'2027-03-15', ta:'mat-problemas-2', tb:'cie-electricidad-tic', a:'Repaso de problemas tipo examen', b:'Bloque 11 · Tema 2 Electricidad y electrónica, Tema 3 Telecomunicaciones y robótica y Tema 4 Servicios avanzados de las TIC'},
        {n:22, s:'2027-03-29', a:'Simulacro completo (2 horas) con un examen oficial', b:''},
        {n:23, s:'2027-04-05', a:'Corrección del simulacro, dudas y estrategia para el día del examen', b:''}
      ]}},
      { nombre:'Matemáticas', items:[] },
      { nombre:'Ciencias', items:[] },
      { nombre:'Presentaciones', presentaciones:true },
      { nombre:'El examen', info:'<b>2 horas · 100 puntos · se aprueba con 50 · con calculadora básica.</b> Tiene cinco partes: conceptos básicos (15 puntos), comprensión de un texto científico (20), gráficas, imágenes o esquemas (30), una redacción de 150 palabras (15) y un problema con cálculos (20). En los últimos exámenes han salido la dieta y los aparatos del cuerpo humano, la energía, el átomo y problemas de volúmenes y cambio de unidades.',
        items:[{tipo:'enlace', url:JUNTA.cie, titulo:'La prueba de Científico-Tecnológico (Junta)', desc:'Estructura oficial y materiales de este ámbito'}, ...LINKS_EXAMEN] }
    ]};

/* ---------- 2. Temas de las clases 1 a 6, juegos, fichas, vídeos y dibujos ---------- */
/* ===== ÁMBITO CIENTÍFICO-TECNOLÓGICO (orden CREA) ===== */
TEMAS['cie-universo'] = { ambito:'cientifico', area:'Ciencias', clase:1, titulo:'El Universo y la Tierra',
  intro:'Qué es el Universo, cómo son las galaxias, las estrellas y el sistema solar, cómo se mueven la Tierra y la Luna y por qué la Tierra es el único planeta conocido con vida.',
  apartados:[
    {h:'1. ¿Qué es el Universo?', html:`
      <p>El <b>Universo</b> es todo lo que existe: la materia (planetas, estrellas, gas, polvo), la energía (como la luz) y el espacio que lo contiene. Es tan grande que todavía no sabemos dónde acaba.</p>
      <p>La teoría más aceptada sobre su origen es el <b>Big Bang</b> (la gran explosión): hace unos <b>13.800 millones de años</b> toda la materia y la energía estaban concentradas en un punto muy pequeño y muy caliente que empezó a expandirse. El Universo <b>sigue expandiéndose hoy</b>: las galaxias se alejan unas de otras.</p>
      <p>Para medir distancias tan enormes no sirven los kilómetros. Se usa el <b>año luz</b>: la distancia que recorre la luz en un año, unos <b>9,5 billones de km</b> (9,5 × 10¹² km). La luz viaja a <b>300.000 km por segundo</b>.</p>
      <p class="ojo"><b>Ojo:</b> el año luz es una medida de <b>distancia</b>, no de tiempo, aunque lleve la palabra «año».</p>
      <details><summary>Practica: la estrella más cercana al Sol, Próxima Centauri, está a 4,2 años luz. ¿Qué significa?</summary><p>Que su luz tarda 4,2 años en llegar hasta nosotros. Cuando la vemos, la estamos viendo como era hace 4,2 años.</p></details>`},
    {h:'2. Galaxias y estrellas', html:`
      <p>Una <b>galaxia</b> es un enorme conjunto de estrellas, gas y polvo que se mantienen unidos por la <b>gravedad</b>. En el Universo hay miles de millones de galaxias.</p>
      <div class="tabla"><table>
        <tr><th>Tipo de galaxia</th><th>Cómo es</th></tr>
        <tr><td><b>Espiral</b></td><td>Un centro abultado con brazos que giran alrededor. Ejemplo: la <b>Vía Láctea</b>.</td></tr>
        <tr><td><b>Elíptica</b></td><td>Forma de balón o de huevo, sin brazos.</td></tr>
        <tr><td><b>Irregular</b></td><td>Sin una forma definida.</td></tr>
      </table></div>
      <p>Nuestra galaxia es la <b>Vía Láctea</b>: una galaxia espiral con más de 100.000 millones de estrellas. El Sol está en uno de sus brazos, lejos del centro.</p>
      <p>Las <b>estrellas</b> son enormes bolas de gas (sobre todo <b>hidrógeno y helio</b>) que producen luz y calor por <b>reacciones nucleares</b> en su interior. Nacen en nubes de gas y polvo llamadas <b>nebulosas</b>. El <b>Sol</b> es una estrella mediana, la más cercana a nosotros. Las <b>constelaciones</b> son grupos de estrellas que vemos formando figuras en el cielo, como la Osa Mayor.</p>`},
    {h:'3. El sistema solar', html:`
      <p>El <b>sistema solar</b> está formado por el <b>Sol</b> y todo lo que gira a su alrededor atraído por su gravedad. El Sol tiene el 99,8 % de toda la masa del sistema solar.</p>
      <div class="tabla"><table>
        <tr><th>Componente</th><th>Qué es</th><th>Ejemplos</th></tr>
        <tr><td><b>Planetas interiores o rocosos</b></td><td>Pequeños, sólidos y cercanos al Sol</td><td>Mercurio, Venus, Tierra, Marte</td></tr>
        <tr><td><b>Planetas exteriores o gaseosos</b></td><td>Gigantes de gas, lejanos y con anillos</td><td>Júpiter (el más grande), Saturno, Urano, Neptuno</td></tr>
        <tr><td><b>Planetas enanos</b></td><td>Redondos, pero no han «limpiado» su órbita</td><td>Plutón, Ceres</td></tr>
        <tr><td><b>Satélites</b></td><td>Giran alrededor de un planeta</td><td>La Luna</td></tr>
        <tr><td><b>Asteroides</b></td><td>Rocas que giran alrededor del Sol, muchas entre Marte y Júpiter (cinturón de asteroides)</td><td>Vesta</td></tr>
        <tr><td><b>Cometas</b></td><td>Bolas de hielo y polvo; al acercarse al Sol forman una cola brillante</td><td>Cometa Halley</td></tr>
      </table></div>
      <p class="ojo"><b>Truco para el orden de los planetas:</b> «<b>M</b>i <b>V</b>ecino <b>T</b>iene <b>M</b>uchas <b>J</b>aulas <b>S</b>in <b>U</b>sar <b>N</b>unca»: Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano y Neptuno.</p>
      <p>La Tierra está a unos <b>150 millones de km</b> del Sol. Su luz tarda unos <b>8 minutos</b> en llegarnos.</p>`},
    {h:'4. Los movimientos de la Tierra y la Luna', html:`
      <div class="tabla"><table>
        <tr><th>Movimiento</th><th>Qué es</th><th>Cuánto dura</th><th>Consecuencia</th></tr>
        <tr><td><b>Rotación</b></td><td>La Tierra gira sobre sí misma, alrededor de su eje</td><td>24 horas (un día)</td><td>El <b>día y la noche</b></td></tr>
        <tr><td><b>Traslación</b></td><td>La Tierra da una vuelta alrededor del Sol</td><td>365 días y 6 horas (un año)</td><td>Las <b>estaciones</b>, junto con la inclinación del eje</td></tr>
      </table></div>
      <p>Las 6 horas que sobran cada año se juntan cada cuatro años en un día más: el 29 de febrero de los <b>años bisiestos</b>.</p>
      <p><b>¿Por qué hay estaciones?</b> El eje de la Tierra está <b>inclinado unos 23,5°</b>. Mientras da la vuelta al Sol, unas veces el hemisferio norte recibe los rayos más directos (verano) y otras más inclinados (invierno). <b>No es porque estemos más cerca o más lejos del Sol.</b></p>
      <ul>
        <li><b>Solsticios</b> (21 de junio y 21 de diciembre): el día más largo y el más corto del año.</li>
        <li><b>Equinoccios</b> (hacia el 21 de marzo y el 23 de septiembre): el día y la noche duran lo mismo.</li>
      </ul>
      <p>La <b>Luna</b> tarda unos <b>28 días</b> en dar la vuelta a la Tierra y siempre nos enseña la misma cara. Según cómo la ilumina el Sol vemos sus <b>fases</b>: luna nueva, cuarto creciente, luna llena y cuarto menguante. La Luna también provoca las <b>mareas</b> con su gravedad. Cuando el Sol, la Tierra y la Luna se alinean hay <b>eclipses</b>: de Sol, si la Luna tapa el Sol; de Luna, si la sombra de la Tierra cae sobre la Luna.</p>
      <details><summary>Practica: en Málaga en julio hace calor y en Argentina hace frío. ¿Por qué, si es el mismo día?</summary><p>Porque están en hemisferios distintos. En julio el hemisferio norte (Málaga) recibe los rayos del Sol más directos y es verano; el hemisferio sur (Argentina) los recibe más inclinados y es invierno.</p></details>`},
    {h:'5. La Tierra, un planeta con vida', html:`
      <p>La Tierra es el único planeta conocido con vida. Lo es porque reúne varias condiciones a la vez:</p>
      <div class="tabla"><table>
        <tr><th>Condición</th><th>Por qué es importante</th></tr>
        <tr><td><b>Distancia adecuada al Sol</b></td><td>Ni demasiado cerca ni demasiado lejos: la temperatura permite que haya <b>agua líquida</b>.</td></tr>
        <tr><td><b>Agua líquida</b></td><td>Es imprescindible para todos los seres vivos.</td></tr>
        <tr><td><b>Atmósfera</b></td><td>Contiene oxígeno, nos protege de la radiación ultravioleta (capa de ozono) y mantiene una temperatura suave (efecto invernadero natural).</td></tr>
        <tr><td><b>Campo magnético</b></td><td>Funciona como un escudo frente a las partículas que lanza el Sol (viento solar).</td></tr>
        <tr><td><b>Bioelementos</b></td><td>Los elementos que forman los seres vivos: <b>carbono (C), hidrógeno (H), oxígeno (O), nitrógeno (N)</b>, fósforo (P) y azufre (S).</td></tr>
      </table></div>
      <p><b>Comparación con la Luna:</b> la Luna está a la misma distancia del Sol, pero no tiene atmósfera ni agua líquida. Por eso pasa de unos 120 °C de día a −170 °C de noche y no tiene vida.</p>
      <p class="ojo"><b>En el examen:</b> en abril de 2025 salió un verdadero o falso sobre las condiciones para la vida en la Tierra y su comparación con la Luna.</p>`}
  ],
  juego:'cie-universo'
};

TEMAS['cie-elementos'] = { ambito:'cientifico', area:'Ciencias', clase:3, titulo:'Los elementos químicos: el átomo y la tabla periódica',
  intro:'De qué está hecha la materia: los átomos y sus partes, el número atómico y el másico, la tabla periódica y la diferencia entre elementos y compuestos.',
  apartados:[
    {h:'1. La materia está hecha de átomos', html:`
      <p>Todo lo que nos rodea, nuestro cuerpo incluido, está formado por partículas diminutas llamadas <b>átomos</b>. Son tan pequeños que en la punta de un alfiler caben millones de millones.</p>
      <p>Un <b>elemento químico</b> es una sustancia formada por un solo tipo de átomo. Se conocen <b>118 elementos</b>; unos 90 existen en la naturaleza y el resto se han fabricado en laboratorios. Cada elemento tiene un <b>símbolo</b> de una o dos letras; la primera siempre va en mayúscula.</p>
      <div class="tabla"><table>
        <tr><th>Elemento</th><th>Símbolo</th><th>Elemento</th><th>Símbolo</th></tr>
        <tr><td>Hidrógeno</td><td><b>H</b></td><td>Sodio</td><td><b>Na</b></td></tr>
        <tr><td>Helio</td><td><b>He</b></td><td>Hierro</td><td><b>Fe</b></td></tr>
        <tr><td>Carbono</td><td><b>C</b></td><td>Cobre</td><td><b>Cu</b></td></tr>
        <tr><td>Nitrógeno</td><td><b>N</b></td><td>Oro</td><td><b>Au</b></td></tr>
        <tr><td>Oxígeno</td><td><b>O</b></td><td>Plata</td><td><b>Ag</b></td></tr>
        <tr><td>Calcio</td><td><b>Ca</b></td><td>Cloro</td><td><b>Cl</b></td></tr>
      </table></div>
      <p>En el <b>Universo</b> los elementos más abundantes son el <b>hidrógeno y el helio</b>, que forman las estrellas. En la corteza terrestre abundan el <b>oxígeno y el silicio</b>. En los seres vivos, el <b>carbono, hidrógeno, oxígeno y nitrógeno</b>.</p>`},
    {h:'2. Las partes del átomo', html:`
      <p>El átomo tiene dos zonas: el <b>núcleo</b>, en el centro, y la <b>corteza</b>, alrededor, donde se mueven los electrones.</p>
      <div class="tabla"><table>
        <tr><th>Partícula</th><th>Dónde está</th><th>Carga</th></tr>
        <tr><td><b>Protón</b></td><td>Núcleo</td><td>Positiva (+)</td></tr>
        <tr><td><b>Neutrón</b></td><td>Núcleo</td><td>Sin carga (neutra)</td></tr>
        <tr><td><b>Electrón</b></td><td>Corteza</td><td>Negativa (−)</td></tr>
      </table></div>
      <p>Casi toda la masa del átomo está en el núcleo. Los electrones pesan muchísimo menos que los protones y los neutrones.</p>
      <p class="ojo"><b>Un átomo es neutro</b> (no tiene carga) cuando tiene el <b>mismo número de protones que de electrones</b>: las cargas + y − se compensan.</p>`},
    {h:'3. Número atómico, número másico e iones', html:`
      <div class="tabla"><table>
        <tr><th>Concepto</th><th>Letra</th><th>Qué indica</th></tr>
        <tr><td><b>Número atómico</b></td><td>Z</td><td>El número de <b>protones</b>. Es el «DNI» del elemento: todos los átomos de oxígeno tienen Z = 8.</td></tr>
        <tr><td><b>Número másico</b></td><td>A</td><td>Protones + neutrones.</td></tr>
        <tr><td><b>Neutrones</b></td><td>N</td><td>Se calculan restando: <b>N = A − Z</b>.</td></tr>
      </table></div>
      <p>Ejemplo: el sodio tiene <b>Z = 11</b> y <b>A = 23</b>. Tiene 11 protones, 23 − 11 = <b>12 neutrones</b> y, si es neutro, <b>11 electrones</b>.</p>
      <p>Un <b>ion</b> es un átomo que ha ganado o perdido electrones y por eso tiene carga:</p>
      <ul>
        <li><b>Catión</b> (carga +): ha <b>perdido</b> electrones. Ejemplo: Na⁺ tiene 10 electrones.</li>
        <li><b>Anión</b> (carga −): ha <b>ganado</b> electrones. Ejemplo: Cl⁻ tiene 18 electrones (el cloro tiene Z = 17).</li>
      </ul>
      <p>Los <b>isótopos</b> son átomos del mismo elemento (mismo Z) con distinto número de neutrones (distinto A). Ejemplo: el carbono-12 y el carbono-14.</p>
      <details><summary>Practica: el oxígeno tiene Z = 8 y A = 16. ¿Cuántos protones, neutrones y electrones tiene?</summary><p>8 protones, 16 − 8 = <b>8 neutrones</b> y 8 electrones si es neutro.</p></details>
      <details><summary>Practica: el calcio (Z = 20) forma el ion Ca²⁺. ¿Cuántos electrones tiene el ion?</summary><p>Ha perdido 2 electrones: 20 − 2 = <b>18 electrones</b>. Es un catión.</p></details>`},
    {h:'4. La tabla periódica', html:`
      <p>La <b>tabla periódica</b> ordena todos los elementos según su <b>número atómico</b>, de menor a mayor. La ideó el químico ruso <b>Mendeléyev</b> en 1869.</p>
      <ul>
        <li><b>Periodos:</b> las 7 filas horizontales.</li>
        <li><b>Grupos:</b> las 18 columnas verticales. Los elementos de un mismo grupo se parecen en su comportamiento químico.</li>
      </ul>
      <div class="tabla"><table>
        <tr><th>Tipo</th><th>Dónde están</th><th>Cómo son</th><th>Ejemplos</th></tr>
        <tr><td><b>Metales</b></td><td>A la izquierda y en el centro (son la mayoría)</td><td>Brillan, conducen el calor y la electricidad, se pueden doblar y estirar. Casi todos son sólidos.</td><td>Hierro, cobre, aluminio, oro</td></tr>
        <tr><td><b>No metales</b></td><td>A la derecha</td><td>No brillan y conducen mal. Pueden ser sólidos, líquidos o gases.</td><td>Oxígeno, carbono, azufre, cloro</td></tr>
        <tr><td><b>Semimetales o metaloides</b></td><td>En la «escalera» entre unos y otros</td><td>Propiedades intermedias</td><td>Silicio (chips de los móviles)</td></tr>
        <tr><td><b>Gases nobles</b></td><td>La última columna (grupo 18)</td><td>Casi no reaccionan con nada</td><td>Helio, neón, argón</td></tr>
      </table></div>
      <p class="ojo"><b>El hidrógeno</b> está arriba a la izquierda, pero <b>no es un metal</b>: es un gas.</p>`},
    {h:'5. Elementos y compuestos', html:`
      <p>Los átomos se unen entre sí formando <b>moléculas</b> o cristales.</p>
      <ul>
        <li><b>Elemento:</b> sustancia con un solo tipo de átomo. Ejemplo: el oxígeno que respiramos (O₂) son dos átomos de oxígeno unidos.</li>
        <li><b>Compuesto:</b> sustancia formada por dos o más elementos distintos unidos en una proporción fija. Se representa con una <b>fórmula</b>.</li>
      </ul>
      <div class="tabla"><table>
        <tr><th>Compuesto</th><th>Fórmula</th><th>Qué lleva</th></tr>
        <tr><td>Agua</td><td><b>H₂O</b></td><td>2 átomos de hidrógeno y 1 de oxígeno</td></tr>
        <tr><td>Dióxido de carbono</td><td><b>CO₂</b></td><td>1 de carbono y 2 de oxígeno</td></tr>
        <tr><td>Sal común (cloruro de sodio)</td><td><b>NaCl</b></td><td>1 de sodio y 1 de cloro</td></tr>
        <tr><td>Metano (gas natural)</td><td><b>CH₄</b></td><td>1 de carbono y 4 de hidrógeno</td></tr>
      </table></div>
      <p>Un compuesto tiene propiedades muy distintas de sus elementos: el sodio es un metal que reacciona con violencia en el agua y el cloro es un gas tóxico, pero juntos forman la sal que echamos a la comida.</p>
      <details><summary>Practica: ¿cuántos átomos tiene en total una molécula de glucosa, C₆H₁₂O₆?</summary><p>6 de carbono + 12 de hidrógeno + 6 de oxígeno = <b>24 átomos</b>.</p></details>`}
  ],
  juego:'cie-elementos'
};

TEMAS['mat-notacion'] = { ambito:'cientifico', area:'Matemáticas', clase:5, titulo:'La notación científica',
  intro:'Cómo escribir de forma corta números muy grandes, como las distancias del Universo, y muy pequeños, como el tamaño de un átomo.',
  apartados:[
    {h:'1. Las potencias de 10', html:`
      <p>Una <b>potencia</b> es una multiplicación repetida: 10³ = 10 × 10 × 10 = 1.000. El número de abajo es la <b>base</b> y el pequeño de arriba, el <b>exponente</b>.</p>
      <div class="tabla"><table>
        <tr><th>Potencia</th><th>Número</th><th>Se lee</th></tr>
        <tr><td>10⁶</td><td>1.000.000</td><td>un millón</td></tr>
        <tr><td>10³</td><td>1.000</td><td>mil</td></tr>
        <tr><td>10²</td><td>100</td><td>cien</td></tr>
        <tr><td>10¹</td><td>10</td><td>diez</td></tr>
        <tr><td>10⁰</td><td>1</td><td>uno</td></tr>
        <tr><td>10⁻¹</td><td>0,1</td><td>una décima</td></tr>
        <tr><td>10⁻²</td><td>0,01</td><td>una centésima</td></tr>
        <tr><td>10⁻³</td><td>0,001</td><td>una milésima</td></tr>
        <tr><td>10⁻⁶</td><td>0,000001</td><td>una millonésima</td></tr>
      </table></div>
      <p class="ojo"><b>Truco:</b> con exponente positivo, el exponente dice <b>cuántos ceros</b> lleva el número. Con exponente negativo, dice <b>cuántos decimales</b> tiene (contando el 1).</p>`},
    {h:'2. ¿Qué es la notación científica?', html:`
      <p>Es una forma de escribir un número como un número entre 1 y 10 multiplicado por una potencia de 10:</p>
      <p style="text-align:center;font-size:1.25em"><b>a × 10ⁿ</b>, con 1 ≤ a &lt; 10</p>
      <ul>
        <li><b>a</b> tiene <b>una sola cifra entera</b>, que no puede ser 0: 3,5 sí; 35 o 0,35 no.</li>
        <li><b>n</b> es un número entero: positivo para números grandes y negativo para números pequeños.</li>
      </ul>
      <div class="tabla"><table>
        <tr><th>Dato</th><th>Número normal</th><th>Notación científica</th></tr>
        <tr><td>Distancia de la Tierra al Sol</td><td>150.000.000 km</td><td><b>1,5 × 10⁸ km</b></td></tr>
        <tr><td>Velocidad de la luz</td><td>300.000 km/s</td><td><b>3 × 10⁵ km/s</b></td></tr>
        <tr><td>Edad del Universo</td><td>13.800.000.000 años</td><td><b>1,38 × 10¹⁰ años</b></td></tr>
        <tr><td>Grosor de un pelo</td><td>0,00008 m</td><td><b>8 × 10⁻⁵ m</b></td></tr>
        <tr><td>Tamaño de un átomo</td><td>0,0000000001 m</td><td><b>1 × 10⁻¹⁰ m</b></td></tr>
      </table></div>`},
    {h:'3. De número normal a notación científica', html:`
      <p><b>Paso 1:</b> mueve la coma hasta que quede <b>una sola cifra entera</b> distinta de 0.</p>
      <p><b>Paso 2:</b> cuenta cuántos lugares has movido la coma. Ese es el exponente.</p>
      <p><b>Paso 3:</b> si el número era <b>grande</b> (la coma va a la izquierda), el exponente es <b>positivo</b>. Si era <b>pequeño</b>, menor que 1 (la coma va a la derecha), es <b>negativo</b>.</p>
      <div class="tabla"><table>
        <tr><th>Número</th><th>Movemos la coma</th><th>Resultado</th></tr>
        <tr><td>45.000</td><td>4 lugares a la izquierda</td><td><b>4,5 × 10⁴</b></td></tr>
        <tr><td>7.200.000</td><td>6 lugares a la izquierda</td><td><b>7,2 × 10⁶</b></td></tr>
        <tr><td>0,003</td><td>3 lugares a la derecha</td><td><b>3 × 10⁻³</b></td></tr>
        <tr><td>0,00056</td><td>4 lugares a la derecha</td><td><b>5,6 × 10⁻⁴</b></td></tr>
      </table></div>
      <details><summary>Practica: escribe en notación científica 380.000 km (distancia de la Tierra a la Luna).</summary><p>Movemos la coma 5 lugares a la izquierda: <b>3,8 × 10⁵ km</b>.</p></details>
      <details><summary>Practica: escribe en notación científica 0,0072 g.</summary><p>Movemos la coma 3 lugares a la derecha: <b>7,2 × 10⁻³ g</b>.</p></details>`},
    {h:'4. De notación científica a número normal', html:`
      <p>Se hace al revés: el exponente te dice cuántos lugares mover la coma.</p>
      <ul>
        <li><b>Exponente positivo:</b> la coma va a la <b>derecha</b> (el número se hace grande). Se rellena con ceros. 2,3 × 10⁴ = <b>23.000</b>.</li>
        <li><b>Exponente negativo:</b> la coma va a la <b>izquierda</b> (el número se hace pequeño). 6 × 10⁻³ = <b>0,006</b>.</li>
      </ul>
      <details><summary>Practica: escribe como número normal 5,07 × 10⁶ y 1,2 × 10⁻⁴.</summary><p>5,07 × 10⁶ = <b>5.070.000</b> · 1,2 × 10⁻⁴ = <b>0,00012</b>.</p></details>`},
    {h:'5. Comparar y operar', html:`
      <p><b>Comparar:</b> manda el exponente. El número con el exponente mayor es el más grande: 2 × 10⁸ es mayor que 9 × 10⁷. Si los exponentes son iguales, se compara el número de delante.</p>
      <p><b>Multiplicar:</b> se multiplican los números de delante y se <b>suman</b> los exponentes.</p>
      <p style="text-align:center">(3 × 10⁴) · (2 × 10³) = 6 × 10⁷</p>
      <p><b>Dividir:</b> se dividen los números de delante y se <b>restan</b> los exponentes.</p>
      <p style="text-align:center">(8 × 10⁹) : (2 × 10³) = 4 × 10⁶</p>
      <p>Si el número de delante sale mayor que 10, se ajusta: 15 × 10⁵ = 1,5 × 10⁶.</p>
      <p class="ojo"><b>Con la calculadora</b> (se puede llevar al examen): para escribir 3 × 10⁵ pulsa <b>3</b>, luego la tecla <b>EXP</b> o <b>×10ˣ</b> y luego <b>5</b>. Si el resultado sale como «4.5E12», significa 4,5 × 10¹².</p>
      <details><summary>Practica: la luz recorre 3 × 10⁵ km cada segundo. ¿Cuántos km recorre en 500 segundos (5 × 10²)?</summary><p>(3 × 10⁵) · (5 × 10²) = 15 × 10⁷ = <b>1,5 × 10⁸ km</b>. ¡Es la distancia de la Tierra al Sol! La luz del Sol tarda unos 500 segundos (8 minutos) en llegar.</p></details>`}
  ],
  juego:'mat-notacion'
};

TEMAS['mat-enteros'] = { ambito:'cientifico', area:'Matemáticas', clase:6, titulo:'Los números enteros',
  intro:'Los números positivos, negativos y el cero: cómo se ordenan, cómo se opera con ellos y en qué orden se hacen las operaciones combinadas.',
  apartados:[
    {h:'1. ¿Qué son los números enteros?', html:`
      <p>Los <b>números enteros</b> son los números naturales (1, 2, 3…), sus <b>opuestos negativos</b> (−1, −2, −3…) y el <b>0</b>. Los usamos a diario:</p>
      <ul>
        <li>Temperaturas bajo cero: −4 °C.</li>
        <li>Plantas de un edificio: el sótano −2.</li>
        <li>Dinero: un saldo de −50 € es una deuda.</li>
        <li>Altitud: el mar Muerto está a −430 m, por debajo del nivel del mar.</li>
        <li>Historia: el año −218 es el 218 antes de Cristo.</li>
      </ul>
      <p>Se representan en la <b>recta numérica</b>: el 0 en el centro, los positivos a la derecha y los negativos a la izquierda. Cuanto más a la derecha, mayor es el número.</p>
      <div class="tabla"><table>
        <tr><th>Concepto</th><th>Qué es</th><th>Ejemplo</th></tr>
        <tr><td><b>Valor absoluto</b></td><td>La distancia al 0, sin el signo</td><td>|−7| = 7 · |7| = 7</td></tr>
        <tr><td><b>Opuesto</b></td><td>El mismo número con el signo cambiado</td><td>El opuesto de −3 es 3</td></tr>
        <tr><td><b>Orden</b></td><td>Entre negativos, es mayor el que está más cerca del 0</td><td>−2 &gt; −8</td></tr>
      </table></div>
      <details><summary>Practica: ordena de menor a mayor: 3, −5, 0, −1, 7, −10.</summary><p><b>−10 &lt; −5 &lt; −1 &lt; 0 &lt; 3 &lt; 7</b></p></details>`},
    {h:'2. Sumar y restar', html:`
      <ul>
        <li><b>Mismo signo:</b> se suman los números y se deja el signo. −3 − 5 = <b>−8</b> · 4 + 6 = <b>10</b>.</li>
        <li><b>Distinto signo:</b> se restan (el grande menos el pequeño) y se pone el signo del que tiene mayor valor absoluto. −9 + 4 = <b>−5</b> · 12 − 7 = <b>5</b>.</li>
      </ul>
      <p><b>Quitar paréntesis:</b> un signo + delante deja el paréntesis igual; un signo − delante <b>cambia el signo</b> de lo de dentro.</p>
      <p style="text-align:center">5 − (−3) = 5 + 3 = 8 · 5 + (−3) = 5 − 3 = 2</p>
      <p class="ojo"><b>Piénsalo con dinero:</b> positivo es lo que tienes y negativo lo que debes. Si debes 9 € y te dan 4 €, sigues debiendo 5 €: −9 + 4 = −5.</p>
      <details><summary>Practica: por la mañana había −3 °C y a mediodía la temperatura subió 11 grados. ¿Qué temperatura hacía?</summary><p>−3 + 11 = <b>8 °C</b>.</p></details>`},
    {h:'3. Multiplicar y dividir: la regla de los signos', html:`
      <p>Se multiplican o dividen los números y el signo del resultado sigue esta regla:</p>
      <div class="tabla"><table>
        <tr><th>Signos</th><th>Resultado</th><th>Ejemplo</th></tr>
        <tr><td>+ por +</td><td><b>+</b></td><td>3 · 4 = 12</td></tr>
        <tr><td>− por −</td><td><b>+</b></td><td>(−3) · (−4) = 12</td></tr>
        <tr><td>+ por −</td><td><b>−</b></td><td>3 · (−4) = −12</td></tr>
        <tr><td>− por +</td><td><b>−</b></td><td>(−12) : 4 = −3</td></tr>
      </table></div>
      <p class="ojo"><b>Resumen:</b> signos iguales dan <b>+</b>; signos distintos dan <b>−</b>. La regla es la misma para dividir.</p>`},
    {h:'4. Potencias de números enteros', html:`
      <p>Si la base es positiva, el resultado siempre es positivo. Si la base es <b>negativa</b>:</p>
      <ul>
        <li>Exponente <b>par</b> → resultado <b>positivo</b>: (−2)⁴ = 16.</li>
        <li>Exponente <b>impar</b> → resultado <b>negativo</b>: (−2)³ = −8.</li>
      </ul>
      <p class="ojo"><b>Cuidado con el paréntesis:</b> (−3)² = (−3) · (−3) = <b>9</b>, pero −3² = −(3 · 3) = <b>−9</b>, porque sin paréntesis el exponente solo afecta al 3.</p>`},
    {h:'5. Operaciones combinadas', html:`
      <p>Cuando hay varias operaciones, se hacen siempre en este orden (<b>jerarquía de las operaciones</b>):</p>
      <ol>
        <li><b>Paréntesis</b> y corchetes, de dentro hacia fuera.</li>
        <li><b>Potencias</b> y raíces.</li>
        <li><b>Multiplicaciones y divisiones</b>, de izquierda a derecha.</li>
        <li><b>Sumas y restas</b>, de izquierda a derecha.</li>
      </ol>
      <p><b>Ejemplo paso a paso:</b> 8 − 3 · (5 − 7)² : 6</p>
      <ul>
        <li>Paréntesis: 5 − 7 = −2 → 8 − 3 · (−2)² : 6</li>
        <li>Potencia: (−2)² = 4 → 8 − 3 · 4 : 6</li>
        <li>Multiplicación y división, de izquierda a derecha: 3 · 4 = 12; 12 : 6 = 2 → 8 − 2</li>
        <li>Resta: <b>6</b></li>
      </ul>
      <details><summary>Practica: calcula −4 + 6 · (−2) − (3 − 8).</summary><p>Paréntesis: 3 − 8 = −5. Multiplicación: 6 · (−2) = −12. Queda −4 − 12 − (−5) = −4 − 12 + 5 = <b>−11</b>.</p></details>
      <details><summary>Practica: Ana tiene 120 € en el banco. Paga 3 recibos de 45 € y le ingresan 60 €. ¿Cuánto tiene?</summary><p>120 − 3 · 45 + 60 = 120 − 135 + 60 = <b>45 €</b>.</p></details>`}
  ],
  juego:'mat-enteros'
};

TEMAS['cie-tierra'] = { ambito:'cientifico', area:'Ciencias', clase:6, titulo:'La representación de la Tierra · Tierra, aire y agua',
  intro:'Cómo se representa la Tierra en globos y mapas, cómo se usa la escala, y cómo son sus capas: la geosfera, la atmósfera y la hidrosfera.',
  apartados:[
    {h:'1. Cómo se representa la Tierra', html:`
      <p>La Tierra no es una esfera perfecta: está un poco <b>achatada por los polos</b>. Su forma se llama <b>geoide</b>.</p>
      <ul>
        <li>El <b>globo terráqueo</b> es la representación más fiel, porque es redondo como la Tierra, pero es poco práctico.</li>
        <li>Los <b>mapas</b> son representaciones planas. Pasar una esfera a un plano siempre deforma algo: por eso hay distintas <b>proyecciones</b>. En la de Mercator, por ejemplo, Groenlandia parece casi tan grande como África, aunque es unas 14 veces más pequeña.</li>
      </ul>
      <p>Para localizar cualquier punto se usa una red de líneas imaginarias:</p>
      <div class="tabla"><table>
        <tr><th>Línea</th><th>Cómo es</th><th>La principal</th><th>Sirve para medir</th></tr>
        <tr><td><b>Paralelos</b></td><td>Círculos horizontales, paralelos al ecuador</td><td>El <b>ecuador</b> (0°)</td><td>La <b>latitud</b>: de 0° a 90° norte o sur</td></tr>
        <tr><td><b>Meridianos</b></td><td>Semicírculos de polo a polo</td><td>El de <b>Greenwich</b> (0°)</td><td>La <b>longitud</b>: de 0° a 180° este u oeste</td></tr>
      </table></div>
      <p>Ejemplo: Málaga está aproximadamente en <b>36,7° N y 4,4° O</b>.</p>`},
    {h:'2. La escala', html:`
      <p>La <b>escala</b> indica cuántas veces se ha reducido la realidad en un mapa.</p>
      <ul>
        <li><b>Escala numérica:</b> 1:50.000 significa que <b>1 cm del mapa son 50.000 cm reales</b>, es decir, 500 m.</li>
        <li><b>Escala gráfica:</b> una barra dividida en tramos que indica la distancia real de cada uno.</li>
      </ul>
      <p><b>Cómo calcular una distancia real:</b> se multiplica la medida del mapa por el número de la escala y se pasan las unidades.</p>
      <p style="text-align:center">4 cm en un mapa 1:200.000 → 4 × 200.000 = 800.000 cm = <b>8 km</b></p>
      <p class="ojo"><b>Recuerda:</b> 1 km = 1.000 m = 100.000 cm. Para pasar de cm a km, quita cinco ceros o divide entre 100.000.</p>
      <details><summary>Practica: en un mapa 1:25.000 dos pueblos están a 6 cm. ¿A qué distancia real están?</summary><p>6 × 25.000 = 150.000 cm = <b>1,5 km</b>.</p></details>
      <p>Una escala <b>grande</b> (1:5.000) reduce poco y muestra mucho detalle, como el plano de una ciudad. Una escala <b>pequeña</b> (1:10.000.000) reduce mucho y sirve para mapas de países o del mundo.</p>`},
    {h:'3. Las capas de la Tierra', html:`
      <p>La Tierra está formada por varias capas que se relacionan entre sí:</p>
      <div class="tabla"><table>
        <tr><th>Capa</th><th>Qué es</th></tr>
        <tr><td><b>Geosfera</b></td><td>La parte sólida o rocosa. Por dentro tiene la <b>corteza</b> (donde vivimos, de 5 a 70 km de grosor), el <b>manto</b> (rocas a altas temperaturas, parte fundidas) y el <b>núcleo</b> (hierro y níquel, a más de 5.000 °C).</td></tr>
        <tr><td><b>Hidrosfera</b></td><td>Toda el agua: océanos, mares, ríos, lagos, aguas subterráneas y hielo.</td></tr>
        <tr><td><b>Atmósfera</b></td><td>La capa de gases que envuelve la Tierra.</td></tr>
        <tr><td><b>Biosfera</b></td><td>El conjunto de todos los seres vivos y los lugares donde viven.</td></tr>
      </table></div>
      <p class="ojo"><b>En el examen:</b> en 2019 salió una pregunta sobre las capas de la geosfera, la atmósfera y la hidrosfera a partir de un dibujo.</p>`},
    {h:'4. La atmósfera: el aire', html:`
      <p>El aire es una <b>mezcla de gases</b>:</p>
      <div class="tabla"><table>
        <tr><th>Gas</th><th>Cantidad</th><th>Para qué es importante</th></tr>
        <tr><td><b>Nitrógeno</b></td><td>78 %</td><td>Lo usan las plantas para crecer</td></tr>
        <tr><td><b>Oxígeno</b></td><td>21 %</td><td>Lo respiramos los seres vivos</td></tr>
        <tr><td>Argón y otros</td><td>Casi 1 %</td><td></td></tr>
        <tr><td><b>Dióxido de carbono</b></td><td>0,04 %</td><td>Lo usan las plantas en la fotosíntesis; retiene calor</td></tr>
        <tr><td>Vapor de agua</td><td>Variable</td><td>Forma las nubes</td></tr>
      </table></div>
      <p><b>Las capas de la atmósfera</b>, de abajo arriba:</p>
      <ul>
        <li><b>Troposfera</b> (hasta unos 12 km): donde vivimos y donde se forman las nubes, la lluvia y el viento, es decir, el tiempo atmosférico.</li>
        <li><b>Estratosfera</b> (hasta 50 km): contiene la <b>capa de ozono</b>, que filtra los rayos ultravioleta del Sol.</li>
        <li><b>Mesosfera</b>: aquí se queman los meteoritos y forman las «estrellas fugaces».</li>
        <li><b>Termosfera</b> y <b>exosfera</b>: las más altas, donde orbitan muchos satélites.</li>
      </ul>
      <p><b>Funciones:</b> nos da el oxígeno, nos protege de la radiación ultravioleta y de los meteoritos, y mantiene una temperatura suave gracias al <b>efecto invernadero natural</b>. Si aumentan mucho los gases como el CO₂ (al quemar petróleo, carbón o gas), se retiene demasiado calor y se produce el <b>cambio climático</b>.</p>`},
    {h:'5. La hidrosfera: el agua', html:`
      <p>El agua cubre más del <b>70 %</b> de la superficie de la Tierra, por eso se la llama «planeta azul». Pero casi toda es salada:</p>
      <ul>
        <li><b>97 %</b> agua salada (océanos y mares).</li>
        <li><b>3 %</b> agua dulce, y la mayor parte está congelada en los polos y glaciares. El agua dulce que podemos usar es <b>menos del 1 %</b>.</li>
      </ul>
      <p>El agua no se gasta: se mueve sin parar en el <b>ciclo del agua</b>.</p>
      <ol>
        <li><b>Evaporación:</b> el Sol calienta el agua de mares y ríos y se convierte en vapor.</li>
        <li><b>Condensación:</b> el vapor sube, se enfría y forma las nubes.</li>
        <li><b>Precipitación:</b> el agua cae como lluvia, nieve o granizo.</li>
        <li><b>Escorrentía e infiltración:</b> el agua corre por la superficie hasta ríos y mares, o se filtra en el suelo y forma aguas subterráneas.</li>
      </ol>
      <p class="ojo"><b>Andalucía y el agua:</b> en el sur de España llueve poco y hay sequías frecuentes, por eso es tan importante ahorrar agua y no contaminarla.</p>`}
  ],
  juego:'cie-tierra'
};

/* ---- Juegos ---- */
JUEGOS['cie-universo'] = { ambito:'cientifico', titulo:'El Universo y la Tierra', preguntas:[
  {q:'¿Qué teoría explica el origen del Universo?', op:['El Big Bang','La deriva continental','La evolución','La gravedad'], ok:0, ex:'Hace unos <b>13.800 millones de años</b>, todo empezó a expandirse desde un punto muy caliente.'},
  {q:'¿Cuántos años tiene aproximadamente el Universo?', op:['13.800 millones','4.500 millones','2.000 años','1 millón'], ok:0, ex:'Unos <b>13.800 millones de años</b>. La Tierra tiene unos 4.500 millones.'},
  {q:'El año luz es una medida de…', op:['Distancia','Tiempo','Velocidad','Temperatura'], ok:0, ex:'Es la <b>distancia</b> que recorre la luz en un año.'},
  {q:'¿A qué velocidad viaja la luz?', op:['300.000 km/s','300 km/h','3.000 km/s','1.000 km/h'], ok:0, ex:'Unos <b>300.000 km por segundo</b>.'},
  {q:'¿Cómo se llama nuestra galaxia?', op:['Vía Láctea','Andrómeda','Osa Mayor','Sistema solar'], ok:0, ex:'Es una galaxia <b>espiral</b>.'},
  {q:'La Vía Láctea es una galaxia…', op:['Espiral','Elíptica','Irregular','Cuadrada'], ok:0, ex:'Tiene un centro abultado y brazos.'},
  {q:'¿De qué están hechas sobre todo las estrellas?', op:['Hidrógeno y helio','Hierro y níquel','Agua y hielo','Oxígeno y nitrógeno'], ok:0, ex:'Producen luz por reacciones nucleares de <b>hidrógeno y helio</b>.'},
  {q:'El Sol es…', op:['Una estrella','Un planeta','Un satélite','Una galaxia'], ok:0, ex:'Es una estrella mediana, la más cercana a la Tierra.'},
  {q:'¿Cuál es el planeta más grande del sistema solar?', op:['Júpiter','Saturno','La Tierra','Neptuno'], ok:0, ex:'<b>Júpiter</b> es un gigante gaseoso.'},
  {q:'¿Cuál de estos es un planeta rocoso?', op:['Marte','Júpiter','Saturno','Urano'], ok:0, ex:'Los rocosos son Mercurio, Venus, Tierra y Marte.'},
  {q:'¿Qué planeta está más cerca del Sol?', op:['Mercurio','Venus','La Tierra','Marte'], ok:0, ex:'El orden: Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano, Neptuno.'},
  {q:'Plutón es…', op:['Un planeta enano','El noveno planeta','Un satélite de la Tierra','Una estrella'], ok:0, ex:'Desde 2006 se considera <b>planeta enano</b>.'},
  {q:'La Luna es…', op:['Un satélite','Un planeta','Una estrella','Un cometa'], ok:0, ex:'Gira alrededor de la Tierra.'},
  {q:'Una bola de hielo y polvo que forma una cola al acercarse al Sol es…', op:['Un cometa','Un asteroide','Un satélite','Un planeta enano'], ok:0, ex:'Por ejemplo, el cometa Halley.'},
  {q:'¿Dónde está el cinturón de asteroides?', op:['Entre Marte y Júpiter','Entre la Tierra y la Luna','Más allá de Neptuno','Dentro del Sol'], ok:0, ex:'Entre los planetas rocosos y los gaseosos.'},
  {q:'La rotación de la Tierra provoca…', op:['El día y la noche','Las estaciones','Las mareas','Los eclipses'], ok:0, ex:'La Tierra gira sobre sí misma cada <b>24 horas</b>.'},
  {q:'¿Cuánto tarda la Tierra en dar la vuelta al Sol?', op:['365 días y 6 horas','24 horas','28 días','12 meses justos'], ok:0, ex:'Las 6 horas sobrantes forman el 29 de febrero de los años bisiestos.'},
  {q:'¿Por qué hay estaciones?', op:['Por la inclinación del eje de la Tierra','Porque la Tierra se acerca y se aleja del Sol','Por la Luna','Por las nubes'], ok:0, ex:'El eje está inclinado unos <b>23,5°</b>.'},
  {q:'En los equinoccios…', op:['El día y la noche duran lo mismo','Es el día más largo','Es el día más corto','Hay eclipse'], ok:0, ex:'Hacia el 21 de marzo y el 23 de septiembre.'},
  {q:'El 21 de junio, en España, es…', op:['El solsticio de verano, el día más largo','El equinoccio de primavera','El día más corto','Año nuevo'], ok:0, ex:'Es el <b>solsticio de verano</b>.'},
  {q:'¿Cuánto tarda la Luna en dar la vuelta a la Tierra?', op:['Unos 28 días','24 horas','Un año','Una semana'], ok:0, ex:'Por eso cada fase dura más o menos una semana.'},
  {q:'Si la Luna tapa el Sol, hay…', op:['Un eclipse de Sol','Un eclipse de Luna','Luna llena','Marea alta'], ok:0, ex:'La Luna se pone entre el Sol y la Tierra.'},
  {q:'¿Qué provoca las mareas?', op:['La gravedad de la Luna','El viento','La rotación del Sol','Los terremotos'], ok:0, ex:'La Luna atrae el agua de los océanos.'},
  {q:'¿Qué condición permite que haya agua líquida en la Tierra?', op:['Su distancia al Sol','Su tamaño pequeño','Tener anillos','Tener la Luna'], ok:0, ex:'Ni muy cerca ni muy lejos: temperatura adecuada.'},
  {q:'¿Qué protege a la Tierra del viento solar?', op:['El campo magnético','La Luna','Los océanos','Los volcanes'], ok:0, ex:'Funciona como un escudo frente a las partículas del Sol.'},
  {q:'La capa de ozono nos protege de…', op:['Los rayos ultravioleta','La lluvia','Los terremotos','El frío'], ok:0, ex:'Está en la estratosfera.'},
  {q:'¿Cuáles son los principales bioelementos?', op:['C, H, O y N','Fe, Cu, Au y Ag','He, Ne, Ar y Kr','Na, Cl, K y Ca'], ok:0, ex:'Carbono, hidrógeno, oxígeno y nitrógeno.'},
  {q:'¿Por qué en la Luna hay temperaturas extremas?', op:['Porque no tiene atmósfera','Porque está más lejos del Sol','Porque es de hielo','Porque gira muy rápido'], ok:0, ex:'Sin atmósfera, pasa de 120 °C de día a −170 °C de noche.'},
  VF('La luz del Sol tarda unos 8 minutos en llegar a la Tierra.', true, 'El Sol está a 150 millones de km.'),
  VF('En verano hace calor porque la Tierra está más cerca del Sol.', false, 'Es por la <b>inclinación del eje</b>: los rayos llegan más directos.'),
  VF('El Universo sigue expandiéndose.', true, 'Las galaxias se alejan unas de otras.'),
  VF('Las constelaciones son galaxias.', false, 'Son grupos de estrellas que vemos formando figuras en el cielo.')
]};

JUEGOS['cie-elementos'] = { ambito:'cientifico', titulo:'Los elementos químicos', preguntas:[
  {q:'Un elemento químico es una sustancia formada por…', op:['Un solo tipo de átomo','Varios tipos de átomos','Solo electrones','Mezclas de gases'], ok:0, ex:'Por ejemplo, el hierro solo tiene átomos de hierro.'},
  {q:'¿Cuántos elementos químicos se conocen?', op:['118','8','1.000','50'], ok:0, ex:'Unos 90 son naturales y el resto, artificiales.'},
  {q:'¿Qué símbolo tiene el oxígeno?', op:['O','Ox','Og','X'], ok:0, ex:'O.'},
  {q:'¿Qué símbolo tiene el hierro?', op:['Fe','Hi','H','Ir'], ok:0, ex:'Viene del latín <i>ferrum</i>.'},
  {q:'¿Qué símbolo tiene el sodio?', op:['Na','So','S','Sd'], ok:0, ex:'Viene del latín <i>natrium</i>. S es el azufre.'},
  {q:'«Au» es el símbolo del…', op:['Oro','Aluminio','Argón','Azufre'], ok:0, ex:'Del latín <i>aurum</i>. El aluminio es Al.'},
  {q:'¿Qué partícula del átomo tiene carga negativa?', op:['El electrón','El protón','El neutrón','El núcleo'], ok:0, ex:'Los electrones están en la corteza.'},
  {q:'¿Qué partícula no tiene carga?', op:['El neutrón','El protón','El electrón','El ion'], ok:0, ex:'Está en el núcleo, junto a los protones.'},
  {q:'¿Dónde están los protones y los neutrones?', op:['En el núcleo','En la corteza','Fuera del átomo','En los electrones'], ok:0, ex:'El núcleo tiene casi toda la masa del átomo.'},
  {q:'El número atómico (Z) indica el número de…', op:['Protones','Neutrones','Protones + neutrones','Moléculas'], ok:0, ex:'Es el «DNI» del elemento.'},
  {q:'El número másico (A) es…', op:['Protones + neutrones','Solo protones','Solo electrones','Protones − electrones'], ok:0, ex:'Los neutrones se calculan con <b>A − Z</b>.'},
  {q:'Un átomo con Z = 11 y A = 23 tiene…', op:['12 neutrones','11 neutrones','23 neutrones','34 neutrones'], ok:0, ex:'23 − 11 = <b>12</b>.'},
  {q:'Un átomo neutro con Z = 8 tiene…', op:['8 electrones','16 electrones','0 electrones','4 electrones'], ok:0, ex:'Neutro: mismos electrones que protones.'},
  {q:'Un catión es un átomo que ha…', op:['Perdido electrones','Ganado electrones','Ganado protones','Perdido neutrones'], ok:0, ex:'Queda con carga <b>positiva</b>.'},
  {q:'Un anión tiene carga…', op:['Negativa','Positiva','Neutra','Doble positiva'], ok:0, ex:'Ha ganado electrones.'},
  {q:'El Ca²⁺ (calcio, Z = 20) tiene…', op:['18 electrones','22 electrones','20 electrones','2 electrones'], ok:0, ex:'Ha perdido 2: 20 − 2 = <b>18</b>.'},
  {q:'Los isótopos tienen igual número de protones pero distinto número de…', op:['Neutrones','Protones','Elementos','Grupos'], ok:0, ex:'Ejemplo: carbono-12 y carbono-14.'},
  {q:'¿Quién ideó la tabla periódica?', op:['Mendeléyev','Einstein','Newton','Darwin'], ok:0, ex:'En 1869.'},
  {q:'En la tabla periódica, los elementos se ordenan por…', op:['Su número atómico','Su color','Su nombre','Su precio'], ok:0, ex:'De menor a mayor número de protones.'},
  {q:'Las filas de la tabla periódica se llaman…', op:['Periodos','Grupos','Familias','Columnas'], ok:0, ex:'Hay 7 periodos. Las columnas son los grupos.'},
  {q:'¿Cuántos grupos (columnas) tiene la tabla periódica?', op:['18','7','10','118'], ok:0, ex:'18 grupos y 7 periodos.'},
  {q:'¿Dónde están los metales en la tabla periódica?', op:['A la izquierda y en el centro','A la derecha','Solo arriba','En la última columna'], ok:0, ex:'Son la mayoría de los elementos.'},
  {q:'¿Cuál de estos es un no metal?', op:['Oxígeno','Hierro','Cobre','Aluminio'], ok:0, ex:'Los no metales están a la derecha de la tabla.'},
  {q:'Una propiedad de los metales es que…', op:['Conducen la electricidad','Son todos gases','No brillan','Se rompen al tocarlos'], ok:0, ex:'Por eso los cables son de cobre.'},
  {q:'Los gases nobles…', op:['Casi no reaccionan con nada','Son metales','Explotan con el agua','Son líquidos'], ok:0, ex:'Están en el grupo 18: helio, neón, argón…'},
  {q:'El silicio de los chips es un…', op:['Semimetal','Gas noble','Metal pesado','Compuesto'], ok:0, ex:'Tiene propiedades intermedias.'},
  {q:'¿Cuál es un compuesto?', op:['El agua (H₂O)','El oxígeno (O₂)','El hierro (Fe)','El helio (He)'], ok:0, ex:'Tiene dos elementos distintos: hidrógeno y oxígeno.'},
  {q:'La fórmula del dióxido de carbono es…', op:['CO₂','CO','C₂O','H₂O'], ok:0, ex:'1 átomo de carbono y 2 de oxígeno.'},
  {q:'La sal común es…', op:['Cloruro de sodio (NaCl)','Carbonato de calcio','Dióxido de carbono','Agua oxigenada'], ok:0, ex:'Sodio + cloro.'},
  {q:'¿Cuántos átomos de hidrógeno tiene una molécula de agua?', op:['2','1','3','0'], ok:0, ex:'H₂O: 2 de hidrógeno y 1 de oxígeno.'},
  {q:'¿Cuáles son los elementos más abundantes en el Universo?', op:['Hidrógeno y helio','Oxígeno y silicio','Hierro y oro','Carbono y nitrógeno'], ok:0, ex:'Forman las estrellas.'},
  VF('Un átomo neutro tiene los mismos protones que electrones.', true, 'Las cargas + y − se compensan.'),
  VF('El hidrógeno es un metal porque está a la izquierda de la tabla.', false, 'Es un <b>gas</b>, aunque esté arriba a la izquierda.'),
  VF('Un compuesto tiene las mismas propiedades que sus elementos.', false, 'El sodio y el cloro son peligrosos, pero la sal que forman no.')
]};

JUEGOS['mat-notacion'] = { ambito:'cientifico', titulo:'La notación científica', preguntas:[
  {q:'10³ es igual a…', op:['1.000','30','100','10.000'], ok:0, ex:'10 · 10 · 10 = 1.000.'},
  {q:'10⁰ es igual a…', op:['1','0','10','No existe'], ok:0, ex:'Cualquier número (salvo 0) elevado a 0 da 1.'},
  {q:'10⁻² es igual a…', op:['0,01','−100','0,1','−20'], ok:0, ex:'Una centésima.'},
  {q:'10⁶ es…', op:['Un millón','Mil','Cien mil','Un billón'], ok:0, ex:'Un 1 seguido de 6 ceros.'},
  {q:'¿Cuál está bien escrito en notación científica?', op:['3,5 × 10⁴','35 × 10³','0,35 × 10⁵','350 × 10²'], ok:0, ex:'El número de delante debe estar entre 1 y 10.'},
  {q:'45.000 en notación científica es…', op:['4,5 × 10⁴','45 × 10³','4,5 × 10³','4,5 × 10⁵'], ok:0, ex:'La coma se mueve 4 lugares.'},
  {q:'150.000.000 km en notación científica es…', op:['1,5 × 10⁸ km','1,5 × 10⁷ km','15 × 10⁸ km','1,5 × 10⁹ km'], ok:0, ex:'8 lugares: distancia de la Tierra al Sol.'},
  {q:'300.000 km/s en notación científica es…', op:['3 × 10⁵','3 × 10⁴','3 × 10⁶','30 × 10⁴'], ok:0, ex:'La velocidad de la luz.'},
  {q:'0,003 en notación científica es…', op:['3 × 10⁻³','3 × 10³','0,3 × 10⁻²','3 × 10⁻²'], ok:0, ex:'La coma se mueve 3 lugares a la derecha → exponente negativo.'},
  {q:'0,00056 en notación científica es…', op:['5,6 × 10⁻⁴','5,6 × 10⁴','56 × 10⁻⁵','5,6 × 10⁻³'], ok:0, ex:'4 lugares a la derecha.'},
  {q:'2,3 × 10⁴ es…', op:['23.000','2.300','230.000','0,00023'], ok:0, ex:'La coma se mueve 4 lugares a la derecha.'},
  {q:'6 × 10⁻³ es…', op:['0,006','6.000','0,06','−6.000'], ok:0, ex:'Exponente negativo: número pequeño.'},
  {q:'5,07 × 10⁶ es…', op:['5.070.000','507.000','50.700.000','5.700.000'], ok:0, ex:'6 lugares a la derecha.'},
  {q:'Un exponente negativo indica un número…', op:['Menor que 1','Negativo','Mayor que 1.000','Que no existe'], ok:0, ex:'Ojo: 10⁻³ es 0,001, que es positivo.'},
  {q:'¿Cuál es mayor?', op:['2 × 10⁸','9 × 10⁷','9,9 × 10⁶','1 × 10⁵'], ok:0, ex:'Manda el exponente.'},
  {q:'¿Cuál es menor?', op:['1 × 10⁻⁵','1 × 10⁻²','1 × 10⁰','1 × 10³'], ok:0, ex:'El exponente más negativo es el más pequeño.'},
  {q:'(3 × 10⁴) · (2 × 10³) =', op:['6 × 10⁷','6 × 10¹²','5 × 10⁷','6 × 10¹'], ok:0, ex:'3 · 2 = 6 y los exponentes se suman: 4 + 3 = 7.'},
  {q:'(8 × 10⁹) : (2 × 10³) =', op:['4 × 10⁶','4 × 10¹²','6 × 10⁶','4 × 10³'], ok:0, ex:'8 : 2 = 4 y los exponentes se restan: 9 − 3 = 6.'},
  {q:'(5 × 10³) · (4 × 10²) =', op:['2 × 10⁶','20 × 10⁶','2 × 10⁵','9 × 10⁵'], ok:0, ex:'20 × 10⁵ = <b>2 × 10⁶</b>.'},
  {q:'15 × 10⁵ bien escrito es…', op:['1,5 × 10⁶','1,5 × 10⁴','15 × 10⁵','0,15 × 10⁷'], ok:0, ex:'Se mueve la coma uno a la izquierda y se suma 1 al exponente.'},
  {q:'En la calculadora sale «4.5E12». Significa…', op:['4,5 × 10¹²','4,5 + 12','45 · 12','4,5 elevado a 12'], ok:0, ex:'La E significa «× 10 elevado a».'},
  {q:'El tamaño de un átomo, 0,0000000001 m, es…', op:['1 × 10⁻¹⁰ m','1 × 10¹⁰ m','1 × 10⁻⁹ m','10 × 10⁻¹⁰ m'], ok:0, ex:'10 lugares a la derecha.'},
  {q:'380.000 km (Tierra-Luna) es…', op:['3,8 × 10⁵ km','3,8 × 10⁴ km','38 × 10⁴ km','3,8 × 10⁶ km'], ok:0, ex:'5 lugares.'},
  {q:'¿Para qué sirve la notación científica?', op:['Para escribir números muy grandes o muy pequeños','Para sumar fracciones','Para medir ángulos','Para hacer porcentajes'], ok:0, ex:'Distancias del Universo, tamaño de las células o de los átomos…'},
  VF('35 × 10³ está bien escrito en notación científica.', false, 'El número de delante debe estar entre 1 y 10: 3,5 × 10⁴.'),
  VF('Al multiplicar en notación científica, los exponentes se suman.', true, 'Y al dividir, se restan.'),
  VF('10⁻³ es un número negativo.', false, 'Es 0,001, un número positivo pero pequeño.')
]};

JUEGOS['mat-enteros'] = { ambito:'cientifico', titulo:'Los números enteros', preguntas:[
  {q:'¿Cuál es mayor?', op:['−2','−8','−15','−100'], ok:0, ex:'Entre negativos, el más cercano al 0 es el mayor.'},
  {q:'¿Cuál es menor?', op:['−10','−1','0','3'], ok:0, ex:'Es el que está más a la izquierda en la recta.'},
  {q:'El valor absoluto de −7 es…', op:['7','−7','0','1/7'], ok:0, ex:'La distancia al 0, sin signo.'},
  {q:'El opuesto de −3 es…', op:['3','−3','0','1/3'], ok:0, ex:'Se cambia el signo.'},
  {q:'Un garaje en la segunda planta bajo tierra es la planta…', op:['−2','2','0','−20'], ok:0, ex:'Por debajo del 0 (planta baja).'},
  {q:'−3 − 5 =', op:['−8','8','−2','2'], ok:0, ex:'Mismo signo: se suman y se deja el signo.'},
  {q:'−9 + 4 =', op:['−5','5','−13','13'], ok:0, ex:'Distinto signo: se restan y gana el signo del 9.'},
  {q:'12 − 20 =', op:['−8','8','32','−32'], ok:0, ex:'20 − 12 = 8 y gana el signo del 20.'},
  {q:'5 − (−3) =', op:['8','2','−8','−2'], ok:0, ex:'Menos por menos: −(−3) = +3.'},
  {q:'−4 + (−6) =', op:['−10','10','2','−2'], ok:0, ex:'+(−6) = −6. Luego −4 − 6 = −10.'},
  {q:'Hacía −3 °C y la temperatura sube 11 grados. ¿Qué temperatura hace?', op:['8 °C','−14 °C','14 °C','−8 °C'], ok:0, ex:'−3 + 11 = 8.'},
  {q:'Tengo 20 € y gasto 35 €. Mi saldo es…', op:['−15 €','15 €','55 €','−55 €'], ok:0, ex:'20 − 35 = −15: debo 15 €.'},
  {q:'(−3) · (−4) =', op:['12','−12','7','−7'], ok:0, ex:'Signos iguales dan +.'},
  {q:'3 · (−4) =', op:['−12','12','−1','7'], ok:0, ex:'Signos distintos dan −.'},
  {q:'(−20) : 5 =', op:['−4','4','−15','100'], ok:0, ex:'Signos distintos: negativo.'},
  {q:'(−18) : (−3) =', op:['6','−6','15','−15'], ok:0, ex:'Signos iguales: positivo.'},
  {q:'(−2)³ =', op:['−8','8','−6','6'], ok:0, ex:'Exponente impar con base negativa: negativo.'},
  {q:'(−2)⁴ =', op:['16','−16','−8','8'], ok:0, ex:'Exponente par: positivo.'},
  {q:'(−3)² =', op:['9','−9','6','−6'], ok:0, ex:'(−3) · (−3) = 9.'},
  {q:'−3² =', op:['−9','9','6','−6'], ok:0, ex:'Sin paréntesis, el exponente solo afecta al 3: −(3 · 3).'},
  {q:'¿Qué se hace primero en una operación combinada?', op:['Los paréntesis','Las sumas','Las restas','Lo que esté a la izquierda'], ok:0, ex:'Paréntesis → potencias → × y : → + y −.'},
  {q:'2 + 3 · 4 =', op:['14','20','24','9'], ok:0, ex:'Primero la multiplicación: 3 · 4 = 12; luego 2 + 12.'},
  {q:'(2 + 3) · 4 =', op:['20','14','24','9'], ok:0, ex:'Primero el paréntesis: 5 · 4.'},
  {q:'10 − 8 : 2 =', op:['6','1','4','9'], ok:0, ex:'Primero la división: 8 : 2 = 4.'},
  {q:'8 − 3 · (5 − 7)² : 6 =', op:['6','−6','10','2'], ok:0, ex:'(−2)² = 4; 3 · 4 = 12; 12 : 6 = 2; 8 − 2 = 6.'},
  {q:'−4 + 6 · (−2) − (3 − 8) =', op:['−11','−21','11','1'], ok:0, ex:'−4 − 12 + 5 = −11.'},
  {q:'Tengo 120 €, pago 3 recibos de 45 € y me ingresan 60 €. Tengo…', op:['45 €','−15 €','225 €','105 €'], ok:0, ex:'120 − 135 + 60 = 45.'},
  {q:'Un submarino está a −250 m y sube 80 m. ¿A qué profundidad está?', op:['−170 m','−330 m','170 m','330 m'], ok:0, ex:'−250 + 80 = −170.'},
  VF('Todos los números naturales son enteros.', true, 'Los enteros son los naturales, sus opuestos y el 0.'),
  VF('−5 es mayor que −1.', false, '−1 está más cerca del 0, así que es mayor.'),
  VF('Menos por menos da más.', true, '(−) · (−) = (+).')
]};

JUEGOS['cie-tierra'] = { ambito:'cientifico', titulo:'La Tierra: mapas, aire y agua', preguntas:[
  {q:'La forma real de la Tierra se llama…', op:['Geoide','Esfera perfecta','Cubo','Óvalo plano'], ok:0, ex:'Está algo achatada por los polos.'},
  {q:'¿Cuál es la representación más fiel de la Tierra?', op:['El globo terráqueo','Un mapa','Un plano','Un croquis'], ok:0, ex:'Porque es redondo, como la Tierra.'},
  {q:'¿Por qué los mapas siempre deforman algo?', op:['Porque pasan una esfera a un plano','Porque están mal hechos','Porque son antiguos','Porque usan colores'], ok:0, ex:'Por eso hay distintas proyecciones.'},
  {q:'El paralelo principal es…', op:['El ecuador','El meridiano de Greenwich','El trópico de Cáncer','El polo norte'], ok:0, ex:'Es el paralelo 0°.'},
  {q:'El meridiano principal es el de…', op:['Greenwich','El ecuador','Madrid','Málaga'], ok:0, ex:'Pasa por Londres.'},
  {q:'La latitud mide la distancia al…', op:['Ecuador','Meridiano de Greenwich','Polo sur','Sol'], ok:0, ex:'De 0° a 90° norte o sur.'},
  {q:'La longitud mide la distancia al…', op:['Meridiano de Greenwich','Ecuador','Polo norte','Mar'], ok:0, ex:'De 0° a 180° este u oeste.'},
  {q:'En un mapa 1:50.000, 1 cm son…', op:['500 m','50 m','5 km','50 km'], ok:0, ex:'50.000 cm = 500 m.'},
  {q:'En un mapa 1:200.000, 4 cm son…', op:['8 km','800 m','80 km','2 km'], ok:0, ex:'4 × 200.000 = 800.000 cm = 8 km.'},
  {q:'En un mapa 1:25.000, 6 cm son…', op:['1,5 km','150 m','15 km','25 km'], ok:0, ex:'6 × 25.000 = 150.000 cm.'},
  {q:'¿Cuántos centímetros tiene 1 km?', op:['100.000','1.000','10.000','1.000.000'], ok:0, ex:'1 km = 1.000 m = 100.000 cm.'},
  {q:'¿Qué escala tiene más detalle?', op:['1:5.000','1:1.000.000','1:10.000.000','1:500.000'], ok:0, ex:'Cuanto menor es el número, menos se reduce la realidad.'},
  {q:'La parte sólida o rocosa de la Tierra es la…', op:['Geosfera','Hidrosfera','Atmósfera','Biosfera'], ok:0, ex:'Tiene corteza, manto y núcleo.'},
  {q:'La capa de la geosfera donde vivimos es…', op:['La corteza','El manto','El núcleo','La troposfera'], ok:0, ex:'Tiene de 5 a 70 km de grosor.'},
  {q:'El núcleo de la Tierra está formado sobre todo por…', op:['Hierro y níquel','Agua','Oxígeno','Arena'], ok:0, ex:'A más de 5.000 °C.'},
  {q:'El conjunto de todos los seres vivos es la…', op:['Biosfera','Geosfera','Hidrosfera','Estratosfera'], ok:0, ex:'Incluye los lugares donde viven.'},
  {q:'¿Qué gas es el más abundante en el aire?', op:['Nitrógeno','Oxígeno','Dióxido de carbono','Hidrógeno'], ok:0, ex:'78 % de nitrógeno y 21 % de oxígeno.'},
  {q:'¿Qué porcentaje de oxígeno tiene el aire?', op:['21 %','78 %','50 %','1 %'], ok:0, ex:'Lo respiramos los seres vivos.'},
  {q:'¿En qué capa de la atmósfera se forman las nubes y la lluvia?', op:['Troposfera','Estratosfera','Mesosfera','Exosfera'], ok:0, ex:'Es la capa donde vivimos.'},
  {q:'La capa de ozono está en la…', op:['Estratosfera','Troposfera','Hidrosfera','Corteza'], ok:0, ex:'Filtra los rayos ultravioleta.'},
  {q:'Las «estrellas fugaces» son meteoritos que se queman en la…', op:['Mesosfera','Troposfera','Corteza','Hidrosfera'], ok:0, ex:'Al rozar con el aire se calientan y arden.'},
  {q:'Si aumentan mucho los gases como el CO₂, se produce…', op:['El cambio climático','Más ozono','Más oxígeno','Terremotos'], ok:0, ex:'Se retiene demasiado calor.'},
  {q:'¿Qué parte del agua de la Tierra es salada?', op:['El 97 %','El 50 %','El 3 %','El 70 %'], ok:0, ex:'Océanos y mares.'},
  {q:'La mayor parte del agua dulce está…', op:['Congelada en polos y glaciares','En los ríos','En los embalses','En las nubes'], ok:0, ex:'El agua dulce que podemos usar es menos del 1 %.'},
  {q:'Cuando el agua pasa a vapor por el calor del Sol hay…', op:['Evaporación','Condensación','Precipitación','Infiltración'], ok:0, ex:'Primer paso del ciclo del agua.'},
  {q:'Cuando el vapor se enfría y forma nubes hay…', op:['Condensación','Evaporación','Escorrentía','Fusión'], ok:0, ex:'Las gotitas forman las nubes.'},
  {q:'La lluvia, la nieve y el granizo son…', op:['Precipitación','Condensación','Evaporación','Infiltración'], ok:0, ex:'El agua cae de las nubes.'},
  {q:'Cuando el agua se cuela en el suelo hay…', op:['Infiltración','Evaporación','Condensación','Precipitación'], ok:0, ex:'Forma las aguas subterráneas.'},
  VF('El agua cubre más del 70 % de la superficie de la Tierra.', true, 'Por eso se la llama «planeta azul».'),
  VF('El efecto invernadero natural es malo para la vida.', false, 'Sin él la Tierra sería helada. El problema es su <b>aumento</b>.'),
  VF('Málaga está en el hemisferio norte.', true, 'Está a unos 36,7° de latitud norte.')
]};

/* ---- Fichas ---- */
TEMAS['cie-universo'].ficha = { ejercicios:[
  {e:'Define con tus palabras.', items:['a) Universo','b) Galaxia','c) Estrella','d) Año luz','e) Satélite'], lineas:5,
    sol:'a) Todo lo que existe: materia, energía y espacio. · b) Conjunto enorme de estrellas, gas y polvo unidos por la gravedad. · c) Bola de gas (hidrógeno y helio) que produce luz y calor. · d) Distancia que recorre la luz en un año. · e) Cuerpo que gira alrededor de un planeta.'},
  {e:'Escribe los ocho planetas en orden desde el Sol y marca cuáles son rocosos y cuáles gaseosos.', items:[], lineas:3,
    sol:'Rocosos: Mercurio, Venus, Tierra, Marte. Gaseosos: Júpiter, Saturno, Urano, Neptuno.'},
  {e:'Completa la tabla de los movimientos de la Tierra.', items:['Rotación → ¿qué es? ¿cuánto dura? ¿qué provoca?','Traslación → ¿qué es? ¿cuánto dura? ¿qué provoca?'], lineas:4,
    sol:'Rotación: gira sobre sí misma, 24 horas, el día y la noche. · Traslación: vuelta alrededor del Sol, 365 días y 6 horas, las estaciones (junto con la inclinación del eje).'},
  {e:'Une cada elemento del sistema solar con su descripción.', items:['Cometa','Asteroide','Planeta enano','Satélite','→ gira alrededor de un planeta','→ bola de hielo y polvo con cola','→ roca que gira alrededor del Sol','→ redondo pero no ha limpiado su órbita, como Plutón'], lineas:2,
    sol:'Cometa → hielo y polvo con cola · Asteroide → roca que gira alrededor del Sol · Planeta enano → como Plutón · Satélite → gira alrededor de un planeta.'},
  {e:'Verdadero (V) o falso (F). Corrige las falsas.', items:['a) El año luz mide tiempo.','b) La Vía Láctea es una galaxia espiral.','c) En verano estamos más cerca del Sol.','d) La Luna no tiene atmósfera.','e) El Sol es un planeta.','f) En los equinoccios el día y la noche duran lo mismo.'], lineas:4,
    sol:'a) F: mide distancia. · b) V · c) F: es por la inclinación del eje. · d) V · e) F: es una estrella. · f) V'},
  {e:'Explica tres condiciones que hacen posible la vida en la Tierra.', items:[], lineas:5,
    sol:'Ejemplos: distancia adecuada al Sol (agua líquida), atmósfera con oxígeno que protege y regula la temperatura, campo magnético que protege del viento solar, presencia de bioelementos (C, H, O, N).'},
  {e:'La Luna está a la misma distancia del Sol que la Tierra. ¿Por qué no tiene vida? Usa la palabra «atmósfera».', items:[], lineas:3,
    sol:'Porque no tiene atmósfera ni agua líquida: no hay oxígeno, no se protege de la radiación y las temperaturas son extremas (de 120 °C a −170 °C).'},
  {e:'Calcula: la luz recorre 300.000 km cada segundo. ¿Cuántos km recorre en un minuto?', items:[], lineas:2,
    sol:'300.000 × 60 = 18.000.000 km.'},
  {e:'Redacción (mínimo 80 palabras): ¿crees que podría haber vida en otros planetas? Explica qué necesitaría un planeta para tenerla.', items:[], lineas:8,
    sol:'Respuesta libre. Debe mencionar: agua líquida, distancia adecuada a su estrella, atmósfera, protección frente a la radiación y bioelementos.'}
]};

TEMAS['cie-elementos'].ficha = { ejercicios:[
  {e:'Escribe el símbolo de estos elementos.', items:['Hidrógeno','Oxígeno','Carbono','Nitrógeno','Hierro','Sodio','Calcio','Cobre','Oro','Cloro'], lineas:2,
    sol:'H · O · C · N · Fe · Na · Ca · Cu · Au · Cl'},
  {e:'Completa la tabla de las partículas del átomo.', items:['Protón → ¿dónde está? ¿qué carga tiene?','Neutrón → ¿dónde está? ¿qué carga tiene?','Electrón → ¿dónde está? ¿qué carga tiene?'], lineas:3,
    sol:'Protón: núcleo, positiva. · Neutrón: núcleo, sin carga. · Electrón: corteza, negativa.'},
  {e:'Calcula los protones, neutrones y electrones de estos átomos neutros.', items:['a) Carbono: Z = 6, A = 12','b) Aluminio: Z = 13, A = 27','c) Hierro: Z = 26, A = 56','d) Oro: Z = 79, A = 197'], lineas:4,
    sol:'a) 6 p, 6 n, 6 e · b) 13 p, 14 n, 13 e · c) 26 p, 30 n, 26 e · d) 79 p, 118 n, 79 e'},
  {e:'Calcula los electrones de estos iones y di si son cationes o aniones.', items:['a) Na⁺ (Z = 11)','b) Cl⁻ (Z = 17)','c) Mg²⁺ (Z = 12)','d) O²⁻ (Z = 8)'], lineas:3,
    sol:'a) 10 electrones, catión · b) 18 electrones, anión · c) 10 electrones, catión · d) 10 electrones, anión'},
  {e:'Clasifica en metales y no metales.', items:['hierro','oxígeno','cobre','azufre','aluminio','cloro','oro','carbono'], lineas:2,
    sol:'Metales: hierro, cobre, aluminio, oro. No metales: oxígeno, azufre, cloro, carbono.'},
  {e:'Responde sobre la tabla periódica.', items:['a) ¿Cómo se ordenan los elementos?','b) ¿Cómo se llaman las filas? ¿Cuántas hay?','c) ¿Y las columnas? ¿Cuántas hay?','d) ¿Qué tienen de especial los gases nobles?'], lineas:4,
    sol:'a) Por su número atómico. · b) Periodos, 7. · c) Grupos, 18. · d) Casi no reaccionan con nada.'},
  {e:'Di si es elemento o compuesto y cuántos átomos tiene cada molécula.', items:['a) O₂','b) H₂O','c) CO₂','d) CH₄','e) N₂','f) NaCl'], lineas:3,
    sol:'a) Elemento, 2 · b) Compuesto, 3 · c) Compuesto, 3 · d) Compuesto, 5 · e) Elemento, 2 · f) Compuesto, 2'},
  {e:'Verdadero (V) o falso (F). Corrige las falsas.', items:['a) El número másico es el número de protones.','b) Los isótopos tienen distinto número de protones.','c) Los metales conducen la electricidad.','d) El hidrógeno es un metal.'], lineas:4,
    sol:'a) F: son protones + neutrones. · b) F: tienen distinto número de neutrones. · c) V · d) F: es un gas.'},
  {e:'Los cables eléctricos de casa son de cobre y van forrados de plástico. Explica por qué se usan esos dos materiales.', items:[], lineas:3,
    sol:'El cobre es un metal y conduce muy bien la electricidad. El plástico no conduce, así que aísla y evita descargas.'}
]};

TEMAS['mat-notacion'].ficha = { ejercicios:[
  {e:'Escribe como número normal.', items:['a) 10⁴','b) 10⁷','c) 10⁻²','d) 10⁻⁵','e) 10⁰'], lineas:2,
    sol:'a) 10.000 · b) 10.000.000 · c) 0,01 · d) 0,00001 · e) 1'},
  {e:'Escribe en notación científica.', items:['a) 5.000','b) 72.000','c) 1.300.000','d) 450.000.000','e) 0,04','f) 0,0009','g) 0,000123','h) 6.020.000.000'], lineas:4,
    sol:'a) 5 × 10³ · b) 7,2 × 10⁴ · c) 1,3 × 10⁶ · d) 4,5 × 10⁸ · e) 4 × 10⁻² · f) 9 × 10⁻⁴ · g) 1,23 × 10⁻⁴ · h) 6,02 × 10⁹'},
  {e:'Escribe como número normal.', items:['a) 3 × 10⁵','b) 2,5 × 10³','c) 8,07 × 10⁶','d) 4 × 10⁻³','e) 1,6 × 10⁻⁴','f) 9,1 × 10⁻²'], lineas:3,
    sol:'a) 300.000 · b) 2.500 · c) 8.070.000 · d) 0,004 · e) 0,00016 · f) 0,091'},
  {e:'¿Están bien escritos en notación científica? Si no, corrígelos.', items:['a) 25 × 10⁴','b) 3,7 × 10²','c) 0,8 × 10⁵','d) 12,5 × 10⁻³'], lineas:3,
    sol:'a) No: 2,5 × 10⁵ · b) Sí · c) No: 8 × 10⁴ · d) No: 1,25 × 10⁻²'},
  {e:'Ordena de menor a mayor.', items:['4 × 10⁵   ·   9 × 10³   ·   1,2 × 10⁶   ·   5 × 10⁻²   ·   3 × 10⁰'], lineas:2,
    sol:'5 × 10⁻² < 3 × 10⁰ < 9 × 10³ < 4 × 10⁵ < 1,2 × 10⁶'},
  {e:'Calcula y da el resultado en notación científica.', items:['a) (2 × 10³) · (4 × 10⁵)','b) (6 × 10⁸) : (3 × 10²)','c) (5 × 10⁴) · (3 × 10²)','d) (9 × 10⁻³) : (3 × 10²)'], lineas:4,
    sol:'a) 8 × 10⁸ · b) 2 × 10⁶ · c) 15 × 10⁶ = 1,5 × 10⁷ · d) 3 × 10⁻⁵'},
  {e:'Expresa estos datos en notación científica.', items:['a) Distancia de la Tierra al Sol: 150.000.000 km','b) Habitantes del mundo: 8.000.000.000','c) Tamaño de un virus: 0,0000001 m','d) Masa de un grano de arena: 0,00006 kg'], lineas:4,
    sol:'a) 1,5 × 10⁸ km · b) 8 × 10⁹ · c) 1 × 10⁻⁷ m · d) 6 × 10⁻⁵ kg'},
  {e:'Problema: la luz recorre 3 × 10⁵ km por segundo. Un año tiene unos 3,2 × 10⁷ segundos. ¿Cuántos km recorre la luz en un año? Usa la calculadora.', items:[], lineas:3,
    sol:'(3 × 10⁵) · (3,2 × 10⁷) = 9,6 × 10¹² km. Es aproximadamente un año luz (9,5 × 10¹² km).'}
]};

TEMAS['mat-enteros'].ficha = { ejercicios:[
  {e:'Expresa con un número entero.', items:['a) Estoy en el tercer sótano.','b) Hace 5 grados bajo cero.','c) Debo 40 €.','d) Una montaña de 1.200 m de altura.','e) Un buzo a 15 m de profundidad.'], lineas:2,
    sol:'a) −3 · b) −5 °C · c) −40 € · d) +1.200 m · e) −15 m'},
  {e:'Ordena de menor a mayor.', items:['7   ·   −3   ·   0   ·   −12   ·   5   ·   −1   ·   −8'], lineas:2,
    sol:'−12 < −8 < −3 < −1 < 0 < 5 < 7'},
  {e:'Calcula.', items:['a) −7 + 3','b) −5 − 6','c) 9 − 14','d) −4 + 10','e) 8 − (−2)','f) −3 + (−9)','g) −6 − (−6)','h) 15 − 22 + 4'], lineas:4,
    sol:'a) −4 · b) −11 · c) −5 · d) 6 · e) 10 · f) −12 · g) 0 · h) −3'},
  {e:'Calcula.', items:['a) (−5) · 4','b) (−6) · (−3)','c) 36 : (−9)','d) (−42) : (−7)','e) (−2) · (−3) · (−4)','f) (−1) · 8 : (−2)'], lineas:3,
    sol:'a) −20 · b) 18 · c) −4 · d) 6 · e) −24 · f) 4'},
  {e:'Calcula estas potencias.', items:['a) (−3)²','b) (−3)³','c) −3²','d) (−1)¹⁰','e) (−5)²','f) −2⁴'], lineas:2,
    sol:'a) 9 · b) −27 · c) −9 · d) 1 · e) 25 · f) −16'},
  {e:'Resuelve estas operaciones combinadas paso a paso.', items:['a) 5 + 3 · (−2)','b) (5 + 3) · (−2)','c) 20 : (−4) − 3 · 2','d) −2 · (6 − 9) + 4²','e) 12 − [3 − (8 − 10)]','f) (−3)² − 4 · 5 + 10 : (−2)'], lineas:8,
    sol:'a) −1 · b) −16 · c) −11 · d) 22 · e) 7 · f) −16'},
  {e:'Problema: un congelador está a −18 °C. Se va la luz y la temperatura sube 3 °C cada hora. ¿A qué temperatura estará a las 4 horas?', items:[], lineas:3,
    sol:'−18 + 4 · 3 = −18 + 12 = −6 °C.'},
  {e:'Problema: Luis tiene 250 € en la cuenta. Paga el alquiler de una habitación (300 €) y dos facturas de 35 €. Después le ingresan 420 € de nómina. ¿Cuánto dinero tiene? ¿Estuvo en algún momento en números rojos?', items:[], lineas:4,
    sol:'250 − 300 − 2 · 35 + 420 = 250 − 300 − 70 + 420 = 300 €. Sí: después de pagar estuvo en −120 € hasta cobrar la nómina.'},
  {e:'Problema: Augusto nació en el año −63 (63 a. C.) y murió en el año 14. ¿Cuántos años vivió?', items:[], lineas:2,
    sol:'14 − (−63) = 77 años (aproximadamente, porque no existe el año 0).'}
]};

TEMAS['cie-tierra'].ficha = { ejercicios:[
  {e:'Define con tus palabras.', items:['a) Geoide','b) Paralelo','c) Meridiano','d) Latitud','e) Longitud'], lineas:5,
    sol:'a) Forma real de la Tierra, achatada por los polos. · b) Círculo imaginario paralelo al ecuador. · c) Semicírculo imaginario de polo a polo. · d) Distancia en grados al ecuador. · e) Distancia en grados al meridiano de Greenwich.'},
  {e:'Calcula la distancia real.', items:['a) 3 cm en un mapa 1:50.000','b) 7 cm en un mapa 1:100.000','c) 2,5 cm en un mapa 1:1.000.000','d) 12 cm en un plano 1:5.000'], lineas:4,
    sol:'a) 150.000 cm = 1,5 km · b) 700.000 cm = 7 km · c) 2.500.000 cm = 25 km · d) 60.000 cm = 600 m'},
  {e:'Málaga y Granada están a unos 90 km en línea recta. ¿A cuántos centímetros estarían en un mapa 1:1.000.000?', items:[], lineas:2,
    sol:'90 km = 9.000.000 cm; 9.000.000 : 1.000.000 = 9 cm.'},
  {e:'Une cada capa con su descripción.', items:['Geosfera','Hidrosfera','Atmósfera','Biosfera','→ los seres vivos','→ la capa de gases','→ la parte rocosa','→ toda el agua'], lineas:2,
    sol:'Geosfera → parte rocosa · Hidrosfera → toda el agua · Atmósfera → capa de gases · Biosfera → los seres vivos.'},
  {e:'Ordena las capas de la geosfera de fuera hacia dentro y di una característica de cada una.', items:['manto   ·   núcleo   ·   corteza'], lineas:3,
    sol:'Corteza (donde vivimos, de 5 a 70 km) → manto (rocas calientes, parte fundidas) → núcleo (hierro y níquel, más de 5.000 °C).'},
  {e:'Completa sobre la atmósfera.', items:['a) Gas más abundante y su porcentaje:','b) Gas que respiramos y su porcentaje:','c) Capa donde se forman las nubes:','d) Capa donde está el ozono:','e) ¿Para qué sirve la capa de ozono?'], lineas:4,
    sol:'a) Nitrógeno, 78 % · b) Oxígeno, 21 % · c) Troposfera · d) Estratosfera · e) Filtra los rayos ultravioleta del Sol.'},
  {e:'Explica el ciclo del agua usando estas palabras: evaporación, condensación, precipitación, infiltración.', items:[], lineas:5,
    sol:'El Sol calienta el agua y se evapora; el vapor sube, se enfría y se condensa formando nubes; el agua cae en forma de precipitación (lluvia, nieve, granizo); una parte corre hacia ríos y mares y otra se infiltra en el suelo.'},
  {e:'Verdadero (V) o falso (F). Corrige las falsas.', items:['a) La mayor parte del agua de la Tierra es dulce.','b) El efecto invernadero natural es necesario para la vida.','c) El globo terráqueo deforma los continentes.','d) Una escala 1:5.000 tiene más detalle que una 1:500.000.'], lineas:4,
    sol:'a) F: el 97 % es salada. · b) V · c) F: es la representación más fiel; los que deforman son los mapas. · d) V'},
  {e:'Redacción (mínimo 80 palabras): el agua dulce que podemos usar es menos del 1 %. Propón cinco medidas para ahorrar agua en casa y en Andalucía.', items:[], lineas:8,
    sol:'Respuesta libre. Ejemplos: ducharse en vez de bañarse, cerrar el grifo al lavarse los dientes, arreglar fugas, usar la lavadora llena, regar por la noche y por goteo, reutilizar agua, no tirar aceites ni basura al desagüe.'}
]};

/* ---- Vídeos ---- */
TEMAS['cie-universo'].apartados[0].video = V('El origen del Universo y de la Tierra: el Big Bang, las galaxias y el Sistema Solar','yg_A80TMhaM');
TEMAS['cie-universo'].apartados[1].video = V('Características y composición del Universo: estrellas y galaxias','WMcRjw8tKqc');
TEMAS['cie-universo'].apartados[3].video = V('Movimientos de la Tierra, estaciones, equinoccios y solsticios (4.º ESO)','rTLFL3cn8G8');
TEMAS['cie-elementos'].apartados[2].video = V('Número atómico y número másico. Estructura del átomo','CFvfOgYHCiI');
TEMAS['cie-elementos'].apartados[3].video = V('¿Qué necesito saber sobre la tabla periódica?','60go-4haeXw');
TEMAS['mat-notacion'].apartados[2].video = V('Notación científica fácil y rápido','phwsRFQwiho');
TEMAS['mat-notacion'].apartados[4].video = V('Notación científica con dos ejemplos (3.º y 4.º de ESO)','pwRkZ_s0GiE');
TEMAS['mat-enteros'].apartados[2].video = V('Criterio de signos y operaciones combinadas con números enteros','YmX7ZEw0C9s');
TEMAS['mat-enteros'].apartados[4].video = V('Operaciones combinadas de números enteros: prioridad o jerarquía (ESO)','96E1z_Mj0QE');
TEMAS['cie-tierra'].apartados[2].video = V('La estructura de la Tierra y el ciclo del agua','3TwfCk3MkSk');

/* ---- Dibujos ---- */
[['cie-universo',2,'cie-sistema-solar','El sistema solar (las distancias no están a escala)'],['cie-universo',3,'cie-estaciones','La inclinación del eje y las estaciones'],
 ['cie-elementos',1,'cie-atomo','Las partes del átomo'],['cie-elementos',3,'cie-tabla','Cómo se organiza la tabla periódica'],
 ['mat-notacion',1,'mat-potencias','Del átomo al Universo en potencias de 10'],
 ['mat-enteros',0,'mat-recta','La recta de los números enteros'],
 ['cie-tierra',0,'soc-coordenadas','Latitud y longitud'],['cie-tierra',1,'soc-escala','La escala numérica y la gráfica'],['cie-tierra',2,'cie-capas','Las capas de la Tierra']
].forEach(([id,i,src,cap])=>{ const ap=TEMAS[id].apartados[i]; (ap.figs=ap.figs||[]).push({src:'fig/'+src+'.jpg',cap}); });


/* ---------- 3. Temas de las clases 7 a 9 ---------- */
/* ===== CIENTÍFICO · CLASES 7, 8 Y 9 ===== */
TEMAS['mat-racionales'] = { ambito:'cientifico', area:'Matemáticas', clase:7, titulo:'Números racionales: fracciones, decimales y problemas',
  intro:'Fracciones y decimales: qué significan, cómo se comparan y cómo se opera con ellos. Y un método sencillo para resolver problemas, que es lo que más puntúa en el examen.',
  apartados:[
    {h:'1. ¿Qué es una fracción?', html:`
      <p>Una <b>fracción</b> expresa partes de un todo: <b>a/b</b>. El <b>denominador</b> (abajo) dice en cuántas partes iguales se divide; el <b>numerador</b> (arriba), cuántas cogemos. 3/4 de pizza = de 4 trozos, cojo 3.</p>
      <p>Los <b>números racionales</b> son todos los que se pueden escribir como fracción: enteros (5 = 5/1), fracciones y decimales exactos o periódicos.</p>
      <div class="tabla"><table>
        <tr><th>Concepto</th><th>Qué es</th><th>Ejemplo</th></tr>
        <tr><td><b>Fracción de una cantidad</b></td><td>Se divide entre el denominador y se multiplica por el numerador</td><td>3/4 de 200 € = 200 : 4 · 3 = <b>150 €</b></td></tr>
        <tr><td><b>Fracciones equivalentes</b></td><td>Valen lo mismo</td><td>1/2 = 2/4 = 5/10</td></tr>
        <tr><td><b>Simplificar</b></td><td>Dividir arriba y abajo por el mismo número</td><td>12/18 = 2/3 (dividiendo entre 6)</td></tr>
        <tr><td><b>Fracción irreducible</b></td><td>La que ya no se puede simplificar</td><td>2/3</td></tr>
      </table></div>
      <details><summary>Practica: en una clase de 30 personas, 2/5 son mujeres. ¿Cuántas mujeres hay?</summary><p>30 : 5 · 2 = <b>12 mujeres</b>.</p></details>`},
    {h:'2. Sumar, restar, multiplicar y dividir fracciones', html:`
      <ul>
        <li><b>Mismo denominador:</b> se suman o restan los numeradores. 2/7 + 3/7 = <b>5/7</b>.</li>
        <li><b>Distinto denominador:</b> se buscan fracciones equivalentes con denominador común (el m.c.m.). 1/2 + 1/3 = 3/6 + 2/6 = <b>5/6</b>.</li>
        <li><b>Multiplicar:</b> en línea, arriba por arriba y abajo por abajo. 2/3 · 4/5 = <b>8/15</b>.</li>
        <li><b>Dividir:</b> en cruz. 2/3 : 4/5 = (2·5)/(3·4) = 10/12 = <b>5/6</b>.</li>
      </ul>
      <p class="ojo"><b>Truco para el denominador común:</b> si no encuentras el m.c.m., multiplica los denominadores: 1/4 + 1/6 = 6/24 + 4/24 = 10/24 = 5/12.</p>
      <details><summary>Practica: calcula 3/4 − 1/6.</summary><p>Denominador común 12: 9/12 − 2/12 = <b>7/12</b>.</p></details>`},
    {h:'3. Fracciones y decimales', html:`
      <p>Para pasar una fracción a decimal se <b>divide</b> el numerador entre el denominador: 3/4 = 3 : 4 = <b>0,75</b>.</p>
      <div class="tabla"><table>
        <tr><th>Tipo de decimal</th><th>Ejemplo</th></tr>
        <tr><td><b>Exacto</b>: tiene fin</td><td>1/4 = 0,25</td></tr>
        <tr><td><b>Periódico puro</b>: se repite desde la coma</td><td>1/3 = 0,333…</td></tr>
        <tr><td><b>Periódico mixto</b>: se repite más tarde</td><td>1/6 = 0,1666…</td></tr>
      </table></div>
      <p>Para pasar un decimal exacto a fracción: 0,35 = 35/100 = <b>7/20</b>.</p>
      <p><b>Porcentajes:</b> un tanto por ciento es una fracción de denominador 100: 25 % = 25/100 = 1/4 = 0,25. El 20 % de 80 = 80 · 0,20 = <b>16</b>.</p>
      <details><summary>Practica: una chaqueta de 60 € tiene un 15 % de descuento. ¿Cuánto pagas?</summary><p>Descuento: 60 · 0,15 = 9 €. Pagas 60 − 9 = <b>51 €</b> (o 60 · 0,85 = 51 €).</p></details>`},
    {h:'4. Comparar y ordenar', html:`
      <ul>
        <li>Con el <b>mismo denominador</b>, es mayor la de mayor numerador: 5/8 &gt; 3/8.</li>
        <li>Con distinto denominador, lo más fácil es <b>pasarlas a decimal</b>: 2/3 = 0,67 y 3/5 = 0,6 → 2/3 &gt; 3/5.</li>
      </ul>
      <details><summary>Practica: ordena de menor a mayor: 0,5 · 3/4 · 2/5.</summary><p>2/5 = 0,4; 3/4 = 0,75 → <b>2/5 &lt; 0,5 &lt; 3/4</b>.</p></details>`},
    {h:'5. Cómo resolver un problema', html:`
      <ol>
        <li><b>Leer</b> dos veces y subrayar los datos y la pregunta.</li>
        <li><b>Pensar</b> qué operación hace falta (y en qué orden).</li>
        <li><b>Operar</b> paso a paso, escribiendo cada cálculo.</li>
        <li><b>Comprobar</b> si el resultado tiene sentido y <b>contestar con una frase</b> y las unidades.</li>
      </ol>
      <p class="ej"><b>Ejemplo:</b> Luis cobra 900 €. Gasta 1/3 en el alquiler y 1/4 en comida. ¿Cuánto le queda?<br>
      Alquiler: 900 : 3 = 300 €. Comida: 900 : 4 = 225 €. Gasta 300 + 225 = 525 €. Le quedan 900 − 525 = <b>375 €</b>.</p>
      <details><summary>Practica: un depósito de 80 litros está lleno en sus 3/5 partes. ¿Cuántos litros faltan para llenarlo?</summary><p>Tiene 80 : 5 · 3 = 48 L. Faltan 80 − 48 = <b>32 litros</b>.</p></details>`}
  ],
  juego:'mat-racionales'
};

TEMAS['cie-biodiversidad-tic'] = { ambito:'cientifico', area:'Ciencias', clase:7, titulo:'La biodiversidad · Hardware y software',
  intro:'Primera parte: cómo se clasifican los seres vivos y por qué hay que proteger la biodiversidad. Segunda parte: las partes de un ordenador y los programas que usamos.',
  apartados:[
    {h:'1. Los seres vivos y sus funciones', html:`
      <p>Todos los seres vivos están formados por <b>células</b> y realizan tres <b>funciones vitales</b>:</p>
      <ul><li><b>Nutrición:</b> obtener materia y energía (comer, respirar).</li>
      <li><b>Relación:</b> captar lo que pasa a su alrededor y responder.</li>
      <li><b>Reproducción:</b> tener descendencia.</li></ul>
      <p>Según cómo se alimentan: <b>autótrofos</b> (fabrican su alimento con la fotosíntesis, como las plantas) y <b>heterótrofos</b> (se alimentan de otros seres vivos, como los animales).</p>`},
    {h:'2. Los cinco reinos', html:`
      <div class="tabla"><table>
        <tr><th>Reino</th><th>Cómo son</th><th>Ejemplos</th></tr>
        <tr><td><b>Moneras</b></td><td>Unicelulares, sin núcleo (procariotas)</td><td>Bacterias</td></tr>
        <tr><td><b>Protoctistas</b></td><td>Unicelulares o sencillos, con núcleo</td><td>Algas, protozoos (ameba)</td></tr>
        <tr><td><b>Hongos</b></td><td>Heterótrofos, se alimentan de restos</td><td>Setas, mohos, levaduras</td></tr>
        <tr><td><b>Plantas</b></td><td>Pluricelulares, autótrofas (fotosíntesis)</td><td>Olivo, helecho, musgo</td></tr>
        <tr><td><b>Animales</b></td><td>Pluricelulares, heterótrofos, se mueven</td><td>Vertebrados e invertebrados</td></tr>
      </table></div>
      <p><b>Vertebrados</b> (con columna vertebral): mamíferos, aves, reptiles, anfibios y peces. <b>Invertebrados</b>: insectos, arácnidos, moluscos, gusanos, medusas…</p>`},
    {h:'3. La biodiversidad y su protección', html:`
      <p>La <b>biodiversidad</b> es la variedad de seres vivos que hay en un lugar. España es uno de los países con más biodiversidad de Europa (lince ibérico, águila imperial, pinsapo…).</p>
      <p><b>Amenazas:</b> destrucción de hábitats, contaminación, cambio climático, especies invasoras, caza y pesca excesivas.</p>
      <p><b>Cómo se protege:</b> espacios protegidos (Doñana, Sierra Nevada, Sierra de las Nieves), leyes, recuperación de especies, consumo responsable y reciclaje.</p>`},
    {h:'4. Hardware: las partes del ordenador', html:`
      <p>El <b>hardware</b> es la parte física, lo que se puede tocar.</p>
      <div class="tabla"><table>
        <tr><th>Tipo</th><th>Qué hace</th><th>Ejemplos</th></tr>
        <tr><td><b>Unidad central</b></td><td>Procesa y guarda</td><td>Procesador (CPU), memoria RAM, placa base</td></tr>
        <tr><td><b>Almacenamiento</b></td><td>Guarda los datos aunque se apague</td><td>Disco duro, SSD, pendrive, la nube</td></tr>
        <tr><td><b>Periféricos de entrada</b></td><td>Meten información</td><td>Teclado, ratón, micrófono, escáner, cámara</td></tr>
        <tr><td><b>Periféricos de salida</b></td><td>Sacan información</td><td>Pantalla, impresora, altavoces</td></tr>
        <tr><td><b>De entrada y salida</b></td><td>Las dos cosas</td><td>Pantalla táctil, impresora multifunción</td></tr>
      </table></div>
      <p class="ojo"><b>Unidades de información:</b> bit → byte (8 bits) → kilobyte (KB) → megabyte (MB) → gigabyte (GB) → terabyte (TB). Cada una es unas 1000 (1024) veces la anterior.</p>`},
    {h:'5. Software: los programas', html:`
      <ul><li><b>Sistema operativo:</b> el programa básico que hace funcionar el aparato: Windows, macOS, Linux, Android, iOS.</li>
      <li><b>Aplicaciones:</b> programas para tareas concretas: procesador de textos (Word, Docs), hoja de cálculo (Excel), navegador (Chrome), correo, WhatsApp…</li></ul>
      <p><b>Software libre</b> (se puede usar, copiar y modificar, como Linux o LibreOffice) frente a <b>software propietario</b> (de pago o con licencia, como Windows u Office).</p>`}
  ],
  juego:'cie-biodiversidad-tic'
};

TEMAS['mat-si-unidades'] = { ambito:'cientifico', area:'Matemáticas', clase:8, titulo:'El Sistema Internacional de Unidades',
  intro:'Medir es comparar con una unidad. Aquí tienes las unidades del Sistema Internacional, sus múltiplos y submúltiplos y cómo pasar de una a otra sin equivocarte.',
  apartados:[
    {h:'1. Magnitudes y unidades', html:`
      <p>Una <b>magnitud</b> es todo lo que se puede medir (longitud, masa, tiempo…). La <b>unidad</b> es con lo que la comparamos. El <b>Sistema Internacional (SI)</b> fija las unidades básicas que se usan en todo el mundo:</p>
      <div class="tabla"><table>
        <tr><th>Magnitud</th><th>Unidad SI</th><th>Símbolo</th></tr>
        <tr><td>Longitud</td><td>metro</td><td>m</td></tr>
        <tr><td>Masa</td><td>kilogramo</td><td>kg</td></tr>
        <tr><td>Tiempo</td><td>segundo</td><td>s</td></tr>
        <tr><td>Temperatura</td><td>kelvin</td><td>K</td></tr>
        <tr><td>Intensidad de corriente</td><td>amperio</td><td>A</td></tr>
        <tr><td>Cantidad de sustancia</td><td>mol</td><td>mol</td></tr>
        <tr><td>Intensidad luminosa</td><td>candela</td><td>cd</td></tr>
      </table></div>
      <p class="ojo"><b>Ojo:</b> los símbolos van sin punto y sin plural: 5 km (no <s>5 kms.</s>).</p>`},
    {h:'2. Múltiplos y submúltiplos', html:`
      <div class="tabla"><table>
        <tr><th>Prefijo</th><th>Símbolo</th><th>Valor</th></tr>
        <tr><td>kilo</td><td>k</td><td>1000</td></tr>
        <tr><td>hecto</td><td>h</td><td>100</td></tr>
        <tr><td>deca</td><td>da</td><td>10</td></tr>
        <tr><td>(unidad)</td><td>m, g, L</td><td>1</td></tr>
        <tr><td>deci</td><td>d</td><td>0,1</td></tr>
        <tr><td>centi</td><td>c</td><td>0,01</td></tr>
        <tr><td>mili</td><td>m</td><td>0,001</td></tr>
      </table></div>
      <p><b>Para cambiar de unidad</b> en longitud, masa y capacidad: cada escalón hacia abajo <b>multiplica por 10</b>; cada escalón hacia arriba <b>divide entre 10</b>.</p>
      <p class="ej">km → hm → dam → <b>m</b> → dm → cm → mm<br>3,5 km = 3500 m · 250 cm = 2,5 m · 750 g = 0,75 kg · 1,5 L = 1500 mL</p>
      <details><summary>Practica: ¿cuántos metros son 4,2 km? ¿Y cuántos kg son 3200 g?</summary><p>4,2 · 1000 = <b>4200 m</b>. 3200 : 1000 = <b>3,2 kg</b>.</p></details>`},
    {h:'3. El tiempo', html:`
      <p>El tiempo <b>no</b> es decimal: 1 h = 60 min y 1 min = 60 s, así que 1 h = <b>3600 s</b>.</p>
      <p class="ej">2 h 15 min = 2 · 60 + 15 = 135 min · 1,5 h = 1 h 30 min (¡no 1 h 50 min!)</p>
      <details><summary>Practica: ¿cuántos segundos son 3 minutos y 20 segundos?</summary><p>3 · 60 + 20 = <b>200 s</b>.</p></details>`},
    {h:'4. La temperatura', html:`
      <p>En la vida diaria usamos <b>grados Celsius (°C)</b>, pero la unidad del SI es el <b>kelvin (K)</b>. Para pasar: <b>K = °C + 273</b>.</p>
      <p class="ej">25 °C = 298 K · 0 °C = 273 K · 300 K = 27 °C</p>
      <p>El <b>cero absoluto</b> (0 K = −273 °C) es la temperatura más baja posible.</p>`},
    {h:'5. Precisión y redondeo', html:`
      <p>Toda medida tiene un pequeño <b>error</b>. Por eso se redondea: si la cifra siguiente es 5 o más, se sube; si es menor de 5, se deja.</p>
      <p class="ej">3,476 m redondeado a las centésimas = 3,48 m · a las décimas = 3,5 m</p>`}
  ],
  juego:'mat-si-unidades'
};

TEMAS['cie-aula-relieve'] = { ambito:'cientifico', area:'Ciencias', clase:8, titulo:'Un aula en mi casa · El relieve terrestre',
  intro:'Primera parte: herramientas para estudiar desde casa y usar internet con seguridad. Segunda parte: cómo se forma y cambia el relieve de la Tierra.',
  apartados:[
    {h:'1. Un aula en mi casa: herramientas para aprender', html:`
      <ul><li><b>Plataformas educativas:</b> como esta Aula Virtual o Moodle: materiales, tareas y mensajes.</li>
      <li><b>Videollamadas:</b> Google Meet, Zoom, Teams.</li>
      <li><b>Nube:</b> guardar y compartir archivos (Google Drive, OneDrive).</li>
      <li><b>Ofimática:</b> procesador de textos, hojas de cálculo, presentaciones.</li>
      <li><b>Correo electrónico:</b> asunto claro, saludo, mensaje breve y despedida; los archivos van como <b>adjuntos</b>.</li></ul>`},
    {h:'2. Buscar información y usar internet con seguridad', html:`
      <p><b>Buscar bien:</b> usa palabras clave concretas, compara varias fuentes y fíjate en quién firma la página (mejor organismos oficiales, universidades, medios conocidos). Desconfía de lo que no tiene autor ni fecha.</p>
      <p><b>Seguridad:</b></p>
      <ul><li>Contraseñas largas y distintas para cada servicio; nunca compartirlas.</li>
      <li>No abrir enlaces ni archivos de desconocidos (<b>phishing</b>: mensajes falsos que se hacen pasar por un banco o empresa para robar datos).</li>
      <li>Cuidar lo que publicas: tu <b>huella digital</b> queda para siempre.</li>
      <li>Antivirus y actualizaciones al día.</li></ul>`},
    {h:'3. Las capas de la Tierra', html:`
      <div class="tabla"><table>
        <tr><th>Capa</th><th>Cómo es</th></tr>
        <tr><td><b>Corteza</b></td><td>La capa exterior y más fina. Continental (más gruesa) y oceánica.</td></tr>
        <tr><td><b>Manto</b></td><td>La capa intermedia, de roca muy caliente que se mueve lentamente.</td></tr>
        <tr><td><b>Núcleo</b></td><td>El centro, de hierro y níquel, a más de 5000 °C.</td></tr>
      </table></div>
      <p>La corteza y la parte de arriba del manto forman la <b>litosfera</b>, que está rota en grandes <b>placas tectónicas</b> que se mueven unos centímetros al año.</p>`},
    {h:'4. Fuerzas que crean y destruyen el relieve', html:`
      <ul><li><b>Fuerzas internas</b> (construyen): el movimiento de las placas levanta <b>montañas</b> (cordilleras), produce <b>terremotos</b> y <b>volcanes</b>.</li>
      <li><b>Fuerzas externas</b> (desgastan): el agua, el viento, el hielo, los seres vivos y los cambios de temperatura. Hacen tres cosas: <b>erosión</b> (arrancar), <b>transporte</b> (llevar) y <b>sedimentación</b> (depositar).</li></ul>
      <p class="ojo"><b>Meteorización</b> es la rotura de las rocas en su sitio, sin transporte (por ejemplo, el hielo que se mete en las grietas y las abre).</p>`},
    {h:'5. Formas del relieve', html:`
      <div class="tabla"><table>
        <tr><th>Formas</th><th>Ejemplos</th></tr>
        <tr><td><b>Elevadas</b></td><td>Montaña, cordillera, sierra, meseta (llanura alta)</td></tr>
        <tr><td><b>Llanas o bajas</b></td><td>Llanura, valle, depresión</td></tr>
        <tr><td><b>De costa</b></td><td>Cabo (tierra que entra en el mar), golfo (mar que entra en la tierra), playa, acantilado, península, istmo</td></tr>
        <tr><td><b>Creadas por un río</b></td><td>Valle en V, meandro, delta (en la desembocadura)</td></tr>
      </table></div>`}
  ],
  juego:'cie-aula-relieve'
};

TEMAS['mat-unidades-derivadas'] = { ambito:'cientifico', area:'Matemáticas', clase:9, titulo:'Unidades derivadas: superficie, volumen, capacidad, densidad y velocidad',
  intro:'Las unidades derivadas se forman combinando las básicas: metros cuadrados, metros cúbicos, kilómetros por hora… Aquí aprendes a usarlas y a pasar de unas a otras.',
  apartados:[
    {h:'1. ¿Qué es una unidad derivada?', html:`
      <p>Es la que se obtiene combinando unidades básicas. Por ejemplo, la velocidad es longitud entre tiempo: <b>m/s</b>.</p>
      <div class="tabla"><table>
        <tr><th>Magnitud</th><th>Unidad SI</th><th>Cómo se calcula</th></tr>
        <tr><td>Superficie</td><td>m²</td><td>largo · ancho</td></tr>
        <tr><td>Volumen</td><td>m³</td><td>largo · ancho · alto</td></tr>
        <tr><td>Velocidad</td><td>m/s</td><td>distancia : tiempo</td></tr>
        <tr><td>Densidad</td><td>kg/m³</td><td>masa : volumen</td></tr>
      </table></div>`},
    {h:'2. Superficie (m²)', html:`
      <p>En superficie cada escalón vale <b>100</b>: para bajar un escalón se multiplica por 100 y para subir se divide entre 100.</p>
      <p class="ej">km² → hm² → dam² → <b>m²</b> → dm² → cm² → mm²<br>1 m² = 100 dm² = 10 000 cm² · 3 km² = 3 000 000 m²</p>
      <p><b>Medidas agrarias:</b> 1 hectárea (ha) = 1 hm² = <b>10 000 m²</b>; 1 área = 100 m².</p>
      <details><summary>Practica: un piso mide 8 m de largo y 9 m de ancho. ¿Cuántos m² tiene? ¿Y cuántos cm²?</summary><p>8 · 9 = <b>72 m²</b> = 72 · 10 000 = <b>720 000 cm²</b>.</p></details>`},
    {h:'3. Volumen y capacidad', html:`
      <p>En volumen cada escalón vale <b>1000</b>: 1 m³ = 1000 dm³ = 1 000 000 cm³.</p>
      <p class="ojo"><b>La relación clave:</b> <b>1 dm³ = 1 litro</b> · 1 cm³ = 1 mL · 1 m³ = 1000 L.</p>
      <details><summary>Practica: una piscina mide 10 m × 5 m × 2 m. ¿Cuántos litros caben?</summary><p>10 · 5 · 2 = 100 m³ = 100 · 1000 = <b>100 000 L</b>.</p></details>`},
    {h:'4. Densidad', html:`
      <p>La <b>densidad</b> dice cuánta masa hay en cada unidad de volumen: <b>d = m : V</b>. Se mide en kg/m³ o en g/cm³.</p>
      <p class="ej">El agua tiene una densidad de 1 g/cm³ (1000 kg/m³). Lo que tiene menos densidad que el agua flota (aceite, corcho, hielo); lo que tiene más, se hunde (hierro, piedra).</p>
      <details><summary>Practica: una piedra de 300 g ocupa 120 cm³. ¿Cuál es su densidad? ¿Flota?</summary><p>300 : 120 = <b>2,5 g/cm³</b>. Es mayor que 1, así que <b>se hunde</b>.</p></details>`},
    {h:'5. Velocidad', html:`
      <p><b>v = distancia : tiempo</b>. Se usa en km/h (coches) o en m/s (SI).</p>
      <p class="ojo"><b>Pasar de km/h a m/s:</b> se divide entre <b>3,6</b>. De m/s a km/h: se multiplica por 3,6. 72 km/h = 72 : 3,6 = <b>20 m/s</b>.</p>
      <details><summary>Practica: un autobús recorre 150 km en 2 horas. ¿A qué velocidad media va? ¿Cuánto tarda en 225 km?</summary><p>150 : 2 = <b>75 km/h</b>. Tiempo = 225 : 75 = <b>3 horas</b>.</p></details>`}
  ],
  juego:'mat-unidades-derivadas'
};

TEMAS['cie-energia-celula'] = { ambito:'cientifico', area:'Ciencias', clase:9, titulo:'La energía interna de la Tierra · La célula y la genética',
  intro:'Primera parte: volcanes, terremotos y tectónica de placas. Segunda parte: la célula, unidad de vida, y cómo se heredan los caracteres a través del ADN.',
  apartados:[
    {h:'1. La tectónica de placas', html:`
      <p>El calor del interior de la Tierra mueve el manto, y con él las <b>placas tectónicas</b>. En sus bordes pasan las cosas importantes:</p>
      <div class="tabla"><table>
        <tr><th>Borde</th><th>Qué pasa</th><th>Ejemplo</th></tr>
        <tr><td><b>Divergente</b></td><td>Las placas se separan y sale magma: se forma corteza nueva</td><td>Dorsal del Atlántico</td></tr>
        <tr><td><b>Convergente</b></td><td>Las placas chocan: se forman cordilleras, volcanes y terremotos</td><td>Himalaya, Andes, Béticas</td></tr>
        <tr><td><b>Transformante</b></td><td>Las placas se deslizan de lado</td><td>Falla de San Andrés</td></tr>
      </table></div>
      <p>Andalucía está cerca del choque entre la placa <b>africana</b> y la <b>euroasiática</b>: por eso hay terremotos (sobre todo en Granada) y se formaron las Béticas.</p>`},
    {h:'2. Volcanes y terremotos', html:`
      <p><b>Volcán:</b> lugar por donde sale el <b>magma</b> (roca fundida). Cuando sale a la superficie se llama <b>lava</b>. Partes: cámara magmática, chimenea, cráter y cono. En España hay volcanes activos en <b>Canarias</b> (La Palma, 2021).</p>
      <p><b>Terremoto o seísmo:</b> vibración brusca de la corteza. El punto del interior donde se origina es el <b>hipocentro</b>; el punto de la superficie justo encima, el <b>epicentro</b>. Se miden con el <b>sismógrafo</b>, y su energía con la <b>escala de Richter</b> (magnitud). Si ocurre en el mar puede provocar un <b>tsunami</b>.</p>
      <p class="ojo"><b>Qué hacer en un terremoto:</b> protegerte bajo una mesa fuerte o junto a un muro de carga, lejos de ventanas; no usar el ascensor; si estás en la calle, alejarte de edificios y cables.</p>`},
    {h:'3. La célula', html:`
      <p>La <b>célula</b> es la unidad más pequeña con vida. Todo ser vivo está formado por una (<b>unicelular</b>) o muchas (<b>pluricelular</b>). Partes básicas: <b>membrana</b> (la envuelve), <b>citoplasma</b> (el interior) y <b>material genético</b> (ADN).</p>
      <div class="tabla"><table>
        <tr><th>Tipo</th><th>Cómo es</th></tr>
        <tr><td><b>Procariota</b></td><td>Sin núcleo: el ADN está suelto. Bacterias.</td></tr>
        <tr><td><b>Eucariota animal</b></td><td>Con núcleo. Sin pared celular ni cloroplastos.</td></tr>
        <tr><td><b>Eucariota vegetal</b></td><td>Con núcleo, <b>pared celular</b> y <b>cloroplastos</b> (para la fotosíntesis).</td></tr>
      </table></div>
      <p>Orgánulos importantes: <b>mitocondrias</b> (producen energía), <b>cloroplastos</b> (fotosíntesis, solo en plantas), <b>ribosomas</b> (fabrican proteínas).</p>`},
    {h:'4. El ADN, los genes y los cromosomas', html:`
      <ul><li>El <b>ADN</b> es la molécula que guarda la información para construir y hacer funcionar un ser vivo. Tiene forma de <b>doble hélice</b>.</li>
      <li>Un <b>gen</b> es un trozo de ADN con la información de un carácter (por ejemplo, el color de los ojos).</li>
      <li>El ADN se organiza en <b>cromosomas</b>. Las personas tenemos <b>46</b> (23 parejas): la mitad vienen de la madre y la otra mitad del padre.</li>
      <li>Los cromosomas sexuales: <b>XX</b> mujer, <b>XY</b> hombre.</li></ul>`},
    {h:'5. La herencia: las leyes de Mendel', html:`
      <p>Gregor <b>Mendel</b> estudió cómo se heredan los caracteres cruzando guisantes. De cada gen tenemos dos versiones (<b>alelos</b>), una de cada progenitor:</p>
      <ul><li><b>Dominante</b> (mayúscula, A): se manifiesta aunque solo haya uno.</li>
      <li><b>Recesivo</b> (minúscula, a): solo se manifiesta si hay dos (aa).</li></ul>
      <p class="ej">Ojos oscuros (A) dominan sobre claros (a). Padre Aa × madre Aa → hijos: AA, Aa, Aa, aa → 3 de cada 4 con ojos oscuros y 1 de cada 4 con ojos claros.</p>
      <p><b>Genotipo:</b> los genes que tienes (Aa). <b>Fenotipo:</b> lo que se ve (ojos oscuros). Una <b>mutación</b> es un cambio en el ADN.</p>`}
  ],
  juego:'cie-energia-celula'
};

JUEGOS['mat-racionales'] = { ambito:'cientifico', titulo:'Fracciones y decimales', preguntas:[
  {q:'En la fracción 3/4, el 4 es el…', op:['Denominador','Numerador','Cociente','Divisor común'], ok:0, ex:'El de abajo: en cuántas partes se divide.'},
  {q:'3/4 de 200 € son…', op:['150 €','75 €','50 €','600 €'], ok:0, ex:'200 : 4 · 3 = 150.'},
  {q:'2/5 de 30 personas son…', op:['12','6','15','10'], ok:0, ex:'30 : 5 · 2 = 12.'},
  {q:'¿Qué fracción es equivalente a 1/2?', op:['5/10','2/3','1/4','3/5'], ok:0, ex:'5/10 = 0,5.'},
  {q:'12/18 simplificada es…', op:['2/3','3/4','6/8','4/9'], ok:0, ex:'Dividiendo entre 6.'},
  {q:'2/7 + 3/7 =', op:['5/7','5/14','6/7','1/7'], ok:0, ex:'Mismo denominador: se suman los numeradores.'},
  {q:'1/2 + 1/3 =', op:['5/6','2/5','2/6','1/6'], ok:0, ex:'3/6 + 2/6 = 5/6.'},
  {q:'3/4 − 1/6 =', op:['7/12','2/2','1/3','5/12'], ok:0, ex:'9/12 − 2/12.'},
  {q:'2/3 · 4/5 =', op:['8/15','6/8','10/12','8/8'], ok:0, ex:'En línea: arriba por arriba, abajo por abajo.'},
  {q:'2/3 : 4/5 =', op:['5/6','8/15','6/20','4/5'], ok:0, ex:'En cruz: 10/12 = 5/6.'},
  {q:'3/4 en decimal es…', op:['0,75','0,34','1,33','0,43'], ok:0, ex:'3 : 4 = 0,75.'},
  {q:'1/3 en decimal es…', op:['0,333…','0,3','0,13','3,1'], ok:0, ex:'Periódico puro.'},
  {q:'0,25 en fracción es…', op:['1/4','2/5','1/25','25/10'], ok:0, ex:'25/100 = 1/4.'},
  {q:'El 25 % equivale a…', op:['1/4','1/25','2/5','1/2'], ok:0, ex:'25/100.'},
  {q:'El 20 % de 80 es…', op:['16','20','4','60'], ok:0, ex:'80 · 0,20 = 16.'},
  {q:'Una chaqueta de 60 € con un 15 % de descuento cuesta…', op:['51 €','45 €','9 €','57 €'], ok:0, ex:'60 · 0,85 = 51.'},
  {q:'¿Cuál es mayor?', op:['2/3','3/5','1/2','0,6'], ok:0, ex:'2/3 = 0,67.'},
  {q:'Ordena de menor a mayor: 0,5 · 3/4 · 2/5', op:['2/5 < 0,5 < 3/4','3/4 < 0,5 < 2/5','0,5 < 2/5 < 3/4','2/5 < 3/4 < 0,5'], ok:0, ex:'0,4 < 0,5 < 0,75.'},
  {q:'Luis cobra 900 € y gasta 1/3 en alquiler. ¿Cuánto paga de alquiler?', op:['300 €','450 €','600 €','270 €'], ok:0, ex:'900 : 3.'},
  {q:'Un depósito de 80 L está a 3/5. ¿Cuántos litros tiene?', op:['48 L','32 L','24 L','53 L'], ok:0, ex:'80 : 5 · 3.'},
  {q:'1/6 en decimal es un decimal…', op:['Periódico mixto','Exacto','Periódico puro','Entero'], ok:0, ex:'0,1666…'},
  {q:'Los números racionales son los que…', op:['Se pueden escribir como fracción','Solo son negativos','No tienen decimales','Son solo enteros'], ok:0, ex:'Enteros, fracciones y decimales exactos o periódicos.'},
  {q:'El último paso al resolver un problema es…', op:['Comprobar y contestar con una frase','Leer el enunciado','Subrayar los datos','Elegir la operación'], ok:0, ex:'Con las unidades.'},
  {q:'La mitad de un cuarto es…', op:['1/8','1/6','2/4','1/2'], ok:0, ex:'1/2 · 1/4 = 1/8.'},
  {q:'5 en forma de fracción es…', op:['5/1','1/5','5/5','0/5'], ok:0, ex:'Todo entero es una fracción de denominador 1.'}
]};

JUEGOS['cie-biodiversidad-tic'] = { ambito:'cientifico', titulo:'Biodiversidad · Hardware y software', preguntas:[
  {q:'Las tres funciones vitales son…', op:['Nutrición, relación y reproducción','Comer, dormir y andar','Respirar, crecer y morir','Nacer, crecer y reproducirse'], ok:0, ex:'Las realizan todos los seres vivos.'},
  {q:'Un ser autótrofo…', op:['Fabrica su propio alimento','Come otros seres vivos','Vive de restos','No se alimenta'], ok:0, ex:'Por la fotosíntesis: las plantas.'},
  {q:'Las bacterias pertenecen al reino…', op:['Moneras','Hongos','Protoctistas','Plantas'], ok:0, ex:'Unicelulares sin núcleo.'},
  {q:'Las setas y los mohos pertenecen al reino…', op:['Hongos','Plantas','Moneras','Animales'], ok:0, ex:'No hacen la fotosíntesis.'},
  {q:'Las algas pertenecen al reino…', op:['Protoctistas','Plantas','Hongos','Moneras'], ok:0, ex:'Con los protozoos.'},
  {q:'Los animales con columna vertebral son…', op:['Vertebrados','Invertebrados','Moluscos','Artrópodos'], ok:0, ex:'Mamíferos, aves, reptiles, anfibios, peces.'},
  {q:'¿Cuál es un invertebrado?', op:['Araña','Lagarto','Sardina','Rana'], ok:0, ex:'Arácnido.'},
  {q:'La biodiversidad es…', op:['La variedad de seres vivos de un lugar','El número de personas','Un tipo de clima','Un parque natural'], ok:0, ex:'Hay que protegerla.'},
  {q:'Una amenaza para la biodiversidad es…', op:['La destrucción de hábitats','Los espacios protegidos','El reciclaje','Las leyes ambientales'], ok:0, ex:'También contaminación, cambio climático e invasoras.'},
  {q:'Un animal en peligro típico de Andalucía es…', op:['El lince ibérico','El canguro','El oso polar','El pingüino'], ok:0, ex:'Doñana y Sierra Morena.'},
  {q:'Doñana es…', op:['Un espacio natural protegido','Una cordillera','Un río','Un tipo de árbol'], ok:0, ex:'Parque nacional entre Huelva, Sevilla y Cádiz.'},
  {q:'El hardware es…', op:['La parte física del ordenador','Los programas','Internet','Las contraseñas'], ok:0, ex:'Lo que se puede tocar.'},
  {q:'El software es…', op:['Los programas','La pantalla','El teclado','El disco duro'], ok:0, ex:'Lo que no se toca.'},
  {q:'El «cerebro» del ordenador es…', op:['El procesador (CPU)','El ratón','La impresora','El altavoz'], ok:0, ex:'Hace los cálculos.'},
  {q:'El teclado es un periférico de…', op:['Entrada','Salida','Almacenamiento','Procesamiento'], ok:0, ex:'Mete información.'},
  {q:'La impresora es un periférico de…', op:['Salida','Entrada','Memoria','Red'], ok:0, ex:'Saca información.'},
  {q:'Una pantalla táctil es un periférico de…', op:['Entrada y salida','Solo entrada','Solo salida','Almacenamiento'], ok:0, ex:'Muestra y recibe.'},
  {q:'¿Qué sirve para guardar datos?', op:['Un pendrive','Un micrófono','Unos altavoces','Un ratón'], ok:0, ex:'También disco duro, SSD o la nube.'},
  {q:'1 byte son…', op:['8 bits','10 bits','1000 bits','2 bits'], ok:0, ex:'La unidad básica de información.'},
  {q:'¿Qué es mayor?', op:['1 GB','1 MB','1 KB','1 byte'], ok:0, ex:'byte < KB < MB < GB < TB.'},
  {q:'Android, Windows e iOS son…', op:['Sistemas operativos','Navegadores','Procesadores de texto','Virus'], ok:0, ex:'El programa básico del aparato.'},
  {q:'Chrome es un…', op:['Navegador','Sistema operativo','Antivirus','Procesador'], ok:0, ex:'Sirve para entrar en internet.'},
  {q:'Un programa que se puede usar, copiar y modificar libremente es…', op:['Software libre','Software propietario','Hardware','Un periférico'], ok:0, ex:'Como Linux o LibreOffice.'},
  {q:'Excel es una…', op:['Hoja de cálculo','Red social','Base de datos de imágenes','Presentación'], ok:0, ex:'Para tablas y cálculos.'}
]};

JUEGOS['mat-si-unidades'] = { ambito:'cientifico', titulo:'El Sistema Internacional', preguntas:[
  {q:'La unidad de longitud del SI es…', op:['El metro','El kilómetro','El centímetro','La milla'], ok:0, ex:'Símbolo m.'},
  {q:'La unidad de masa del SI es…', op:['El kilogramo','El gramo','La tonelada','La libra'], ok:0, ex:'Símbolo kg.'},
  {q:'La unidad de tiempo del SI es…', op:['El segundo','El minuto','La hora','El día'], ok:0, ex:'Símbolo s.'},
  {q:'La unidad de temperatura del SI es…', op:['El kelvin','El grado Celsius','El grado Fahrenheit','El julio'], ok:0, ex:'Símbolo K.'},
  {q:'«Kilo» significa…', op:['1000','100','10','0,001'], ok:0, ex:'1 km = 1000 m.'},
  {q:'«Mili» significa…', op:['0,001','1000','0,01','0,1'], ok:0, ex:'1 mm = 0,001 m.'},
  {q:'«Centi» significa…', op:['0,01','100','0,1','0,001'], ok:0, ex:'1 cm = 0,01 m.'},
  {q:'3,5 km son…', op:['3500 m','350 m','35 m','35 000 m'], ok:0, ex:'× 1000.'},
  {q:'250 cm son…', op:['2,5 m','25 m','0,25 m','2500 m'], ok:0, ex:': 100.'},
  {q:'750 g son…', op:['0,75 kg','7,5 kg','75 kg','0,075 kg'], ok:0, ex:': 1000.'},
  {q:'1,5 L son…', op:['1500 mL','150 mL','15 mL','15 000 mL'], ok:0, ex:'× 1000.'},
  {q:'4,2 km en metros:', op:['4200 m','420 m','42 m','42 000 m'], ok:0, ex:'× 1000.'},
  {q:'3200 g en kilogramos:', op:['3,2 kg','32 kg','0,32 kg','320 kg'], ok:0, ex:': 1000.'},
  {q:'1 hora tiene…', op:['3600 segundos','100 segundos','600 segundos','1000 segundos'], ok:0, ex:'60 · 60.'},
  {q:'1,5 horas son…', op:['1 h 30 min','1 h 50 min','1 h 15 min','150 min'], ok:0, ex:'0,5 h = 30 min.'},
  {q:'2 h 15 min son…', op:['135 min','215 min','125 min','120 min'], ok:0, ex:'2 · 60 + 15.'},
  {q:'3 min 20 s son…', op:['200 s','320 s','180 s','230 s'], ok:0, ex:'3 · 60 + 20.'},
  {q:'25 °C en kelvin son…', op:['298 K','248 K','25 K','273 K'], ok:0, ex:'K = °C + 273.'},
  {q:'0 °C en kelvin son…', op:['273 K','0 K','100 K','−273 K'], ok:0, ex:'El agua se congela.'},
  {q:'El cero absoluto es…', op:['0 K = −273 °C','0 °C','−100 °C','273 °C'], ok:0, ex:'La temperatura más baja posible.'},
  {q:'¿Cómo se escribe bien?', op:['5 km','5 kms.','5 Km.','5 KM'], ok:0, ex:'Sin punto ni plural, en minúscula.'},
  {q:'3,476 redondeado a las centésimas es…', op:['3,48','3,47','3,5','3,4'], ok:0, ex:'La siguiente cifra (6) es 5 o más: se sube.'},
  {q:'Una magnitud es…', op:['Algo que se puede medir','Una unidad','Un instrumento','Un número negativo'], ok:0, ex:'Longitud, masa, tiempo…'},
  {q:'Para pasar de m a cm se…', op:['Multiplica por 100','Divide entre 100','Multiplica por 10','Divide entre 1000'], ok:0, ex:'Dos escalones hacia abajo.'}
]};

JUEGOS['cie-aula-relieve'] = { ambito:'cientifico', titulo:'Aula en casa · El relieve', preguntas:[
  {q:'Google Drive y OneDrive sirven para…', op:['Guardar archivos en la nube','Hacer videollamadas','Editar fotos','Navegar'], ok:0, ex:'Y compartirlos.'},
  {q:'Google Meet, Zoom y Teams sirven para…', op:['Hacer videollamadas','Escribir textos','Guardar fotos','Calcular'], ok:0, ex:'Clases y reuniones a distancia.'},
  {q:'Un archivo que se envía con un correo se llama…', op:['Adjunto','Asunto','Destinatario','Firma'], ok:0, ex:'Se adjunta con el clip.'},
  {q:'El phishing es…', op:['Un mensaje falso para robar datos','Un antivirus','Un tipo de cable','Una red social'], ok:0, ex:'Suplanta a bancos o empresas.'},
  {q:'Una buena contraseña es…', op:['Larga y distinta para cada servicio','Tu fecha de nacimiento','123456','La misma para todo'], ok:0, ex:'Y nunca se comparte.'},
  {q:'La huella digital es…', op:['El rastro que dejas en internet','Un antivirus','Un tipo de pantalla','La contraseña'], ok:0, ex:'Lo que publicas queda.'},
  {q:'Una fuente fiable en internet suele…', op:['Tener autor y fecha y ser de un organismo conocido','No decir quién la escribe','Tener muchos anuncios','Pedir tus datos'], ok:0, ex:'Compara varias fuentes.'},
  {q:'La capa exterior de la Tierra es…', op:['La corteza','El manto','El núcleo','La atmósfera'], ok:0, ex:'La más fina.'},
  {q:'La capa intermedia de la Tierra es…', op:['El manto','El núcleo','La corteza','La litosfera'], ok:0, ex:'Roca muy caliente.'},
  {q:'El núcleo de la Tierra está formado sobre todo por…', op:['Hierro y níquel','Agua y sal','Arena','Aire'], ok:0, ex:'A más de 5000 °C.'},
  {q:'La litosfera está rota en…', op:['Placas tectónicas','Continentes fijos','Ríos','Capas de hielo'], ok:0, ex:'Que se mueven unos cm al año.'},
  {q:'Las fuerzas internas de la Tierra…', op:['Construyen el relieve','Lo desgastan','No existen','Solo actúan en el mar'], ok:0, ex:'Montañas, volcanes, terremotos.'},
  {q:'El agua, el viento y el hielo son agentes…', op:['Externos','Internos','Volcánicos','Tectónicos'], ok:0, ex:'Desgastan el relieve.'},
  {q:'Arrancar materiales del relieve se llama…', op:['Erosión','Sedimentación','Transporte','Meteorización'], ok:0, ex:'Erosión → transporte → sedimentación.'},
  {q:'Depositar los materiales se llama…', op:['Sedimentación','Erosión','Transporte','Plegamiento'], ok:0, ex:'Por ejemplo en un delta.'},
  {q:'Romper las rocas en su sitio, sin transporte, es la…', op:['Meteorización','Sedimentación','Erosión','Tectónica'], ok:0, ex:'Por ejemplo, el hielo en las grietas.'},
  {q:'Una llanura alta es una…', op:['Meseta','Depresión','Bahía','Cordillera'], ok:0, ex:'Como la Meseta Central.'},
  {q:'Una porción de tierra que entra en el mar es un…', op:['Cabo','Golfo','Valle','Istmo'], ok:0, ex:'Golfo es al revés.'},
  {q:'Una parte de mar que entra en la tierra es un…', op:['Golfo','Cabo','Delta','Acantilado'], ok:0, ex:'Golfo de Cádiz.'},
  {q:'La curva que hace un río en su curso bajo es un…', op:['Meandro','Delta','Cabo','Acantilado'], ok:0, ex:'Por la poca pendiente.'},
  {q:'La desembocadura de un río en forma de triángulo es un…', op:['Delta','Estuario','Meandro','Golfo'], ok:0, ex:'Delta del Ebro.'},
  {q:'Una costa alta y cortada en vertical es un…', op:['Acantilado','Playa','Golfo','Valle'], ok:0, ex:'Erosionada por las olas.'}
]};

JUEGOS['mat-unidades-derivadas'] = { ambito:'cientifico', titulo:'Unidades derivadas', preguntas:[
  {q:'La unidad de superficie del SI es…', op:['m²','m','m³','L'], ok:0, ex:'Metro cuadrado.'},
  {q:'La unidad de volumen del SI es…', op:['m³','m²','L','kg'], ok:0, ex:'Metro cúbico.'},
  {q:'En superficie, cada escalón vale…', op:['100','10','1000','60'], ok:0, ex:'m² → dm²: × 100.'},
  {q:'En volumen, cada escalón vale…', op:['1000','100','10','60'], ok:0, ex:'m³ → dm³: × 1000.'},
  {q:'1 m² son…', op:['10 000 cm²','100 cm²','1000 cm²','10 cm²'], ok:0, ex:'Dos escalones de 100.'},
  {q:'1 hectárea son…', op:['10 000 m²','100 m²','1000 m²','1 km²'], ok:0, ex:'1 ha = 1 hm².'},
  {q:'Un piso de 8 m × 9 m tiene…', op:['72 m²','17 m²','72 m','34 m²'], ok:0, ex:'Largo por ancho.'},
  {q:'1 dm³ equivale a…', op:['1 litro','1 mililitro','10 litros','1000 litros'], ok:0, ex:'La relación clave.'},
  {q:'1 m³ equivale a…', op:['1000 L','100 L','10 L','1 L'], ok:0, ex:'1 m³ = 1000 dm³.'},
  {q:'1 cm³ equivale a…', op:['1 mL','1 L','10 mL','1 dL'], ok:0, ex:'Por eso las jeringas van en cm³ o mL.'},
  {q:'Una piscina de 10 × 5 × 2 m tiene…', op:['100 000 L','100 L','17 000 L','10 000 L'], ok:0, ex:'100 m³ = 100 000 L.'},
  {q:'La densidad se calcula…', op:['masa : volumen','volumen : masa','masa · volumen','masa + volumen'], ok:0, ex:'d = m : V.'},
  {q:'La densidad del agua es…', op:['1 g/cm³','10 g/cm³','0,1 g/cm³','100 g/cm³'], ok:0, ex:'1000 kg/m³.'},
  {q:'Un objeto con densidad menor que el agua…', op:['Flota','Se hunde','Se disuelve','Se evapora'], ok:0, ex:'Corcho, aceite, hielo.'},
  {q:'Una piedra de 300 g y 120 cm³ tiene una densidad de…', op:['2,5 g/cm³','0,4 g/cm³','36 g/cm³','420 g/cm³'], ok:0, ex:'300 : 120.'},
  {q:'La velocidad se calcula…', op:['distancia : tiempo','tiempo : distancia','distancia · tiempo','distancia + tiempo'], ok:0, ex:'v = d : t.'},
  {q:'150 km en 2 horas es una velocidad de…', op:['75 km/h','300 km/h','152 km/h','148 km/h'], ok:0, ex:'150 : 2.'},
  {q:'A 75 km/h, 225 km se recorren en…', op:['3 horas','2 horas','4 horas','300 horas'], ok:0, ex:'t = d : v.'},
  {q:'Para pasar de km/h a m/s se…', op:['Divide entre 3,6','Multiplica por 3,6','Divide entre 60','Multiplica por 1000'], ok:0, ex:'72 km/h = 20 m/s.'},
  {q:'72 km/h son…', op:['20 m/s','259 m/s','72 m/s','7,2 m/s'], ok:0, ex:'72 : 3,6.'},
  {q:'10 m/s son…', op:['36 km/h','10 km/h','2,8 km/h','100 km/h'], ok:0, ex:'10 · 3,6.'},
  {q:'Una unidad derivada es…', op:['La que combina unidades básicas','La más pequeña','La que no se usa','Una unidad antigua'], ok:0, ex:'m/s, m², kg/m³…'},
  {q:'3 km² son…', op:['3 000 000 m²','3000 m²','300 m²','30 000 m²'], ok:0, ex:'Tres escalones de 100.'}
]};

JUEGOS['cie-energia-celula'] = { ambito:'cientifico', titulo:'Energía interna · La célula', preguntas:[
  {q:'Las placas tectónicas se mueven por…', op:['El calor del interior de la Tierra','El viento','Las mareas','La Luna'], ok:0, ex:'El manto se mueve lentamente.'},
  {q:'Cuando dos placas chocan se forman…', op:['Cordilleras, volcanes y terremotos','Océanos nuevos','Desiertos','Ríos'], ok:0, ex:'Borde convergente.'},
  {q:'Cuando dos placas se separan…', op:['Se forma corteza nueva','Se forman montañas','Desaparece el mar','No pasa nada'], ok:0, ex:'Borde divergente: dorsales.'},
  {q:'Andalucía está cerca del choque entre la placa euroasiática y la…', op:['Africana','Americana','Pacífica','Antártica'], ok:0, ex:'Por eso hay terremotos en Granada.'},
  {q:'El magma que sale a la superficie se llama…', op:['Lava','Ceniza','Cráter','Roca'], ok:0, ex:'Dentro es magma; fuera, lava.'},
  {q:'La abertura por donde sale la lava es el…', op:['Cráter','Hipocentro','Epicentro','Manto'], ok:0, ex:'En la parte de arriba del volcán.'},
  {q:'En España hay volcanes activos en…', op:['Canarias','Galicia','Madrid','Baleares'], ok:0, ex:'La Palma, 2021.'},
  {q:'El punto del interior donde se origina un terremoto es el…', op:['Hipocentro','Epicentro','Cráter','Núcleo'], ok:0, ex:'El epicentro está en la superficie.'},
  {q:'El punto de la superficie justo encima del origen del terremoto es el…', op:['Epicentro','Hipocentro','Manto','Sismógrafo'], ok:0, ex:'Donde más se nota.'},
  {q:'Los terremotos se registran con el…', op:['Sismógrafo','Barómetro','Termómetro','Telescopio'], ok:0, ex:'Y se miden en la escala de Richter.'},
  {q:'Un terremoto en el mar puede provocar un…', op:['Tsunami','Tornado','Volcán','Huracán'], ok:0, ex:'Ola gigante.'},
  {q:'Durante un terremoto debes…', op:['Protegerte bajo una mesa fuerte, lejos de ventanas','Usar el ascensor','Asomarte a la ventana','Correr por las escaleras'], ok:0, ex:'Y alejarte de edificios si estás en la calle.'},
  {q:'La unidad más pequeña con vida es…', op:['La célula','El átomo','El órgano','El tejido'], ok:0, ex:'Todos los seres vivos tienen células.'},
  {q:'Una célula sin núcleo es…', op:['Procariota','Eucariota','Vegetal','Animal'], ok:0, ex:'Como las bacterias.'},
  {q:'Solo las células vegetales tienen…', op:['Pared celular y cloroplastos','Membrana','Núcleo','Citoplasma'], ok:0, ex:'Para la fotosíntesis.'},
  {q:'Los orgánulos que producen energía son las…', op:['Mitocondrias','Paredes','Vacuolas','Membranas'], ok:0, ex:'Respiración celular.'},
  {q:'El ADN tiene forma de…', op:['Doble hélice','Círculo','Estrella','Cubo'], ok:0, ex:'Como una escalera retorcida.'},
  {q:'Un gen es…', op:['Un trozo de ADN con la información de un carácter','Una célula','Un órgano','Una proteína del músculo'], ok:0, ex:'Por ejemplo, el color de ojos.'},
  {q:'Las personas tenemos…', op:['46 cromosomas','23 cromosomas','48 cromosomas','12 cromosomas'], ok:0, ex:'23 parejas.'},
  {q:'Los cromosomas sexuales de un hombre son…', op:['XY','XX','YY','X'], ok:0, ex:'Mujer: XX.'},
  {q:'Las leyes de la herencia las descubrió…', op:['Mendel','Darwin','Newton','Einstein'], ok:0, ex:'Con guisantes.'},
  {q:'Un alelo dominante (A)…', op:['Se manifiesta aunque solo haya uno','Solo se manifiesta si hay dos','No se manifiesta nunca','Es siempre una enfermedad'], ok:0, ex:'El recesivo necesita aa.'},
  {q:'Padre Aa × madre Aa: ¿qué proporción de hijos muestra el carácter recesivo?', op:['1 de cada 4','La mitad','3 de cada 4','Ninguno'], ok:0, ex:'Solo los aa.'},
  {q:'Lo que se ve de un ser vivo (ojos oscuros) es el…', op:['Fenotipo','Genotipo','Cromosoma','Alelo'], ok:0, ex:'El genotipo son los genes (Aa).'},
  {q:'Un cambio en el ADN se llama…', op:['Mutación','Herencia','Fenotipo','Célula'], ok:0, ex:'Puede ser beneficioso, neutro o perjudicial.'}
]};



/* ---------- 4. Presentaciones de clase ----------
   Sube el PDF a la carpeta pres/ (por ejemplo pres/cie-07.pdf) y añádelo aquí: número de clase → archivo. */
PRES.cientifico = {
};

/* ===================== CLASE 10 ===================== */
TEMAS['mat-algebra-1'] = { ambito:'cientifico', area:'Matemáticas', clase:10, titulo:'Álgebra I: expresiones algebraicas y ecuaciones de primer grado',
  intro:'El álgebra usa letras para representar números que no conocemos. Con ella traducimos problemas de la vida diaria a ecuaciones y las resolvemos paso a paso.',
  apartados:[
    {h:'1. El lenguaje algebraico', html:`
      <p>En álgebra usamos <b>letras</b> (x, y, a…) para representar números desconocidos o que pueden cambiar. Así podemos escribir con símbolos lo que decimos con palabras.</p>
      <div class="tabla"><table>
        <tr><th>Con palabras</th><th>En lenguaje algebraico</th></tr>
        <tr><td>Un número</td><td>x</td></tr>
        <tr><td>El doble de un número</td><td>2x</td></tr>
        <tr><td>La mitad de un número</td><td>x/2</td></tr>
        <tr><td>Un número más 5</td><td>x + 5</td></tr>
        <tr><td>El triple de un número menos 4</td><td>3x − 4</td></tr>
        <tr><td>El cuadrado de un número</td><td>x²</td></tr>
        <tr><td>Dos números consecutivos</td><td>x y x + 1</td></tr>
      </table></div>
      <p class="ej">Si una entrada del Cádiz cuesta <b>x</b> euros, el precio de 4 entradas es <b>4x</b>. Si además pagas 3 € de gastos de envío: <b>4x + 3</b>.</p>
      <details><summary>Practica: escribe «la edad de Lucía dentro de 6 años» si ahora tiene x años</summary><p><b>x + 6</b></p></details>`},
    {h:'2. Expresiones algebraicas y monomios', html:`
      <p>Una <b>expresión algebraica</b> mezcla números, letras y operaciones: 3x + 2, 5a − b…</p>
      <ul>
        <li>Un <b>monomio</b> es un solo término: 5x, −2a², 7. Tiene <b>coeficiente</b> (el número: 5) y <b>parte literal</b> (las letras: x).</li>
        <li>Dos monomios son <b>semejantes</b> si tienen la misma parte literal: 3x y −7x sí; 3x y 3x² no.</li>
        <li>Solo se pueden <b>sumar y restar monomios semejantes</b>: se suman los coeficientes y se deja la parte literal.</li>
      </ul>
      <p class="ej">4x + 6x = 10x · 9a − 2a = 7a · 3x + 5 − x + 2 = <b>2x + 7</b> (juntamos las x por un lado y los números por otro).</p>
      <p><b>Valor numérico:</b> es el resultado de sustituir la letra por un número. Si x = 2, entonces 3x + 1 = 3·2 + 1 = <b>7</b>.</p>
      <p class="ojo">Al multiplicar, el número multiplica a todo lo de dentro del paréntesis: 3(x + 2) = 3x + 6.</p>
      <details><summary>Practica: simplifica 5x + 3 − 2x − 8</summary><p>5x − 2x = 3x; 3 − 8 = −5 → <b>3x − 5</b></p></details>`},
    {h:'3. ¿Qué es una ecuación?', html:`
      <p>Una <b>ecuación</b> es una igualdad con una letra desconocida, la <b>incógnita</b>. Por ejemplo: <b>x + 4 = 10</b>.</p>
      <ul>
        <li>Lo que está a la izquierda del = es el <b>primer miembro</b>; lo de la derecha, el <b>segundo miembro</b>.</li>
        <li>Es de <b>primer grado</b> si la x no está elevada a nada (no hay x²).</li>
        <li><b>Resolver</b> la ecuación es encontrar el valor de x que hace cierta la igualdad: aquí, <b>x = 6</b>, porque 6 + 4 = 10.</li>
      </ul>
      <p class="ojo">Siempre puedes <b>comprobar</b> tu solución: sustituye la x en la ecuación y mira si sale lo mismo en los dos lados.</p>`},
    {h:'4. Cómo resolver ecuaciones de primer grado', html:`
      <p>La idea es dejar la x sola en un lado. Lo que <b>suma</b> pasa al otro lado <b>restando</b> (y al revés); lo que <b>multiplica</b> pasa <b>dividiendo</b> (y al revés).</p>
      <ol>
        <li>Quita los <b>paréntesis</b> (multiplicando).</li>
        <li>Si hay <b>denominadores</b>, multiplica todo por el m.c.m.</li>
        <li>Pasa las <b>x a un lado</b> y los <b>números al otro</b>.</li>
        <li><b>Agrupa</b> (suma lo que se pueda).</li>
        <li><b>Despeja</b> la x dividiendo por el número que la acompaña.</li>
        <li><b>Comprueba</b>.</li>
      </ol>
      <p class="ej">3x + 5 = 20 → 3x = 20 − 5 → 3x = 15 → x = 15 : 3 → <b>x = 5</b>. Comprobación: 3·5 + 5 = 20 ✓</p>
      <p class="ej">5x − 4 = 2x + 8 → 5x − 2x = 8 + 4 → 3x = 12 → <b>x = 4</b></p>
      <p class="ej">2(x + 3) = 14 → 2x + 6 = 14 → 2x = 8 → <b>x = 4</b></p>
      <p class="ej">x/3 + 2 = 6 → (multiplicamos todo por 3) x + 6 = 18 → <b>x = 12</b></p>
      <details><summary>Practica: resuelve 4x − 7 = x + 5</summary><p>4x − x = 5 + 7 → 3x = 12 → <b>x = 4</b>. Comprobación: 16 − 7 = 9 y 4 + 5 = 9 ✓</p></details>
      <details><summary>Practica: resuelve 3(x − 2) = 2x + 1</summary><p>3x − 6 = 2x + 1 → 3x − 2x = 1 + 6 → <b>x = 7</b></p></details>`},
    {h:'5. Problemas con ecuaciones', html:`
      <p>Para resolver un problema con una ecuación:</p>
      <ol>
        <li><b>Lee</b> bien y decide qué es la x (lo que te preguntan).</li>
        <li><b>Plantea</b> la ecuación traduciendo el enunciado.</li>
        <li><b>Resuelve</b> la ecuación.</li>
        <li><b>Responde</b> con una frase y comprueba que tiene sentido.</li>
      </ol>
      <p class="ej"><b>Problema:</b> en una tienda de Málaga, 3 camisetas y una gorra de 8 € cuestan 47 €. ¿Cuánto cuesta cada camiseta?<br>x = precio de una camiseta → 3x + 8 = 47 → 3x = 39 → x = 13. <b>Cada camiseta cuesta 13 €.</b></p>
      <p class="ej"><b>Problema:</b> la suma de dos números consecutivos es 51. ¿Cuáles son?<br>x + (x + 1) = 51 → 2x + 1 = 51 → 2x = 50 → x = 25. <b>Son 25 y 26.</b></p>
      <details><summary>Practica: Ana tiene el triple de dinero que Pedro y entre los dos tienen 60 €. ¿Cuánto tiene cada uno?</summary><p>Pedro: x; Ana: 3x → x + 3x = 60 → 4x = 60 → x = 15. <b>Pedro tiene 15 € y Ana 45 €.</b></p></details>`}
  ],
  juego:'mat-algebra-1'
};
TEMAS['mat-algebra-1'].ficha = { ejercicios:[
  {e:'Escribe en lenguaje algebraico:', items:['a) El doble de un número más 7','b) La mitad de un número','c) Un número menos su tercera parte','d) La edad de Juan hace 5 años (ahora tiene x)'], lineas:2, sol:'a) 2x + 7 · b) x/2 · c) x − x/3 · d) x − 5'},
  {e:'Simplifica estas expresiones:', items:['a) 3x + 5x − 2x','b) 4a + 3 − a + 6','c) 2(x + 4) − x'], lineas:2, sol:'a) 6x · b) 3a + 9 · c) x + 8'},
  {e:'Resuelve las ecuaciones y comprueba el resultado:', items:['a) x + 9 = 15','b) 4x = 28','c) 2x − 3 = 11','d) 6x − 5 = 2x + 7','e) 3(x − 1) = 2x + 4','f) x/2 + 3 = 8'], lineas:4, sol:'a) x = 6 · b) x = 7 · c) x = 7 · d) x = 3 · e) x = 7 · f) x = 10'},
  {e:'Plantea una ecuación y resuelve: Por 2 bocadillos y un refresco de 2 € pagamos 11 €. ¿Cuánto cuesta cada bocadillo?', items:[], lineas:4, sol:'2x + 2 = 11 → 2x = 9 → x = 4,50. Cada bocadillo cuesta 4,50 €.'},
  {e:'Plantea una ecuación y resuelve: La suma de tres números consecutivos es 72. ¿Cuáles son?', items:[], lineas:4, sol:'x + (x + 1) + (x + 2) = 72 → 3x + 3 = 72 → x = 23. Son 23, 24 y 25.'}
]};

TEMAS['cie-evolucion-materia'] = { ambito:'cientifico', area:'Ciencias', clase:10, titulo:'La evolución de los seres vivos y los estados de la materia',
  intro:'En la primera parte vemos cómo cambian las especies con el tiempo y cómo lo explicaron Lamarck y Darwin. En la segunda, cómo es la materia: sus estados, los cambios de estado, las mezclas y las disoluciones.',
  apartados:[
    {h:'1. ¿Cambian las especies? Fijismo y evolucionismo', html:`
      <p>Durante siglos se pensó que las especies <b>no cambiaban</b>: habían sido creadas tal y como son (<b>fijismo</b>). Hoy sabemos que las especies <b>evolucionan</b>: cambian poco a poco a lo largo de muchísimas generaciones (<b>evolucionismo</b>).</p>
      <div class="tabla"><table>
        <tr><th></th><th>Lamarck (s. XIX)</th><th>Darwin (s. XIX)</th></tr>
        <tr><td>Idea principal</td><td>Los seres vivos cambian para adaptarse al medio y transmiten esos cambios a sus hijos (<b>herencia de los caracteres adquiridos</b>).</td><td><b>Selección natural:</b> hay variedad entre los individuos y sobreviven y se reproducen más los que están mejor adaptados.</td></tr>
        <tr><td>Jirafa</td><td>Estiraban el cuello para llegar a las hojas y sus crías nacían con el cuello más largo.</td><td>Unas jirafas nacían con el cuello más largo, comían mejor, sobrevivían más y tenían más crías.</td></tr>
        <tr><td>¿Es correcta?</td><td>No: lo que aprendes o entrenas no pasa a tus hijos.</td><td>Sí, es la base de la teoría actual (junto con la genética).</td></tr>
      </table></div>
      <p class="ojo">Si te entrenas en el gimnasio, tus músculos crecen, pero tus hijos no nacerán más fuertes por eso. Por eso la idea de Lamarck no funciona.</p>`},
    {h:'2. La selección natural y las pruebas de la evolución', html:`
      <p>Según Darwin y Wallace, la evolución ocurre así:</p>
      <ol>
        <li>Dentro de una especie los individuos son <b>distintos</b> entre sí (variabilidad). Hoy sabemos que esas diferencias vienen de las <b>mutaciones</b> en el ADN.</li>
        <li>Nacen más individuos de los que pueden sobrevivir: hay <b>competencia</b> por la comida, el espacio…</li>
        <li>Los mejor adaptados <b>sobreviven y se reproducen más</b>, y pasan sus características a sus crías.</li>
        <li>Con el paso de muchas generaciones, la especie <b>cambia</b> e incluso pueden aparecer especies nuevas.</li>
      </ol>
      <p class="ej">Las bacterias que resisten un antibiótico sobreviven y se multiplican: por eso hay que tomar los antibióticos solo cuando los manda el médico y acabar el tratamiento.</p>
      <p><b>Pruebas de la evolución:</b> los <b>fósiles</b> (restos de seres vivos antiguos), las semejanzas en la <b>anatomía</b> (el brazo humano, el ala del murciélago y la aleta de la ballena tienen los mismos huesos), el <b>desarrollo de los embriones</b> y las semejanzas en el <b>ADN</b>.</p>
      <p><b>La evolución humana:</b> nuestra especie, <i>Homo sapiens</i>, apareció en África hace unos 300.000 años. Antes existieron otros homínidos como <i>Homo habilis</i>, <i>Homo erectus</i> o los neandertales. En Andalucía hay yacimientos muy importantes, como los de <b>Orce</b> (Granada).</p>`},
    {h:'3. Los estados de agregación de la materia', html:`
      <p>La materia está formada por partículas muy pequeñas que se mueven. Según lo unidas que estén, la materia puede estar en tres estados:</p>
      <div class="tabla"><table>
        <tr><th></th><th>Sólido</th><th>Líquido</th><th>Gas</th></tr>
        <tr><td>Forma</td><td>Fija</td><td>La del recipiente</td><td>La del recipiente</td></tr>
        <tr><td>Volumen</td><td>Fijo</td><td>Fijo</td><td>Variable (ocupa todo el espacio)</td></tr>
        <tr><td>Partículas</td><td>Muy juntas, solo vibran</td><td>Juntas, se deslizan</td><td>Muy separadas, se mueven libres y rápido</td></tr>
        <tr><td>Ejemplo</td><td>Hielo, piedra</td><td>Agua, aceite de oliva</td><td>Vapor, aire, butano</td></tr>
      </table></div>
      <p>Esta explicación se llama <b>teoría cinético-molecular</b>: cuanto más calor, más se mueven las partículas.</p>`},
    {h:'4. Los cambios de estado', html:`
      <p>Al calentar o enfriar una sustancia, puede cambiar de estado:</p>
      <ul>
        <li><b>Fusión:</b> de sólido a líquido (el hielo se derrite). Al revés: <b>solidificación</b> (el agua se congela en el congelador).</li>
        <li><b>Vaporización:</b> de líquido a gas. Puede ser <b>evaporación</b> (lenta, en la superficie, a cualquier temperatura: la ropa tendida que se seca) o <b>ebullición</b> (en todo el líquido, a una temperatura fija: el agua hierve a 100 °C).</li>
        <li><b>Condensación:</b> de gas a líquido (el vaho en el espejo del baño).</li>
        <li><b>Sublimación:</b> de sólido a gas directamente (el hielo seco, la naftalina). Al revés: <b>sublimación inversa</b> o deposición (la escarcha).</li>
      </ul>
      <p class="ojo">Calentando: fusión, vaporización y sublimación. Enfriando: solidificación, condensación y sublimación inversa.</p>`},
    {h:'5. Sustancias puras, mezclas y disoluciones', html:`
      <ul>
        <li><b>Sustancia pura:</b> tiene siempre la misma composición. Puede ser un <b>elemento</b> (oxígeno, hierro) o un <b>compuesto</b> (agua, sal común).</li>
        <li><b>Mezcla heterogénea:</b> se distinguen sus componentes a simple vista (gazpacho sin batir, arena con piedras, agua y aceite).</li>
        <li><b>Mezcla homogénea o disolución:</b> no se distinguen sus componentes (agua con sal, café con azúcar, el aire).</li>
      </ul>
      <p>En una <b>disolución</b>, el <b>soluto</b> es lo que se disuelve (en menor cantidad: la sal) y el <b>disolvente</b> es lo que disuelve (en mayor cantidad: el agua).</p>
      <p><b>Concentración en g/L</b> = gramos de soluto : litros de disolución.</p>
      <p class="ej">Si disolvemos 20 g de azúcar en agua hasta tener 0,5 L de disolución: 20 : 0,5 = <b>40 g/L</b>.</p>
      <p><b>Cómo separar mezclas:</b> <b>filtración</b> (agua y arena), <b>decantación</b> (agua y aceite), <b>imantación</b> (limaduras de hierro), <b>evaporación o cristalización</b> (sacar la sal del agua del mar, como en las salinas de Cádiz) y <b>destilación</b> (separar líquidos que hierven a distinta temperatura).</p>
      <details><summary>Practica: calcula la concentración de 15 g de sal en 250 mL de disolución</summary><p>250 mL = 0,25 L → 15 : 0,25 = <b>60 g/L</b></p></details>`}
  ],
  juego:'cie-evolucion-materia'
};

JUEGOS['mat-algebra-1'] = { ambito:'cientifico', titulo:'Álgebra I: expresiones y ecuaciones', preguntas:[
  {q:'«El doble de un número» se escribe…', op:['2x','x + 2','x²','x/2'], ok:0, ex:'Doble = multiplicar por 2.'},
  {q:'«Un número menos 3» se escribe…', op:['x − 3','3 − x','3x','x/3'], ok:0, ex:'Al número le quitamos 3.'},
  {q:'«La mitad de un número» se escribe…', op:['x/2','2x','x − 2','x²'], ok:0, ex:'Mitad = dividir entre 2.'},
  {q:'«El cuadrado de un número» se escribe…', op:['x²','2x','x + x','x/2'], ok:0, ex:'Cuadrado = elevar a 2.'},
  {q:'Si Lucía tiene x años, ¿cuántos tendrá dentro de 4 años?', op:['x + 4','x − 4','4x','x/4'], ok:0, ex:'Sumamos los años que pasan.'},
  {q:'En el monomio −5x², el coeficiente es…', op:['−5','x²','2','5x'], ok:0, ex:'El coeficiente es el número.'},
  {q:'¿Cuáles son monomios semejantes?', op:['3x y −7x','3x y 3x²','2a y 2b','x y 5'], ok:0, ex:'Misma parte literal.'},
  {q:'4x + 6x =', op:['10x','10x²','24x','10'], ok:0, ex:'Sumamos coeficientes: 4 + 6.'},
  {q:'9a − 2a =', op:['7a','7','11a','7a²'], ok:0, ex:'9 − 2 = 7.'},
  {q:'Simplifica 3x + 5 − x + 2', op:['2x + 7','4x + 7','2x + 3','9x'], ok:0, ex:'3x − x = 2x; 5 + 2 = 7.'},
  {q:'3(x + 2) =', op:['3x + 6','3x + 2','x + 6','3x + 5'], ok:0, ex:'El 3 multiplica a los dos términos.'},
  {q:'Si x = 2, ¿cuánto vale 3x + 1?', op:['7','6','9','5'], ok:0, ex:'3·2 + 1 = 7.'},
  {q:'En una ecuación, la letra que no conocemos se llama…', op:['Incógnita','Coeficiente','Miembro','Monomio'], ok:0, ex:'Es lo que buscamos.'},
  {q:'Resuelve: x + 4 = 10', op:['x = 6','x = 14','x = 40','x = 4'], ok:0, ex:'x = 10 − 4.'},
  {q:'Resuelve: 5x = 35', op:['x = 7','x = 30','x = 40','x = 175'], ok:0, ex:'x = 35 : 5.'},
  {q:'Resuelve: 3x + 5 = 20', op:['x = 5','x = 15','x = 25/3','x = 8'], ok:0, ex:'3x = 15 → x = 5.'},
  {q:'Resuelve: 2x − 3 = 11', op:['x = 7','x = 4','x = 8','x = 16'], ok:0, ex:'2x = 14 → x = 7.'},
  {q:'Resuelve: 5x − 4 = 2x + 8', op:['x = 4','x = 12','x = 2','x = 6'], ok:0, ex:'3x = 12 → x = 4.'},
  {q:'Resuelve: 2(x + 3) = 14', op:['x = 4','x = 5,5','x = 7','x = 8'], ok:0, ex:'2x + 6 = 14 → 2x = 8.'},
  {q:'Resuelve: x/3 = 5', op:['x = 15','x = 5/3','x = 8','x = 2'], ok:0, ex:'Lo que divide pasa multiplicando: 5·3.'},
  {q:'Al pasar al otro lado, lo que está sumando pasa…', op:['Restando','Sumando','Multiplicando','Dividiendo'], ok:0, ex:'Se hace la operación contraria.'},
  {q:'Al pasar al otro lado, lo que está multiplicando pasa…', op:['Dividiendo','Restando','Sumando','Multiplicando'], ok:0, ex:'Operación contraria a multiplicar.'},
  {q:'3 camisetas y una gorra de 8 € cuestan 47 €. ¿Qué ecuación lo representa?', op:['3x + 8 = 47','3 + 8x = 47','3x = 47 + 8','x + 8 = 47'], ok:0, ex:'3 camisetas = 3x, más 8 €.'},
  {q:'Dos números consecutivos suman 51. ¿Cuál es el menor?', op:['25','26','24','17'], ok:0, ex:'x + x + 1 = 51 → x = 25.'},
  {q:'¿Cuál es una ecuación de primer grado?', op:['4x − 1 = 7','x² = 9','3x + 2','x² + x = 0'], ok:0, ex:'La x no está elevada y hay un igual.'}
]};

JUEGOS['cie-evolucion-materia'] = { ambito:'cientifico', titulo:'Evolución y estados de la materia', preguntas:[
  {q:'La idea de que las especies no cambian se llama…', op:['Fijismo','Evolucionismo','Selección natural','Mutación'], ok:0, ex:'Las especies serían fijas.'},
  {q:'¿Quién propuso la teoría de la selección natural?', op:['Darwin','Lamarck','Newton','Mendel'], ok:0, ex:'Charles Darwin (junto con Wallace).'},
  {q:'Lamarck pensaba que…', op:['Los caracteres adquiridos se heredan','Sobreviven los mejor adaptados','Las especies no cambian','Todo depende del ADN'], ok:0, ex:'Herencia de los caracteres adquiridos.'},
  {q:'Según Darwin, ¿por qué las jirafas tienen el cuello largo?', op:['Las de cuello largo sobrevivían y tenían más crías','Lo estiraban para comer','Siempre lo tuvieron así','Por el clima'], ok:0, ex:'Selección natural.'},
  {q:'¿Por qué la idea de Lamarck no es correcta?', op:['Lo que entrenas no pasa a tus hijos','Porque es muy antigua','Porque no habla de animales','Sí es correcta'], ok:0, ex:'Los caracteres adquiridos no se heredan.'},
  {q:'Las diferencias entre individuos de una especie vienen de…', op:['Las mutaciones del ADN','El ejercicio','La comida','El clima'], ok:0, ex:'Las mutaciones generan variabilidad.'},
  {q:'¿Cuál es una prueba de la evolución?', op:['Los fósiles','Los volcanes','Las mareas','Las estaciones'], ok:0, ex:'Restos de seres vivos antiguos.'},
  {q:'Nuestra especie se llama…', op:['Homo sapiens','Homo erectus','Homo habilis','Neandertal'], ok:0, ex:'Homo sapiens, aparecida en África.'},
  {q:'¿Dónde apareció Homo sapiens?', op:['En África','En Europa','En Asia','En América'], ok:0, ex:'Hace unos 300.000 años, en África.'},
  {q:'Las bacterias resistentes a un antibiótico son un ejemplo de…', op:['Selección natural','Fijismo','Sublimación','Disolución'], ok:0, ex:'Sobreviven las resistentes y se multiplican.'},
  {q:'¿Qué estado tiene forma y volumen fijos?', op:['Sólido','Líquido','Gas','Ninguno'], ok:0, ex:'Partículas muy juntas que solo vibran.'},
  {q:'Un líquido tiene…', op:['Volumen fijo y forma del recipiente','Forma y volumen fijos','Forma fija y volumen variable','Volumen variable'], ok:0, ex:'Se adapta al recipiente pero ocupa lo mismo.'},
  {q:'¿En qué estado las partículas están más separadas?', op:['Gas','Sólido','Líquido','Igual en todos'], ok:0, ex:'Se mueven libres y rápido.'},
  {q:'El paso de sólido a líquido se llama…', op:['Fusión','Solidificación','Condensación','Sublimación'], ok:0, ex:'Como el hielo que se derrite.'},
  {q:'El vaho en el espejo del baño es…', op:['Condensación','Fusión','Ebullición','Sublimación'], ok:0, ex:'El vapor pasa a líquido al enfriarse.'},
  {q:'La ropa tendida se seca por…', op:['Evaporación','Ebullición','Fusión','Condensación'], ok:0, ex:'Vaporización lenta en la superficie.'},
  {q:'El paso directo de sólido a gas se llama…', op:['Sublimación','Vaporización','Fusión','Condensación'], ok:0, ex:'Como la naftalina o el hielo seco.'},
  {q:'¿A qué temperatura hierve el agua (a nivel del mar)?', op:['100 °C','0 °C','50 °C','200 °C'], ok:0, ex:'Su punto de ebullición.'},
  {q:'El agua con sal es…', op:['Una mezcla homogénea (disolución)','Una sustancia pura','Una mezcla heterogénea','Un elemento'], ok:0, ex:'No se distinguen sus componentes.'},
  {q:'Agua y aceite forman…', op:['Una mezcla heterogénea','Una disolución','Una sustancia pura','Un compuesto'], ok:0, ex:'Se distinguen a simple vista.'},
  {q:'En el agua con azúcar, el soluto es…', op:['El azúcar','El agua','El vaso','Los dos'], ok:0, ex:'Lo que se disuelve, en menor cantidad.'},
  {q:'20 g de sal en 0,5 L de disolución. ¿Concentración?', op:['40 g/L','10 g/L','20 g/L','100 g/L'], ok:0, ex:'20 : 0,5 = 40.'},
  {q:'Para separar agua y arena usamos…', op:['Filtración','Imantación','Destilación','Sublimación'], ok:0, ex:'El filtro retiene la arena.'},
  {q:'En las salinas de Cádiz se obtiene la sal por…', op:['Evaporación','Filtración','Decantación','Imantación'], ok:0, ex:'El agua se evapora y queda la sal.'},
  {q:'El agua es…', op:['Un compuesto (sustancia pura)','Una mezcla','Un elemento','Una disolución'], ok:0, ex:'Formada por hidrógeno y oxígeno, composición fija.'}
]};

/* ===================== CLASE 11 ===================== */
TEMAS['mat-algebra-2'] = { ambito:'cientifico', area:'Matemáticas', clase:11, titulo:'Álgebra II: sistemas de ecuaciones y problemas',
  intro:'Cuando un problema tiene dos cosas que no conocemos, usamos dos letras (x e y) y dos ecuaciones: un sistema. Aprendemos tres formas de resolverlo y a plantear problemas.',
  apartados:[
    {h:'1. ¿Qué es un sistema de ecuaciones?', html:`
      <p>Un <b>sistema de dos ecuaciones con dos incógnitas</b> son dos ecuaciones que se tienen que cumplir a la vez:</p>
      <p class="ej">x + y = 10<br>x − y = 2</p>
      <p>La <b>solución</b> es la pareja de números que cumple las dos: aquí <b>x = 6, y = 4</b> (6 + 4 = 10 y 6 − 4 = 2).</p>
      <p class="ojo">Comprueba siempre la solución en <b>las dos</b> ecuaciones. Si solo cumple una, está mal.</p>`},
    {h:'2. Método de sustitución', html:`
      <ol><li>Despeja una letra en una ecuación (la que sea más fácil).</li><li>Sustitúyela en la otra ecuación: te queda una ecuación con una sola letra.</li><li>Resuélvela.</li><li>Calcula la otra letra.</li></ol>
      <p class="ej">x + y = 10 ; 2x − y = 5<br>1) De la primera: y = 10 − x<br>2) En la segunda: 2x − (10 − x) = 5<br>3) 2x − 10 + x = 5 → 3x = 15 → <b>x = 5</b><br>4) y = 10 − 5 → <b>y = 5</b></p>
      <details><summary>Practica: x + y = 7 ; x − y = 1</summary><p>x = 7 − y → (7 − y) − y = 1 → 7 − 2y = 1 → y = 3; x = 4. <b>x = 4, y = 3</b></p></details>`},
    {h:'3. Métodos de igualación y reducción', html:`
      <p><b>Igualación:</b> despeja la misma letra en las dos ecuaciones e iguala los resultados.</p>
      <p class="ej">y = 2x + 1 ; y = x + 4 → 2x + 1 = x + 4 → <b>x = 3</b> → y = 3 + 4 = <b>7</b></p>
      <p><b>Reducción:</b> sumas o restas las dos ecuaciones para que desaparezca una letra. Si hace falta, antes multiplicas una ecuación por un número.</p>
      <p class="ej">x + y = 10 ; x − y = 2 → sumamos: 2x = 12 → <b>x = 6</b> → 6 + y = 10 → <b>y = 4</b></p>
      <p class="ej">2x + y = 8 ; x + y = 5 → restamos: x = 3 → 3 + y = 5 → <b>y = 2</b></p>
      <p class="ojo">Los tres métodos dan la misma solución. Elige el que te resulte más cómodo: si una letra ya está despejada, sustitución o igualación; si una letra tiene coeficientes iguales u opuestos, reducción.</p>`},
    {h:'4. Problemas con sistemas', html:`
      <ol><li>Elige qué es <b>x</b> y qué es <b>y</b>.</li><li>Escribe <b>dos ecuaciones</b> con los datos.</li><li>Resuelve el sistema.</li><li>Responde con una frase y comprueba.</li></ol>
      <p class="ej"><b>Problema:</b> en un cine de Málaga, 2 entradas de adulto y 1 de niño cuestan 20 €, y 1 de adulto y 1 de niño cuestan 13 €. ¿Cuánto cuesta cada una?<br>x = adulto, y = niño → 2x + y = 20 ; x + y = 13 → restando: x = 7 → y = 6. <b>Adulto 7 €, niño 6 €.</b></p>
      <p class="ej"><b>Problema:</b> en un aparcamiento hay coches y motos: 20 vehículos y 64 ruedas. ¿Cuántos hay de cada?<br>x = coches, y = motos → x + y = 20 ; 4x + 2y = 64 → y = 20 − x → 4x + 40 − 2x = 64 → 2x = 24 → x = 12, y = 8. <b>12 coches y 8 motos.</b></p>
      <details><summary>Practica: dos números suman 30 y su diferencia es 6. ¿Cuáles son?</summary><p>x + y = 30 ; x − y = 6 → 2x = 36 → x = 18, y = 12.</p></details>`},
    {h:'5. Repaso: ecuaciones y problemas de una incógnita', html:`
      <p>No todos los problemas necesitan un sistema. Si puedes escribir todo con una sola letra, es más rápido:</p>
      <p class="ej">Una camiseta y un pantalón cuestan 45 €. El pantalón cuesta el doble que la camiseta.<br>Camiseta: x; pantalón: 2x → x + 2x = 45 → 3x = 45 → x = 15. <b>Camiseta 15 €, pantalón 30 €.</b></p>
      <p class="ej">Porcentajes con ecuaciones: tras una rebaja del 20 % pago 40 €. ¿Cuánto costaba? 0,8·x = 40 → x = 40 : 0,8 = <b>50 €</b></p>
      <details><summary>Practica: el perímetro de un rectángulo es 36 cm y el largo mide 4 cm más que el ancho. ¿Cuánto mide cada lado?</summary><p>Ancho x, largo x + 4 → 2x + 2(x + 4) = 36 → 4x + 8 = 36 → x = 7. <b>Ancho 7 cm y largo 11 cm.</b></p></details>`}
  ],
  juego:'mat-algebra-2'
};
TEMAS['mat-algebra-2'].ficha = { ejercicios:[
  {e:'Comprueba si x = 3, y = 2 es solución de cada sistema:', items:['a) x + y = 5 ; x − y = 1','b) 2x + y = 9 ; x + 2y = 6','c) x + y = 5 ; 3x − y = 8'], lineas:3, sol:'a) Sí (5 y 1) · b) No: 2·3 + 2 = 8, no 9 · c) No: 9 − 2 = 7, no 8'},
  {e:'Resuelve por el método que prefieras:', items:['a) x + y = 12 ; x − y = 4','b) y = x + 3 ; x + y = 11','c) 2x + y = 10 ; x + y = 7','d) x + 2y = 8 ; x − y = 2'], lineas:5, sol:'a) x = 8, y = 4 · b) x = 4, y = 7 · c) x = 3, y = 4 · d) x = 4, y = 2'},
  {e:'Por 3 cafés y 2 tostadas pagamos 7,50 €; por 1 café y 1 tostada, 3 €. ¿Cuánto cuesta cada cosa?', items:[], lineas:5, sol:'3x + 2y = 7,5 ; x + y = 3 → y = 3 − x → 3x + 6 − 2x = 7,5 → x = 1,5. Café 1,50 € y tostada 1,50 €.'},
  {e:'En una granja hay gallinas y conejos: 15 cabezas y 44 patas. ¿Cuántos hay de cada?', items:[], lineas:5, sol:'x + y = 15 ; 2x + 4y = 44 → x = 15 − y → 30 − 2y + 4y = 44 → y = 7. 8 gallinas y 7 conejos.'}
]};

TEMAS['cie-materiales-agua'] = { ambito:'cientifico', area:'Ciencias', clase:11, titulo:'Los materiales y el agua',
  intro:'Todo lo que usamos está hecho de materiales: ¿de dónde salen, qué propiedades tienen y cómo los reciclamos? Y el agua, la sustancia más importante para la vida: su composición, sus propiedades y por qué hay que cuidarla en Andalucía.',
  apartados:[
    {h:'1. Materias primas y materiales', html:`
      <p>Una <b>materia prima</b> es lo que sacamos directamente de la naturaleza (madera, petróleo, arcilla, minerales). Al transformarla obtenemos <b>materiales</b> con los que fabricamos objetos.</p>
      <div class="tabla"><table>
        <tr><th>Material</th><th>Origen</th><th>Ejemplos de uso</th></tr>
        <tr><td>Madera y papel</td><td>Árboles</td><td>Muebles, cajas, libros</td></tr>
        <tr><td>Metales (hierro, acero, aluminio, cobre)</td><td>Minerales</td><td>Estructuras, latas, cables</td></tr>
        <tr><td>Plásticos</td><td>Petróleo</td><td>Envases, juguetes, tuberías</td></tr>
        <tr><td>Cerámica y vidrio</td><td>Arcilla y arena</td><td>Ladrillos, platos, botellas</td></tr>
        <tr><td>Textiles</td><td>Algodón, lana (naturales) o petróleo (sintéticos)</td><td>Ropa</td></tr>
      </table></div>
      <p class="ej">Andalucía es tierra de olivos, pero también de canteras: el mármol de Macael (Almería) se usa en suelos y fachadas de todo el mundo.</p>`},
    {h:'2. Propiedades de los materiales', html:`
      <ul>
        <li><b>Dureza:</b> resistencia a ser rayado (el diamante es el más duro).</li>
        <li><b>Fragilidad:</b> se rompe fácilmente al golpearlo (el vidrio). Lo contrario es <b>tenacidad</b>.</li>
        <li><b>Elasticidad:</b> recupera su forma (una goma). <b>Plasticidad:</b> se deforma y no la recupera (la plastilina).</li>
        <li><b>Conductividad:</b> deja pasar el calor o la electricidad. Los metales son buenos conductores; el plástico y la madera son <b>aislantes</b>.</li>
        <li><b>Densidad:</b> masa por volumen (d = m/V). El corcho flota porque es menos denso que el agua.</li>
      </ul>
      <p class="ojo">Por eso los cables son de cobre (conduce) y van forrados de plástico (aísla).</p>`},
    {h:'3. Reducir, reutilizar y reciclar', html:`
      <p>Fabricar materiales gasta energía y recursos, y los residuos contaminan. Por eso seguimos la regla de las <b>tres erres</b>: <b>reducir</b> (comprar y tirar menos), <b>reutilizar</b> (dar otro uso) y <b>reciclar</b> (convertir el residuo en material nuevo).</p>
      <div class="tabla"><table>
        <tr><th>Contenedor</th><th>Qué va</th></tr>
        <tr><td>Amarillo</td><td>Envases de plástico, latas y briks</td></tr>
        <tr><td>Azul</td><td>Papel y cartón</td></tr>
        <tr><td>Verde</td><td>Vidrio (botellas y tarros, sin tapón)</td></tr>
        <tr><td>Marrón</td><td>Restos orgánicos (comida)</td></tr>
        <tr><td>Gris</td><td>Resto</td></tr>
      </table></div>`},
    {h:'4. El agua: composición y propiedades', html:`
      <p>El agua es un <b>compuesto</b>: cada molécula tiene <b>dos átomos de hidrógeno y uno de oxígeno</b> (<b>H₂O</b>).</p>
      <ul>
        <li>Es el único compuesto que en la Tierra se encuentra de forma natural en los <b>tres estados</b>: hielo, agua líquida y vapor.</li>
        <li>Hierve a <b>100 °C</b> y se congela a <b>0 °C</b> (a nivel del mar).</li>
        <li>El hielo es <b>menos denso</b> que el agua líquida: por eso flota y los lagos se congelan solo por arriba.</li>
        <li>Es el <b>disolvente universal</b>: disuelve muchísimas sustancias (sales, azúcar, gases).</li>
        <li>Tarda en calentarse y en enfriarse: por eso en la costa (Málaga, Cádiz) el clima es más suave que en el interior.</li>
      </ul>`},
    {h:'5. El ciclo del agua y su cuidado', html:`
      <p>El agua se mueve sin parar: se <b>evapora</b> del mar y los ríos, se <b>condensa</b> formando nubes, cae como <b>precipitación</b> (lluvia, nieve), corre por ríos o se <b>infiltra</b> en el suelo (aguas subterráneas, acuíferos) y vuelve al mar.</p>
      <p>Casi toda el agua de la Tierra es salada (unos 97 %). Del agua dulce, la mayor parte está helada: el agua que podemos usar es muy poca.</p>
      <p class="ej">En Andalucía las sequías son frecuentes y los embalses bajan mucho. La mayor parte del agua se usa en la agricultura (regadíos). Cerrar el grifo al lavarse los dientes, ducharse en vez de bañarse o reparar las fugas ayuda.</p>
      <p><b>Potabilización y depuración:</b> el agua que bebemos se trata en una potabilizadora (ETAP) para quitarle suciedad y microbios; el agua sucia de casa se limpia en una depuradora (EDAR) antes de devolverla al río o al mar.</p>`}
  ],
  juego:'cie-materiales-agua'
};

JUEGOS['mat-algebra-2'] = { ambito:'cientifico', titulo:'Álgebra II: sistemas de ecuaciones', preguntas:[
  {q:'Un sistema de ecuaciones 2×2 tiene…', op:['Dos ecuaciones y dos incógnitas','Una ecuación y dos incógnitas','Dos ecuaciones y una incógnita','Tres ecuaciones'], ok:0, ex:'Por ejemplo x e y con dos ecuaciones.'},
  {q:'¿Es x = 6, y = 4 solución de x + y = 10 ; x − y = 2?', op:['Sí','No, solo de la primera','No, solo de la segunda','No de ninguna'], ok:0, ex:'6 + 4 = 10 y 6 − 4 = 2.'},
  {q:'Resuelve: x + y = 10 ; x − y = 2', op:['x = 6, y = 4','x = 4, y = 6','x = 5, y = 5','x = 8, y = 2'], ok:0, ex:'Sumando: 2x = 12.'},
  {q:'Resuelve: x + y = 7 ; x − y = 1', op:['x = 4, y = 3','x = 3, y = 4','x = 5, y = 2','x = 6, y = 1'], ok:0, ex:'2x = 8 → x = 4.'},
  {q:'En el método de sustitución, primero…', op:['Despejas una letra en una ecuación','Sumas las ecuaciones','Igualas las dos ecuaciones','Multiplicas por 10'], ok:0, ex:'Luego la sustituyes en la otra.'},
  {q:'En el método de reducción…', op:['Sumas o restas las ecuaciones para eliminar una letra','Despejas la misma letra en las dos','Dibujas una gráfica','Pruebas números al azar'], ok:0, ex:'Así queda una sola incógnita.'},
  {q:'En el método de igualación…', op:['Despejas la misma letra en las dos y las igualas','Sumas las ecuaciones','Multiplicas las ecuaciones','Eliminas los paréntesis'], ok:0, ex:'Por ejemplo y = … = …'},
  {q:'Resuelve: y = 2x + 1 ; y = x + 4', op:['x = 3, y = 7','x = 1, y = 3','x = 4, y = 9','x = 2, y = 5'], ok:0, ex:'2x + 1 = x + 4 → x = 3.'},
  {q:'Resuelve: 2x + y = 8 ; x + y = 5', op:['x = 3, y = 2','x = 2, y = 3','x = 4, y = 0','x = 1, y = 4'], ok:0, ex:'Restando: x = 3.'},
  {q:'Si y = 10 − x y 2x − y = 5, al sustituir queda…', op:['2x − (10 − x) = 5','2x − 10 − x = 5','2(10 − x) = 5','x − 10 = 5'], ok:0, ex:'Cuidado con el paréntesis y el signo menos.'},
  {q:'2x − (10 − x) = 5 →', op:['3x − 10 = 5','x − 10 = 5','3x + 10 = 5','x + 10 = 5'], ok:0, ex:'−(10 − x) = −10 + x.'},
  {q:'Dos números suman 30 y se diferencian en 6. ¿Cuál es el mayor?', op:['18','12','24','15'], ok:0, ex:'2x = 36 → 18.'},
  {q:'2 entradas de adulto y 1 de niño: 20 €. 1 de adulto y 1 de niño: 13 €. ¿Adulto?', op:['7 €','6 €','10 €','13 €'], ok:0, ex:'Restando ecuaciones: x = 7.'},
  {q:'20 vehículos entre coches y motos con 64 ruedas. ¿Cuántos coches?', op:['12','8','16','10'], ok:0, ex:'4x + 2(20 − x) = 64 → x = 12.'},
  {q:'Gallinas y conejos: 15 cabezas y 44 patas. ¿Cuántos conejos?', op:['7','8','11','4'], ok:0, ex:'2(15 − y) + 4y = 44 → y = 7.'},
  {q:'«El pantalón cuesta el doble que la camiseta (x)». El pantalón es…', op:['2x','x + 2','x/2','x²'], ok:0, ex:'Doble = 2x.'},
  {q:'Camiseta x y pantalón 2x cuestan 45 €. ¿Camiseta?', op:['15 €','22,5 €','30 €','9 €'], ok:0, ex:'3x = 45.'},
  {q:'Tras una rebaja del 20 % pago 40 €. ¿Precio inicial?', op:['50 €','48 €','60 €','32 €'], ok:0, ex:'0,8x = 40 → x = 50.'},
  {q:'Perímetro 36 cm; el largo mide 4 cm más que el ancho. ¿Ancho?', op:['7 cm','9 cm','11 cm','8 cm'], ok:0, ex:'2x + 2(x + 4) = 36 → x = 7.'},
  {q:'Para comprobar la solución de un sistema…', op:['Sustituyes en las dos ecuaciones','Basta con una ecuación','Sumas x e y','No se puede comprobar'], ok:0, ex:'Tiene que cumplir las dos.'}
]};

JUEGOS['cie-materiales-agua'] = { ambito:'cientifico', titulo:'Los materiales y el agua', preguntas:[
  {q:'Una materia prima es…', op:['Lo que se saca directamente de la naturaleza','Un objeto ya fabricado','Un residuo','Un tipo de plástico'], ok:0, ex:'Madera, petróleo, arcilla…'},
  {q:'Los plásticos se obtienen sobre todo del…', op:['Petróleo','Algodón','Hierro','Agua'], ok:0, ex:'Son derivados del petróleo.'},
  {q:'El vidrio se fabrica a partir de…', op:['Arena','Madera','Petróleo','Lana'], ok:0, ex:'Arena (sílice) fundida.'},
  {q:'El mármol de Macael está en…', op:['Almería','Sevilla','Huelva','Jaén'], ok:0, ex:'Una de las canteras más famosas.'},
  {q:'Un material que se rompe fácilmente al golpearlo es…', op:['Frágil','Tenaz','Elástico','Dúctil'], ok:0, ex:'Como el vidrio.'},
  {q:'Un material que recupera su forma es…', op:['Elástico','Plástico','Frágil','Duro'], ok:0, ex:'Como una goma.'},
  {q:'¿Qué material es buen conductor de la electricidad?', op:['Cobre','Plástico','Madera','Vidrio'], ok:0, ex:'Los metales conducen.'},
  {q:'¿Por qué los cables van forrados de plástico?', op:['Porque el plástico es aislante','Porque conduce mejor','Por el color','Para que pesen más'], ok:0, ex:'Evita descargas.'},
  {q:'El corcho flota en el agua porque…', op:['Es menos denso que el agua','Es más denso','Es un metal','Es elástico'], ok:0, ex:'Menor densidad.'},
  {q:'Las latas y los envases de plástico van al contenedor…', op:['Amarillo','Azul','Verde','Marrón'], ok:0, ex:'Envases ligeros.'},
  {q:'El papel y el cartón van al contenedor…', op:['Azul','Amarillo','Verde','Gris'], ok:0, ex:'Azul.'},
  {q:'Las botellas de vidrio van al contenedor…', op:['Verde','Amarillo','Azul','Marrón'], ok:0, ex:'Sin el tapón.'},
  {q:'Las tres erres son…', op:['Reducir, reutilizar y reciclar','Romper, reparar, recoger','Regar, recoger, reciclar','Reducir, rellenar, repetir'], ok:0, ex:'En ese orden de importancia.'},
  {q:'La fórmula del agua es…', op:['H₂O','CO₂','O₂','NaCl'], ok:0, ex:'Dos hidrógenos y un oxígeno.'},
  {q:'El agua es…', op:['Un compuesto','Un elemento','Una mezcla','Un metal'], ok:0, ex:'Formada por H y O.'},
  {q:'¿Por qué flota el hielo?', op:['Es menos denso que el agua líquida','Es más denso','Tiene aire dentro siempre','Por la sal'], ok:0, ex:'Una propiedad rara y muy importante.'},
  {q:'Al agua se le llama disolvente universal porque…', op:['Disuelve muchísimas sustancias','Está en todo el universo','Es transparente','No tiene sabor'], ok:0, ex:'Sales, azúcar, gases…'},
  {q:'En el ciclo del agua, la formación de nubes se debe a la…', op:['Condensación','Evaporación','Infiltración','Fusión'], ok:0, ex:'El vapor se enfría y se condensa.'},
  {q:'Aproximadamente, ¿qué parte del agua de la Tierra es salada?', op:['97 %','50 %','10 %','75 %'], ok:0, ex:'Casi toda.'},
  {q:'En Andalucía, la mayor parte del agua se usa en…', op:['La agricultura','Las casas','Las piscinas','Los coches'], ok:0, ex:'Sobre todo regadíos.'},
  {q:'El agua sucia de las casas se limpia en una…', op:['Depuradora (EDAR)','Potabilizadora','Desaladora de casa','Fuente'], ok:0, ex:'Antes de volver al río o al mar.'}
]};

/* ===================== CLASE 12 ===================== */
TEMAS['mat-geometria-1'] = { ambito:'cientifico', area:'Matemáticas', clase:12, titulo:'Geometría I: teorema de Pitágoras, perímetros y áreas',
  intro:'Calculamos lo que mide el borde de una figura (perímetro) y lo que ocupa por dentro (área), y usamos el teorema de Pitágoras para encontrar lados que no conocemos.',
  apartados:[
    {h:'1. Perímetro y área', html:`
      <ul><li>El <b>perímetro</b> es la suma de todos los lados: lo que mide el borde. Se mide en <b>cm, m, km</b>.</li>
      <li>El <b>área</b> es la superficie que ocupa la figura por dentro. Se mide en unidades <b>al cuadrado</b>: <b>cm², m², km²</b>.</li></ul>
      <p class="ej">Para poner rodapié en una habitación necesitas el <b>perímetro</b>; para comprar las losas del suelo, el <b>área</b>.</p>
      <p class="ojo">Recuerda: 1 m² = 10.000 cm². En superficies, cada paso de unidad multiplica o divide por <b>100</b>.</p>`},
    {h:'2. Áreas de los polígonos', html:`
      <div class="tabla"><table><tr><th>Figura</th><th>Área</th></tr>
      <tr><td>Cuadrado de lado l</td><td>A = l · l = l²</td></tr>
      <tr><td>Rectángulo</td><td>A = base · altura</td></tr>
      <tr><td>Triángulo</td><td>A = (base · altura) / 2</td></tr>
      <tr><td>Rombo</td><td>A = (D · d) / 2 (diagonales)</td></tr>
      <tr><td>Trapecio</td><td>A = (B + b) · h / 2</td></tr>
      <tr><td>Polígono regular</td><td>A = (perímetro · apotema) / 2</td></tr></table></div>
      <p class="ej">Un salón rectangular de 5 m × 4 m mide 5 · 4 = <b>20 m²</b>. Si la losa cuesta 15 €/m², el suelo cuesta 20 · 15 = <b>300 €</b>.</p>
      <details><summary>Practica: área de un triángulo de base 8 cm y altura 5 cm</summary><p>(8 · 5) / 2 = <b>20 cm²</b></p></details>`},
    {h:'3. La circunferencia y el círculo', html:`
      <ul><li>La <b>circunferencia</b> es la línea (el borde). Su <b>longitud</b> es L = 2 · π · r.</li>
      <li>El <b>círculo</b> es la superficie de dentro. Su <b>área</b> es A = π · r².</li>
      <li><b>π ≈ 3,14</b>. El radio (r) es la mitad del diámetro (d).</li></ul>
      <p class="ej">Una mesa redonda de 60 cm de radio: borde = 2 · 3,14 · 60 ≈ <b>376,8 cm</b>; superficie = 3,14 · 60² ≈ <b>11.304 cm²</b>.</p>
      <p class="ojo">r² es r · r, no 2 · r.</p>`},
    {h:'4. El teorema de Pitágoras', html:`
      <p>En un triángulo <b>rectángulo</b> (con un ángulo de 90°), el lado más largo, opuesto al ángulo recto, es la <b>hipotenusa</b> (h); los otros dos son los <b>catetos</b> (a y b).</p>
      <p style="font-size:1.2em;text-align:center"><b>h² = a² + b²</b></p>
      <ul><li>Para hallar la <b>hipotenusa</b>: h = √(a² + b²).</li>
      <li>Para hallar un <b>cateto</b>: a = √(h² − b²).</li></ul>
      <p class="ej">Catetos 3 y 4: h² = 9 + 16 = 25 → h = <b>5</b>.</p>
      <p class="ej">Una escalera de 5 m apoyada en una pared con el pie a 3 m: altura = √(25 − 9) = √16 = <b>4 m</b>.</p>
      <details><summary>Practica: la diagonal de una pantalla de 24 × 18 cm</summary><p>√(576 + 324) = √900 = <b>30 cm</b></p></details>`},
    {h:'5. Problemas de áreas y perímetros', html:`
      <ol><li>Haz un <b>dibujo</b> y pon los datos.</li><li>Divide las figuras complicadas en otras sencillas (rectángulos, triángulos…).</li><li>Calcula y suma (o resta).</li><li>Pon siempre las <b>unidades</b> (m o m²).</li></ol>
      <p class="ej">Un huerto rectangular de 12 m × 8 m con una fuente circular de 1 m de radio en el centro. Superficie para plantar: 12 · 8 − 3,14 · 1² = 96 − 3,14 = <b>92,86 m²</b>. Valla alrededor: 2 · 12 + 2 · 8 = <b>40 m</b>.</p>`}
  ], juego:'mat-geometria-1' };
TEMAS['mat-geometria-1'].ficha = { ejercicios:[
  {e:'Calcula el perímetro y el área:', items:['a) Cuadrado de 7 cm de lado','b) Rectángulo de 9 m × 4 m','c) Triángulo rectángulo de catetos 6 y 8 cm (calcula antes la hipotenusa)'], lineas:4, sol:'a) P = 28 cm; A = 49 cm² · b) P = 26 m; A = 36 m² · c) h = 10 cm; P = 24 cm; A = 24 cm²'},
  {e:'Calcula la longitud y el área de un círculo de 10 cm de radio (π ≈ 3,14).', items:[], lineas:3, sol:'L = 62,8 cm; A = 314 cm²'},
  {e:'Una rampa sube 3 m de altura y avanza 4 m en horizontal. ¿Cuánto mide la rampa?', items:[], lineas:3, sol:'√(9 + 16) = 5 m'},
  {e:'Queremos pintar una pared de 6 m × 3 m que tiene una ventana de 1,5 m × 1 m. Si un bote cubre 10 m², ¿cuántos botes necesitamos?', items:[], lineas:4, sol:'18 − 1,5 = 16,5 m² → 2 botes'}
]};

TEMAS['cie-agua-ecosistemas'] = { ambito:'cientifico', area:'Ciencias', clase:12, titulo:'Usos del agua, la biosfera y los ecosistemas',
  intro:'Primero, cómo usamos el agua y cómo se trata. Después, los ecosistemas: qué seres viven en ellos, cómo se alimentan unos de otros y qué ecosistemas hay en Andalucía.',
  apartados:[
    {h:'1. Los usos del agua', html:`
      <ul><li><b>Agricultura</b> (riego): es el mayor consumo, alrededor del 70-80 % en Andalucía.</li>
      <li><b>Uso doméstico</b>: beber, cocinar, higiene, limpieza.</li>
      <li><b>Industria</b> y producción de <b>energía</b> (centrales hidroeléctricas, refrigeración).</li>
      <li><b>Ocio</b>: piscinas, campos de golf, turismo.</li></ul>
      <p>Del embalse al grifo: el agua se capta, se lleva a una <b>potabilizadora</b> (ETAP), se distribuye por la red, se usa, va por el alcantarillado a una <b>depuradora</b> (EDAR) y vuelve limpia al río o al mar. En zonas secas también se usan <b>desaladoras</b> (quitan la sal al agua del mar).</p>
      <p class="ojo">Contaminan el agua los vertidos industriales, los fertilizantes y pesticidas, los plásticos y las aguas residuales sin depurar.</p>`},
    {h:'2. La biosfera y el ecosistema', html:`
      <p>La <b>biosfera</b> es el conjunto de todos los seres vivos de la Tierra y los lugares donde viven.</p>
      <p>Un <b>ecosistema</b> está formado por:</p>
      <ul><li><b>Biotopo</b>: el lugar y sus condiciones físicas (agua, suelo, luz, temperatura, clima).</li>
      <li><b>Biocenosis</b> o comunidad: todos los seres vivos que viven en él.</li>
      <li>Y las <b>relaciones</b> entre ellos.</li></ul>
      <p>Una <b>población</b> es el grupo de individuos de la misma especie que viven en un lugar (los flamencos de Fuente de Piedra).</p>`},
    {h:'3. Cadenas y redes tróficas', html:`
      <ul><li><b>Productores</b>: fabrican su propio alimento con la luz del sol (plantas, algas). Son la base.</li>
      <li><b>Consumidores primarios</b> (herbívoros): comen productores (conejo, saltamontes).</li>
      <li><b>Consumidores secundarios y terciarios</b> (carnívoros): comen otros animales (zorro, águila).</li>
      <li><b>Descomponedores</b>: hongos y bacterias que transforman los restos de seres muertos en sustancias para el suelo.</li></ul>
      <p class="ej">Cadena: hierba → conejo → lince ibérico. Si desaparece el conejo, el lince pasa hambre: por eso se protege también al conejo.</p>
      <p>Una <b>red trófica</b> es el conjunto de muchas cadenas que se cruzan.</p>`},
    {h:'4. Relaciones entre seres vivos', html:`
      <div class="tabla"><table><tr><th>Relación</th><th>Qué pasa</th><th>Ejemplo</th></tr>
      <tr><td>Depredación</td><td>Uno caza y se come al otro</td><td>Lince y conejo</td></tr>
      <tr><td>Competencia</td><td>Luchan por el mismo recurso</td><td>Dos árboles por la luz</td></tr>
      <tr><td>Parasitismo</td><td>Uno vive a costa del otro y le perjudica</td><td>Pulga y perro</td></tr>
      <tr><td>Mutualismo / simbiosis</td><td>Los dos salen ganando</td><td>Abeja y flor</td></tr>
      <tr><td>Asociaciones de la misma especie</td><td>Viven en grupo para ayudarse</td><td>Colmena, manada, bancos de peces</td></tr></table></div>`},
    {h:'5. Ecosistemas de Andalucía', html:`
      <ul><li><b>Bosque mediterráneo</b>: encinas, alcornoques, acebuches; adaptado a veranos secos (Sierra de las Nieves, Los Alcornocales).</li>
      <li><b>Dehesa</b>: encinar aclarado por el ser humano para el ganado (cerdo ibérico) — ecosistema humanizado.</li>
      <li><b>Humedales y marismas</b>: <b>Doñana</b>, refugio de millones de aves; la laguna de <b>Fuente de Piedra</b> (flamencos).</li>
      <li><b>Alta montaña</b>: Sierra Nevada, con especies que solo viven allí (endemismos).</li>
      <li><b>Desierto</b>: Tabernas (Almería), el único desierto de Europa. Y el <b>litoral</b> y el mar (Cabo de Gata).</li></ul>
      <p class="ojo">Los <b>espacios naturales protegidos</b> (parques nacionales y naturales) sirven para conservar estos ecosistemas.</p>`}
  ], juego:'cie-agua-ecosistemas' };

JUEGOS['mat-geometria-1'] = { ambito:'cientifico', titulo:'Geometría I: Pitágoras, perímetros y áreas', preguntas:[
  {q:'El perímetro es…', op:['La suma de los lados','La superficie de dentro','La altura','La diagonal'], ok:0, ex:'El borde.'},
  {q:'El área se mide en…', op:['m²','m','m³','litros'], ok:0, ex:'Unidades al cuadrado.'},
  {q:'Área de un cuadrado de 6 cm de lado:', op:['36 cm²','24 cm²','12 cm²','36 cm'], ok:0, ex:'6 · 6.'},
  {q:'Perímetro de un cuadrado de 6 cm de lado:', op:['24 cm','36 cm','12 cm','24 cm²'], ok:0, ex:'4 · 6.'},
  {q:'Área de un rectángulo de 5 m × 4 m:', op:['20 m²','18 m²','9 m²','20 m'], ok:0, ex:'Base · altura.'},
  {q:'Área de un triángulo de base 8 y altura 5:', op:['20','40','13','26'], ok:0, ex:'(8 · 5) / 2.'},
  {q:'Fórmula del área del círculo:', op:['π · r²','2 · π · r','π · d','r²'], ok:0, ex:'π por radio al cuadrado.'},
  {q:'Fórmula de la longitud de la circunferencia:', op:['2 · π · r','π · r²','r · r','π / r'], ok:0, ex:'2πr.'},
  {q:'Si el diámetro mide 10 cm, el radio mide…', op:['5 cm','20 cm','10 cm','3,14 cm'], ok:0, ex:'La mitad.'},
  {q:'Área aproximada de un círculo de radio 10 (π ≈ 3,14):', op:['314','62,8','31,4','100'], ok:0, ex:'3,14 · 100.'},
  {q:'En un triángulo rectángulo, el lado más largo se llama…', op:['Hipotenusa','Cateto','Apotema','Radio'], ok:0, ex:'Opuesto al ángulo recto.'},
  {q:'El teorema de Pitágoras dice…', op:['h² = a² + b²','h = a + b','h² = a² − b²','a² = h + b'], ok:0, ex:'Para triángulos rectángulos.'},
  {q:'Catetos 3 y 4. Hipotenusa:', op:['5','7','25','12'], ok:0, ex:'√(9 + 16).'},
  {q:'Catetos 6 y 8. Hipotenusa:', op:['10','14','100','48'], ok:0, ex:'√(36 + 64).'},
  {q:'Hipotenusa 5 y un cateto 3. El otro cateto:', op:['4','2','8','√34'], ok:0, ex:'√(25 − 9).'},
  {q:'1 m² son…', op:['10.000 cm²','100 cm²','1.000 cm²','10 cm²'], ok:0, ex:'100 · 100.'},
  {q:'Para comprar el césped de un jardín necesitas…', op:['El área','El perímetro','El volumen','La diagonal'], ok:0, ex:'La superficie.'},
  {q:'Para poner una valla alrededor de una parcela necesitas…', op:['El perímetro','El área','El volumen','El radio'], ok:0, ex:'El borde.'},
  {q:'Área de un rombo de diagonales 6 y 4:', op:['12','24','10','20'], ok:0, ex:'(6 · 4) / 2.'},
  {q:'Un salón de 20 m² con losas a 15 €/m² cuesta…', op:['300 €','35 €','150 €','200 €'], ok:0, ex:'20 · 15.'}
]};
JUEGOS['cie-agua-ecosistemas'] = { ambito:'cientifico', titulo:'Usos del agua y ecosistemas', preguntas:[
  {q:'¿En qué se usa más agua en Andalucía?', op:['Agricultura','Casas','Industria','Piscinas'], ok:0, ex:'Regadío.'},
  {q:'El agua se hace potable en una…', op:['Potabilizadora (ETAP)','Depuradora','Desaladora de río','Presa'], ok:0, ex:'ETAP.'},
  {q:'Las aguas residuales se limpian en una…', op:['Depuradora (EDAR)','Potabilizadora','Fuente','Central'], ok:0, ex:'EDAR.'},
  {q:'Una desaladora…', op:['Quita la sal al agua del mar','Añade sal','Congela el agua','Calienta el agua'], ok:0, ex:'Útil en zonas secas.'},
  {q:'El conjunto de todos los seres vivos de la Tierra es la…', op:['Biosfera','Biotopo','Población','Atmósfera'], ok:0, ex:'Biosfera.'},
  {q:'El lugar y sus condiciones físicas forman el…', op:['Biotopo','Biocenosis','Ecosistema','Productor'], ok:0, ex:'Biotopo.'},
  {q:'El conjunto de seres vivos de un ecosistema es la…', op:['Biocenosis','Biotopo','Biosfera','Hidrosfera'], ok:0, ex:'O comunidad.'},
  {q:'Los individuos de la misma especie en un lugar forman una…', op:['Población','Comunidad','Red trófica','Biosfera'], ok:0, ex:'Población.'},
  {q:'Las plantas son…', op:['Productores','Consumidores primarios','Descomponedores','Carnívoros'], ok:0, ex:'Fabrican su alimento.'},
  {q:'El conejo es un…', op:['Consumidor primario','Productor','Descomponedor','Consumidor terciario'], ok:0, ex:'Herbívoro.'},
  {q:'Los hongos y bacterias que transforman restos son…', op:['Descomponedores','Productores','Depredadores','Parásitos'], ok:0, ex:'Cierran el ciclo.'},
  {q:'Hierba → conejo → lince. El lince es…', op:['Consumidor secundario','Productor','Consumidor primario','Descomponedor'], ok:0, ex:'Come herbívoros.'},
  {q:'Varias cadenas tróficas que se cruzan forman una…', op:['Red trófica','Población','Pirámide','Biotopo'], ok:0, ex:'Red trófica.'},
  {q:'La abeja y la flor tienen una relación de…', op:['Mutualismo','Parasitismo','Depredación','Competencia'], ok:0, ex:'Ganan los dos.'},
  {q:'La pulga y el perro tienen una relación de…', op:['Parasitismo','Mutualismo','Competencia','Depredación'], ok:0, ex:'La pulga perjudica al perro.'},
  {q:'Dos árboles que luchan por la luz están en…', op:['Competencia','Mutualismo','Parasitismo','Simbiosis'], ok:0, ex:'Mismo recurso.'},
  {q:'Doñana es sobre todo un…', op:['Humedal y marisma','Desierto','Bosque de alta montaña','Arrecife'], ok:0, ex:'Refugio de aves.'},
  {q:'El único desierto de Europa está en…', op:['Tabernas (Almería)','Doñana','Sierra Nevada','Ronda'], ok:0, ex:'Tabernas.'},
  {q:'La dehesa es un ecosistema…', op:['Humanizado, para el ganado','De alta montaña','Marino','Desértico'], ok:0, ex:'Encinar aclarado.'},
  {q:'En la laguna de Fuente de Piedra destacan los…', op:['Flamencos','Linces','Osos','Delfines'], ok:0, ex:'Málaga.'}
]};

/* ===================== CLASE 13 ===================== */
TEMAS['mat-geometria-2'] = { ambito:'cientifico', area:'Matemáticas', clase:13, titulo:'Geometría II: cuerpos geométricos, volumen y capacidad',
  intro:'Los objetos tienen tres dimensiones. Aprendemos a reconocer los cuerpos geométricos y a calcular cuánto ocupan (volumen) y cuánto cabe en ellos (capacidad).',
  apartados:[
    {h:'1. Cuerpos geométricos', html:`
      <ul><li><b>Poliedros</b>: tienen caras planas (polígonos). <b>Prismas</b> (dos bases iguales: un tetrabrik, una caja), <b>pirámides</b> (una base y caras triangulares que se juntan en un vértice), el <b>cubo</b>.</li>
      <li><b>Cuerpos redondos</b>: tienen superficies curvas. <b>Cilindro</b> (una lata), <b>cono</b> (un cucurucho), <b>esfera</b> (una pelota).</li></ul>
      <p>Elementos de un poliedro: <b>caras</b>, <b>aristas</b> (donde se juntan dos caras) y <b>vértices</b> (esquinas). Un cubo tiene 6 caras, 12 aristas y 8 vértices.</p>`},
    {h:'2. Unidades de volumen y capacidad', html:`
      <ul><li>El <b>volumen</b> es el espacio que ocupa un cuerpo. Se mide en unidades <b>cúbicas</b>: m³, dm³, cm³. Cada paso multiplica o divide por <b>1.000</b>.</li>
      <li>La <b>capacidad</b> es lo que cabe dentro. Se mide en <b>litros</b> (L), mL…</li></ul>
      <p style="font-size:1.1em;text-align:center"><b>1 dm³ = 1 L · 1 cm³ = 1 mL · 1 m³ = 1.000 L</b></p>
      <p class="ej">Una piscina de 30 m³ tiene 30.000 litros de agua.</p>`},
    {h:'3. Volumen de prismas y cilindros', html:`
      <p>Para prismas y cilindros: <b>V = área de la base · altura</b>.</p>
      <div class="tabla"><table><tr><th>Cuerpo</th><th>Volumen</th></tr>
      <tr><td>Cubo de arista a</td><td>V = a³</td></tr>
      <tr><td>Ortoedro (caja)</td><td>V = largo · ancho · alto</td></tr>
      <tr><td>Cilindro</td><td>V = π · r² · h</td></tr></table></div>
      <p class="ej">Una caja de 30 × 20 × 10 cm: V = 6.000 cm³ = 6 dm³ = <b>6 litros</b>.</p>
      <p class="ej">Una lata de radio 3 cm y altura 12 cm: V = 3,14 · 9 · 12 ≈ <b>339 cm³</b> (unos 33 cL).</p>`},
    {h:'4. Volumen de pirámides, conos y esferas', html:`
      <div class="tabla"><table><tr><th>Cuerpo</th><th>Volumen</th></tr>
      <tr><td>Pirámide</td><td>V = (área de la base · altura) / 3</td></tr>
      <tr><td>Cono</td><td>V = (π · r² · h) / 3</td></tr>
      <tr><td>Esfera</td><td>V = (4/3) · π · r³</td></tr></table></div>
      <p class="ojo">La pirámide y el cono ocupan la <b>tercera parte</b> que el prisma o el cilindro con la misma base y altura.</p>
      <details><summary>Practica: volumen de un cono de radio 3 cm y altura 10 cm</summary><p>(3,14 · 9 · 10) / 3 = <b>94,2 cm³</b></p></details>`},
    {h:'5. Problemas de volumen y capacidad', html:`
      <p class="ej">Un depósito de agua con forma de ortoedro mide 2 m × 1,5 m × 1 m. ¿Cuántos litros caben? V = 3 m³ = <b>3.000 L</b>. Si una familia gasta 150 L al día, le dura 3.000 : 150 = <b>20 días</b>.</p>
      <p class="ej">¿Cuántos vasos de 250 mL se llenan con una botella de 1,5 L? 1.500 : 250 = <b>6 vasos</b>.</p>
      <p class="ojo">Antes de operar, pon todas las medidas en la <b>misma unidad</b>.</p>`}
  ], juego:'mat-geometria-2' };
TEMAS['mat-geometria-2'].ficha = { ejercicios:[
  {e:'Completa:', items:['a) 2 m³ = ___ L','b) 500 cm³ = ___ mL = ___ L','c) 3,5 L = ___ dm³'], lineas:2, sol:'a) 2.000 L · b) 500 mL = 0,5 L · c) 3,5 dm³'},
  {e:'Calcula el volumen:', items:['a) Cubo de 4 cm de arista','b) Caja de 20 × 10 × 5 cm','c) Cilindro de radio 2 cm y altura 10 cm'], lineas:4, sol:'a) 64 cm³ · b) 1.000 cm³ = 1 L · c) 125,6 cm³'},
  {e:'Una piscina mide 8 m × 4 m × 1,5 m. ¿Cuántos litros de agua caben? Si el agua cuesta 2 € el m³, ¿cuánto cuesta llenarla?', items:[], lineas:4, sol:'48 m³ = 48.000 L; 96 €'}
]};

TEMAS['cie-recursos-impacto'] = { ambito:'cientifico', area:'Ciencias', clase:13, titulo:'Recursos naturales e impacto ambiental',
  intro:'Todo lo que usamos sale de la naturaleza. Vemos qué recursos son renovables y cuáles se agotan, y qué impactos causa la actividad humana en el medio ambiente.',
  apartados:[
    {h:'1. Los recursos naturales', html:`
      <p>Un <b>recurso natural</b> es todo lo que obtenemos de la naturaleza para vivir: agua, alimentos, madera, minerales, energía.</p>
      <ul><li><b>Renovables</b>: se regeneran si no los gastamos más rápido de lo que se reponen: agua, bosques, pesca, sol, viento.</li>
      <li><b>No renovables</b>: existen en cantidad limitada y se agotan: <b>petróleo</b>, <b>gas natural</b>, <b>carbón</b> (combustibles fósiles), <b>uranio</b>, minerales.</li></ul>
      <p class="ojo">Un recurso renovable también se puede agotar si se sobreexplota: la pesca excesiva o los acuíferos que se secan.</p>`},
    {h:'2. Las fuentes de energía', html:`
      <div class="tabla"><table><tr><th>Renovables</th><th>No renovables</th></tr>
      <tr><td><b>Solar</b> (placas fotovoltaicas, como las de Andalucía), <b>eólica</b> (aerogeneradores en Tarifa), <b>hidráulica</b> (embalses), <b>biomasa</b> (restos de poda, orujillo de aceituna), <b>geotérmica</b></td><td><b>Petróleo</b>, <b>carbón</b>, <b>gas natural</b> y <b>nuclear</b> (uranio)</td></tr>
      <tr><td>Limpias, no se agotan; dependen del tiempo (sol, viento)</td><td>Contaminan (CO₂) o generan residuos peligrosos; se agotan</td></tr></table></div>`},
    {h:'3. Impactos ambientales', html:`
      <p>Un <b>impacto ambiental</b> es un cambio que la actividad humana produce en el medio ambiente.</p>
      <ul><li><b>Deforestación</b> y pérdida de suelo (erosión, desertificación: muy importante en Almería y Murcia).</li>
      <li><b>Pérdida de biodiversidad</b>: especies en peligro como el lince ibérico.</li>
      <li><b>Contaminación</b> del aire, el agua y el suelo.</li>
      <li><b>Sobreexplotación</b> de acuíferos (Doñana) y de la pesca.</li>
      <li><b>Urbanización</b> excesiva de la costa.</li></ul>`},
    {h:'4. El cambio climático', html:`
      <p>Algunos gases (CO₂, metano) retienen el calor en la atmósfera: es el <b>efecto invernadero</b>. Es natural y necesario, pero al quemar combustibles fósiles hemos aumentado mucho estos gases y la Tierra se está calentando: <b>cambio climático</b>.</p>
      <p>Consecuencias: más olas de calor y sequías, subida del nivel del mar, incendios, lluvias torrenciales (DANA).</p>
      <p class="ej">Andalucía es una de las zonas de Europa más afectadas: veranos más largos y calurosos y menos agua en los embalses.</p>`},
    {h:'5. ¿Qué podemos hacer?', html:`
      <ul><li><b>Ahorrar energía</b>: apagar luces, bombillas LED, electrodomésticos eficientes (etiqueta A).</li>
      <li><b>Moverse</b> en transporte público, bici o andando.</li>
      <li><b>Ahorrar agua</b> y <b>reciclar</b> (las tres erres).</li>
      <li>Consumir productos <b>locales y de temporada</b>.</li>
      <li>Apostar por las <b>energías renovables</b>.</li></ul>
      <p>El <b>desarrollo sostenible</b> es satisfacer nuestras necesidades sin poner en peligro las de las generaciones futuras.</p>`}
  ], juego:'cie-recursos-impacto' };

JUEGOS['mat-geometria-2'] = { ambito:'cientifico', titulo:'Geometría II: volumen y capacidad', preguntas:[
  {q:'Una lata de refresco tiene forma de…', op:['Cilindro','Cono','Esfera','Pirámide'], ok:0, ex:'Cuerpo redondo.'},
  {q:'Un cucurucho tiene forma de…', op:['Cono','Cilindro','Prisma','Cubo'], ok:0, ex:'Cono.'},
  {q:'¿Cuántas caras tiene un cubo?', op:['6','8','12','4'], ok:0, ex:'6 cuadrados.'},
  {q:'¿Cuántas aristas tiene un cubo?', op:['12','6','8','10'], ok:0, ex:'12.'},
  {q:'¿Cuántos vértices tiene un cubo?', op:['8','6','12','4'], ok:0, ex:'8 esquinas.'},
  {q:'El volumen se mide en…', op:['m³','m²','m','kg'], ok:0, ex:'Unidades cúbicas.'},
  {q:'1 dm³ equivale a…', op:['1 L','1 mL','10 L','100 L'], ok:0, ex:'Muy útil.'},
  {q:'1 m³ equivale a…', op:['1.000 L','100 L','10 L','10.000 L'], ok:0, ex:'1.000 litros.'},
  {q:'1 cm³ equivale a…', op:['1 mL','1 L','1 cL','10 mL'], ok:0, ex:'1 mililitro.'},
  {q:'Volumen de un cubo de 3 cm de arista:', op:['27 cm³','9 cm³','18 cm³','12 cm³'], ok:0, ex:'3 · 3 · 3.'},
  {q:'Volumen de una caja de 30 × 20 × 10 cm:', op:['6.000 cm³','600 cm³','60 cm³','60.000 cm³'], ok:0, ex:'= 6 litros.'},
  {q:'Volumen del cilindro:', op:['π · r² · h','2 · π · r','π · r²','(π · r² · h) / 3'], ok:0, ex:'Base por altura.'},
  {q:'El volumen del cono es… el del cilindro con la misma base y altura.', op:['La tercera parte','La mitad','El doble','Igual'], ok:0, ex:'Dividido entre 3.'},
  {q:'Fórmula del volumen de la esfera:', op:['(4/3) · π · r³','π · r²','4 · π · r²','2 · π · r'], ok:0, ex:'(4/3)πr³.'},
  {q:'Un depósito de 3 m³ tiene…', op:['3.000 L','300 L','30 L','30.000 L'], ok:0, ex:'× 1.000.'},
  {q:'¿Cuántos vasos de 250 mL llenas con 1,5 L?', op:['6','4','5','15'], ok:0, ex:'1.500 : 250.'},
  {q:'Una piscina de 8 × 4 × 1,5 m tiene…', op:['48 m³','13,5 m³','32 m³','480 m³'], ok:0, ex:'8 · 4 · 1,5.'},
  {q:'Antes de calcular un volumen hay que…', op:['Poner todo en la misma unidad','Sumar las medidas','Dividir entre 3','Multiplicar por π siempre'], ok:0, ex:'Mismas unidades.'}
]};
JUEGOS['cie-recursos-impacto'] = { ambito:'cientifico', titulo:'Recursos naturales e impacto ambiental', preguntas:[
  {q:'¿Cuál es un recurso renovable?', op:['El viento','El petróleo','El carbón','El uranio'], ok:0, ex:'No se agota.'},
  {q:'¿Cuál es un recurso no renovable?', op:['El gas natural','El sol','El agua','La madera'], ok:0, ex:'Combustible fósil.'},
  {q:'Petróleo, carbón y gas son…', op:['Combustibles fósiles','Energías renovables','Minerales metálicos','Biomasa'], ok:0, ex:'Se formaron hace millones de años.'},
  {q:'Los aerogeneradores producen energía…', op:['Eólica','Solar','Hidráulica','Nuclear'], ok:0, ex:'Del viento.'},
  {q:'Las placas fotovoltaicas producen energía…', op:['Solar','Eólica','Geotérmica','Nuclear'], ok:0, ex:'Del sol.'},
  {q:'La energía de los embalses es…', op:['Hidráulica','Eólica','Biomasa','Fósil'], ok:0, ex:'Del agua.'},
  {q:'El orujillo de aceituna se usa como…', op:['Biomasa','Petróleo','Uranio','Energía eólica'], ok:0, ex:'Restos orgánicos.'},
  {q:'La energía nuclear usa…', op:['Uranio','Viento','Carbón','Agua'], ok:0, ex:'Genera residuos radiactivos.'},
  {q:'Un inconveniente de la energía solar es que…', op:['Depende del tiempo y de la hora','Contamina mucho','Se agota','Produce CO₂'], ok:0, ex:'De noche no hay sol.'},
  {q:'La pérdida de suelo fértil en zonas secas se llama…', op:['Desertificación','Reforestación','Reciclaje','Erosión marina'], ok:0, ex:'Muy importante en el sureste.'},
  {q:'Un animal en peligro de extinción en Andalucía es el…', op:['Lince ibérico','Conejo','Gorrión','Jabalí'], ok:0, ex:'Lince.'},
  {q:'El efecto invernadero lo causan gases como el…', op:['CO₂','Oxígeno','Nitrógeno','Helio'], ok:0, ex:'Y el metano.'},
  {q:'El cambio climático se debe sobre todo a…', op:['Quemar combustibles fósiles','Las mareas','Los volcanes','La Luna'], ok:0, ex:'Más CO₂.'},
  {q:'Una consecuencia del cambio climático es…', op:['Más sequías y olas de calor','Más glaciares','Inviernos más fríos siempre','Menos incendios'], ok:0, ex:'Muy notable en Andalucía.'},
  {q:'¿Qué ayuda a ahorrar energía?', op:['Bombillas LED','Dejar luces encendidas','Usar más el coche','Abrir la nevera mucho'], ok:0, ex:'LED.'},
  {q:'El desarrollo sostenible es…', op:['Cubrir nuestras necesidades sin perjudicar a las generaciones futuras','Producir lo máximo posible','No usar recursos','Construir más'], ok:0, ex:'Definición.'},
  {q:'La sobreexplotación de acuíferos amenaza a…', op:['Doñana','Sierra Nevada','Tabernas','El Torcal'], ok:0, ex:'Por los regadíos.'},
  {q:'Un recurso renovable se puede agotar si…', op:['Se sobreexplota','Llueve','Hace sol','Se recicla'], ok:0, ex:'Pesca excesiva, por ejemplo.'}
]};

/* ===================== CLASE 14 ===================== */
TEMAS['mat-estadistica-1'] = { ambito:'cientifico', area:'Matemáticas', clase:14, titulo:'Estadística I: tablas de frecuencias y gráficos',
  intro:'La estadística organiza datos para entenderlos: encuestas, resultados, precios. Aprendemos a hacer tablas de frecuencias y a leer y construir gráficos.',
  apartados:[
    {h:'1. Conceptos básicos', html:`
      <ul><li><b>Población</b>: todo el grupo que se estudia (todos los jóvenes de Málaga).</li>
      <li><b>Muestra</b>: la parte de la población que se pregunta (200 jóvenes).</li>
      <li><b>Variable</b>: lo que se estudia. <b>Cualitativa</b> si son cualidades (color favorito, deporte) y <b>cuantitativa</b> si son números (edad, número de hermanos, altura).</li></ul>
      <p class="ej">En una encuesta a 30 alumnos sobre cómo vienen a clase (andando, bus, moto…), la variable es <b>cualitativa</b>.</p>`},
    {h:'2. Tablas de frecuencias', html:`
      <ul><li><b>Frecuencia absoluta (f)</b>: cuántas veces aparece cada dato.</li>
      <li><b>Frecuencia relativa</b>: f dividido entre el total (n). Multiplicada por 100 da el <b>porcentaje</b>.</li></ul>
      <div class="tabla"><table><tr><th>Transporte</th><th>f</th><th>Frec. relativa</th><th>%</th></tr>
      <tr><td>Andando</td><td>12</td><td>12/30 = 0,4</td><td>40 %</td></tr>
      <tr><td>Bus</td><td>9</td><td>0,3</td><td>30 %</td></tr>
      <tr><td>Moto</td><td>6</td><td>0,2</td><td>20 %</td></tr>
      <tr><td>Coche</td><td>3</td><td>0,1</td><td>10 %</td></tr>
      <tr><td><b>Total</b></td><td><b>30</b></td><td><b>1</b></td><td><b>100 %</b></td></tr></table></div>
      <p class="ojo">La suma de las frecuencias absolutas es el total; la de las relativas, 1; la de los porcentajes, 100.</p>`},
    {h:'3. Diagrama de barras', html:`
      <p>Cada dato tiene una barra cuya altura es su frecuencia. Sirve para comparar.</p>
      <ul><li>En el eje horizontal, los datos (andando, bus…).</li><li>En el eje vertical, la frecuencia.</li></ul>
      <p>Cuando los datos cambian con el tiempo (temperaturas de cada mes, paro cada año) se usa un <b>gráfico de líneas</b>, que muestra si algo sube o baja.</p>`},
    {h:'4. Diagrama de sectores', html:`
      <p>Un círculo dividido en partes («quesitos»). Cada sector es proporcional a su porcentaje. Sirve para ver el reparto de un total.</p>
      <p>Grados de cada sector = porcentaje · 3,6 (porque el círculo tiene 360°).</p>
      <p class="ej">Andando, 40 % → 40 · 3,6 = <b>144°</b>. Bus, 30 % → <b>108°</b>.</p>`},
    {h:'5. Leer gráficos con sentido crítico', html:`
      <ul><li>Lee el <b>título</b>, los <b>ejes</b> y las <b>unidades</b> antes de nada.</li>
      <li>Fíjate si el eje vertical empieza en 0: si no, las diferencias parecen más grandes de lo que son.</li>
      <li>Comprueba de dónde salen los datos (fuente) y cuántas personas se preguntaron.</li></ul>
      <p class="ej">En la prueba suelen pedir: «¿Qué mes llovió más?», «¿Qué porcentaje de alumnos viene en bus?», «Construye el diagrama de barras con esta tabla».</p>`}
  ], juego:'mat-estadistica-1' };
TEMAS['mat-estadistica-1'].ficha = { ejercicios:[
  {e:'Di si la variable es cualitativa o cuantitativa:', items:['a) Color de ojos','b) Número de hermanos','c) Peso','d) Equipo favorito'], lineas:2, sol:'a) Cualitativa · b) Cuantitativa · c) Cuantitativa · d) Cualitativa'},
  {e:'Se preguntó a 20 personas su fruta favorita: naranja 8, plátano 5, manzana 4, fresa 3. Haz la tabla con frecuencia absoluta, relativa y porcentaje.', items:[], lineas:6, sol:'Naranja 8 · 0,4 · 40 %; Plátano 5 · 0,25 · 25 %; Manzana 4 · 0,2 · 20 %; Fresa 3 · 0,15 · 15 %. Total 20 · 1 · 100 %'},
  {e:'Con los datos anteriores, ¿cuántos grados tendría el sector de la naranja en un diagrama de sectores?', items:[], lineas:2, sol:'40 · 3,6 = 144°'}
]};

TEMAS['cie-sostenibilidad-alimentacion'] = { ambito:'cientifico', area:'Ciencias', clase:14, titulo:'Contaminación y desarrollo sostenible · ¿Somos lo que comemos?',
  intro:'Primero, los tipos de contaminación y cómo reducirlos. Después empezamos con la nutrición: qué son los nutrientes y qué alimentos los aportan.',
  apartados:[
    {h:'1. La contaminación', html:`
      <ul><li><b>Del aire</b>: humos de coches, calefacciones e industrias. Provoca problemas respiratorios, <b>lluvia ácida</b> y el aumento del efecto invernadero. El <b>agujero de la capa de ozono</b> lo causaron gases como los CFC (ya prohibidos).</li>
      <li><b>Del agua</b>: vertidos, fertilizantes, plásticos (microplásticos en el mar).</li>
      <li><b>Del suelo</b>: basura, pesticidas, residuos tóxicos.</li>
      <li><b>Acústica</b> (ruido) y <b>lumínica</b> (exceso de luz por la noche).</li></ul>`},
    {h:'2. El desarrollo sostenible y la Agenda 2030', html:`
      <p>El <b>desarrollo sostenible</b> busca el equilibrio entre la economía, la sociedad y el medio ambiente.</p>
      <p>La ONU aprobó la <b>Agenda 2030</b> con 17 <b>Objetivos de Desarrollo Sostenible (ODS)</b>: fin de la pobreza, hambre cero, salud, educación de calidad, igualdad de género, agua limpia, energía asequible y no contaminante, acción por el clima, vida submarina, vida de ecosistemas terrestres…</p>
      <p class="ej">Gestos sostenibles: reciclar, usar transporte público, no desperdiciar comida, comprar de cercanía, reparar en lugar de tirar.</p>`},
    {h:'3. Alimentación y nutrición', html:`
      <ul><li><b>Alimentación</b>: elegir y comer los alimentos. Es <b>voluntaria</b> y se puede educar.</li>
      <li><b>Nutrición</b>: lo que hace el cuerpo con los alimentos para obtener energía y materiales. Es <b>involuntaria</b>.</li>
      <li>Los <b>nutrientes</b> son las sustancias de los alimentos que el cuerpo usa.</li></ul>`},
    {h:'4. Los nutrientes', html:`
      <div class="tabla"><table><tr><th>Nutriente</th><th>Función</th><th>Alimentos</th></tr>
      <tr><td><b>Hidratos de carbono</b> (glúcidos)</td><td>Energía rápida</td><td>Pan, pasta, arroz, patatas, legumbres, fruta</td></tr>
      <tr><td><b>Grasas</b> (lípidos)</td><td>Energía de reserva</td><td>Aceite de oliva, mantequilla, frutos secos</td></tr>
      <tr><td><b>Proteínas</b></td><td>Construir y reparar el cuerpo (músculos)</td><td>Carne, pescado, huevos, legumbres, lácteos</td></tr>
      <tr><td><b>Vitaminas y minerales</b></td><td>Regulan el funcionamiento del cuerpo</td><td>Frutas, verduras, lácteos (calcio)</td></tr>
      <tr><td><b>Agua</b></td><td>Transporte y temperatura</td><td>Agua, frutas, verduras</td></tr>
      <tr><td><b>Fibra</b></td><td>Ayuda al intestino</td><td>Verduras, fruta, cereales integrales</td></tr></table></div>`},
    {h:'5. La dieta mediterránea', html:`
      <p>Una <b>dieta equilibrada</b> aporta todos los nutrientes en la cantidad adecuada. La <b>dieta mediterránea</b> es un buen modelo:</p>
      <ul><li>Mucha fruta, verdura, legumbres y cereales.</li><li><b>Aceite de oliva</b> como grasa principal.</li><li>Pescado varias veces por semana; poca carne roja.</li><li>Agua como bebida; pocos dulces y ultraprocesados.</li><li>Y actividad física diaria.</li></ul>
      <p class="ojo">La <b>pirámide de los alimentos</b> pone en la base lo que hay que comer más (cereales, frutas, verduras) y arriba lo que hay que comer poco (dulces, bollería).</p>`}
  ], juego:'cie-sostenibilidad-alimentacion' };

JUEGOS['mat-estadistica-1'] = { ambito:'cientifico', titulo:'Estadística I: tablas y gráficos', preguntas:[
  {q:'El grupo completo que se estudia es la…', op:['Población','Muestra','Variable','Frecuencia'], ok:0, ex:'Población.'},
  {q:'La parte de la población a la que se pregunta es la…', op:['Muestra','Variable','Media','Tabla'], ok:0, ex:'Muestra.'},
  {q:'«Color favorito» es una variable…', op:['Cualitativa','Cuantitativa','Numérica','Continua'], ok:0, ex:'No es un número.'},
  {q:'«Número de hermanos» es una variable…', op:['Cuantitativa','Cualitativa','Nominal','Gráfica'], ok:0, ex:'Es un número.'},
  {q:'Las veces que se repite un dato es su…', op:['Frecuencia absoluta','Porcentaje','Media','Moda'], ok:0, ex:'f.'},
  {q:'Frecuencia relativa de un dato que aparece 12 veces de 30:', op:['0,4','12','0,12','2,5'], ok:0, ex:'12 / 30.'},
  {q:'0,3 en porcentaje es…', op:['30 %','3 %','0,3 %','300 %'], ok:0, ex:'× 100.'},
  {q:'La suma de los porcentajes de una tabla es…', op:['100 %','1 %','El total de personas','50 %'], ok:0, ex:'100 %.'},
  {q:'La suma de las frecuencias relativas es…', op:['1','100','0','El total'], ok:0, ex:'1.'},
  {q:'Para ver cómo cambia algo con el tiempo se usa un gráfico de…', op:['Líneas','Sectores','Tarta','Pictograma'], ok:0, ex:'Muestra subidas y bajadas.'},
  {q:'Para ver el reparto de un total se usa un diagrama de…', op:['Sectores','Líneas','Dispersión','Barras apiladas'], ok:0, ex:'«Quesitos».'},
  {q:'Un sector del 25 % mide…', op:['90°','25°','45°','180°'], ok:0, ex:'25 · 3,6.'},
  {q:'Un sector del 50 % mide…', op:['180°','50°','90°','360°'], ok:0, ex:'Medio círculo.'},
  {q:'En un diagrama de barras, la altura de cada barra es…', op:['La frecuencia','El dato','El porcentaje siempre','El total'], ok:0, ex:'Frecuencia.'},
  {q:'Antes de leer un gráfico hay que mirar…', op:['Título, ejes y unidades','Solo los colores','Solo la barra más alta','Nada'], ok:0, ex:'Lectura crítica.'},
  {q:'Si 8 de 20 personas prefieren naranja, el porcentaje es…', op:['40 %','8 %','20 %','80 %'], ok:0, ex:'8/20 = 0,4.'}
]};
JUEGOS['cie-sostenibilidad-alimentacion'] = { ambito:'cientifico', titulo:'Contaminación, sostenibilidad y nutrientes', preguntas:[
  {q:'La lluvia ácida se debe a la contaminación del…', op:['Aire','Suelo','Ruido','Luz'], ok:0, ex:'Gases de industrias y coches.'},
  {q:'El agujero de la capa de ozono lo causaron gases…', op:['CFC','Oxígeno','Vapor de agua','Nitrógeno'], ok:0, ex:'Ya prohibidos.'},
  {q:'El exceso de ruido es contaminación…', op:['Acústica','Lumínica','Química','Radiactiva'], ok:0, ex:'Acústica.'},
  {q:'La Agenda 2030 tiene…', op:['17 ODS','10 ODS','5 ODS','30 ODS'], ok:0, ex:'Objetivos de Desarrollo Sostenible.'},
  {q:'¿Qué gesto es sostenible?', op:['Usar transporte público','Tirar comida','Dejar el grifo abierto','Usar bolsas de un solo uso'], ok:0, ex:'Menos emisiones.'},
  {q:'La nutrición es un proceso…', op:['Involuntario','Voluntario','Opcional','Solo de las plantas'], ok:0, ex:'Lo hace el cuerpo solo.'},
  {q:'La alimentación es un acto…', op:['Voluntario','Involuntario','Automático','Inconsciente'], ok:0, ex:'Elegimos qué comer.'},
  {q:'Los hidratos de carbono aportan sobre todo…', op:['Energía rápida','Calcio','Músculo','Vitaminas'], ok:0, ex:'Pan, pasta, arroz.'},
  {q:'Las proteínas sirven para…', op:['Construir y reparar el cuerpo','Dar solo energía','Nada','Regular la temperatura'], ok:0, ex:'Músculos, tejidos.'},
  {q:'¿Qué alimento es rico en proteínas?', op:['Huevos','Azúcar','Aceite','Lechuga'], ok:0, ex:'Y carne, pescado, legumbres.'},
  {q:'El aceite de oliva es rico en…', op:['Grasas','Proteínas','Fibra','Hidratos'], ok:0, ex:'Lípidos saludables.'},
  {q:'La fibra ayuda al…', op:['Intestino','Cerebro','Pelo','Corazón solamente'], ok:0, ex:'Tránsito intestinal.'},
  {q:'Los lácteos aportan mucho…', op:['Calcio','Hierro','Vitamina C','Fibra'], ok:0, ex:'Para los huesos.'},
  {q:'En la base de la pirámide de los alimentos están…', op:['Cereales, frutas y verduras','Dulces','Carnes rojas','Refrescos'], ok:0, ex:'Lo que más hay que comer.'},
  {q:'La grasa principal de la dieta mediterránea es…', op:['El aceite de oliva','La mantequilla','La manteca','El aceite de palma'], ok:0, ex:'Aceite de oliva.'},
  {q:'Una dieta equilibrada…', op:['Aporta todos los nutrientes en su justa medida','Solo tiene proteínas','Elimina las grasas','Es solo de frutas'], ok:0, ex:'Variedad y medida.'}
]};

/* ===================== CLASE 15 ===================== */
TEMAS['mat-estadistica-2'] = { ambito:'cientifico', area:'Matemáticas', clase:15, titulo:'Estadística II: media, mediana, moda y probabilidad básica',
  intro:'Con un solo número podemos resumir muchos datos: la nota media, el precio más habitual, el valor del centro. Y una introducción a la probabilidad.',
  apartados:[
    {h:'1. La media aritmética', html:`
      <p>Se suman todos los datos y se divide entre cuántos hay.</p>
      <p class="ej">Notas: 5, 7, 6, 8, 4 → (5 + 7 + 6 + 8 + 4) : 5 = 30 : 5 = <b>6</b>.</p>
      <p>Con una tabla de frecuencias: se multiplica cada dato por su frecuencia, se suma y se divide entre el total.</p>
      <p class="ej">Hermanos: 0 (3 personas), 1 (5), 2 (2) → (0·3 + 1·5 + 2·2) : 10 = 9 : 10 = <b>0,9</b> hermanos de media.</p>`},
    {h:'2. La moda', html:`
      <p>Es el dato que <b>más se repite</b> (el de mayor frecuencia). Puede haber más de una moda o ninguna.</p>
      <p class="ej">Tallas vendidas: M, L, M, S, M, L → la moda es <b>M</b>.</p>
      <p class="ojo">La moda también sirve para variables cualitativas (colores, marcas). La media no.</p>`},
    {h:'3. La mediana', html:`
      <p>Es el valor que queda <b>en el centro</b> cuando ordenamos los datos de menor a mayor.</p>
      <ul><li>Si hay un número <b>impar</b> de datos, es el del centro: 3, 5, <b>6</b>, 8, 9 → mediana 6.</li>
      <li>Si hay un número <b>par</b>, es la media de los dos del centro: 2, 4, <b>6, 8</b>, 10, 12 → (6 + 8) : 2 = <b>7</b>.</li></ul>
      <p class="ej">Sueldos: 900, 1.000, 1.100, 1.200 y 6.000 €. Media = 2.040 € (engañosa por el sueldo alto). Mediana = <b>1.100 €</b> (representa mejor a la mayoría).</p>`},
    {h:'4. El rango', html:`
      <p>Es la diferencia entre el dato mayor y el menor. Indica si los datos están muy dispersos.</p>
      <p class="ej">Temperaturas de una semana en Málaga: 14, 16, 15, 18, 17, 15, 16 → rango = 18 − 14 = <b>4 °C</b>.</p>`},
    {h:'5. Probabilidad básica (regla de Laplace)', html:`
      <p>La probabilidad de que algo ocurra es un número entre 0 (imposible) y 1 (seguro).</p>
      <p style="text-align:center"><b>P = casos favorables / casos posibles</b></p>
      <p class="ej">Lanzar un dado y sacar un 6: P = 1/6 ≈ 0,17 (17 %). Sacar número par: 3/6 = <b>0,5</b> (50 %).</p>
      <p class="ej">En una bolsa hay 3 bolas rojas y 7 azules. P(roja) = 3/10 = <b>30 %</b>.</p>`}
  ], juego:'mat-estadistica-2' };
TEMAS['mat-estadistica-2'].ficha = { ejercicios:[
  {e:'Calcula la media, la mediana, la moda y el rango de estas notas: 6, 4, 8, 6, 7, 9, 6.', items:[], lineas:4, sol:'Media = 46/7 ≈ 6,57 · Ordenadas: 4,6,6,6,7,8,9 → mediana 6 · moda 6 · rango 5'},
  {e:'En una baraja española (40 cartas, 10 de cada palo), ¿cuál es la probabilidad de sacar una carta de oros? ¿Y un as?', items:[], lineas:3, sol:'Oros: 10/40 = 1/4 = 25 % · As: 4/40 = 1/10 = 10 %'},
  {e:'Los sueldos de una empresa son 1.000, 1.050, 1.100, 1.200 y 7.000 €. ¿Qué representa mejor el sueldo habitual, la media o la mediana? ¿Por qué?', items:[], lineas:4, sol:'Media 2.270 €, mediana 1.100 €. La mediana, porque el sueldo de 7.000 € dispara la media.'}
]};

TEMAS['cie-nutricion-aparatos'] = { ambito:'cientifico', area:'Ciencias', clase:15, titulo:'¿Sabemos lo que comemos? La nutrición: aparatos digestivo, respiratorio, circulatorio y excretor',
  intro:'Cómo leer las etiquetas de los alimentos y qué hace nuestro cuerpo con ellos: la digestión, la respiración, la circulación de la sangre y la eliminación de desechos.',
  apartados:[
    {h:'1. Las etiquetas y la seguridad alimentaria', html:`
      <ul><li>La <b>etiqueta</b> indica: ingredientes (de más a menos cantidad), información nutricional (por 100 g), alérgenos, fecha y conservación.</li>
      <li><b>Fecha de caducidad</b> («Fecha de caducidad»): después ya no es seguro comerlo (carne, pescado fresco). <b>Consumo preferente</b>: después puede perder sabor o textura, pero se puede comer (galletas, arroz).</li>
      <li>Conservación de alimentos: frío (nevera, congelador), calor (pasteurización), secado, salazón, envasado al vacío, conservas.</li></ul>
      <p class="ojo">Trastornos relacionados con la alimentación: obesidad, diabetes tipo 2, desnutrición, intolerancias y alergias. Ante dudas, consulta con profesionales de la salud.</p>`},
    {h:'2. El aparato digestivo', html:`
      <p>Transforma los alimentos en nutrientes que pasan a la sangre.</p>
      <ol><li><b>Boca</b>: masticación y saliva.</li><li><b>Faringe y esófago</b>: el bolo baja al estómago.</li><li><b>Estómago</b>: jugos gástricos.</li><li><b>Intestino delgado</b>: se termina la digestión (ayudan el <b>hígado</b> y el <b>páncreas</b>) y los nutrientes pasan a la sangre (<b>absorción</b>).</li><li><b>Intestino grueso</b>: se absorbe el agua y se forman las heces.</li></ol>`},
    {h:'3. El aparato respiratorio', html:`
      <p>Toma el <b>oxígeno</b> del aire y expulsa el <b>dióxido de carbono</b>.</p>
      <p>Recorrido del aire: fosas nasales → faringe → laringe → tráquea → bronquios → <b>pulmones</b> (alvéolos). En los <b>alvéolos</b> el oxígeno pasa a la sangre y el CO₂ sale.</p>
      <p class="ojo">El tabaco daña los pulmones y es la principal causa evitable de enfermedad.</p>`},
    {h:'4. El aparato circulatorio', html:`
      <p>Reparte por todo el cuerpo los nutrientes y el oxígeno, y recoge los desechos.</p>
      <ul><li><b>Corazón</b>: músculo que bombea la sangre. Tiene 4 cavidades (2 aurículas y 2 ventrículos).</li>
      <li><b>Vasos sanguíneos</b>: <b>arterias</b> (salen del corazón), <b>venas</b> (vuelven al corazón) y <b>capilares</b> (muy finos, intercambian sustancias).</li>
      <li><b>Sangre</b>: glóbulos rojos (llevan el oxígeno), glóbulos blancos (defensa) y plaquetas (coagulación).</li></ul>`},
    {h:'5. El aparato excretor', html:`
      <p>Elimina los desechos de la sangre.</p>
      <ul><li><b>Riñones</b>: filtran la sangre y forman la <b>orina</b>, que pasa por los uréteres a la <b>vejiga</b> y sale por la uretra.</li>
      <li>También eliminamos desechos por el sudor (glándulas sudoríparas), los pulmones (CO₂) y el hígado.</li></ul>
      <p class="ej">Los cuatro aparatos trabajan juntos: el digestivo y el respiratorio meten nutrientes y oxígeno, el circulatorio los reparte y el excretor saca lo que sobra.</p>`}
  ], juego:'cie-nutricion-aparatos' };

JUEGOS['mat-estadistica-2'] = { ambito:'cientifico', titulo:'Media, mediana, moda y probabilidad', preguntas:[
  {q:'Media de 5, 7, 6, 8, 4:', op:['6','5','7','30'], ok:0, ex:'30 : 5.'},
  {q:'La moda es…', op:['El dato que más se repite','El dato del centro','La suma','El mayor'], ok:0, ex:'Mayor frecuencia.'},
  {q:'Moda de M, L, M, S, M, L:', op:['M','L','S','No hay'], ok:0, ex:'M aparece 3 veces.'},
  {q:'La mediana es…', op:['El valor central de los datos ordenados','El más repetido','La media','El mayor menos el menor'], ok:0, ex:'Centro.'},
  {q:'Mediana de 3, 5, 6, 8, 9:', op:['6','5','6,2','8'], ok:0, ex:'El del centro.'},
  {q:'Mediana de 2, 4, 6, 8, 10, 12:', op:['7','6','8','42'], ok:0, ex:'(6 + 8) : 2.'},
  {q:'El rango es…', op:['Mayor menos menor','La media','El dato central','La suma'], ok:0, ex:'Dispersión.'},
  {q:'Rango de 14, 16, 15, 18, 17:', op:['4','18','14','3'], ok:0, ex:'18 − 14.'},
  {q:'¿Qué parámetro sirve para variables cualitativas?', op:['La moda','La media','La mediana','El rango'], ok:0, ex:'Solo la moda.'},
  {q:'Con un sueldo muy alto, ¿qué representa mejor a la mayoría?', op:['La mediana','La media','El rango','La suma'], ok:0, ex:'No le afectan los extremos.'},
  {q:'La probabilidad de un suceso imposible es…', op:['0','1','0,5','100'], ok:0, ex:'0.'},
  {q:'La probabilidad de un suceso seguro es…', op:['1','0','0,5','10'], ok:0, ex:'1 (100 %).'},
  {q:'P(sacar un 6 con un dado):', op:['1/6','1/2','6','1/3'], ok:0, ex:'1 favorable de 6.'},
  {q:'P(sacar par con un dado):', op:['1/2','1/6','1/3','2/3'], ok:0, ex:'3/6.'},
  {q:'3 bolas rojas y 7 azules. P(roja):', op:['30 %','3 %','70 %','37 %'], ok:0, ex:'3/10.'},
  {q:'P(cara al lanzar una moneda):', op:['0,5','1','0,25','2'], ok:0, ex:'1/2.'}
]};
JUEGOS['cie-nutricion-aparatos'] = { ambito:'cientifico', titulo:'La nutrición y sus aparatos', preguntas:[
  {q:'Después de la fecha de caducidad…', op:['No es seguro comerlo','Se puede comer sin problema','Sabe mejor','Hay que congelarlo'], ok:0, ex:'Productos frescos.'},
  {q:'«Consumir preferentemente antes de…» indica que después…', op:['Puede perder calidad pero se puede comer','Es peligroso','Es veneno','Hay que tirarlo'], ok:0, ex:'Consumo preferente.'},
  {q:'Los ingredientes de una etiqueta aparecen…', op:['De más a menos cantidad','Por orden alfabético','Al azar','De menos a más'], ok:0, ex:'Por cantidad.'},
  {q:'¿Dónde se absorben la mayoría de nutrientes?', op:['Intestino delgado','Estómago','Boca','Esófago'], ok:0, ex:'Pasan a la sangre.'},
  {q:'En el intestino grueso se absorbe sobre todo…', op:['Agua','Proteínas','Oxígeno','Grasas'], ok:0, ex:'Se forman las heces.'},
  {q:'La digestión empieza en…', op:['La boca','El estómago','El intestino','El esófago'], ok:0, ex:'Masticación y saliva.'},
  {q:'El intercambio de gases ocurre en los…', op:['Alvéolos','Bronquios','Riñones','Ventrículos'], ok:0, ex:'Pulmones.'},
  {q:'Respirando tomamos…', op:['Oxígeno','Dióxido de carbono','Nitrógeno solo','Vapor'], ok:0, ex:'Y expulsamos CO₂.'},
  {q:'El corazón tiene…', op:['4 cavidades','2 cavidades','6 cavidades','1 cavidad'], ok:0, ex:'2 aurículas y 2 ventrículos.'},
  {q:'Los vasos que salen del corazón son las…', op:['Arterias','Venas','Capilares','Tráqueas'], ok:0, ex:'Arterias.'},
  {q:'Los vasos que vuelven al corazón son las…', op:['Venas','Arterias','Bronquios','Uretras'], ok:0, ex:'Venas.'},
  {q:'Los glóbulos rojos transportan…', op:['Oxígeno','Defensas','Orina','Grasa'], ok:0, ex:'Oxígeno.'},
  {q:'Los glóbulos blancos sirven para…', op:['Defender el cuerpo','Llevar oxígeno','Coagular','Digerir'], ok:0, ex:'Defensa.'},
  {q:'Las plaquetas sirven para…', op:['Coagular la sangre','Respirar','Digerir','Ver'], ok:0, ex:'Cierran heridas.'},
  {q:'Los riñones forman la…', op:['Orina','Saliva','Bilis','Sangre'], ok:0, ex:'Filtran la sangre.'},
  {q:'La orina se acumula en la…', op:['Vejiga','Vesícula','Laringe','Faringe'], ok:0, ex:'Vejiga.'}
]};

/* ===================== CLASE 16 ===================== */
TEMAS['mat-movimiento'] = { ambito:'cientifico', area:'Matemáticas', clase:16, titulo:'Vectores y el movimiento: posición, trayectoria, velocidad',
  intro:'Para describir un movimiento necesitamos saber dónde está algo, qué camino sigue y lo rápido que va. Usamos vectores, unidades y la fórmula de la velocidad.',
  apartados:[
    {h:'1. Magnitudes escalares y vectoriales', html:`
      <ul><li><b>Escalares</b>: quedan definidas con un número y su unidad: masa (5 kg), tiempo (20 s), temperatura (25 °C).</li>
      <li><b>Vectoriales</b>: necesitan además una <b>dirección</b> y un <b>sentido</b>: la velocidad, la fuerza, el desplazamiento. Se representan con un <b>vector</b> (una flecha).</li></ul>
      <p>Un vector tiene: <b>módulo</b> (lo largo que es: su valor), <b>dirección</b> (la recta sobre la que está), <b>sentido</b> (hacia dónde apunta la flecha) y <b>punto de aplicación</b> (donde empieza).</p>`},
    {h:'2. Posición, trayectoria y desplazamiento', html:`
      <ul><li>Un cuerpo está en <b>movimiento</b> si cambia de posición respecto a un <b>sistema de referencia</b> (un punto que tomamos como fijo).</li>
      <li><b>Trayectoria</b>: el camino que sigue. Puede ser <b>rectilínea</b> o <b>curvilínea</b> (circular, parabólica…).</li>
      <li><b>Distancia recorrida</b>: lo que mide la trayectoria. <b>Desplazamiento</b>: la línea recta (vector) entre el punto de salida y el de llegada.</li></ul>
      <p class="ej">Si das una vuelta completa a una pista de 400 m, has recorrido 400 m pero tu desplazamiento es <b>0</b> (vuelves al mismo sitio).</p>`},
    {h:'3. La velocidad', html:`
      <p style="text-align:center;font-size:1.15em"><b>v = d / t</b> (velocidad = distancia : tiempo)</p>
      <ul><li>Unidades: <b>m/s</b> (sistema internacional) o <b>km/h</b>.</li>
      <li>Para pasar de <b>km/h a m/s</b>: divide entre <b>3,6</b>. De m/s a km/h: multiplica por 3,6.</li></ul>
      <p class="ej">De Málaga a Granada hay unos 125 km. Si tardas 1,25 h: v = 125 : 1,25 = <b>100 km/h</b> ≈ 27,8 m/s.</p>
      <p>Despejando: <b>d = v · t</b> y <b>t = d / v</b>.</p>
      <details><summary>Practica: ¿cuánto tarda un tren a 250 km/h en recorrer 500 km?</summary><p>t = 500 : 250 = <b>2 horas</b></p></details>`},
    {h:'4. Gráficas de movimiento', html:`
      <p>En una gráfica <b>posición-tiempo</b>:</p>
      <ul><li>Línea recta inclinada → velocidad constante (cuanto más inclinada, más rápido).</li>
      <li>Línea horizontal → el cuerpo está <b>parado</b>.</li></ul>
      <p class="ej">Un repartidor recorre 2 km en 10 min, para 5 min a entregar y vuelve a recorrer 3 km en 15 min. La gráfica tiene un tramo subiendo, uno plano y otro subiendo.</p>`},
    {h:'5. Seguridad vial y velocidad', html:`
      <p>La <b>distancia de frenado</b> crece mucho con la velocidad. Por eso los límites: <b>50 km/h</b> en ciudad (30 en calles de un carril), 90 en carreteras convencionales, <b>120</b> en autopistas y autovías.</p>
      <p class="ej">A 120 km/h (33 m/s), si miras el móvil 2 segundos, recorres unos <b>66 metros</b> sin mirar la carretera.</p>`}
  ], juego:'mat-movimiento' };
TEMAS['mat-movimiento'].ficha = { ejercicios:[
  {e:'Pasa las unidades:', items:['a) 90 km/h a m/s','b) 20 m/s a km/h','c) 36 km/h a m/s'], lineas:2, sol:'a) 25 m/s · b) 72 km/h · c) 10 m/s'},
  {e:'Un autobús va de Málaga a Marbella (60 km) en 45 minutos. ¿A qué velocidad media va en km/h?', items:[], lineas:3, sol:'45 min = 0,75 h → 60 : 0,75 = 80 km/h'},
  {e:'Una persona camina a 5 km/h. ¿Cuántos kilómetros recorre en 2 h y media?', items:[], lineas:2, sol:'5 · 2,5 = 12,5 km'}
]};

TEMAS['cie-sistema-nervioso'] = { ambito:'cientifico', area:'Ciencias', clase:16, titulo:'La relación: los sentidos, el sistema nervioso y el sistema endocrino',
  intro:'Cómo recibimos información del exterior, cómo la procesa el cerebro y cómo responde el cuerpo, gracias a los nervios y a las hormonas.',
  apartados:[
    {h:'1. La función de relación', html:`
      <p>Permite captar lo que pasa fuera y dentro del cuerpo y responder. Pasos: <b>estímulo</b> (algo que cambia: luz, ruido, calor) → <b>receptores</b> (órganos de los sentidos) → <b>coordinación</b> (sistema nervioso y endocrino) → <b>respuesta</b> (músculos y glándulas).</p>
      <p class="ej">Ves el semáforo en rojo (estímulo, ojo) → el cerebro lo procesa → frenas (respuesta, músculos de la pierna).</p>`},
    {h:'2. Los órganos de los sentidos', html:`
      <div class="tabla"><table><tr><th>Sentido</th><th>Órgano</th><th>Capta</th></tr>
      <tr><td>Vista</td><td>Ojo (retina)</td><td>La luz</td></tr><tr><td>Oído</td><td>Oído (también controla el equilibrio)</td><td>Los sonidos</td></tr>
      <tr><td>Olfato</td><td>Nariz</td><td>Los olores</td></tr><tr><td>Gusto</td><td>Lengua (papilas)</td><td>Los sabores: dulce, salado, ácido, amargo, umami</td></tr>
      <tr><td>Tacto</td><td>Piel</td><td>Presión, temperatura, dolor</td></tr></table></div>
      <p class="ojo">Cuidados: no escuchar música muy alta con cascos, gafas de sol, revisiones de la vista.</p>`},
    {h:'3. El sistema nervioso', html:`
      <p>Está formado por <b>neuronas</b>, células que transmiten impulsos nerviosos.</p>
      <ul><li><b>Sistema nervioso central</b>: <b>encéfalo</b> (cerebro: pensamiento, memoria, movimientos voluntarios; cerebelo: equilibrio y coordinación; bulbo raquídeo: respiración y latido) y <b>médula espinal</b> (dentro de la columna).</li>
      <li><b>Sistema nervioso periférico</b>: los <b>nervios</b> que llevan la información del cuerpo al sistema central y las órdenes de vuelta.</li></ul>
      <p><b>Actos reflejos</b>: respuestas rápidas e involuntarias que controla la médula sin pasar por el cerebro (retirar la mano del fuego).</p>`},
    {h:'4. El sistema endocrino', html:`
      <p>Está formado por <b>glándulas</b> que fabrican <b>hormonas</b>, sustancias que viajan por la sangre y regulan el cuerpo (más lento que el sistema nervioso, pero duradero).</p>
      <ul><li><b>Hipófisis</b>: controla a las demás glándulas y el crecimiento.</li><li><b>Tiroides</b>: el metabolismo.</li>
      <li><b>Páncreas</b>: la <b>insulina</b> (controla el azúcar en sangre; su fallo causa diabetes).</li><li><b>Glándulas suprarrenales</b>: la <b>adrenalina</b> (respuesta ante el peligro).</li>
      <li><b>Ovarios y testículos</b>: hormonas sexuales (estrógenos, testosterona).</li></ul>`},
    {h:'5. Salud del sistema nervioso', html:`
      <ul><li>Dormir lo suficiente (7-9 horas) y descansar.</li><li>Evitar el alcohol y las drogas: alteran las neuronas y pueden crear adicción.</li><li>Usar casco en moto o bici: protege el encéfalo.</li><li>Cuidar la salud mental: hablar de cómo nos sentimos y pedir ayuda si la necesitamos.</li></ul>`}
  ], juego:'cie-sistema-nervioso' };

JUEGOS['mat-movimiento'] = { ambito:'cientifico', titulo:'Vectores y movimiento', preguntas:[
  {q:'¿Cuál es una magnitud vectorial?', op:['La velocidad','La masa','El tiempo','La temperatura'], ok:0, ex:'Tiene dirección y sentido.'},
  {q:'¿Cuál es una magnitud escalar?', op:['La masa','La fuerza','El desplazamiento','La velocidad'], ok:0, ex:'Solo número y unidad.'},
  {q:'El valor (longitud) de un vector es su…', op:['Módulo','Sentido','Dirección','Origen'], ok:0, ex:'Módulo.'},
  {q:'El camino que sigue un cuerpo es la…', op:['Trayectoria','Velocidad','Fuerza','Aceleración'], ok:0, ex:'Trayectoria.'},
  {q:'Una vuelta completa a una pista: desplazamiento…', op:['0','400 m','800 m','Depende'], ok:0, ex:'Vuelves al punto de partida.'},
  {q:'Fórmula de la velocidad:', op:['v = d / t','v = d · t','v = t / d','v = d + t'], ok:0, ex:'Distancia entre tiempo.'},
  {q:'La unidad de velocidad del Sistema Internacional es…', op:['m/s','km/h','m','s'], ok:0, ex:'m/s.'},
  {q:'90 km/h en m/s:', op:['25','324','90','15'], ok:0, ex:'90 : 3,6.'},
  {q:'20 m/s en km/h:', op:['72','5,6','20','200'], ok:0, ex:'20 · 3,6.'},
  {q:'125 km en 1,25 h. Velocidad:', op:['100 km/h','156 km/h','80 km/h','125 km/h'], ok:0, ex:'125 : 1,25.'},
  {q:'Tren a 250 km/h, 500 km. Tiempo:', op:['2 h','5 h','0,5 h','250 h'], ok:0, ex:'500 : 250.'},
  {q:'A 5 km/h durante 2 h recorres…', op:['10 km','2,5 km','7 km','5 km'], ok:0, ex:'5 · 2.'},
  {q:'En una gráfica posición-tiempo, una línea horizontal significa…', op:['Que está parado','Que acelera','Que va muy rápido','Que retrocede'], ok:0, ex:'No cambia de posición.'},
  {q:'Límite de velocidad en autovía en España:', op:['120 km/h','150 km/h','90 km/h','100 km/h'], ok:0, ex:'120.'},
  {q:'Límite general en ciudad (calles de dos carriles):', op:['50 km/h','80 km/h','30 km/h','70 km/h'], ok:0, ex:'50 (30 en calles de un carril).'},
  {q:'Para describir un movimiento necesitamos un…', op:['Sistema de referencia','Termómetro','Vector siempre nulo','Reloj de arena'], ok:0, ex:'Un punto fijo.'}
]};
JUEGOS['cie-sistema-nervioso'] = { ambito:'cientifico', titulo:'Sentidos, sistema nervioso y hormonas', preguntas:[
  {q:'Algo que cambia y que el cuerpo detecta es un…', op:['Estímulo','Reflejo','Nervio','Músculo'], ok:0, ex:'Estímulo.'},
  {q:'La luz se capta en la…', op:['Retina','Lengua','Piel','Cóclea'], ok:0, ex:'Del ojo.'},
  {q:'El oído también controla el…', op:['Equilibrio','Olfato','Gusto','Sueño'], ok:0, ex:'Equilibrio.'},
  {q:'El órgano del tacto es la…', op:['Piel','Lengua','Nariz','Oreja'], ok:0, ex:'Piel.'},
  {q:'Las células del sistema nervioso son las…', op:['Neuronas','Hormonas','Plaquetas','Alvéolos'], ok:0, ex:'Neuronas.'},
  {q:'El sistema nervioso central lo forman…', op:['Encéfalo y médula espinal','Nervios','Glándulas','Músculos'], ok:0, ex:'SNC.'},
  {q:'El equilibrio y la coordinación los controla el…', op:['Cerebelo','Bulbo','Tiroides','Páncreas'], ok:0, ex:'Cerebelo.'},
  {q:'La respiración y el latido los controla el…', op:['Bulbo raquídeo','Cerebro','Cerebelo','Hipófisis'], ok:0, ex:'Funciones vitales.'},
  {q:'Retirar la mano del fuego sin pensar es un…', op:['Acto reflejo','Acto voluntario','Hormona','Estímulo'], ok:0, ex:'Lo controla la médula.'},
  {q:'Las hormonas viajan por…', op:['La sangre','Los nervios','El aire','La orina'], ok:0, ex:'Sistema endocrino.'},
  {q:'La insulina la produce el…', op:['Páncreas','Hígado','Tiroides','Riñón'], ok:0, ex:'Controla el azúcar.'},
  {q:'Un fallo de la insulina provoca…', op:['Diabetes','Gripe','Miopía','Asma'], ok:0, ex:'Diabetes.'},
  {q:'La adrenalina actúa ante…', op:['El peligro','El sueño','La digestión','El frío solo'], ok:0, ex:'Lucha o huida.'},
  {q:'La glándula que controla a las demás es la…', op:['Hipófisis','Tiroides','Suprarrenal','Páncreas'], ok:0, ex:'Hipófisis.'},
  {q:'¿Qué ayuda a cuidar el sistema nervioso?', op:['Dormir bien','Beber alcohol','Ir en moto sin casco','Dormir 3 horas'], ok:0, ex:'Descanso.'}
]};

/* ===================== CLASE 17 ===================== */
TEMAS['mat-mru-mrua'] = { ambito:'cientifico', area:'Matemáticas', clase:17, titulo:'Los movimientos más fáciles: MRU y MRUA',
  intro:'Dos movimientos que aparecen en la prueba: el que va siempre a la misma velocidad (MRU) y el que acelera o frena de forma constante (MRUA).',
  apartados:[
    {h:'1. Movimiento rectilíneo uniforme (MRU)', html:`
      <p>Trayectoria <b>recta</b> y velocidad <b>constante</b> (no acelera ni frena).</p>
      <p style="text-align:center"><b>x = x₀ + v · t</b> (x₀: posición inicial)</p>
      <p class="ej">Un coche pasa por el km 10 (x₀ = 10.000 m) a 25 m/s constantes. A los 20 s estará en x = 10.000 + 25 · 20 = <b>10.500 m</b> (km 10,5).</p>
      <p class="ojo">Pon todas las medidas en las mismas unidades (metros y segundos) antes de sumar.</p>
      <p>Gráfica posición-tiempo: una <b>recta inclinada</b>. Gráfica velocidad-tiempo: una <b>recta horizontal</b>.</p>`},
    {h:'2. La aceleración', html:`
      <p>Es lo que cambia la velocidad en cada segundo.</p>
      <p style="text-align:center"><b>a = (v − v₀) / t</b> · unidad: <b>m/s²</b></p>
      <ul><li>Si la velocidad aumenta, a es <b>positiva</b>.</li><li>Si frena, a es <b>negativa</b> (deceleración).</li></ul>
      <p class="ej">Una moto pasa de 0 a 20 m/s en 5 s: a = (20 − 0) : 5 = <b>4 m/s²</b>.</p>`},
    {h:'3. Movimiento rectilíneo uniformemente acelerado (MRUA)', html:`
      <p>Trayectoria recta y aceleración constante.</p>
      <p style="text-align:center"><b>v = v₀ + a · t</b><br><b>x = x₀ + v₀ · t + ½ · a · t²</b></p>
      <p class="ej">Un coche parte del reposo (v₀ = 0) con a = 2 m/s². A los 10 s: v = 0 + 2 · 10 = <b>20 m/s</b>; ha recorrido x = ½ · 2 · 100 = <b>100 m</b>.</p>`},
    {h:'4. La caída libre', html:`
      <p>Un cuerpo que cae sin rozamiento acelera con la <b>gravedad</b>: <b>g ≈ 9,8 m/s²</b> (a veces se redondea a 10).</p>
      <p class="ej">Se deja caer una piedra desde un puente. A los 2 s: v = 9,8 · 2 = <b>19,6 m/s</b>; ha caído ½ · 9,8 · 4 = <b>19,6 m</b>.</p>
      <p class="ojo">Sin aire, una pluma y una piedra caen a la vez. Con aire, la pluma tarda más por el rozamiento.</p>`},
    {h:'5. Pasos para resolver problemas', html:`
      <ol><li>Identifica el tipo: ¿velocidad constante (MRU) o cambia (MRUA)?</li><li>Escribe los datos con sus <b>unidades</b> y pásalas al SI (m, s, m/s).</li><li>Elige la fórmula y sustituye.</li><li>Pon la unidad en el resultado.</li></ol>
      <details><summary>Practica: un tren frena de 30 m/s a 0 en 15 s. ¿Cuál es su aceleración?</summary><p>a = (0 − 30) : 15 = <b>−2 m/s²</b></p></details>`}
  ], juego:'mat-mru-mrua' };
TEMAS['mat-mru-mrua'].ficha = { ejercicios:[
  {e:'Un ciclista va a 6 m/s constantes. ¿Cuántos metros recorre en 5 minutos?', items:[], lineas:3, sol:'5 min = 300 s → 6 · 300 = 1.800 m'},
  {e:'Un coche pasa de 10 m/s a 30 m/s en 4 s. Calcula su aceleración.', items:[], lineas:2, sol:'(30 − 10) : 4 = 5 m/s²'},
  {e:'Una moto parte del reposo con a = 3 m/s². ¿Qué velocidad tiene a los 8 s? ¿Cuánto ha recorrido?', items:[], lineas:4, sol:'v = 24 m/s; x = ½ · 3 · 64 = 96 m'}
]};

TEMAS['cie-locomotor-salud'] = { ambito:'cientifico', area:'Ciencias', clase:17, titulo:'Nos movemos: el aparato locomotor · Más vale prevenir: la salud y la enfermedad',
  intro:'Huesos y músculos nos permiten movernos: cómo cuidarlos. Y la salud: tipos de enfermedades, cómo nos defendemos y la importancia de las vacunas.',
  apartados:[
    {h:'1. El esqueleto', html:`
      <p>Unos <b>206 huesos</b>. Funciones: sostener el cuerpo, proteger órganos (el cráneo protege el encéfalo, las costillas el corazón y los pulmones) y fabricar células de la sangre (médula ósea).</p>
      <p>Los huesos se unen por <b>articulaciones</b>: móviles (rodilla, codo), semimóviles (vértebras) e inmóviles (cráneo). Los <b>ligamentos</b> unen hueso con hueso.</p>`},
    {h:'2. Los músculos', html:`
      <ul><li>Más de 600 músculos. Se unen a los huesos mediante <b>tendones</b>.</li>
      <li>Funcionan por parejas: cuando uno se contrae, el otro se relaja (bíceps y tríceps).</li>
      <li>Tipos: <b>esqueléticos</b> (voluntarios), <b>liso</b> (involuntario: estómago, intestino) y <b>cardíaco</b> (el corazón).</li></ul>
      <p class="ojo">Para cuidarlos: ejercicio regular, calentar y estirar, buena postura (al sentarte, al coger pesos con las piernas flexionadas), calcio y vitamina D.</p>`},
    {h:'3. Salud y enfermedad', html:`
      <p>Según la OMS, la <b>salud</b> es el completo bienestar <b>físico, mental y social</b>, no solo no estar enfermo.</p>
      <div class="tabla"><table><tr><th>Enfermedades</th><th>Ejemplos</th></tr>
      <tr><td><b>Infecciosas</b>: las causan microbios (bacterias, virus, hongos) y se pueden contagiar</td><td>Gripe, COVID-19, tuberculosis, sarampión</td></tr>
      <tr><td><b>No infecciosas</b>: no se contagian; influyen los genes y los hábitos</td><td>Diabetes, cáncer, enfermedades del corazón, obesidad</td></tr></table></div>`},
    {h:'4. Las defensas: el sistema inmunitario', html:`
      <ul><li><b>Barreras</b>: la piel, las mucosas, las lágrimas, la saliva.</li>
      <li><b>Glóbulos blancos</b>: atacan a los microbios. Algunos fabrican <b>anticuerpos</b> y «recuerdan» al microbio para la próxima vez (memoria inmunitaria).</li></ul>
      <p><b>Vacunas</b>: contienen el microbio muerto, debilitado o una parte de él; el cuerpo aprende a defenderse sin enfermar. Previenen. Los <b>antibióticos</b> curan infecciones por <b>bacterias</b> (no sirven contra virus como la gripe o el catarro).</p>`},
    {h:'5. Hábitos saludables y prevención', html:`
      <ul><li>Alimentación equilibrada, ejercicio, dormir bien.</li><li>Lavarse las manos, higiene, vacunarse.</li><li>No fumar, evitar el alcohol y las drogas.</li><li>Sexo seguro (preservativo) para prevenir infecciones de transmisión sexual.</li><li>Revisiones médicas y no automedicarse.</li></ul>`}
  ], juego:'cie-locomotor-salud' };

JUEGOS['mat-mru-mrua'] = { ambito:'cientifico', titulo:'MRU y MRUA', preguntas:[
  {q:'En el MRU la velocidad es…', op:['Constante','Cada vez mayor','Cada vez menor','Cero'], ok:0, ex:'Uniforme.'},
  {q:'En el MRUA lo constante es…', op:['La aceleración','La velocidad','La posición','El tiempo'], ok:0, ex:'Acelera igual cada segundo.'},
  {q:'Fórmula del MRU:', op:['x = x₀ + v · t','v = v₀ + a · t','a = v / t²','x = a · t'], ok:0, ex:'Posición.'},
  {q:'Unidad de aceleración:', op:['m/s²','m/s','m','km/h'], ok:0, ex:'m/s².'},
  {q:'De 0 a 20 m/s en 5 s. Aceleración:', op:['4 m/s²','100 m/s²','25 m/s²','0,25 m/s²'], ok:0, ex:'20 : 5.'},
  {q:'Un tren frena de 30 a 0 m/s en 15 s. a =', op:['−2 m/s²','2 m/s²','−450 m/s²','15 m/s²'], ok:0, ex:'Negativa: frena.'},
  {q:'Si un cuerpo frena, su aceleración es…', op:['Negativa','Positiva','Cero','Infinita'], ok:0, ex:'Deceleración.'},
  {q:'Parte del reposo con a = 2 m/s². Velocidad a los 10 s:', op:['20 m/s','12 m/s','5 m/s','200 m/s'], ok:0, ex:'2 · 10.'},
  {q:'La aceleración de la gravedad es aproximadamente…', op:['9,8 m/s²','98 m/s²','1 m/s²','0,98 m/s²'], ok:0, ex:'g.'},
  {q:'A 6 m/s durante 300 s recorres…', op:['1.800 m','50 m','306 m','18 m'], ok:0, ex:'6 · 300.'},
  {q:'En el MRU, la gráfica velocidad-tiempo es…', op:['Una recta horizontal','Una recta inclinada','Una curva','Un punto'], ok:0, ex:'v no cambia.'},
  {q:'Sin aire, una pluma y una piedra…', op:['Caen a la vez','La piedra cae antes','La pluma no cae','La pluma cae antes'], ok:0, ex:'Sin rozamiento.'},
  {q:'Antes de aplicar las fórmulas hay que…', op:['Pasar las unidades al SI','Redondear','Sumar los datos','Dividir entre 3,6 siempre'], ok:0, ex:'m, s, m/s.'},
  {q:'Fórmula de la velocidad en el MRUA:', op:['v = v₀ + a · t','v = d · t','v = x₀ + t','v = a / t'], ok:0, ex:'Velocidad final.'}
]};
JUEGOS['cie-locomotor-salud'] = { ambito:'cientifico', titulo:'Aparato locomotor y salud', preguntas:[
  {q:'El esqueleto humano adulto tiene unos…', op:['206 huesos','50 huesos','1.000 huesos','600 huesos'], ok:0, ex:'206.'},
  {q:'El cráneo protege el…', op:['Encéfalo','Corazón','Estómago','Hígado'], ok:0, ex:'Encéfalo.'},
  {q:'Los músculos se unen a los huesos con…', op:['Tendones','Ligamentos','Nervios','Venas'], ok:0, ex:'Tendones.'},
  {q:'Los ligamentos unen…', op:['Hueso con hueso','Músculo con hueso','Nervio con músculo','Piel con hueso'], ok:0, ex:'En las articulaciones.'},
  {q:'La rodilla es una articulación…', op:['Móvil','Inmóvil','Semimóvil','Fija'], ok:0, ex:'Se mueve mucho.'},
  {q:'Bíceps y tríceps trabajan…', op:['Por parejas opuestas','A la vez contraídos','Sin conexión','Solo de noche'], ok:0, ex:'Uno se contrae, el otro se relaja.'},
  {q:'El músculo del corazón es…', op:['Cardíaco','Liso','Esquelético','Voluntario'], ok:0, ex:'Cardíaco.'},
  {q:'Para coger peso del suelo hay que…', op:['Flexionar las piernas','Doblar la espalda','Estirar las piernas','Girar el cuello'], ok:0, ex:'Proteger la espalda.'},
  {q:'Según la OMS, la salud es bienestar…', op:['Físico, mental y social','Solo físico','Solo no estar enfermo','Económico'], ok:0, ex:'Definición OMS.'},
  {q:'La gripe es una enfermedad…', op:['Infecciosa','No infecciosa','Genética','Mental'], ok:0, ex:'La causa un virus.'},
  {q:'La diabetes es una enfermedad…', op:['No infecciosa','Infecciosa','Contagiosa','Vírica'], ok:0, ex:'No se contagia.'},
  {q:'Los anticuerpos los fabrican los…', op:['Glóbulos blancos','Glóbulos rojos','Huesos','Músculos'], ok:0, ex:'Defensa.'},
  {q:'Las vacunas sirven para…', op:['Prevenir enfermedades','Curar catarros','Quitar el dolor','Adelgazar'], ok:0, ex:'Prevención.'},
  {q:'Los antibióticos sirven contra…', op:['Bacterias','Virus','Hongos de la piel siempre','Alergias'], ok:0, ex:'No contra virus.'},
  {q:'¿Cuál es un hábito saludable?', op:['Lavarse las manos','Automedicarse','Fumar','Dormir poco'], ok:0, ex:'Higiene.'}
]};

/* ===================== CLASE 18 ===================== */
TEMAS['mat-problemas-1'] = { ambito:'cientifico', area:'Matemáticas', clase:18, titulo:'Problemas tipo examen: unidades, proporcionalidad, porcentajes y geometría',
  intro:'Repaso práctico con el tipo de problemas que más caen en la prueba: cambios de unidades, reglas de tres, porcentajes, escalas y áreas.',
  apartados:[
    {h:'1. Cambios de unidades', html:`
      <div class="tabla"><table><tr><th>Magnitud</th><th>Escalera</th><th>Cada paso</th></tr>
      <tr><td>Longitud</td><td>km · hm · dam · m · dm · cm · mm</td><td>× o : 10</td></tr>
      <tr><td>Masa</td><td>kg · hg · dag · g · dg · cg · mg</td><td>× o : 10</td></tr>
      <tr><td>Capacidad</td><td>kL · hL · daL · L · dL · cL · mL</td><td>× o : 10</td></tr>
      <tr><td>Superficie</td><td>km² … m² … cm²</td><td>× o : 100</td></tr>
      <tr><td>Volumen</td><td>m³ · dm³ · cm³</td><td>× o : 1.000</td></tr></table></div>
      <p class="ej">2,5 km = 2.500 m · 750 g = 0,75 kg · 3 m² = 30.000 cm² · 1 dm³ = 1 L</p>`},
    {h:'2. Proporcionalidad: reglas de tres', html:`
      <ul><li><b>Directa</b> (más → más): 3 kg de naranjas cuestan 4,50 €; 5 kg → 4,50 · 5 / 3 = <b>7,50 €</b>.</li>
      <li><b>Inversa</b> (más → menos): 4 pintores tardan 6 días; 8 pintores → 4 · 6 / 8 = <b>3 días</b>.</li></ul>
      <p class="ojo">Pregúntate siempre: si una cantidad aumenta, ¿la otra aumenta (directa) o disminuye (inversa)?</p>`},
    {h:'3. Porcentajes', html:`
      <ul><li>Calcular el x %: multiplica por x/100. El 15 % de 80 = 80 · 0,15 = <b>12</b>.</li>
      <li><b>Descuento</b>: un abrigo de 60 € con un 20 % de descuento → 60 · 0,80 = <b>48 €</b>.</li>
      <li><b>Aumento / IVA</b>: 100 € + 21 % de IVA → 100 · 1,21 = <b>121 €</b>.</li>
      <li>¿Qué % es? 9 de 36 → 9 : 36 = 0,25 = <b>25 %</b>.</li></ul>`},
    {h:'4. Escalas y mapas', html:`
      <p>Una escala <b>1 : 50.000</b> significa que 1 cm en el mapa son 50.000 cm (500 m) en la realidad.</p>
      <p class="ej">En un mapa 1 : 200.000, Málaga y Vélez están a 15 cm → 15 · 200.000 = 3.000.000 cm = <b>30 km</b>.</p>`},
    {h:'5. Problemas mixtos', html:`
      <p class="ej">Un piso rectangular de 9 m × 7 m. El suelo nuevo cuesta 25 €/m² más un 21 % de IVA. ¿Cuánto cuesta? Área = 63 m² → 63 · 25 = 1.575 € → con IVA: 1.575 · 1,21 = <b>1.905,75 €</b>.</p>
      <p class="ej">Una receta para 4 personas lleva 300 g de arroz. ¿Y para 10? 300 · 10 / 4 = <b>750 g</b>.</p>
      <p class="ojo">Pasos: leer, subrayar datos, decidir operaciones, calcular, comprobar que el resultado tiene sentido y poner las unidades.</p>`}
  ], juego:'mat-problemas-1' };
TEMAS['mat-problemas-1'].ficha = { ejercicios:[
  {e:'Expresa en la unidad indicada:', items:['a) 3,2 km en m','b) 450 cL en L','c) 2,5 m² en cm²','d) 4.000 cm³ en L'], lineas:2, sol:'a) 3.200 m · b) 4,5 L · c) 25.000 cm² · d) 4 L'},
  {e:'5 entradas de cine cuestan 37,50 €. ¿Cuánto cuestan 8?', items:[], lineas:2, sol:'60 €'},
  {e:'6 grifos llenan un depósito en 10 horas. ¿Cuánto tardarían 4 grifos?', items:[], lineas:2, sol:'15 horas (inversa)'},
  {e:'Un móvil cuesta 320 € y lo rebajan un 15 %. ¿Cuánto pagamos?', items:[], lineas:2, sol:'320 · 0,85 = 272 €'},
  {e:'En un plano a escala 1 : 100, una habitación mide 4 cm × 3,5 cm. ¿Cuál es su superficie real?', items:[], lineas:3, sol:'4 m × 3,5 m = 14 m²'}
]};

TEMAS['cie-fuerzas-materia'] = { ambito:'cientifico', area:'Ciencias', clase:18, titulo:'¿Fuerza? ¿Y eso qué es? · La materia, un componente del Universo',
  intro:'Qué son las fuerzas y sus efectos (peso, rozamiento, leyes de Newton) y de qué está hecha la materia: átomos, elementos y la tabla periódica, y el Universo.',
  apartados:[
    {h:'1. Las fuerzas y sus efectos', html:`
      <p>Una <b>fuerza</b> es todo lo que puede <b>cambiar el movimiento</b> de un cuerpo (ponerlo en marcha, pararlo, desviarlo) o <b>deformarlo</b>. Es una magnitud vectorial y se mide en <b>newtons (N)</b>.</p>
      <ul><li>Efectos: deformaciones <b>elásticas</b> (un muelle, vuelve a su forma) o <b>plásticas</b> (la plastilina).</li>
      <li>Se mide con un <b>dinamómetro</b>.</li></ul>`},
    {h:'2. Las leyes de Newton', html:`
      <ol><li><b>Inercia</b>: un cuerpo sigue parado o moviéndose en línea recta a velocidad constante si no actúa ninguna fuerza. (Por eso nos vamos hacia delante cuando el autobús frena: ¡ponte el cinturón!).</li>
      <li><b>F = m · a</b>: cuanto más fuerza, más aceleración; cuanto más masa, menos aceleración.</li>
      <li><b>Acción y reacción</b>: si empujas algo, ese algo te empuja a ti con la misma fuerza en sentido contrario (al remar, al saltar).</li></ol>`},
    {h:'3. Peso y rozamiento', html:`
      <ul><li>La <b>masa</b> es la cantidad de materia (kg) y no cambia. El <b>peso</b> es la fuerza con que la Tierra la atrae: <b>P = m · g</b> (g = 9,8 m/s²). Una persona de 60 kg pesa 60 · 9,8 = <b>588 N</b>. En la Luna pesaría unas 6 veces menos, pero su masa sería la misma.</li>
      <li>El <b>rozamiento</b> es la fuerza que se opone al movimiento cuando dos superficies se tocan. Nos permite andar y frenar; en el hielo o con ruedas gastadas hay poco rozamiento.</li></ul>`},
    {h:'4. La materia: átomos y elementos', html:`
      <p>Toda la materia está formada por <b>átomos</b>. Un átomo tiene un <b>núcleo</b> con <b>protones</b> (carga +) y <b>neutrones</b> (sin carga), y alrededor <b>electrones</b> (carga −).</p>
      <ul><li>Un <b>elemento</b> está formado por átomos iguales: oxígeno (O), hidrógeno (H), carbono (C), hierro (Fe), oro (Au)…</li>
      <li>La <b>tabla periódica</b> ordena los elementos (Mendeléiev). Metales a la izquierda, no metales a la derecha, gases nobles en la última columna.</li>
      <li>Los átomos se unen formando <b>moléculas</b> y <b>compuestos</b>: H₂O, CO₂, NaCl (sal común).</li></ul>`},
    {h:'5. El Universo', html:`
      <ul><li>Según la teoría del <b>Big Bang</b>, el Universo surgió hace unos <b>13.800 millones de años</b> y sigue expandiéndose.</li>
      <li>Está formado por <b>galaxias</b> (la nuestra es la <b>Vía Láctea</b>), con millones de <b>estrellas</b>.</li>
      <li>El <b>Sistema Solar</b>: el Sol y 8 planetas (Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano y Neptuno), además de satélites (la Luna), asteroides y cometas.</li>
      <li>Distancias enormes: se miden en <b>años luz</b> (lo que recorre la luz en un año).</li></ul>
      <p class="ej">Desde el Observatorio de <b>Calar Alto</b> (Almería) se estudia el Universo gracias a sus cielos limpios.</p>`}
  ], juego:'cie-fuerzas-materia' };

JUEGOS['mat-problemas-1'] = { ambito:'cientifico', titulo:'Problemas tipo examen I', preguntas:[
  {q:'2,5 km son…', op:['2.500 m','250 m','25 m','25.000 m'], ok:0, ex:'× 1.000.'},
  {q:'750 g son…', op:['0,75 kg','7,5 kg','75 kg','0,075 kg'], ok:0, ex:': 1.000.'},
  {q:'3 m² son…', op:['30.000 cm²','300 cm²','3.000 cm²','30 cm²'], ok:0, ex:'× 10.000.'},
  {q:'1 dm³ son…', op:['1 L','1 mL','10 L','100 mL'], ok:0, ex:'Equivalencia clave.'},
  {q:'3 kg cuestan 4,50 €. 5 kg cuestan…', op:['7,50 €','6 €','9 €','2,70 €'], ok:0, ex:'Directa.'},
  {q:'4 pintores tardan 6 días. 8 pintores tardan…', op:['3 días','12 días','6 días','2 días'], ok:0, ex:'Inversa.'},
  {q:'Más trabajadores, menos tiempo: proporcionalidad…', op:['Inversa','Directa','Nula','Cuadrática'], ok:0, ex:'Inversa.'},
  {q:'El 15 % de 80 es…', op:['12','15','8','1,2'], ok:0, ex:'80 · 0,15.'},
  {q:'60 € con un 20 % de descuento:', op:['48 €','40 €','72 €','12 €'], ok:0, ex:'60 · 0,8.'},
  {q:'100 € + 21 % de IVA:', op:['121 €','79 €','102,1 €','210 €'], ok:0, ex:'× 1,21.'},
  {q:'9 de 36 es el…', op:['25 %','9 %','36 %','4 %'], ok:0, ex:'9/36.'},
  {q:'Escala 1 : 50.000. 1 cm en el mapa son…', op:['500 m','50 m','5 km','50 km'], ok:0, ex:'50.000 cm.'},
  {q:'Escala 1 : 200.000. 15 cm son…', op:['30 km','3 km','300 km','15 km'], ok:0, ex:'3.000.000 cm.'},
  {q:'Receta para 4: 300 g de arroz. Para 10:', op:['750 g','1.200 g','600 g','3.000 g'], ok:0, ex:'Directa.'},
  {q:'Para multiplicar por un aumento del 21 % multiplicas por…', op:['1,21','0,21','0,79','21'], ok:0, ex:'100 % + 21 %.'}
]};
JUEGOS['cie-fuerzas-materia'] = { ambito:'cientifico', titulo:'Fuerzas, materia y Universo', preguntas:[
  {q:'La fuerza se mide en…', op:['Newtons (N)','Kilogramos','Julios','Vatios'], ok:0, ex:'Newton.'},
  {q:'La fuerza se mide con un…', op:['Dinamómetro','Termómetro','Barómetro','Cronómetro'], ok:0, ex:'Dinamómetro.'},
  {q:'Un muelle que vuelve a su forma sufre una deformación…', op:['Elástica','Plástica','Permanente','Química'], ok:0, ex:'Elástica.'},
  {q:'La primera ley de Newton es la ley de la…', op:['Inercia','Gravitación','Acción y reacción','Energía'], ok:0, ex:'Inercia.'},
  {q:'La segunda ley de Newton:', op:['F = m · a','P = m · g siempre igual a 0','E = m · c²','v = d / t'], ok:0, ex:'F = ma.'},
  {q:'Al saltar desde una barca, esta se mueve hacia atrás por…', op:['Acción y reacción','Inercia','Rozamiento','Gravedad'], ok:0, ex:'Tercera ley.'},
  {q:'Una persona de 60 kg pesa en la Tierra unos…', op:['588 N','60 N','6 N','5.880 N'], ok:0, ex:'60 · 9,8.'},
  {q:'En la Luna, la masa de una persona…', op:['Es la misma','Es 6 veces menor','Es cero','Es mayor'], ok:0, ex:'Cambia el peso, no la masa.'},
  {q:'La fuerza que se opone al movimiento es el…', op:['Rozamiento','Peso','Empuje','Impulso'], ok:0, ex:'Rozamiento.'},
  {q:'Las partículas con carga positiva del átomo son los…', op:['Protones','Electrones','Neutrones','Fotones'], ok:0, ex:'En el núcleo.'},
  {q:'Las partículas con carga negativa son los…', op:['Electrones','Protones','Neutrones','Núcleos'], ok:0, ex:'Alrededor del núcleo.'},
  {q:'El símbolo del hierro es…', op:['Fe','H','Hi','F'], ok:0, ex:'Ferrum.'},
  {q:'La tabla periódica la ordenó…', op:['Mendeléiev','Newton','Darwin','Einstein'], ok:0, ex:'S. XIX.'},
  {q:'NaCl es…', op:['Sal común','Agua','Azúcar','Oxígeno'], ok:0, ex:'Cloruro de sodio.'},
  {q:'Nuestra galaxia es la…', op:['Vía Láctea','Andrómeda','Osa Mayor','Nebulosa de Orión'], ok:0, ex:'Vía Láctea.'},
  {q:'¿Cuántos planetas tiene el Sistema Solar?', op:['8','9','7','10'], ok:0, ex:'Plutón ya no cuenta.'},
  {q:'El Universo tiene unos…', op:['13.800 millones de años','4.500 millones de años','6.000 años','1 millón de años'], ok:0, ex:'Big Bang.'}
]};

/* ===================== CLASE 19 ===================== */
TEMAS['mat-vivienda-energia'] = { ambito:'cientifico', area:'Matemáticas', clase:19, titulo:'Instalaciones en la vivienda y eficiencia energética',
  intro:'Las instalaciones de una casa (luz, agua, gas, telecomunicaciones) y cómo calcular y reducir el consumo de energía: potencia, kWh y la factura de la luz.',
  apartados:[
    {h:'1. Las instalaciones de una vivienda', html:`
      <ul><li><b>Eléctrica</b>: contador, <b>cuadro general</b> (interruptor general, <b>diferencial</b> que protege a las personas de descargas, y los <b>PIA</b> o magnetotérmicos que protegen cada circuito), enchufes y puntos de luz.</li>
      <li><b>Agua</b>: agua fría y caliente (termo o caldera), y <b>desagüe</b> con sifones para que no suban los olores.</li>
      <li><b>Gas</b>: natural o butano; necesita ventilación y revisiones.</li>
      <li><b>Telecomunicaciones</b>: fibra, antena de TV, wifi. <b>Climatización</b>: aire acondicionado, bomba de calor.</li></ul>`},
    {h:'2. Potencia y energía', html:`
      <ul><li>La <b>potencia</b> (P) es la energía que consume un aparato cada segundo. Se mide en <b>vatios (W)</b> o <b>kilovatios (kW)</b>. 1 kW = 1.000 W.</li>
      <li>La <b>energía consumida</b>: <b>E = P · t</b>. En la factura se mide en <b>kilovatios hora (kWh)</b>.</li></ul>
      <p class="ej">Un horno de 2.000 W (2 kW) encendido 1,5 h: E = 2 · 1,5 = <b>3 kWh</b>. Si el kWh cuesta 0,15 €: 3 · 0,15 = <b>0,45 €</b>.</p>`},
    {h:'3. Calcular el consumo de casa', html:`
      <div class="tabla"><table><tr><th>Aparato</th><th>Potencia</th><th>Horas/día</th><th>kWh/día</th></tr>
      <tr><td>Bombilla LED</td><td>10 W</td><td>5</td><td>0,05</td></tr>
      <tr><td>Televisión</td><td>100 W</td><td>4</td><td>0,4</td></tr>
      <tr><td>Aire acondicionado</td><td>1.500 W</td><td>3</td><td>4,5</td></tr>
      <tr><td>Frigorífico</td><td>150 W</td><td>24 (a ratos, ~8 h reales)</td><td>1,2</td></tr></table></div>
      <p class="ej">Total diario ≈ 6,15 kWh → al mes (30 días) ≈ 184,5 kWh → a 0,15 €/kWh ≈ <b>27,7 €</b> de energía (sin contar la potencia contratada ni impuestos).</p>`},
    {h:'4. La factura de la luz', html:`
      <ul><li><b>Término de potencia</b>: lo que pagas por tener contratados unos kW (aunque no gastes).</li>
      <li><b>Término de energía</b>: los kWh consumidos × precio.</li>
      <li>Impuesto eléctrico, alquiler del contador e <b>IVA</b>.</li>
      <li>Tarifas con <b>horas</b> más baratas (valle: noche y fines de semana) y más caras (punta).</li></ul>
      <p class="ojo">Poner la lavadora o el lavavajillas en horas valle ahorra dinero.</p>`},
    {h:'5. Eficiencia energética', html:`
      <ul><li><b>Etiqueta energética</b>: de A (más eficiente, verde) a G (menos, rojo).</li>
      <li>Bombillas <b>LED</b>: gastan hasta un 80 % menos que las antiguas.</li>
      <li>Aislar ventanas, usar toldos y persianas, el aire acondicionado a <b>26 °C</b> en verano.</li>
      <li>No dejar aparatos en espera (stand-by), usar regletas con interruptor.</li>
      <li><b>Placas solares</b> para autoconsumo: muy rentables en Andalucía.</li></ul>`}
  ], juego:'mat-vivienda-energia' };
TEMAS['mat-vivienda-energia'].ficha = { ejercicios:[
  {e:'Una plancha de 2.200 W funciona 30 minutos. ¿Cuántos kWh consume? ¿Cuánto cuesta si el kWh vale 0,14 €?', items:[], lineas:3, sol:'2,2 kW · 0,5 h = 1,1 kWh → 0,154 € ≈ 0,15 €'},
  {e:'Cambiamos 8 bombillas de 60 W por LED de 8 W. Están encendidas 4 h al día. ¿Cuántos kWh ahorramos al mes (30 días)?', items:[], lineas:4, sol:'Ahorro por bombilla 52 W → 8 · 52 = 416 W = 0,416 kW · 4 h · 30 = 49,92 kWh'},
  {e:'¿Qué protege el diferencial del cuadro eléctrico?', items:[], lineas:2, sol:'A las personas de las descargas eléctricas (corta la corriente si hay una fuga).'}
]};

TEMAS['cie-reacciones-energia'] = { ambito:'cientifico', area:'Ciencias', clase:19, titulo:'La materia se transforma: cambios químicos · La energía',
  intro:'Diferencia entre cambios físicos y químicos, cómo es una reacción química y qué es la energía: sus formas, sus transformaciones y cómo se conserva.',
  apartados:[
    {h:'1. Cambios físicos y cambios químicos', html:`
      <ul><li><b>Cambio físico</b>: la sustancia sigue siendo la misma (cambia de forma o de estado): el hielo que se derrite, romper un papel, disolver azúcar.</li>
      <li><b>Cambio químico</b> o <b>reacción química</b>: se forman <b>sustancias nuevas</b>: quemar papel, la oxidación del hierro, cocinar un huevo, la digestión, la fermentación del vino.</li></ul>
      <p class="ojo">Pistas de un cambio químico: cambio de color, aparecen gases (burbujas), luz o calor, olor nuevo.</p>`},
    {h:'2. Las reacciones químicas', html:`
      <p>Unas sustancias iniciales (<b>reactivos</b>) se transforman en otras (<b>productos</b>). Los átomos no desaparecen: se reorganizan.</p>
      <p style="text-align:center"><b>Reactivos → Productos</b></p>
      <p class="ej">Combustión del butano: butano + oxígeno → dióxido de carbono + agua + energía.</p>
      <p><b>Ley de conservación de la masa (Lavoisier)</b>: la masa de los reactivos es igual a la de los productos. «Nada se crea ni se destruye, todo se transforma».</p>`},
    {h:'3. Reacciones importantes', html:`
      <ul><li><b>Combustión</b>: un combustible reacciona con oxígeno y desprende calor y luz (gas de la cocina, gasolina, madera).</li>
      <li><b>Oxidación</b>: el hierro se oxida (óxido) con el oxígeno y la humedad.</li>
      <li><b>Fotosíntesis</b>: CO₂ + agua + luz → glucosa + oxígeno (en las plantas).</li>
      <li><b>Respiración celular</b>: glucosa + oxígeno → CO₂ + agua + energía.</li>
      <li><b>Ácidos y bases</b>: el limón y el vinagre son ácidos; la lejía, una base. Se mide con el <b>pH</b> (menor de 7 ácido, 7 neutro, mayor de 7 básico).</li></ul>`},
    {h:'4. La energía y sus formas', html:`
      <p>La <b>energía</b> es la capacidad de producir cambios o realizar un trabajo. Se mide en <b>julios (J)</b> (y en kWh o calorías).</p>
      <div class="tabla"><table><tr><th>Forma</th><th>Ejemplo</th></tr>
      <tr><td>Cinética (movimiento)</td><td>Un coche en marcha, el viento</td></tr>
      <tr><td>Potencial (altura)</td><td>El agua de un embalse</td></tr>
      <tr><td>Térmica (calor)</td><td>Una estufa</td></tr>
      <tr><td>Eléctrica</td><td>La corriente de un enchufe</td></tr>
      <tr><td>Química</td><td>La gasolina, los alimentos, una pila</td></tr>
      <tr><td>Luminosa / radiante</td><td>La luz del sol</td></tr>
      <tr><td>Nuclear</td><td>El núcleo de los átomos (uranio)</td></tr></table></div>`},
    {h:'5. La energía se transforma y se conserva', html:`
      <p><b>Principio de conservación de la energía</b>: la energía no se crea ni se destruye, solo se <b>transforma</b> de una forma en otra.</p>
      <p class="ej">En un embalse: energía potencial del agua → cinética al caer → eléctrica en la turbina → luz y calor en tu casa.</p>
      <p>Pero en cada transformación una parte se «pierde» como calor que no aprovechamos: por eso hablamos de <b>rendimiento</b> y <b>eficiencia</b>.</p>`}
  ], juego:'cie-reacciones-energia' };

JUEGOS['mat-vivienda-energia'] = { ambito:'cientifico', titulo:'Vivienda y eficiencia energética', preguntas:[
  {q:'La potencia se mide en…', op:['Vatios (W)','Kilovatios hora','Voltios','Litros'], ok:0, ex:'W o kW.'},
  {q:'La energía de la factura se mide en…', op:['kWh','kW','W','julios por segundo'], ok:0, ex:'kWh.'},
  {q:'1 kW son…', op:['1.000 W','100 W','10 W','10.000 W'], ok:0, ex:'Kilo = 1.000.'},
  {q:'Fórmula de la energía consumida:', op:['E = P · t','E = P / t','E = t / P','E = P + t'], ok:0, ex:'Potencia por tiempo.'},
  {q:'Un horno de 2 kW durante 1,5 h consume…', op:['3 kWh','1,33 kWh','0,75 kWh','30 kWh'], ok:0, ex:'2 · 1,5.'},
  {q:'3 kWh a 0,15 €/kWh cuestan…', op:['0,45 €','4,5 €','0,05 €','45 €'], ok:0, ex:'3 · 0,15.'},
  {q:'El elemento que protege a las personas de descargas es el…', op:['Diferencial','Contador','Enchufe','Termo'], ok:0, ex:'Corta si hay fuga.'},
  {q:'Los PIA (magnetotérmicos) protegen…', op:['Cada circuito de sobrecargas','A las personas del agua','El gas','La fibra óptica'], ok:0, ex:'Saltan si hay demasiado consumo.'},
  {q:'La etiqueta energética más eficiente es la…', op:['A','G','D','F'], ok:0, ex:'Verde.'},
  {q:'Las bombillas LED gastan…', op:['Mucho menos que las antiguas','Más','Lo mismo','Solo de día'], ok:0, ex:'Hasta un 80 % menos.'},
  {q:'Temperatura recomendada del aire acondicionado en verano:', op:['26 °C','18 °C','16 °C','30 °C'], ok:0, ex:'Ahorro.'},
  {q:'Las horas más baratas de la luz se llaman…', op:['Valle','Punta','Llano alto','Pico'], ok:0, ex:'Noche y fines de semana.'},
  {q:'Lo que pagas por tener contratados unos kW es el término de…', op:['Potencia','Energía','IVA','Contador'], ok:0, ex:'Aunque no consumas.'},
  {q:'El sifón del desagüe sirve para…', op:['Evitar malos olores','Calentar el agua','Ahorrar luz','Medir el agua'], ok:0, ex:'Cierre de agua.'},
  {q:'Dejar aparatos en stand-by…', op:['Gasta energía','No gasta nada','Ahorra','Los arregla'], ok:0, ex:'Consumo fantasma.'}
]};
JUEGOS['cie-reacciones-energia'] = { ambito:'cientifico', titulo:'Cambios químicos y energía', preguntas:[
  {q:'Derretir hielo es un cambio…', op:['Físico','Químico','Nuclear','Biológico'], ok:0, ex:'Sigue siendo agua.'},
  {q:'Quemar papel es un cambio…', op:['Químico','Físico','De estado','Mecánico'], ok:0, ex:'Se forman sustancias nuevas.'},
  {q:'¿Cuál es un cambio químico?', op:['La oxidación del hierro','Romper un vaso','Disolver azúcar','Evaporar agua'], ok:0, ex:'Óxido.'},
  {q:'Las sustancias iniciales de una reacción son los…', op:['Reactivos','Productos','Catalizadores','Elementos'], ok:0, ex:'Reactivos → productos.'},
  {q:'«Nada se crea ni se destruye, todo se transforma» es de…', op:['Lavoisier','Newton','Darwin','Mendel'], ok:0, ex:'Conservación de la masa.'},
  {q:'En la combustión se necesita…', op:['Oxígeno','Nitrógeno','Agua','Sal'], ok:0, ex:'Comburente.'},
  {q:'La fotosíntesis produce…', op:['Glucosa y oxígeno','CO₂ y agua','Solo agua','Sal'], ok:0, ex:'En las plantas.'},
  {q:'El vinagre es…', op:['Un ácido','Una base','Neutro','Un metal'], ok:0, ex:'pH menor que 7.'},
  {q:'Un pH de 7 es…', op:['Neutro','Ácido','Básico','Imposible'], ok:0, ex:'Como el agua pura.'},
  {q:'La energía se mide en el SI en…', op:['Julios','Vatios','Newtons','Metros'], ok:0, ex:'J.'},
  {q:'Un coche en marcha tiene energía…', op:['Cinética','Potencial','Nuclear','Luminosa'], ok:0, ex:'Movimiento.'},
  {q:'El agua de un embalse tiene energía…', op:['Potencial','Cinética','Química','Eléctrica'], ok:0, ex:'Por la altura.'},
  {q:'Los alimentos y la gasolina tienen energía…', op:['Química','Cinética','Eléctrica','Nuclear'], ok:0, ex:'Química.'},
  {q:'La energía no se crea ni se destruye, solo se…', op:['Transforma','Pierde','Gasta','Destruye'], ok:0, ex:'Conservación.'},
  {q:'En una central hidroeléctrica, la energía final es…', op:['Eléctrica','Química','Nuclear','Sonora'], ok:0, ex:'Turbina y generador.'}
]};

/* ===================== CLASE 20 ===================== */
TEMAS['mat-finanzas'] = { ambito:'cientifico', area:'Matemáticas', clase:20, titulo:'Gestión de gastos, presupuesto y productos financieros',
  intro:'Matemáticas para el bolsillo: hacer un presupuesto, calcular intereses y entender préstamos, tarjetas y ahorro.',
  apartados:[
    {h:'1. El presupuesto personal', html:`
      <p>Un <b>presupuesto</b> compara los <b>ingresos</b> (sueldo, ayudas) con los <b>gastos</b> de un mes.</p>
      <ul><li><b>Gastos fijos</b>: siempre iguales (alquiler, móvil, transporte).</li>
      <li><b>Gastos variables</b>: cambian (comida, ropa, ocio, luz).</li></ul>
      <p class="ej">Ingresos 1.100 €. Gastos: alquiler 450, comida 250, transporte 40, móvil 20, luz y agua 60, ocio 100 → total 920 € → ahorro = <b>180 €</b> (≈ 16 %).</p>
      <p class="ojo">Una regla orientativa: 50 % necesidades, 30 % deseos, 20 % ahorro.</p>`},
    {h:'2. El interés simple', html:`
      <p style="text-align:center"><b>I = C · r · t</b> (C: capital; r: tanto por uno anual; t: años)</p>
      <p class="ej">Depositas 2.000 € al 3 % anual durante 2 años: I = 2.000 · 0,03 · 2 = <b>120 €</b>. Al final tienes 2.120 €.</p>`},
    {h:'3. El interés compuesto', html:`
      <p>Los intereses de cada año se suman al capital y también generan intereses.</p>
      <p style="text-align:center"><b>C<sub>final</sub> = C · (1 + r)<sup>t</sup></b></p>
      <p class="ej">1.000 € al 5 % durante 3 años: 1.000 · 1,05³ ≈ <b>1.157,63 €</b> (con interés simple serían 1.150 €).</p>`},
    {h:'4. Préstamos, tarjetas y TAE', html:`
      <ul><li><b>Préstamo</b>: el banco te deja dinero y lo devuelves en <b>cuotas</b> con intereses. Cuanto más largo el plazo, menos cuota pero más intereses en total.</li>
      <li><b>Hipoteca</b>: préstamo para comprar una vivienda.</li>
      <li><b>Tarjeta de débito</b>: paga con tu dinero. <b>De crédito</b>: el banco adelanta el dinero (cuidado con el pago aplazado).</li>
      <li>La <b>TAE</b> (tasa anual equivalente) incluye intereses y comisiones: sirve para comparar ofertas. Cuanto más baja, mejor para quien pide prestado.</li></ul>
      <p class="ej">Un móvil de 600 € a pagar en 12 cuotas de 55 € → pagas 660 €: <b>60 €</b> de más (10 %).</p>`},
    {h:'5. Consumo responsable', html:`
      <ul><li>Compara precios por unidad (€/kg, €/L): el paquete grande no siempre es más barato.</li>
      <li>Calcula descuentos y ofertas: «3 × 2» es un 33 % de descuento.</li>
      <li>Revisa facturas y contratos; guarda los tiques.</li>
      <li>Fondo de emergencia: intenta ahorrar algo cada mes.</li></ul>`}
  ], juego:'mat-finanzas' };
TEMAS['mat-finanzas'].ficha = { ejercicios:[
  {e:'Haz el presupuesto: ingresos 950 €; alquiler compartido 300, comida 220, transporte 35, móvil 15, ocio 120, otros 60. ¿Cuánto ahorras? ¿Qué porcentaje es?', items:[], lineas:4, sol:'Gastos 750 € → ahorro 200 € ≈ 21 %'},
  {e:'Calcula el interés simple de 3.000 € al 2 % durante 4 años.', items:[], lineas:2, sol:'3.000 · 0,02 · 4 = 240 €'},
  {e:'Un televisor cuesta 450 € al contado o 10 cuotas de 49 €. ¿Cuánto pagas de más con las cuotas?', items:[], lineas:2, sol:'490 − 450 = 40 €'},
  {e:'Aceite: botella de 1 L a 8,50 € o garrafa de 5 L a 40 €. ¿Cuál sale más barato por litro?', items:[], lineas:2, sol:'Garrafa: 8 €/L (más barata)'}
]};

TEMAS['cie-energia-circuitos'] = { ambito:'cientifico', area:'Ciencias', clase:20, titulo:'La energía se transforma: máquinas, centrales eléctricas y circuitos neumáticos e hidráulicos',
  intro:'Cómo se produce la electricidad que llega a casa, qué hacen las máquinas y cómo funcionan los sistemas que usan aire o líquidos a presión.',
  apartados:[
    {h:'1. Trabajo y potencia', html:`
      <ul><li><b>Trabajo</b>: cuando una fuerza mueve un cuerpo. <b>W = F · d</b> (julios).</li>
      <li><b>Potencia</b>: trabajo hecho cada segundo. <b>P = W / t</b> (vatios).</li></ul>
      <p class="ej">Subir una caja con una fuerza de 200 N a 3 m de altura: W = 200 · 3 = <b>600 J</b>. Si tardas 4 s: P = 600 / 4 = <b>150 W</b>.</p>`},
    {h:'2. Las máquinas simples', html:`
      <ul><li><b>Palanca</b>: una barra que gira sobre un punto de apoyo (tijeras, balancín, carretilla). <b>Ley de la palanca</b>: F · d₁ = R · d₂.</li>
      <li><b>Polea</b>: rueda con una cuerda para subir pesos (pozos, grúas).</li>
      <li><b>Plano inclinado</b>: una rampa; cuesta menos fuerza pero se recorre más distancia.</li></ul>`},
    {h:'3. Las centrales eléctricas', html:`
      <p>Casi todas funcionan igual: algo hace girar una <b>turbina</b> que mueve un <b>alternador</b> (generador) y produce electricidad.</p>
      <ul><li><b>Térmica</b>: quema carbón, gas o fuel para hacer vapor.</li><li><b>Nuclear</b>: el calor de la fisión del uranio.</li><li><b>Hidroeléctrica</b>: la caída del agua.</li><li><b>Eólica</b>: el viento mueve las aspas.</li><li><b>Solar fotovoltaica</b>: no tiene turbina: las placas convierten la luz en electricidad directamente. <b>Termosolar</b>: espejos concentran el sol para hacer vapor (Sanlúcar la Mayor, Sevilla).</li></ul>
      <p>La electricidad se transporta en <b>alta tensión</b> por torres y se reduce en <b>transformadores</b> hasta los 230 V de casa.</p>`},
    {h:'4. Circuitos neumáticos e hidráulicos', html:`
      <ul><li><b>Neumáticos</b>: usan <b>aire comprimido</b>: puertas de autobús, martillos neumáticos, frenos de camión, herramientas de taller.</li>
      <li><b>Hidráulicos</b>: usan <b>líquidos</b> (aceite) a presión: frenos de coche, gatos hidráulicos, excavadoras, sillas de peluquería.</li>
      <li>Elementos: <b>compresor o bomba</b> (genera la presión), <b>tuberías</b>, <b>válvulas</b> (controlan el paso) y <b>cilindros</b> (hacen el movimiento).</li></ul>
      <p><b>Principio de Pascal</b>: la presión en un líquido se transmite igual en todas direcciones. Por eso con poca fuerza en un émbolo pequeño se levanta un coche con el émbolo grande.</p>`},
    {h:'5. La presión', html:`
      <p><b>Presión = fuerza / superficie</b> (P = F / S), en <b>pascales (Pa)</b>.</p>
      <p class="ej">Un cuchillo afilado corta mejor porque la misma fuerza se reparte en menos superficie: más presión. Las raquetas de nieve reparten el peso en más superficie: menos presión y no te hundes.</p>
      <p>La <b>presión atmosférica</b> se mide con el barómetro; a nivel del mar es de unos 1.013 hPa.</p>`}
  ], juego:'cie-energia-circuitos' };

JUEGOS['mat-finanzas'] = { ambito:'cientifico', titulo:'Gastos y productos financieros', preguntas:[
  {q:'El alquiler es un gasto…', op:['Fijo','Variable','Extraordinario','Opcional'], ok:0, ex:'Siempre igual.'},
  {q:'La comida es un gasto…', op:['Variable','Fijo','Nulo','Financiero'], ok:0, ex:'Cambia cada mes.'},
  {q:'Ingresos 1.100 €, gastos 920 €. Ahorro:', op:['180 €','2.020 €','920 €','80 €'], ok:0, ex:'Resta.'},
  {q:'Fórmula del interés simple:', op:['I = C · r · t','I = C + r + t','I = C / t','I = C · (1 + r)ᵗ'], ok:0, ex:'Capital por rédito por tiempo.'},
  {q:'2.000 € al 3 % durante 2 años (simple):', op:['120 €','60 €','6.000 €','1.200 €'], ok:0, ex:'2.000 · 0,03 · 2.'},
  {q:'En el interés compuesto, los intereses…', op:['Se suman al capital y generan más intereses','Se pierden','Se pagan al banco','No existen'], ok:0, ex:'Interés sobre interés.'},
  {q:'La TAE sirve para…', op:['Comparar el coste real de ofertas','Calcular el IVA','Medir la inflación','Pagar impuestos'], ok:0, ex:'Incluye comisiones.'},
  {q:'Un préstamo para comprar casa es una…', op:['Hipoteca','Nómina','Transferencia','Factura'], ok:0, ex:'Hipoteca.'},
  {q:'La tarjeta que paga con tu propio dinero es la de…', op:['Débito','Crédito','Regalo','Fidelización'], ok:0, ex:'Débito.'},
  {q:'600 € en 12 cuotas de 55 €. Pagas de más:', op:['60 €','55 €','12 €','660 €'], ok:0, ex:'660 − 600.'},
  {q:'Un «3 × 2» equivale a un descuento de aproximadamente…', op:['33 %','50 %','30 %','66 %'], ok:0, ex:'Pagas 2 de 3.'},
  {q:'Garrafa de 5 L a 40 €. Precio por litro:', op:['8 €','5 €','40 €','4 €'], ok:0, ex:'40 : 5.'},
  {q:'Más plazo en un préstamo significa…', op:['Menos cuota pero más intereses totales','Menos intereses','Cuota más alta','Ningún cambio'], ok:0, ex:'Ojo.'},
  {q:'1.000 € al 5 % compuesto 1 año:', op:['1.050 €','1.500 €','1.005 €','1.100 €'], ok:0, ex:'1.000 · 1,05.'}
]};
JUEGOS['cie-energia-circuitos'] = { ambito:'cientifico', titulo:'Máquinas, centrales y circuitos', preguntas:[
  {q:'Fórmula del trabajo:', op:['W = F · d','W = F / d','W = m · g','W = P · d'], ok:0, ex:'Fuerza por distancia.'},
  {q:'El trabajo se mide en…', op:['Julios','Vatios','Newtons','Pascales'], ok:0, ex:'J.'},
  {q:'La potencia se mide en…', op:['Vatios','Julios','Newtons','Metros'], ok:0, ex:'W.'},
  {q:'600 J en 4 s. Potencia:', op:['150 W','2.400 W','604 W','0,15 W'], ok:0, ex:'600 / 4.'},
  {q:'Las tijeras son un tipo de…', op:['Palanca','Polea','Plano inclinado','Rueda'], ok:0, ex:'Palanca.'},
  {q:'Una rampa es un…', op:['Plano inclinado','Polea','Engranaje','Muelle'], ok:0, ex:'Menos fuerza, más distancia.'},
  {q:'En casi todas las centrales, una turbina mueve un…', op:['Alternador','Transformador','Panel solar','Cable'], ok:0, ex:'Generador.'},
  {q:'¿Qué central NO usa turbina?', op:['Solar fotovoltaica','Eólica','Hidroeléctrica','Nuclear'], ok:0, ex:'Convierte la luz directamente.'},
  {q:'La electricidad llega a casa a unos…', op:['230 V','12 V','10.000 V','1 V'], ok:0, ex:'Tras los transformadores.'},
  {q:'Los circuitos neumáticos usan…', op:['Aire comprimido','Aceite','Agua del grifo','Electricidad solo'], ok:0, ex:'Neumático = aire.'},
  {q:'Los frenos del coche son un sistema…', op:['Hidráulico','Neumático','Eólico','Solar'], ok:0, ex:'Líquido de frenos.'},
  {q:'El principio de Pascal trata de…', op:['La presión en los líquidos','La inercia','La gravedad','La luz'], ok:0, ex:'Se transmite igual.'},
  {q:'Fórmula de la presión:', op:['P = F / S','P = F · S','P = m · a','P = W / t'], ok:0, ex:'Fuerza entre superficie.'},
  {q:'Un cuchillo afilado corta mejor porque…', op:['Hay más presión','Hay menos fuerza','Pesa más','Es más largo'], ok:0, ex:'Menos superficie.'},
  {q:'La central termosolar de Sanlúcar la Mayor está en…', op:['Sevilla','Málaga','Almería','Huelva'], ok:0, ex:'Espejos y torre.'}
]};

/* ===================== CLASE 21 ===================== */
TEMAS['mat-problemas-2'] = { ambito:'cientifico', area:'Matemáticas', clase:21, titulo:'Repaso de problemas tipo examen',
  intro:'Un repaso de todo el bloque de Matemáticas con problemas como los del examen: números, ecuaciones, geometría, estadística, movimiento y economía.',
  apartados:[
    {h:'1. Números y operaciones', html:`
      <ul><li><b>Prioridad</b>: paréntesis → potencias y raíces → multiplicaciones y divisiones → sumas y restas.</li>
      <li><b>Fracciones</b>: para sumar, común denominador; para multiplicar, en línea; para dividir, en cruz.</li>
      <li><b>Notación científica</b>: 3.500.000 = 3,5 · 10⁶ · 0,0004 = 4 · 10⁻⁴.</li></ul>
      <p class="ej">3 + 4 · (6 − 2)² = 3 + 4 · 16 = 3 + 64 = <b>67</b>.</p>`},
    {h:'2. Ecuaciones y sistemas', html:`
      <p class="ej">5x − 3 = 2x + 9 → 3x = 12 → <b>x = 4</b>.</p>
      <p class="ej">x + y = 30 ; x − y = 4 → 2x = 34 → x = 17, y = 13.</p>
      <p class="ojo">En los problemas: define x, plantea, resuelve, responde con una frase y comprueba.</p>`},
    {h:'3. Geometría', html:`
      <ul><li>Pitágoras: h² = a² + b².</li><li>Áreas: rectángulo b · h; triángulo b · h / 2; círculo π · r².</li><li>Volúmenes: ortoedro l · a · h; cilindro π · r² · h. 1 dm³ = 1 L.</li></ul>
      <p class="ej">Un depósito cilíndrico de radio 1 m y altura 2 m: V = 3,14 · 1 · 2 = 6,28 m³ = <b>6.280 L</b>.</p>`},
    {h:'4. Estadística, probabilidad y movimiento', html:`
      <ul><li>Media (suma : n), mediana (centro), moda (más repetido).</li><li>Probabilidad = favorables / posibles.</li><li>v = d / t · de km/h a m/s, entre 3,6.</li></ul>
      <p class="ej">Notas 4, 6, 6, 7, 9 → media 6,4; mediana 6; moda 6.</p>`},
    {h:'5. Proporcionalidad y economía', html:`
      <ul><li>Regla de tres directa e inversa.</li><li>Porcentajes: descuento × (1 − %), aumento × (1 + %).</li><li>Interés simple I = C · r · t · Energía E = P · t (kWh).</li></ul>
      <p class="ej">Un ordenador de 700 € con un 15 % de descuento y luego el 21 % de IVA: 700 · 0,85 · 1,21 = <b>719,95 €</b>.</p>
      <p class="ojo">Consejo de examen: escribe siempre la fórmula, sustituye y pon unidades; aunque te equivoques en una cuenta, el planteamiento puntúa.</p>`}
  ], juego:'mat-problemas-2' };
TEMAS['mat-problemas-2'].ficha = { ejercicios:[
  {e:'Calcula: 2 · (5 − 3)³ − 12 : 4', items:[], lineas:2, sol:'2 · 8 − 3 = 13'},
  {e:'Resuelve: 3(x − 2) = x + 8', items:[], lineas:3, sol:'3x − 6 = x + 8 → 2x = 14 → x = 7'},
  {e:'Una escalera de 10 m apoyada en una pared con el pie a 6 m. ¿A qué altura llega?', items:[], lineas:3, sol:'√(100 − 36) = 8 m'},
  {e:'Un coche recorre 180 km en 2 h 15 min. ¿Cuál es su velocidad media en km/h?', items:[], lineas:3, sol:'2,25 h → 180 : 2,25 = 80 km/h'},
  {e:'Las temperaturas de una semana fueron 18, 20, 21, 19, 22, 20 y 20 °C. Calcula media, mediana y moda.', items:[], lineas:3, sol:'Media 20 °C · mediana 20 °C · moda 20 °C'}
]};

TEMAS['cie-electricidad-tic'] = { ambito:'cientifico', area:'Ciencias', clase:21, titulo:'Electricidad y electrónica, telecomunicaciones, robótica y servicios TIC',
  intro:'Cómo funciona un circuito eléctrico, la ley de Ohm, los componentes electrónicos, cómo viaja la información y qué son la robótica y los servicios digitales que usamos cada día.',
  apartados:[
    {h:'1. El circuito eléctrico', html:`
      <p>Un circuito es un camino cerrado por donde circulan los <b>electrones</b>. Elementos:</p>
      <ul><li><b>Generador</b> (pila, batería, enchufe): da la energía.</li><li><b>Conductores</b> (cables de cobre).</li><li><b>Receptores</b>: transforman la electricidad (bombilla → luz, motor → movimiento, resistencia → calor).</li><li><b>Elementos de control</b>: interruptor, pulsador, conmutador.</li><li><b>Protección</b>: fusibles, diferencial.</li></ul>
      <p>En <b>serie</b>: uno detrás de otro (si se funde una bombilla, se apagan todas). En <b>paralelo</b>: cada uno en su rama (como en casa: si se funde una, las otras siguen).</p>`},
    {h:'2. Magnitudes y ley de Ohm', html:`
      <div class="tabla"><table><tr><th>Magnitud</th><th>Unidad</th><th>Se mide con</th></tr>
      <tr><td>Voltaje o tensión (V)</td><td>Voltio (V)</td><td>Voltímetro</td></tr>
      <tr><td>Intensidad (I)</td><td>Amperio (A)</td><td>Amperímetro</td></tr>
      <tr><td>Resistencia (R)</td><td>Ohmio (Ω)</td><td>Óhmetro</td></tr></table></div>
      <p style="text-align:center"><b>Ley de Ohm: V = I · R</b> · Potencia: <b>P = V · I</b></p>
      <p class="ej">Una bombilla de 230 V por la que pasan 0,5 A: R = 230 / 0,5 = <b>460 Ω</b>; P = 230 · 0,5 = <b>115 W</b>.</p>`},
    {h:'3. La electrónica', html:`
      <ul><li><b>Resistencias</b>: limitan la corriente.</li><li><b>Diodos</b> y <b>LED</b>: dejan pasar la corriente en un solo sentido (el LED además da luz).</li><li><b>Condensadores</b>: almacenan carga.</li><li><b>Transistores</b>: interruptores o amplificadores; la base de los <b>chips</b> y los ordenadores.</li></ul>
      <p>Electrónica <b>analógica</b> (valores continuos) y <b>digital</b> (solo 0 y 1: el lenguaje de los ordenadores, <b>bits</b>).</p>`},
    {h:'4. Telecomunicaciones y robótica', html:`
      <ul><li>La información viaja por <b>cable</b> (cobre, <b>fibra óptica</b> con luz) o sin cables mediante <b>ondas</b> (radio, TV, <b>wifi</b>, <b>bluetooth</b>, <b>móvil 4G/5G</b>, satélites y <b>GPS</b>).</li>
      <li>Un <b>robot</b> es una máquina programable con <b>sensores</b> (captan información: luz, distancia, temperatura), un <b>controlador</b> (el «cerebro», un programa) y <b>actuadores</b> (motores, luces). Ejemplos: robots aspiradores, brazos robóticos en fábricas, drones.</li>
      <li>La <b>inteligencia artificial</b> permite a las máquinas aprender de datos (asistentes de voz, traductores, chatbots).</li></ul>`},
    {h:'5. Servicios TIC y seguridad', html:`
      <ul><li><b>Internet</b>: red mundial de redes. Servicios: web, correo electrónico, mensajería, videollamadas, <b>almacenamiento en la nube</b>, banca online, <b>administración electrónica</b> (cita previa, certificado digital, Cl@ve, SEPE).</li>
      <li><b>Seguridad</b>: contraseñas largas y distintas, verificación en dos pasos, no abrir enlaces sospechosos (<b>phishing</b>), actualizar el sistema, copias de seguridad.</li>
      <li><b>Huella digital</b> y privacidad: lo que publicas en redes puede verlo cualquiera, también una empresa que te va a contratar.</li></ul>`}
  ], juego:'cie-electricidad-tic' };

JUEGOS['mat-problemas-2'] = { ambito:'cientifico', titulo:'Repaso final de Matemáticas', preguntas:[
  {q:'3 + 4 · 2 =', op:['11','14','10','24'], ok:0, ex:'Primero la multiplicación.'},
  {q:'(6 − 2)² =', op:['16','8','32','4'], ok:0, ex:'4².'},
  {q:'3.500.000 en notación científica:', op:['3,5 · 10⁶','35 · 10⁵','3,5 · 10⁵','0,35 · 10⁷'], ok:0, ex:'6 cifras.'},
  {q:'1/2 + 1/4 =', op:['3/4','2/6','1/6','2/4'], ok:0, ex:'2/4 + 1/4.'},
  {q:'5x − 3 = 2x + 9 → x =', op:['4','2','6','12'], ok:0, ex:'3x = 12.'},
  {q:'x + y = 30 ; x − y = 4 → x =', op:['17','13','15','34'], ok:0, ex:'2x = 34.'},
  {q:'Catetos 6 y 8. Hipotenusa:', op:['10','14','12','48'], ok:0, ex:'√100.'},
  {q:'Área de un círculo de radio 2 (π ≈ 3,14):', op:['12,56','6,28','4','25,12'], ok:0, ex:'3,14 · 4.'},
  {q:'6,28 m³ son…', op:['6.280 L','628 L','62,8 L','62.800 L'], ok:0, ex:'× 1.000.'},
  {q:'Media de 4, 6, 6, 7, 9:', op:['6,4','6','7','32'], ok:0, ex:'32 : 5.'},
  {q:'P(sacar un 1 o un 2 con un dado):', op:['1/3','1/6','1/2','2'], ok:0, ex:'2/6.'},
  {q:'180 km en 2,25 h:', op:['80 km/h','90 km/h','405 km/h','75 km/h'], ok:0, ex:'180 : 2,25.'},
  {q:'700 € con un 15 % de descuento:', op:['595 €','685 €','105 €','805 €'], ok:0, ex:'700 · 0,85.'},
  {q:'Interés simple de 1.000 € al 4 % en 3 años:', op:['120 €','40 €','1.120 €','12 €'], ok:0, ex:'1.000 · 0,04 · 3.'},
  {q:'Un aparato de 1,5 kW durante 2 h consume…', op:['3 kWh','0,75 kWh','1,5 kWh','30 kWh'], ok:0, ex:'E = P · t.'}
]};
JUEGOS['cie-electricidad-tic'] = { ambito:'cientifico', titulo:'Electricidad, electrónica y TIC', preguntas:[
  {q:'El elemento que da energía a un circuito es el…', op:['Generador','Receptor','Interruptor','Cable'], ok:0, ex:'Pila, batería.'},
  {q:'Una bombilla es un…', op:['Receptor','Generador','Conductor','Fusible'], ok:0, ex:'Transforma en luz.'},
  {q:'En casa los enchufes están conectados en…', op:['Paralelo','Serie','Ninguno','Espiral'], ok:0, ex:'Si uno falla, los demás siguen.'},
  {q:'La intensidad se mide en…', op:['Amperios','Voltios','Ohmios','Vatios'], ok:0, ex:'A.'},
  {q:'La resistencia se mide en…', op:['Ohmios','Amperios','Voltios','Julios'], ok:0, ex:'Ω.'},
  {q:'Ley de Ohm:', op:['V = I · R','V = I / R','P = V / I','R = V · I'], ok:0, ex:'Ohm.'},
  {q:'230 V y 0,5 A. Potencia:', op:['115 W','460 W','230 W','0,5 W'], ok:0, ex:'P = V · I.'},
  {q:'El voltaje se mide con un…', op:['Voltímetro','Amperímetro','Termómetro','Barómetro'], ok:0, ex:'Voltímetro.'},
  {q:'Un LED es un tipo de…', op:['Diodo','Condensador','Motor','Fusible'], ok:0, ex:'Diodo emisor de luz.'},
  {q:'La base de los chips son los…', op:['Transistores','Fusibles','Cables','Imanes'], ok:0, ex:'Transistores.'},
  {q:'La electrónica digital trabaja con…', op:['0 y 1','Valores continuos','Solo luz','Solo sonido'], ok:0, ex:'Bits.'},
  {q:'La fibra óptica transmite la información con…', op:['Luz','Sonido','Agua','Calor'], ok:0, ex:'Pulsos de luz.'},
  {q:'Las partes de un robot que captan información son los…', op:['Sensores','Actuadores','Motores','Cables'], ok:0, ex:'Sensores.'},
  {q:'Un correo falso para robar tus datos es…', op:['Phishing','Wifi','Bluetooth','Spam legal'], ok:0, ex:'Phishing.'},
  {q:'Para proteger tus cuentas conviene…', op:['Verificación en dos pasos','Usar «1234»','La misma contraseña en todo','Compartir la contraseña'], ok:0, ex:'Seguridad.'}
]};
