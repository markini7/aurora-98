# Mete en index.html los niveles de esta carpeta (nivel1.png, nivel2.png...) en orden.
# Uso: python niveles/meter.py
import base64, pathlib, re
raiz = pathlib.Path(__file__).resolve().parent
html = raiz.parent / 'index.html'
pngs = sorted(raiz.glob('nivel*.png'), key=lambda p: int(re.sub(r'\D', '', p.stem) or 0))
datos = ','.join("'data:image/png;base64," + base64.b64encode(p.read_bytes()).decode() + "'" for p in pngs)
s = html.read_text(encoding='utf-8')
s, n = re.subn(r'const NIVELES=\[.*?\];', lambda m: 'const NIVELES=[' + datos + '];', s, count=1, flags=re.S)
assert n == 1, 'No encuentro la lista de niveles en index.html'
html.write_text(s, encoding='utf-8')
print('Niveles metidos:', ', '.join(p.name for p in pngs))
