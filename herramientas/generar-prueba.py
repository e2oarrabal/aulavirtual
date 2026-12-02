#!/usr/bin/env python3
"""Genera prueba/index.html (versión con usuarios) a partir de index.html (aula pública).
Úsalo SIEMPRE después de cambiar index.html (agenda, temas, diseño…), para que la versión de prueba no se quede atrás:
    python3 herramientas/generar-prueba.py
Mantiene las versiones (?v=) de config.js y cuentas.js que ya tenga prueba/index.html."""
import re, sys, os
raiz = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pub = open(os.path.join(raiz, 'index.html'), encoding='utf-8').read()
ant = open(os.path.join(raiz, 'prueba', 'index.html'), encoding='utf-8').read()
v = (re.search(r'cuentas\.js\?v=(\d+)', ant) or [None, '1'])[1]
s = pub
# cabecera: sin manifest ni iconos de app; noindex
i = s.index('<meta name="theme-color"'); j = s.index('\n', s.index('<meta name="description"', i)) + 1
s = s[:i] + '<meta name="theme-color" content="#EF7D00">\n<meta name="robots" content="noindex, nofollow">\n<link rel="icon" type="image/png" href="../icons/favicon-48.png">\n' + s[j:]
# scripts de Firebase y de cuentas antes de la app
m = '<script>\n/* ===== ICONOS'
assert s.count(m) == 1
fb = 'https://www.gstatic.com/firebasejs/10.14.1/'
inj = ''.join(f'<script src="{fb}firebase-{x}-compat.js"></script>\n' for x in ['app', 'auth', 'firestore', 'messaging'])
inj += f'<script src="config.js?v={v}"></script>\n<script src="cuentas.js?v={v}"></script>\n'
s = s.replace(m, inj + m, 1)
# rutas y service worker
s = s.replace('<script src="contenido/', '<script src="../contenido/')
s = re.sub(r'<script>if\("serviceWorker" in navigator\).*?</script>\n', '', s)
open(os.path.join(raiz, 'prueba', 'index.html'), 'w', encoding='utf-8').write(s)
# copia las carpetas de recursos (presentaciones, dibujos, logos…) para que la prueba tenga lo mismo
import shutil
for d in ['logos', 'fonts', 'pdf', 'fig', 'pres']:
    if os.path.isdir(os.path.join(raiz, d)):
        shutil.copytree(os.path.join(raiz, d), os.path.join(raiz, 'prueba', d), dirs_exist_ok=True)
print('prueba/index.html generado (cuentas.js?v=' + v + ')')
