# Hace simulador-pc-movil/simulador_robots.html: la misma página con three.js dentro, para usarla sin internet
# Antes hay que ejecutar construir.py y «npm install»
import zipfile
from pathlib import Path
RAIZ=Path(__file__).resolve().parent.parent
s=(RAIZ/'simulador-pc-movil/index.html').read_text(encoding='utf-8')
t=(RAIZ/'node_modules/three/build/three.min.js').read_text(encoding='utf-8')
a='<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>'
assert s.count(a)==1
h=RAIZ/'simulador-pc-movil/simulador_robots.html'
h.write_text(s.replace(a,'<script>'+t+'</script>'),encoding='utf-8')
# GitHub enseña los .html como texto en vez de descargarlos; un .zip sí se descarga. Fecha fija, para que solo cambie si cambia la página
i=zipfile.ZipInfo(h.name,(2026,1,1,0,0,0));i.compress_type=zipfile.ZIP_DEFLATED;i.external_attr=0o644<<16
with zipfile.ZipFile(h.with_suffix('.zip'),'w') as z:z.writestr(i,h.read_bytes())
